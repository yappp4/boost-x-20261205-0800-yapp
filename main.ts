// Boost-X Daily 20261205-0800 — entrypoint (Node 22, standard library only).
//
// The entry is Derr's own posts on X, listed in POSTS.json at this
// repository's root. This program's only job is to copy that list into the
// grader's output directory, byte for byte, twice, deterministically.
// The house reads POSTS.json from the repository itself; nothing this
// program writes is scored. No network, no clock, no files outside the
// repository are touched.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Where the repository lives: the harness tells us with MAKEFUN_BOT_DIR,
// otherwise the directory this file sits in (the grader runs with the
// repository at /bot and a working directory of /, so process.cwd() is
// never used to find the repo).
const repoRoot = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? repoRoot;

// Where the output goes: the harness tells us with MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });

// Fail loudly on a malformed list instead of copying garbage: the list
// must parse as JSON with a "posts" array of 1 to 4 addresses.
const source = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8")) as unknown;
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts) ||
  (parsed as { posts: unknown[] }).posts.length < 1 ||
  (parsed as { posts: unknown[] }).posts.length > 4
) {
  throw new Error("POSTS.json must hold a posts array of 1 to 4 addresses");
}

copyFileSync(source, join(outDir, "POSTS.json"));
