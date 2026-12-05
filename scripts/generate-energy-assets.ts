/**
 * Generate all AI assets from energy-assets-manifest.ts.
 * Raw PNGs → public/assets/_raw/, then ffmpeg post-process → /assets/energy/*.webp
 * Run: bun scripts/generate-energy-assets.ts [--post-only]
 */

import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { ASSETS } from "./energy-assets-manifest";

const RAW_DIR = path.join(process.cwd(), "public/assets/_raw");
const OUT_DIR = path.join(process.cwd(), "public/assets/energy");
const LOG = path.join(process.cwd(), "energy-gen.log");

fs.mkdirSync(RAW_DIR, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const postOnly = process.argv.includes("--post-only");

function log(msg: string) {
  const line = `[${new Date().toISOString()}] ${msg}`;
  fs.appendFileSync(LOG, line + "\n");
  console.log(line);
}

const POST: Record<string, { crop: string; scale: string }> = {
  /* product: 800x800 */
  product: { crop: "1024:1024:0:0", scale: "800:800" },
  /* story: 800x800 (square, circle-cropped by CSS) */
  story: { crop: "1024:1024:0:0", scale: "800:800" },
  /* category: 600x600 */
  category: { crop: "1024:1024:0:0", scale: "600:600" },
  /* blog: 1152x864 → center square 864 → 800 */
  blog: { crop: "864:864:144:0", scale: "800:800" },
  /* hero textless: 1440x720 → center band 1440x300 (ratio 4.8:1 like reference 2880x600) */
  banner: { crop: "1440:300:0:218", scale: "1440:300" },
  /* double textless: 1440x720 → 1440x478 (ratio 3.01:1 like reference 1024x340) */
  double: { crop: "1440:478:0:129", scale: "1024:340" },
};

async function postProcess() {
  for (const a of ASSETS) {
    const spec = POST[a.kind];
    const raw = path.join(RAW_DIR, `${a.name}.png`);
    const out = path.join(OUT_DIR, `${a.name}.webp`);
    if (!fs.existsSync(raw)) {
      log(`SKIP post (missing raw): ${a.name}`);
      continue;
    }
    try {
      execSync(
        `ffmpeg -y -loglevel error -i "${raw}" -vf "crop=${spec.crop},scale=${spec.scale}:flags=lanczos" -c:v libwebp -q:v 78 "${out}"`,
        { stdio: "pipe" }
      );
      log(`POST ok: ${a.name}.webp`);
    } catch (e) {
      log(`POST FAIL: ${a.name} — ${e}`);
    }
  }
}

async function generate() {
  const zai = await ZAI.create();
  const pending = ASSETS.filter((a) => !fs.existsSync(path.join(RAW_DIR, `${a.name}.png`)));
  log(`Total assets: ${ASSETS.length}, pending: ${pending.length}`);

  const CONCURRENCY = 1;
  let done = 0;
  const failed: string[] = [];

  async function worker(items: typeof pending) {
    for (const a of items) {
      let ok = false;
      for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
        try {
          const res = await zai.images.generations.create({ prompt: a.prompt, size: a.size });
          const b64 = res?.data?.[0]?.base64;
          if (!b64) throw new Error("empty base64");
          fs.writeFileSync(path.join(RAW_DIR, `${a.name}.png`), Buffer.from(b64, "base64"));
          ok = true;
          done++;
          log(`GEN ok (${done}/${pending.length}): ${a.name}`);
          await new Promise((r) => setTimeout(r, 5000));
        } catch (e: unknown) {
          const msg = e instanceof Error ? e.message : String(e);
          log(`GEN attempt ${attempt} fail: ${a.name} — ${msg}`);
          if (msg.includes("429") && attempt < 3) {
            log(`rate limited, waiting 45s (attempt ${attempt})`);
            await new Promise((r) => setTimeout(r, 45000));
            continue;
          }
          if (attempt < 3) await new Promise((r) => setTimeout(r, 1500 * attempt));
        }
      }
      if (!ok) failed.push(a.name);
    }
  }

  const queues: (typeof pending)[] = Array.from({ length: CONCURRENCY }, () => []);
  pending.forEach((a, i) => queues[i % CONCURRENCY].push(a));
  await Promise.all(queues.map((q) => worker(q)));

  log(`Generation finished. failed=${failed.length} ${failed.join(",")}`);
  await postProcess();
  log("All done.");
}

if (postOnly) {
  postProcess().then(() => log("Post-only done."));
} else {
  generate().catch((e) => {
    log(`FATAL: ${e}`);
    process.exit(1);
  });
}
