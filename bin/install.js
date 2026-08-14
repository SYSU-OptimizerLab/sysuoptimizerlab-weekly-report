#!/usr/bin/env node

import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const skillName = "sysuoptimizerlab-weekly-ai-work-report";
const args = new Set(process.argv.slice(2));

if (args.has("--help") || args.has("-h")) {
  console.log(`Install ${skillName} into Codex.\n\nUsage:\n  npx ${skillName} [--force]\n`);
  process.exit(0);
}

const packageRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const source = join(packageRoot, skillName);
const codexRoot = process.env.CODEX_HOME || join(homedir(), ".codex");
const skillsRoot = join(codexRoot, "skills");
const destination = join(skillsRoot, skillName);

if (!existsSync(source)) {
  console.error(`Packaged skill not found: ${source}`);
  process.exit(1);
}

if (existsSync(destination) && !args.has("--force")) {
  console.error(`Skill already exists: ${destination}`);
  console.error(`Run npx ${skillName} --force to replace it.`);
  process.exit(1);
}

mkdirSync(skillsRoot, { recursive: true });
if (existsSync(destination)) rmSync(destination, { recursive: true });
cpSync(source, destination, { recursive: true });

console.log(`Installed ${skillName} to ${destination}`);
