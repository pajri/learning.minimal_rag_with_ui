"use client";

import { type FormEvent, useState } from "react";
import { parseAskResponse } from "../../lib/ask-response.mjs";

type Source = {
  pageContent: string;
  metadata: Record<string, unknown>;
};

type Answer = {
  question: string;
  answer: string;
  sources: Source[];
};

const apiBaseUrl = (process.env.NEXT_PUBLIC_RAG_API_URL ?? "http://localhost:8000").replace(/\/$/, "");

export function AssistantPanel() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || isLoading) return;

    setIsLoading(true);
    setError("");
    setAnswer(null);

    try {
      const response = await fetch(`${apiBaseUrl}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmedQuestion }),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        throw new Error("The API returned a response that could not be read.");
      }

      if (!response.ok) {
        const message =
          payload && typeof payload === "object" && "error" in payload && typeof payload.error === "string"
            ? payload.error
            : `The request failed (HTTP ${response.status}).`;
        throw new Error(message);
      }

      setAnswer(parseAskResponse(payload));
      setQuestion("");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The assistant could not be reached. Try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="assistant-section" id="assistant" aria-labelledby="assistant-title">
      <div className="section-wrap assistant-wrap">
        <div className="assistant-heading">
          <div>
            <p className="section-kicker"><span>02</span> / Ask your documents</p>
            <h2 id="assistant-title">A little more context, on demand.</h2>
          </div>
          <p className="assistant-note">Ask about the material you indexed. Answers include source passages when available.</p>
        </div>

        <div className="assistant-card">
          <div className="assistant-card-top">
            <span className="assistant-indicator"><span /> Document assistant</span>
            <span className="assistant-model-note">RAG · SOURCE-GROUNDED</span>
          </div>

          <form className="assistant-form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="document-question">Your question</label>
            <textarea
              id="document-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask a question about your indexed documents…"
              rows={2}
              maxLength={1000}
              disabled={isLoading}
            />
            <div className="assistant-form-bottom">
              <span>Answers use the current index. Questions are limited to 1,000 characters.</span>
              <button className="button button-dark" type="submit" disabled={isLoading || !question.trim()}>
                {isLoading ? "Thinking…" : "Ask question"} <span aria-hidden="true">↗</span>
              </button>
            </div>
          </form>

          <div className="assistant-result" aria-live="polite" aria-busy={isLoading}>
            {isLoading && <p className="assistant-loading">Searching your documents…</p>}
            {error && <p className="assistant-error" role="alert">{error}</p>}
            {answer && (
              <article className="answer-card">
                <p className="answer-question">{answer.question || "Your question"}</p>
                <p className="answer-text">{answer.answer}</p>
                {answer.sources.length > 0 && (
                  <details className="source-details">
                    <summary>View {answer.sources.length} source{answer.sources.length === 1 ? "" : "s"}</summary>
                    <ol>
                      {answer.sources.map((source, index) => (
                        <li key={`${index}-${source.pageContent.slice(0, 24)}`}>{source.pageContent}</li>
                      ))}
                    </ol>
                  </details>
                )}
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
