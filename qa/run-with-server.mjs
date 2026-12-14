import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import { freePort } from "../scripts/free-port.mjs";
import path from "node:path";

// Names are npm scripts; anything starting with "--" is passed on to each.
const scripts = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const flags = process.argv.slice(2).filter((arg) => arg.startsWith("--"));
if (!scripts.length) {
  console.error(
    "Usage: node qa/run-with-server.mjs <npm-script> [...] [--flag ...]",
  );
  process.exit(2);
}

try {
  await fs.access(path.resolve(".next/BUILD_ID"));
} catch {
  console.error("Missing .next production build. Run `npm run build` first.");
  process.exit(2);
}

function runScript(script, env) {
  const forwarded = flags.length ? ["--", ...flags] : [];
  return new Promise((resolve, reject) => {
    const npmCli = process.env.npm_execpath;
    const child = npmCli
      ? spawn(process.execPath, [npmCli, "run", script, ...forwarded], {
          cwd: process.cwd(),
          env,
          stdio: "inherit",
        })
      : process.platform === "win32"
        ? spawn(
            process.execPath,
            [
              path.resolve(
                path.dirname(process.execPath),
                "node_modules/npm/bin/npm-cli.js",
              ),
              "run",
              script,
              ...forwarded,
            ],
            { cwd: process.cwd(), env, stdio: "inherit" },
          )
        : spawn("npm", ["run", script, ...forwarded], {
            cwd: process.cwd(),
            env,
            stdio: "inherit",
          });
    child.on("error", reject);
    child.on("exit", (code, signal) => {
      if (code === 0) resolve();
      else
        reject(new Error(`${script} failed (${code ?? signal ?? "unknown"})`));
    });
  });
}

function stopTree(child) {
  if (!child?.pid || child.exitCode !== null) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], {
      stdio: "ignore",
    });
  } else {
    child.kill("SIGTERM");
  }
}

const port = await freePort();
const base = `http://127.0.0.1:${port}`;
const nextBin = path.resolve("node_modules/next/dist/bin/next");
// Loopback only: the QA server is for this machine, not its network.
const server = spawn(
  process.execPath,
  [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
  {
    cwd: process.cwd(),
    env: { ...process.env, NODE_ENV: "production" },
    stdio: ["ignore", "pipe", "pipe"],
  },
);

let output = "";
const collect = (chunk) => {
  const text = String(chunk);
  output = (output + text).slice(-20_000);
  process.stdout.write(text);
};
server.stdout.on("data", collect);
server.stderr.on("data", collect);

try {
  const deadline = Date.now() + 30_000;
  let ready = false;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `Next server exited early (${server.exitCode}).\n${output}`,
      );
    }
    try {
      const response = await fetch(base, { redirect: "manual" });
      if (response.status >= 200 && response.status < 500) {
        ready = true;
        break;
      }
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  if (!ready) throw new Error(`Timed out waiting for ${base}.\n${output}`);

  const env = {
    ...process.env,
    BASE_URL: base,
    NEXT_URL: base,
  };
  console.log(`\nQA server ready: ${base}\n`);
  const failures = [];
  for (const script of scripts) {
    try {
      await runScript(script, env);
    } catch (error) {
      failures.push(error);
      console.error(error.message);
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  if (failures.length)
    throw new AggregateError(
      failures,
      `${failures.length} QA suite(s) failed: ${failures.map((error) => error.message).join("; ")}`,
    );
} finally {
  stopTree(server);
}
