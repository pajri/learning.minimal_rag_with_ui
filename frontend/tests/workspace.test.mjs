import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { parseAskResponse } from "../lib/ask-response.mjs";

test("workspace exposes Chat and Upload context views", async () => {
  const source = await readFile(new URL("../app/components/workspace.tsx", import.meta.url), "utf8");
  assert.match(source, /Chat/);
  assert.match(source, /Upload/);
  assert.match(source, /<AssistantPanel\s*\/>/);
  assert.match(source, /<UploadPanel\s*\/>/);
  assert.match(source, /className="workspace-tabs"/);
});

test("home page has a header, one central workspace area, and a footer", async () => {
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(source, /<header className="site-header">/);
  assert.match(source, /<main className="app-main"[\s\S]*<Workspace\s*\/>[\s\S]*<\/main>/);
  assert.match(source, /<footer className="site-footer">/);
  assert.doesNotMatch(source, /hero-art|hero-copy/);
});

test("upload panel sends selected files to the upload indexing route", async () => {
  const source = await readFile(new URL("../app/components/upload-panel.tsx", import.meta.url), "utf8");
  assert.match(source, /\.pdf,\.docx,\.json,\.txt/);
  assert.match(source, /body\.append\("files", file\)/);
  assert.match(source, /\/ingest_upload/);
  assert.match(source, /replaces the current index/);
});

test("chat question length matches the backend input limit", async () => {
  const source = await readFile(new URL("../app/components/assistant-panel.tsx", import.meta.url), "utf8");
  assert.match(source, /maxLength=\{1000\}/);
  assert.match(source, /limited to 1,000 characters/);
});

test("API response parsing returns answer and usable source text", () => {
  const result = parseAskResponse({ success: true, data: { question: "What is in the docs?", answer: "A useful answer.", source_documents: [{ page_content: "Source text", metadata: { source: "notes.txt" } }] } });
  assert.equal(result.answer, "A useful answer.");
  assert.equal(result.sources[0].pageContent, "Source text");
});

test("API response parsing surfaces backend errors", () => {
  assert.throws(() => parseAskResponse({ success: false, message: "Invalid", error: "Rejected question" }), /Rejected question/);
});
