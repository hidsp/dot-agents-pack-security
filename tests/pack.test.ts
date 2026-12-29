import { execFileSync } from "node:child_process";
import {
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import {
	EXTRA_MCP,
	RULE_PATHS,
	SKILL_DIRS,
	TARGETS,
	parseConfig,
	resolveContext,
	runInstall,
	runUpdate,
	validateConfig,
} from "dot-agents-cli";
import { createServer } from "dot-agents-mcp";
import { expect, it, vi } from "vitest";

const read = (path: string) => readFileSync(path, "utf8");
it("validates the manifest and exports the reviewed disabled template", () => {
	const raw = read("config.toml");
	expect(raw).toContain(read("mcp/semgrep-template.toml"));
	const config = validateConfig(parseConfig(raw));
	expect(config.project.targets).toEqual(TARGETS);
	const servers = config.mcp.servers;
	expect(Object.keys(servers)).toEqual(["semgrep"]);
	expect(servers.semgrep).toMatchObject({
		enabled: false,
		command: "semgrep",
		args: ["mcp"],
	});
});

it("installs from a simulated GitHub origin and verifies the consumer via CLI and MCP", async () => {
	const dir = mkdtempSync(join(tmpdir(), "pack-test-"));
	const home = join(dir, "home");
	const context = resolveContext({ dir, home });
	const sha = "a".repeat(40);
	const paths = [
		"rules/no-secret-leaks.md",
		"rules/security-hardening.md",
		"skills/security-audit.md",
		"mcp/semgrep-template.toml",
		"config.toml",
	];
	const tree = paths.map((path) => ({ path, type: "blob", mode: "100644" }));
	vi.stubGlobal("fetch", async (url: string) => {
		if (url.includes("/commits/"))
			return Response.json({ sha, commit: { tree: { sha } } });
		if (url.includes("/git/trees/"))
			return Response.json({ truncated: false, tree });
		const path = paths.find((file) => url.endsWith(`/${file}`));
		return path
			? new Response(read(path))
			: new Response(null, { status: 404 });
	});
	const client = new Client({ name: "pack-tests", version: "0.1.0" });
	try {
		mkdirSync(join(dir, ".agents"));
		const config = join(dir, ".agents/config.toml");
		writeFileSync(
			config,
			`version = 1\n[project]\nname = "consumer"\ntargets = ${JSON.stringify(TARGETS)}\n`,
		);
		await runInstall(context, "github:hidsp/dot-agents-pack-security");
		await runUpdate(context, { frozen: true });
		expect(parseConfig(read(config)).mcp.servers.semgrep?.enabled).toBe(false);
		for (const file of [
			"CLAUDE.md",
			"AGENTS.md",
			".cursor/rules/dot-agents.mdc",
			...Object.values(RULE_PATHS),
		]) {
			const text = read(join(dir, file));
			expect(text).toContain("Protect credentials");
			expect(text).toContain("Enforce trust boundaries");
		}
		for (const folder of Object.values(SKILL_DIRS)) {
			expect(read(join(dir, folder, "vendor-security-audit.md"))).toContain("coverage gaps");
		}
		expect(read(join(dir, ".cursor/rules/skill-vendor-security-audit.mdc"))).toContain("coverage gaps");
		for (const file of [".mcp.json", ".cursor/mcp.json", ...Object.values(EXTRA_MCP)])
			expect(read(join(dir, file))).not.toContain("semgrep");
		const check = (command: string) =>
			execFileSync(
				process.execPath,
				[resolve("node_modules/dot-agents-cli/dist/cli.js"), command],
				{
					cwd: dir,
					env: { ...process.env, HOME: home, USERPROFILE: home },
					stdio: "pipe",
				},
			);
		check("doctor");
		check("diff");
		const server = createServer({ dir, home, readOnly: true });
		const [local, remote] = InMemoryTransport.createLinkedPair();
		await server.connect(remote);
		await client.connect(local);
		const report = await client.callTool({
			name: "agents_doctor",
			arguments: {},
		});
		expect(report.structuredContent).toMatchObject({ healthy: true, checked: { files: 22 } });
		writeFileSync(join(dir, "CLAUDE.md"), "drift");
		expect(() => check("diff")).toThrow();
	} finally {
		vi.unstubAllGlobals();
		await client.close();
		rmSync(dir, { recursive: true, force: true });
	}
}, 15000);
