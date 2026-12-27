"use client";

import { useState } from "react";
import { AssistantPanel } from "./assistant-panel";
import { UploadPanel } from "./upload-panel";

export function Workspace() {
  const [view, setView] = useState<"chat" | "upload">("chat");

  return (
    <section className="workspace" aria-label="Document workspace">
      <nav className="workspace-tabs" aria-label="Workspace views">
        <button
          id="chat-tab"
          type="button"
          aria-pressed={view === "chat"}
          aria-controls="workspace-panel"
          className={view === "chat" ? "active" : ""}
          onClick={() => setView("chat")}
        >
          Chat
        </button>
        <button
          id="upload-tab"
          type="button"
          aria-pressed={view === "upload"}
          aria-controls="workspace-panel"
          className={view === "upload" ? "active" : ""}
          onClick={() => setView("upload")}
        >
          Upload
        </button>
      </nav>
      <div
        className="workspace-content"
        id="workspace-panel"
        role="region"
        aria-labelledby={view === "chat" ? "chat-tab" : "upload-tab"}
        key={view}
        tabIndex={0}
      >
        {view === "chat" ? (
          <AssistantPanel />
        ) : (
          <section className="upload-view" aria-labelledby="upload-title">
            <h1 id="upload-title">Upload documents</h1>
            <p className="upload-intro">Add PDF, DOCX, JSON, or TXT files to the current collection.</p>
            <UploadPanel />
          </section>
        )}
      </div>
    </section>
  );
}
