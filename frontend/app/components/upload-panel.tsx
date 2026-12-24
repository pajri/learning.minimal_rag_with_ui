"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";

const apiBaseUrl = (process.env.NEXT_PUBLIC_RAG_API_URL ?? "http://localhost:8000").replace(/\/$/, "");
const acceptedTypes = ".pdf,.docx,.json,.txt";

export function UploadPanel() {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isIndexing, setIsIndexing] = useState(false);

  function chooseFiles(event: ChangeEvent<HTMLInputElement>) {
    setFiles(Array.from(event.target.files ?? []));
    setStatus("");
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!files.length || isIndexing) return;
    setIsIndexing(true);
    setError("");
    setStatus("Uploading and indexing documents…");
    try {
      const body = new FormData();
      files.forEach((file) => body.append("files", file));
      const response = await fetch(`${apiBaseUrl}/ingest_upload`, { method: "POST", body });
      const payload = await response.json();
      if (!response.ok) throw new Error(typeof payload.detail === "string" ? payload.detail : `Indexing failed (HTTP ${response.status}).`);
      const result = payload.data;
      setStatus(`Indexed ${result.num_documents} document${result.num_documents === 1 ? "" : "s"} into ${result.num_chunks} searchable chunks.`);
      setFiles([]);
      const input = document.getElementById("document-files") as HTMLInputElement | null;
      if (input) input.value = "";
    } catch (requestError) {
      setStatus("");
      setError(requestError instanceof Error ? requestError.message : "Could not reach the RAG API.");
    } finally {
      setIsIndexing(false);
    }
  }

  return (
    <form className="upload-card" onSubmit={handleSubmit}>
      <label className="upload-picker" htmlFor="document-files"><span className="upload-mark" aria-hidden="true">＋</span><span><strong>Choose documents</strong><small>PDF, DOCX, JSON, or TXT</small></span><input id="document-files" type="file" accept={acceptedTypes} multiple onChange={chooseFiles} disabled={isIndexing} /></label>
      {files.length > 0 && <ul className="selected-files">{files.map((file) => <li key={`${file.name}-${file.size}`}>{file.name}<span>{(file.size / 1024).toFixed(0)} KB</span></li>)}</ul>}
      <div className="upload-actions"><p>Uploading a batch replaces the current index.</p><button className="button button-dark" type="submit" disabled={!files.length || isIndexing}>{isIndexing ? "Indexing…" : "Upload and index"}<span aria-hidden="true">↗</span></button></div>
      {status && <p className="upload-status" role="status" aria-live="polite">{status}</p>}
      {error && <p className="assistant-error" role="alert">{error}</p>}
    </form>
  );
}
