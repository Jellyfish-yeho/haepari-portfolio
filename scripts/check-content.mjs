// 콘텐츠 규칙 검사
// - 가운뎃점(U+00B7) 금지: 항상 검사
// - <Pending> 금지: 배포용 검사(--release)에서만. 논의가 끝나지 않은 사례가 공개되지 않게 막는다.
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const MIDDLE_DOT = "·";
const PENDING_TAG = "<Pending";
const TARGET_EXTENSIONS = [".ts", ".tsx", ".mdx", ".css"];

/**
 * @typedef {{ path: string; line: number; rule: "middle-dot" | "pending" }} Violation
 * @param {{ path: string; text: string }[]} files
 * @param {{ release: boolean }} opts
 * @returns {Violation[]}
 */
export function findViolations(files, { release }) {
  /** @type {Violation[]} */
  const violations = [];

  for (const file of files) {
    const lines = file.text.split(/\r?\n/);
    lines.forEach((lineText, index) => {
      const line = index + 1;
      if (lineText.includes(MIDDLE_DOT)) {
        violations.push({ path: file.path, line, rule: "middle-dot" });
      }
      if (release && lineText.includes(PENDING_TAG)) {
        violations.push({ path: file.path, line, rule: "pending" });
      }
    });
  }

  return violations;
}

/** @param {string} dir @returns {Promise<string[]>} */
async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .filter((path) => TARGET_EXTENSIONS.some((ext) => path.endsWith(ext)));
}

async function main() {
  const release = process.argv.includes("--release");
  const root = process.cwd();
  const paths = await listFiles(join(root, "src"));
  const files = await Promise.all(
    paths.map(async (path) => ({
      path: relative(root, path),
      text: await readFile(path, "utf8"),
    })),
  );

  const violations = findViolations(files, { release });
  if (violations.length === 0) {
    console.log(`check-content: ${files.length}개 파일 통과${release ? " (release)" : ""}`);
    return;
  }

  for (const v of violations) {
    console.error(`${v.path}:${v.line} ${v.rule}`);
  }
  console.error(`check-content: 위반 ${violations.length}건`);
  process.exitCode = 1;
}

if (import.meta.main) {
  await main();
}
