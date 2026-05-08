import { Bot, Loader2, MessageCircle, Send, Trash2, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { askDashboardAssistant } from "../services/aiService.js";
import { formatDateTime } from "../utils/date.js";

const CHAT_STORAGE_KEY = "iss-dashboard-chat-v1";

function buildDashboardData({ articles, astronauts, position, positionCount, trajectory }) {
  return {
    iss: position
      ? {
          latitude: Number(position.latitude.toFixed(4)),
          longitude: Number(position.longitude.toFixed(4)),
          speedKmh: Math.round(position.speed),
          nearestLocation: position.nearestLocation,
          trackedPositionCount: positionCount,
          visibility: position.visibility,
          lastUpdated: formatDateTime(position.timestamp),
        }
      : null,
    astronauts: {
      total: astronauts.length,
      names: astronauts.map((person) => `${person.name} (${person.craft})`),
    },
    trajectory: trajectory.slice(-15).map((point) => ({
      latitude: Number(point.latitude.toFixed(4)),
      longitude: Number(point.longitude.toFixed(4)),
      time: formatDateTime(point.timestamp),
    })),
    newsArticles: articles.slice(0, 20).map((article) => ({
      title: article.title,
      source: article.source,
      author: article.author,
      date: article.publishedAt,
      category: article.category,
      description: article.description,
    })),
  };
}

export default function Chatbot({ articles, astronauts, position, positionCount, trajectory }) {
  const messagesEndRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useLocalStorage(CHAT_STORAGE_KEY, [
    {
      id: "welcome",
      role: "assistant",
      content: "Ask me about the ISS, astronauts, or the current news shown on this dashboard.",
    },
  ]);

  const dashboardData = useMemo(
    () => buildDashboardData({ articles, astronauts, position, positionCount, trajectory }),
    [articles, astronauts, position, positionCount, trajectory],
  );

  function appendMessages(nextMessages) {
    setMessages((currentMessages) => [...currentMessages, ...nextMessages].slice(-30));
    window.setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  async function handleSend(event) {
    event.preventDefault();
    const question = input.trim();

    if (!question || isTyping) {
      return;
    }

    setInput("");
    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
    };

    appendMessages([userMessage]);
    setIsTyping(true);

    try {
      const answer = await askDashboardAssistant({
        question,
        dashboardData,
        apiToken: import.meta.env.VITE_AI_TOKEN,
      });

      appendMessages([
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: answer,
        },
      ]);
    } catch (error) {
      appendMessages([
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: error.message || "The AI assistant could not answer right now.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  }

  function clearChat() {
    setMessages([]);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[900]">
      {isOpen ? (
        <section className="flex h-[min(620px,calc(100vh-2.5rem))] w-[calc(100vw-2.5rem)] max-w-md flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950">
          <header className="flex items-center justify-between gap-3 border-b border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-cyan-100 p-2 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-200">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-semibold text-slate-950 dark:text-white">Dashboard AI</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Grounded in current data</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={clearChat}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400 dark:hover:bg-slate-900"
                aria-label="Clear chat"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-cyan-400 dark:hover:bg-slate-900 dark:hover:text-white"
                aria-label="Close chatbot"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 custom-scrollbar">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[84%] rounded-lg px-3 py-2 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-cyan-700 text-white"
                      : "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-100"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {isTyping ? (
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Typing
              </div>
            ) : null}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="border-t border-slate-200 p-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <label className="sr-only" htmlFor="chat-input">
                Ask the dashboard AI
              </label>
              <input
                id="chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about ISS, astronauts, or news"
                className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <button
                type="submit"
                disabled={isTyping || !input.trim()}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-700 text-white transition hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-cyan-700 text-white shadow-2xl transition hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:focus:ring-cyan-900"
          aria-label="Open dashboard AI chatbot"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
