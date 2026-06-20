"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Search, Send, Sparkles, X } from "lucide-react";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

const seededMessages: ChatMessage[] = [
  {
    id: "assistant-1",
    role: "assistant",
    content: "Hi, I’m Musfique’s portfolio assistant. Ask about projects, process, tools, or case studies.",
  },
  {
    id: "assistant-2",
    role: "assistant",
    content: "Try prompts like: “Show me Shopify work”, “What is Musfique known for?”, or “Summarize the design + engineering mix.”",
  },
];

const promptSuggestions = [
  "What kind of projects do you build?",
  "Show me brand and motion work",
  "What tools and stacks do you use?",
];

export function ChatbotEntry() {
  const idRef = useRef(0);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(seededMessages);

  const hasMessages = useMemo(() => messages.length > 0, [messages.length]);

  function nextId(prefix: ChatMessage["role"]) {
    idRef.current += 1;
    return `${prefix}-${idRef.current}`;
  }

  function openWithPrompt(prompt?: string) {
    const nextPrompt = prompt ?? input;
    setQuery(nextPrompt);
    setInput(nextPrompt);
    setIsOpen(true);
  }

  function buildReply(userText: string) {
    const normalized = userText.toLowerCase();

    if (normalized.includes("shopify")) {
      return "The Shopify experience work focuses on frontend implementation, ecommerce UX, theme polish, and performance-aware decision making.";
    }

    if (normalized.includes("brand") || normalized.includes("motion")) {
      return "Brand and motion work sits at the intersection of visual systems, storytelling, animation pacing, and digital presentation.";
    }

    if (normalized.includes("tools") || normalized.includes("stack")) {
      return "The current stack includes Next.js, GSAP, Framer Motion, Three.js, MDX docs, and a design-led front-end workflow.";
    }

    return "Musfique’s portfolio blends software engineering, digital experience design, motion thinking, and systems-minded execution. We can next connect this assistant to real project data if you want richer answers.";
  }

  function submitMessage(nextValue?: string) {
    const value = (nextValue ?? input).trim();

    if (!value || isThinking) {
      return;
    }

    const userMessage: ChatMessage = {
      id: nextId("user"),
      role: "user",
      content: value,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setQuery(value);
    setIsThinking(true);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: nextId("assistant"),
          role: "assistant",
          content: buildReply(value),
        },
      ]);
      setIsThinking(false);
    }, 900);
  }

  return (
    <>
      <motion.div
        animate={{
          boxShadow: [
            "0 0 0 rgba(168,218,220,0)",
            "0 0 28px rgba(168,218,220,0.16)",
            "0 0 0 rgba(168,218,220,0)",
          ],
        }}
        transition={{ duration: 3.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="border border-border bg-surface/95 backdrop-blur"
      >
        <div className="overflow-hidden border-b border-border bg-black/16">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="flex min-w-max gap-8 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-accent-cyan"
          >
            {[
              "Ask me anything",
              "Projects",
              "Case studies",
              "Stack",
              "Motion",
              "Design systems",
              "Documentation",
              "Ask me anything",
              "Projects",
              "Case studies",
              "Stack",
              "Motion",
              "Design systems",
              "Documentation",
            ].map((item, index) => (
              <span key={`${item}-${index}`} className="whitespace-nowrap">
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        <button
          type="button"
          onClick={() => openWithPrompt()}
          className="flex w-full items-center gap-3 px-4 py-4 text-left transition-colors duration-300 hover:bg-black/18 md:px-5"
        >
          <span className="flex h-10 w-10 items-center justify-center border border-accent-cyan/30 bg-accent-cyan/8 text-accent-cyan">
            <Search className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-foreground">Ask me anything</span>
            <span className="mt-1 block text-xs uppercase tracking-[0.18em] text-muted">
              Sticky at the top. Tap to open the full conversation.
            </span>
          </span>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-accent-pink sm:block">
            AI Interface
          </span>
        </button>
      </motion.div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] bg-[#1d1d1d]/88 backdrop-blur-xl"
          >
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col bg-[linear-gradient(180deg,#2f2f2f_0%,#262626_100%)]"
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-4 md:px-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan">
                    <Bot className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Portfolio Assistant</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted">
                      Fast test interface
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-10 w-10 items-center justify-center border border-border text-muted transition-colors hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="border-b border-border px-4 py-4 md:px-6">
                <button
                  type="button"
                  onClick={() => openWithPrompt(query)}
                  className="flex w-full items-center gap-3 border border-border bg-black/18 px-4 py-4 text-left"
                >
                  <Search className="h-4 w-4 text-accent-cyan" />
                  <span className="truncate text-sm text-muted">
                    {query || "Ask me anything about projects, process, or tools"}
                  </span>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5 md:px-6">
                <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
                  {!hasMessages ? null : messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className={`max-w-[88%] border px-4 py-4 md:max-w-[72%] ${
                        message.role === "assistant"
                          ? "border-border bg-surface text-foreground"
                          : "ml-auto border-button/50 bg-button/12 text-foreground"
                      }`}
                    >
                      <p className="text-sm leading-7">{message.content}</p>
                    </motion.div>
                  ))}

                  {isThinking ? (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="max-w-[72%] border border-border bg-surface px-4 py-4"
                    >
                      <div className="flex items-center gap-3">
                        <Sparkles className="h-4 w-4 text-accent-cyan" />
                        <div className="flex gap-2">
                          {[0, 1, 2].map((index) => (
                            <motion.span
                              key={index}
                              animate={{ y: [0, -6, 0], opacity: [0.35, 1, 0.35] }}
                              transition={{
                                duration: 0.9,
                                repeat: Number.POSITIVE_INFINITY,
                                delay: index * 0.12,
                                ease: "easeInOut",
                              }}
                              className="h-2 w-2 bg-accent-cyan"
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </div>
              </div>

              <div className="border-t border-border px-4 py-4 md:px-6">
                <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {promptSuggestions.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => {
                          setIsOpen(true);
                          submitMessage(prompt);
                        }}
                        className="border border-border px-3 py-2 text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-end gap-3">
                    <div className="min-h-[56px] flex-1 border border-border bg-black/16">
                      <textarea
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        onFocus={() => setIsOpen(true)}
                        rows={1}
                        placeholder="Ask about projects, experience, design systems, or tools..."
                        className="min-h-[56px] w-full resize-none bg-transparent px-4 py-4 text-sm text-foreground outline-none placeholder:text-muted"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => submitMessage()}
                      className="flex h-14 w-14 items-center justify-center border border-button bg-button text-[#1d1d1d]"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
