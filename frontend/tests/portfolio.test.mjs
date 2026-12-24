import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { navigation, projects, profileCopy } from "../data/portfolio.mjs";

test("portfolio navigation links to sections present on the page", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");

  assert.deepEqual(
    navigation.map(({ href }) => href),
    ["#about", "#work", "#contact"],
  );

  for (const { href } of navigation) {
    assert.ok(page.includes(`id="${href.slice(1)}"`), `${href} must have a matching section`);
  }
});

test("project cards include the content needed by the page", () => {
  assert.ok(projects.length > 0);

  for (const project of projects) {
    assert.ok(project.title);
    assert.ok(project.description);
    assert.ok(project.status);
    assert.ok(project.technologies.length > 0);
  }
});

test("profile copy is ready for owner personalization", () => {
  assert.ok(profileCopy.title);
  assert.ok(profileCopy.intro.includes("Replace this introduction"));
});
