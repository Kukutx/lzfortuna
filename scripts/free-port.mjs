import net from "node:net";

function listen(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.unref();
    server.once("error", () => resolve(null));
    server.listen(port, "127.0.0.1", () => {
      const address = server.address();
      const chosen =
        typeof address === "object" && address ? address.port : null;
      server.close(() => resolve(chosen));
    });
  });
}

/** A loopback port that is free right now: `preferred` when it is, else any. */
export async function freePort(preferred) {
  const port = (preferred && (await listen(preferred))) || (await listen(0));
  if (!port) throw new Error("No free loopback port.");
  return port;
}
