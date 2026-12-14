import assert from "node:assert/strict";
import test from "node:test";
import { resolvePublishedRoutes } from "../src/site/publication-policy.mjs";

test("registered, blog and plugin routes are published once", () => {
  const routes = resolvePublishedRoutes({
    blogRoutes: ["/blogs/example", "/blogs/example"],
    pluginRoutes: ["/tools/emojicut"],
    definitions: [{ path: "/about-us" }],
  });
  assert.deepEqual(routes, [
    "/",
    "/about-us",
    "/blogs",
    "/blogs/example",
    "/tools/emojicut",
  ]);
});

test("a site without posts publishes no blog index", () => {
  assert.deepEqual(resolvePublishedRoutes({ definitions: [] }), ["/"]);
  assert.deepEqual(
    resolvePublishedRoutes({ blogRoutes: ["/blogs/example"], definitions: [] }),
    ["/", "/blogs", "/blogs/example"],
  );
});
