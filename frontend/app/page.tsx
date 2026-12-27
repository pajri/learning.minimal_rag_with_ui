import { Workspace } from "./components/workspace";

export default function Home() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#main-content" aria-label="RAG workspace home">
          <span className="wordmark-mark" aria-hidden="true">R</span>
          <span>RAG workspace</span>
        </a>
        <span className="header-status"><span aria-hidden="true" /> Local document chat</span>
      </header>

      <main className="app-main" id="main-content">
        <Workspace />
      </main>

      <footer className="site-footer">
        <span>One document collection</span>
        <span>New uploads replace the current index</span>
      </footer>
    </div>
  );
}
