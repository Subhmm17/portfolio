"use client"

import { useState } from "react"
import { useChat } from "@ai-sdk/react"
import { BotIcon, MessageCircleIcon, SendIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const SUGGESTIONS = [
  "What’s your strongest SRE experience?",
  "Tell me about your GitOps work",
  "What’s your PCI DSS experience?",
  "How can I contact you?",
]

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const { messages, sendMessage, status, error } = useChat()

  const isBusy = status === "submitted" || status === "streaming"

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const text = input.trim()
    if (!text || isBusy) return
    setInput("")
    await sendMessage({ text })
  }

  async function onSuggestion(text: string) {
    if (isBusy) return
    await sendMessage({ text })
  }

  return (
    <>
      {open && (
        <div className="fixed right-4 bottom-20 z-[60] flex h-[min(32rem,calc(100vh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden border border-line bg-background/95 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center border border-brand/30 bg-brand/10 text-brand">
                <BotIcon className="size-4" />
              </span>
              <div>
                <p className="text-sm font-medium">Ask about Shubham</p>
                <p className="text-xs text-muted-foreground">
                  Portfolio assistant
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <XIcon className="size-4" />
            </Button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="border border-line bg-surface px-3 py-2 text-sm text-muted-foreground">
                  Hi! I can answer questions about Shubham&apos;s experience,
                  projects, skills, and certifications.
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void onSuggestion(s)}
                      className="border border-line px-2 py-1 text-left text-xs text-muted-foreground transition-colors hover:border-brand/30 hover:text-brand"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => {
                const text = message.parts
                  .filter((part) => part.type === "text")
                  .map((part) => part.text)
                  .join("")
                if (!text) return null
                const isUser = message.role === "user"
                return (
                  <div
                    key={message.id}
                    className={cn(
                      "flex",
                      isUser ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[88%] whitespace-pre-wrap px-3 py-2 text-sm",
                        isUser
                          ? "bg-brand text-brand-foreground"
                          : "border border-line bg-surface text-foreground"
                      )}
                    >
                      {text}
                    </div>
                  </div>
                )
              })
            )}
            {isBusy && (
              <div className="flex justify-start">
                <div className="border border-line bg-surface px-3 py-2 text-sm text-muted-foreground">
                  Thinking...
                </div>
              </div>
            )}
            {error && (
              <div className="border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive">
                Something went wrong. Please try again.
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="border-t border-line p-3">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about experience, projects..."
                className="h-9 flex-1 border border-line bg-background px-3 text-sm outline-none focus:border-brand/50"
                aria-label="Chat message"
              />
              <Button
                type="submit"
                size="icon-sm"
                disabled={isBusy || !input.trim()}
                aria-label="Send message"
              >
                <SendIcon className="size-4" />
              </Button>
            </div>
          </form>
        </div>
      )}

      <Button
        className="fixed right-4 bottom-4 z-[60] size-11 rounded-full shadow-lg hover:text-brand"
        variant="eink"
        size="icon"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <XIcon className="size-5" />
        ) : (
          <MessageCircleIcon className="size-5" />
        )}
      </Button>
    </>
  )
}
