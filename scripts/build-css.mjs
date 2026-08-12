#!/usr/bin/env node
/**
 * Compile the design SCSS to public/styles.css.
 *
 * SCSS source lives in public/css/ (styles.scss + blocks/*.scss) and uses
 * root-absolute image paths (url(/images/…)). Next does NOT compile SCSS, so run
 * this after editing any public/css/**.scss, then hard-refresh the browser
 * (public/ files aren't hot-reloaded, and styles.css?v=… is cached).
 *
 *   npm run css          # one-shot compile
 *   npm run css:watch    # recompile on every SCSS save
 */
import { execSync } from "node:child_process";
import fs from "node:fs";

function build() {
  try {
    execSync("npx sass public/css/styles.scss public/css/styles.css --style=expanded --no-source-map", { stdio: "pipe" });
    console.log(`✓ public/css/styles.css compiled  ${new Date().toLocaleTimeString()}`);
  } catch (e) {
    console.error("SCSS compile failed:\n" + (e.stderr ? e.stderr.toString() : e.message));
  }
}

build();

if (process.argv.includes("--watch")) {
  console.log("watching public/css for .scss changes… (Ctrl+C to stop)");
  let t;
  fs.watch("public/css", { recursive: true }, (_e, file) => {
    if (file && file.endsWith(".scss")) {
      clearTimeout(t);
      t = setTimeout(build, 200);
    }
  });
}
