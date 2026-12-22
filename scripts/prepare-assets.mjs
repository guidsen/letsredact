// Fetches the files the site serves but this repository does not contain, so
// the site serves them from its own origin and a visitor's browser never
// contacts a third party to get them.
//
//   public/model/            the Redact weights, downloaded once from Hugging Face
//   public/vendor/ant-web/   the WebAssembly runtime, copied from node_modules
//   src/assets/fonts/        the Erode heading font, downloaded once from Fontshare
//
// All three folders are generated (see .gitignore). Runs before `dev` and `build`.

import { createHash } from "node:crypto";
import { cp, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const antWeb = join(root, "node_modules/@desert-ant-labs/ant-web");

// The SDK pins the exact model files and their SHA-256. We read that pin
// instead of repeating it, so upgrading the SDK upgrades the model too.
const { MODELS } = await import(join(antWeb, "src/catalog.js"));
const model = MODELS.redact;

// Erode is free to use under the Fontshare licence, but its files are not ours
// to redistribute, so they are downloaded here and kept out of the repository.
const FONTS = {
  "erode-variable.woff2": {
    url: "https://cdn.fontshare.com/wf/YVHXIVYMTHSZF6EW66XL7QNUAFEYQBX5/CCRUQ7ASHMKXJT5SBSL4ST3ZADAZ2CZL/MOKCGU3EKYHOXP3Y5X7XQ2BPG4HCMF66.woff2",
    sha256: "a2c926cac109fa926cdfd3c9e392a9d62b5f8b6fef9c9255d0e366682d902a51",
  },
  "erode-variable-italic.woff2": {
    url: "https://cdn.fontshare.com/wf/4GDBXYSCBGNURX6OPUJE2EMBI6UDBLJZ/JC4NOSNPXLCVFO3PNRMEM2Q66I7UUFKD/OCJ3WFMT5PZOL4G7ERGYK77EYKDLSNTR.woff2",
    sha256: "1f85dd5923cc19c7c8aa2e15943df58887504f40832de1794ae8370846bee249",
  },
};

await downloadModel();
await copyRuntime();
await downloadFonts();

async function downloadModel() {
  const outDir = join(root, "public/model");
  for (const [name, pin] of Object.entries(model.files)) {
    const target = join(outDir, name);
    if (await matches(target, pin.sha256)) continue;

    const url = `https://huggingface.co/${model.repo}/resolve/${model.revision}/${name}`;
    console.log(`Downloading ${name} (${(pin.size / 1e6).toFixed(1)} MB)`);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} answered HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (sha256(bytes) !== pin.sha256) throw new Error(`${name} does not match its SHA-256 pin`);

    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, bytes);
  }
  console.log(`Model ready: ${model.repo}@${model.revision}`);
}

async function downloadFonts() {
  const outDir = join(root, "src/assets/fonts");
  for (const [name, font] of Object.entries(FONTS)) {
    const target = join(outDir, name);
    if (await matches(target, font.sha256)) continue;

    console.log(`Downloading ${name}`);
    const response = await fetch(font.url);
    if (!response.ok) throw new Error(`${font.url} answered HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (sha256(bytes) !== font.sha256) throw new Error(`${name} does not match its SHA-256 pin`);

    await mkdir(outDir, { recursive: true });
    await writeFile(target, bytes);
  }
  console.log("Fonts ready: src/assets/fonts");
}

async function copyRuntime() {
  const outDir = join(root, "public/vendor/ant-web");
  // The runtime ships a core for every Desert Ant model. Redact needs only these.
  const perBuild = ["redact.js", "redact.wasm", "bridge-redact.js", "runtime-redact.js", "antpar.wasm"];

  await cp(join(antWeb, "src"), join(outDir, "src"), { recursive: true });
  await cp(join(antWeb, "builds/cores.js"), join(outDir, "builds/cores.js"));
  for (const build of ["simd128", "relaxed"]) {
    for (const file of perBuild) {
      await cp(join(antWeb, "builds", build, file), join(outDir, "builds", build, file));
    }
  }
  for (const notice of ["LICENSE.md", "THIRD_PARTY_NOTICES.md"]) {
    await cp(join(antWeb, notice), join(outDir, notice));
  }
  console.log("Runtime ready: public/vendor/ant-web");
}

async function matches(path, expected) {
  try {
    await stat(path);
    return sha256(await readFile(path)) === expected;
  } catch {
    return false;
  }
}

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}
