// Bounty Contributed Daily — entry program.
//
// Meta bounty: the entry is the bounties I launch myself on make.fun
// through the sponsor flow. The house scores them from make.fun's own
// database, so this program does NOT compute any score. All it has to
// do is copy BOUNTY.json from this repository into the output directory,
// byte for byte.
//
// Node 22, standard library only, no network, no secrets, fully
// deterministic: no timestamps, no randomness, no environment-derived
// code — the environment only supplies directory paths (data, not code).

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Where BOUNTY.json lives: the bot directory when the house sets it,
// otherwise the directory this file sits in.
const botDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : resolve(import.meta.dirname);

// Where the copy goes: the house's output directory when set,
// otherwise /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve("/output");

const sourcePath = join(botDir, "BOUNTY.json");
const targetPath = join(outputDir, "BOUNTY.json");

// Read and validate first, so a malformed file fails before anything
// is written. The shape check is deliberately light: the file must be
// a JSON object with a "bounties" array. The placeholder address in
// BOUNTY.json is a valid shape, so it passes here.
const raw = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { bounties?: unknown }).bounties)
) {
  throw new Error('BOUNTY.json must be a JSON object with a "bounties" array');
}
const bounties = (parsed as { bounties: unknown[] }).bounties;
if (bounties.length < 1 || bounties.length > 100) {
  throw new Error("BOUNTY.json must name between 1 and 100 bounties");
}
for (const item of bounties) {
  if (typeof item !== "string" || item.length === 0 || item.length > 2048) {
    throw new Error("each bounty in BOUNTY.json must be a non-empty string of at most 2048 characters");
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
