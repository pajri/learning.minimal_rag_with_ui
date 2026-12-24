import { Workspace } from "./components/workspace";

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header" id="top">
        <a className="wordmark" href="#top"><span className="wordmark-mark">R</span><span>RAG workspace</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#workspace">Documents</a><a href="#workspace">Chat</a>
        </nav>
        <a className="header-link" href="#workspace">Open workspace <span aria-hidden="true">↘</span></a>
      </header>
      <div id="main-content">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />YOUR DOCUMENTS, ONE FOCUSED CHAT</p>
            <h1 id="hero-title">Bring your files. Find the useful answers.</h1>
            <p className="hero-intro">Upload documents about any topic, index them, then ask questions grounded in the material you provided.</p>
          <div className="hero-actions"><a className="button button-dark" href="#workspace">Open workspace <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-core"><span>RAG</span></div><span className="orbit-label orbit-label-top">INDEX</span><span className="orbit-label orbit-label-bottom">RETRIEVE · ANSWER</span><span className="orbit-index">PDF · DOCX · JSON · TXT</span></div>
          <div className="hero-footnote"><span>One local document corpus</span><a href="#workspace">Upload and index <span aria-hidden="true">↓</span></a></div>
        </section>
        <div id="workspace"><Workspace /></div>
        <footer className="site-footer section-wrap" id="contact"><div><p className="section-kicker"><span>03</span> / Keep exploring</p><h2>Ask a question. Follow the sources.</h2><p className="footer-copy">Answers are generated from the documents currently indexed in this workspace.</p></div><a className="footer-top" href="#top">Back to top <span aria-hidden="true">↑</span></a><div className="footer-bottom"><span>RAG workspace</span><span>FastAPI · ChromaDB · Next.js</span></div></footer>
      </div>
    </main>
  );
}
