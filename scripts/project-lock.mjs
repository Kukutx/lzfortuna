import fs from "node:fs/promises";
import path from "node:path";

const leases = new WeakMap();
export function assertProjectLease(root, lease) {
  if (!lease || leases.get(lease) !== path.resolve(root))
    throw new Error("Invalid project write lease");
}

function processRunning(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    // EPERM: the process exists but belongs to another user.
    return error.code === "EPERM";
  }
}

const exists = (file) =>
  fs.access(file).then(
    () => true,
    () => false,
  );

/** Something a crashed writer left that needs a person: a profile journal,
 * the content lock or a content transaction. */
async function pendingRecovery(generated) {
  if (await exists(path.join(generated, "profile-update.json")))
    return "profile-update.json";
  if (await exists(path.join(generated, "content.lock"))) return "content.lock";
  const entries = await fs.readdir(generated).catch(() => []);
  return entries.find((name) => name.startsWith("content-transaction-"));
}

/**
 * Why the lock at `filename`, which reads `text`, is held, or null when its
 * writer is gone and left nothing to recover (Ctrl+C or a closed terminal
 * during a build): such a lock is taken over instead of blocking every later
 * command until someone deletes it. A writer that is still running, an unreadable owner younger
 * than a minute (a writer between creating the file and filling it) and any
 * pending recovery keep it held.
 */
async function heldBy(filename, text) {
  const generated = path.dirname(filename);
  let owner = null;
  try {
    owner = JSON.parse(text);
  } catch {
    /* Read as an unknown owner below. */
  }
  const recovery = await pendingRecovery(generated);
  if (Number.isInteger(owner?.pid) && owner.pid !== process.pid) {
    if (processRunning(owner.pid))
      return `pid ${owner.pid} (started ${owner.startedAt}) is still running; wait for it`;
    if (!recovery) return null;
  } else if (!owner) {
    const age =
      Date.now() - ((await fs.stat(filename).catch(() => null))?.mtimeMs ?? 0);
    if (age < 60_000) return "a writer is starting; wait for it";
    if (!recovery) return null;
  }
  return `${text.trim() || "unknown owner"}${recovery ? `, with ${recovery} left to recover` : ""}. After a crash inspect .generated/profile-update.json and the content transaction (docs/ARCHITECTURE.md) before removing project.lock`;
}

/** Moves the stale lock aside and checks it is the one judged stale; a
 * writer that took over meanwhile keeps its lock. */
async function takeOver(filename, staleText) {
  const aside = `${filename}.stale-${process.pid}-${Date.now()}`;
  const moved = await fs.rename(filename, aside).then(
    () => true,
    () => false,
  );
  if (!moved) return;
  if ((await fs.readFile(aside, "utf8").catch(() => null)) === staleText) {
    await fs.rm(aside, { force: true });
    return;
  }
  // Not the stale lock: put it back unless a newer one already stands.
  await fs.link(aside, filename).catch(() => {});
  await fs.rm(aside, { force: true });
}

/** Serializes profile commands and publication, separately from artifact rollback. */
export async function withProjectWriteLock(root, callback) {
  root = path.resolve(root);
  await fs.mkdir(path.join(root, ".generated"), { recursive: true });
  const filename = path.join(root, ".generated/project.lock");
  const owner = () =>
    JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() });
  const take = () => fs.writeFile(filename, owner(), { flag: "wx" });
  await take().catch(async (error) => {
    if (error.code !== "EEXIST") throw error;
    const text = await fs.readFile(filename, "utf8").catch(() => null);
    const reason = text === null ? null : await heldBy(filename, text);
    if (reason)
      throw Object.assign(new Error(`Project update locked: ${reason}.`), {
        code: "EEXIST",
      });
    if (text !== null) {
      console.warn(
        "Taking over .generated/project.lock: its writer stopped and left nothing to recover.",
      );
      await takeOver(filename, text);
    }
    // Another command may take it over first; then this one waits its turn.
    await take().catch((retry) => {
      if (retry.code !== "EEXIST") throw retry;
      throw Object.assign(
        new Error("Project update locked: another writer has just started."),
        { code: "EEXIST" },
      );
    });
  });
  const lease = {};
  leases.set(lease, root);
  try {
    return await callback(lease);
  } finally {
    leases.delete(lease);
    // A profile journal means recovery has not completed. Fail closed.
    const recovery = await exists(
      path.join(root, ".generated/profile-update.json"),
    );
    if (!recovery) await fs.unlink(filename);
  }
}

export async function readOptional(filename) {
  return fs.readFile(filename, "utf8").catch((error) => {
    if (error.code === "ENOENT") return null;
    throw error;
  });
}
