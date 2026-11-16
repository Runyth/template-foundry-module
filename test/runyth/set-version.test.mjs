import test from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);

test("version:set keeps the manifest, package files, and template config in step", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "runyth-version-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, "tools/lib"), { recursive: true });
  for (const file of ["tools/set-version.mjs", "tools/lib/project.mjs", "tools/lib/text.mjs"]) {
    await cp(new URL(`../../${file}`, import.meta.url), path.join(root, file));
  }
  await writeFile(path.join(root, "module.json"), JSON.stringify({
    id: "demo",
    url: "https://github.com/Runyth/demo",
    version: "1.0.0",
    download: "https://example.invalid/old.zip",
  }));
  await writeFile(path.join(root, "package.json"), JSON.stringify({ name: "demo", version: "1.0.0" }));
  await writeFile(path.join(root, "package-lock.json"), JSON.stringify({ version: "1.0.0", packages: { "": { version: "1.0.0" } } }));
  await writeFile(path.join(root, "runyth.config.json"), JSON.stringify({
    template: { repository: "Runyth/template-foundry-module", source: true, version: "1.0.0" },
  }));

  await run(process.execPath, [path.join(root, "tools/set-version.mjs"), "2.3.4"]);

  const manifest = JSON.parse(await readFile(path.join(root, "module.json"), "utf8"));
  const packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
  const lock = JSON.parse(await readFile(path.join(root, "package-lock.json"), "utf8"));
  const config = JSON.parse(await readFile(path.join(root, "runyth.config.json"), "utf8"));
  assert.equal(manifest.version, "2.3.4");
  assert.equal(packageJson.version, "2.3.4");
  assert.equal(lock.version, "2.3.4");
  assert.equal(lock.packages[""].version, "2.3.4");
  assert.equal(config.template.version, "2.3.4");
  assert.equal(manifest.download, "https://github.com/Runyth/demo/releases/download/v2.3.4/demo-v2.3.4-mod.zip");
});
