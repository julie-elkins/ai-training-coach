import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, rmSync, mkdtempSync } from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const lab = path.join(root, "labs", "cpp-debugging");
const compilerAvailable = spawnSync("g++", ["--version"], {
  stdio: "ignore",
}).status === 0;

test("C++ lab keeps the deliberate bug separate from the fixed implementation", () => {
  assert.match(readFileSync(path.join(lab, "buggy.cpp"), "utf8"), /total =\+ value/);
  assert.match(readFileSync(path.join(lab, "fixed.cpp"), "utf8"), /total \+= value/);
  assert.match(readFileSync(path.join(lab, "tests.cpp"), "utf8"), /sum_values\(\{1, 2, 3, 4\}\) == 10/);
});

test(
  "fixed C++ lab compiles and passes representative tests",
  { skip: !compilerAvailable },
  () => {
    const temp = mkdtempSync(path.join(tmpdir(), "ai-training-coach-cpp-"));
    const binary = path.join(temp, "cpp-lab-tests");
    try {
      const compile = spawnSync(
        "g++",
        [
          "-std=c++20",
          "-Wall",
          "-Wextra",
          "-pedantic",
          path.join(lab, "fixed.cpp"),
          path.join(lab, "tests.cpp"),
          "-o",
          binary,
        ],
        { encoding: "utf8" },
      );
      assert.equal(compile.status, 0, compile.stderr);

      const run = spawnSync(binary, { encoding: "utf8" });
      assert.equal(run.status, 0, run.stderr);
    } finally {
      rmSync(temp, { recursive: true, force: true });
    }
  },
);
