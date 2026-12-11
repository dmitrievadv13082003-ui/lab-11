const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");
async function build() {
  const dist = path.join(__dirname, "dist");
  fs.mkdirSync(dist, { recursive: true });
  fs.cpSync(path.join(__dirname, "public"), dist, { recursive: true });
  await esbuild.build({
    absWorkingDir: __dirname,
    entryPoints: Object.fromEntries(Array.from({ length: 10 }, (_, n) => {
      const task = `task-${String(n + 1).padStart(2, "0")}`;
      return [task, `src/tasks/${task}/index.js`];
    })),
    bundle: true, outdir: dist, loader: { ".js": "jsx" },
    define: { "process.env.NODE_ENV": '"production"' },
    minify: true, legalComments: "eof"
  });
  console.log("Built 10 React 17 tasks in dist/");
}
build().catch(error => { console.error(error); process.exitCode = 1; });
