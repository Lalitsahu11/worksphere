
"use client";

import { useState } from "react";
import { sendAIMessage } from "@/lib/api";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm WorkSphere Assistant. Ask me about projects, tasks, teams, or deadlines.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSend() {
    const message = input.trim();
    const token = sessionStorage.getItem("worksphere_token");

    if (!message || loading) return;

    if (!token) {
      setError("Please log in again to use the assistant.");
      return;
    }

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message },
    ]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const data = await sendAIMessage(token, message);
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.reply || "No response received.",
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-6 my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            WorkSphere Assistant
          </h2>
          <p className="text-xs text-amber-600">
            Development mode · Sample responses
          </p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
          Online
        </span>
      </div>

      <div
        className="mb-4 max-h-72 min-h-40 space-y-3 overflow-y-auto rounded-lg bg-slate-50 p-4"
        aria-live="polite"
      >
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[85%] rounded-lg px-4 py-3 text-sm ${
              message.role === "user"
                ? "ml-auto bg-blue-600 text-white"
                : "bg-white text-slate-700 shadow-sm"
            }`}
          >
            {message.content}
          </div>
        ))}

        {loading && (
          <p className="text-sm text-slate-500" role="status">
            Assistant is thinking...
          </p>
        )}
      </div>

      {error && (
        <p className="mb-3 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          void handleSend();
        }}
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about projects, tasks, or deadlines..."
          aria-label="Message WorkSphere Assistant"
          maxLength={4000}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
    </section>
  );
}
