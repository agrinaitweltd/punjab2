import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");

export function readFragment(name: string): string {
  return fs.readFileSync(path.join(DATA_DIR, name), "utf8");
}
