// Byte Golf: reverse every line in Node 22
// Reverse every line by code point; a final partial line still
// gets its newline, an empty input stays empty.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const i = process.env.MAKEFUN_INPUT_DIR || "/input";
const o = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const n = readdirSync(i).sort()[0];
const t = readFileSync(i + "/" + n, "utf8");
mkdirSync(o, { recursive: true });
writeFileSync(o + "/" + n.replace(/\.[^.]*$/, "") + ".out",
  t === "" ? "" : t.replace(/\n$/, "").split("\n")
    .map(l => [...l].reverse().join("")).join("\n") + "\n");

// Revision 2026-12-25: re-ran the public example, output verified.
