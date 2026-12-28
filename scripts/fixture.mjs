import { copyFileSync, cpSync, mkdirSync } from "node:fs";
import { resolveContext, runSync } from "dot-agents-cli";

const dir = ".verify";
mkdirSync(`${dir}/.agents`, { recursive: true });
copyFileSync("config.toml", `${dir}/.agents/config.toml`);
for (const folder of ["rules", "skills"])
	cpSync(folder, `${dir}/.agents/${folder}`, { recursive: true });
await runSync(resolveContext({ dir, home: `${dir}/home` }));
