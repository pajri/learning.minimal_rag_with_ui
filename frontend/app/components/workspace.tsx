"use client";

import { useState } from "react";
import { AssistantPanel } from "./assistant-panel";
import { UploadPanel } from "./upload-panel";

export function Workspace() {
  const [view, setView] = useState<"chat" | "upload">("chat");
  return (
    <section className="workspace section-wrap" aria-label="RAG workspace">
      <nav className="workspace-rail" aria-label="Workspace views">
        <button type="button" className={view === "chat" ? "active" : ""} onClick={() => setView("chat")} aria-current={view === "chat" ? "page" : undefined}>Chat</button>
        <button type="button" className={view === "upload" ? "active" : ""} onClick={() => setView("upload")} aria-current={view === "upload" ? "page" : undefined}>Upload context</button>
      </nav>
      <div className="workspace-content" key={view}>
        {view === "chat" ? <AssistantPanel /> : <section className="upload-view" aria-labelledby="upload-title"><p className="section-kicker"><span>02</span> / Knowledge base</p><h2 id="upload-title">Upload context</h2><p className="upload-intro">Add documents about any topic, then switch to Chat to ask about them.</p><UploadPanel /></section>}
      </div>
    </section>
  );
}
