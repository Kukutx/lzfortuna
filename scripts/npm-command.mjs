import fs from "node:fs";
import path from "node:path";

/** The host CLIs a deployment downloads when it runs, held to one major
 * version so a breaking release never changes a deployment unannounced.
 * Raise them deliberately, after reading the release notes. */
export const HOST_CLIS = Object.freeze({
  vercel: "vercel@69",
  firebase: "firebase-tools@15",
});

function npmScript(tool) {
  const name = `${tool}-cli.js`;
  return [
    // Set by `npm run`: npm's own entry, with npx-cli.js beside it.
    process.env.npm_execpath &&
      path.join(path.dirname(process.env.npm_execpath), name),
    // Node's Windows installer puts npm beside node.exe.
    path.join(path.dirname(process.execPath), "node_modules/npm/bin", name),
  ].find((file) => file && fs.existsSync(file));
}

/**
 * `npm` or `npx` as a command and arguments Node starts without a shell. On
 * Windows both are `.cmd` files, which Node starts only through a shell, and
 * the shell receives the arguments joined without quoting (Node 24 warns,
 * DEP0190), so a path with a space breaks. npm's own script runs with this
 * Node instead; elsewhere the command is started directly.
 * @param {"npm" | "npx"} tool
 * @param {string[]} args
 * @returns {[string, string[]]}
 */
export function npmCommand(tool, args) {
  const script = npmScript(tool);
  return script ? [process.execPath, [script, ...args]] : [tool, args];
}
