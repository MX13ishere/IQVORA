
import "./AquaChat.css";
import { useState, type FormEvent } from "react";
import { supabase } from "../../lib/supabase";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type AquaChatProps = {
  className?: string;
  subject?: string;
  compact?: boolean;
};

function AquaBot({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`aqua-bot ${large ? "aqua-bot-large" : ""}`}
      aria-label="AQUA robot mascot"
      role="img"
    >
      <div className="aqua-bot-antenna">
        <span />
      </div>
      <div className="aqua-bot-head">
        <div className="aqua-bot-ear aqua-bot-ear-left" />
        <div className="aqua-bot-ear aqua-bot-ear-right" />
        <div className="aqua-bot-face">
          <span className="aqua-bot-eye" />
          <span className="aqua-bot-eye" />
        </div>
        <div className="aqua-bot-mouth" />
      </div>
      <div className="aqua-bot-body">
        <span className="aqua-bot-core" />
      </div>
    </div>
  );
}

export default function AquaChat({
  className = "Class 10",
  subject = "General",
  compact = false,
}: AquaChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: question },
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        throw new Error(
          "Could not check your login session. Please sign in again.",
        );
      }

      if (!session?.access_token) {
        throw new Error("You are not signed in. Please sign in again.");
      }

      const { data, error: functionError } =
        await supabase.functions.invoke("aqua-chat", {
          body: {
            message: question,
            className,
            subject,
            history: messages.slice(-10),
          },
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });

      if (functionError) {
        console.error("AQUA function error:", functionError);
        throw new Error(
          "AQUA couldn't process your request. Check the browser console or Supabase function logs for details.",
        );
      }

      if (!data?.answer) {
        throw new Error(data?.error || "AQUA couldn't respond.");
      }

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.answer },
      ]);
    } catch (err) {
      console.error("AQUA error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to AQUA. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={`aqua-chat ${compact ? "aqua-compact" : ""}`}>
      <header className="aqua-header">
        <AquaBot />

        <div className="aqua-brand">
          <h2>AQUA</h2>
          <span>Your AI Study Companion</span>
        </div>

        <div className="aqua-status">
          <span className="aqua-status-dot" />
          Online
        </div>
      </header>

      <div className="aqua-messages">
        {messages.length === 0 && (
          <div className="aqua-welcome">
            <AquaBot large />

            <div className="aqua-welcome-tag">
              YOUR PERSONAL AI STUDY BUDDY
            </div>

            <h2>Hey! I'm AQUA.</h2>

            <p>
              Ready to make learning easier? Ask me anything about
              CBSE Classes 9–12, explore concepts or prepare for exams.
            </p>

            <div className="aqua-suggestions">
              {[
                "Explain a difficult concept",
                "Make revision notes",
                "Give me a practice quiz",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setInput(suggestion)}
                >
                  <span>{suggestion}</span>
                  <span className="aqua-suggestion-arrow">↗</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`aqua-message ${
              message.role === "user"
                ? "aqua-user"
                : "aqua-assistant"
            }`}
          >
            {message.role === "assistant" && (
              <div className="aqua-message-avatar">
                <AquaBot />
              </div>
            )}

            <div className="aqua-message-content">
              <span className="aqua-message-label">
                {message.role === "user" ? "YOU" : "AQUA"}
              </span>
              <p>{message.content}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="aqua-message aqua-assistant">
            <div className="aqua-message-avatar">
              <AquaBot />
            </div>

            <div className="aqua-message-content">
              <span className="aqua-message-label">AQUA</span>
              <div className="aqua-typing" aria-label="AQUA is thinking">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="aqua-error">
            <span>!</span>
            <p>{error}</p>
          </div>
        )}
      </div>

      <form className="aqua-input-area" onSubmit={sendMessage}>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask AQUA anything..."
          maxLength={4000}
          disabled={loading}
          aria-label="Message AQUA"
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message"
        >
          {loading ? "..." : "Send ↗"}
        </button>
      </form>

      <footer className="aqua-footer">
        <span>✦</span> Built for learning. Powered by curiosity.
      </footer>
    </section>
  );
}
