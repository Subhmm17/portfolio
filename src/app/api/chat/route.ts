import { google } from "@ai-sdk/google"
import { convertToModelMessages, streamText, type UIMessage } from "ai"

import { PORTFOLIO_KNOWLEDGE } from "@/features/chat/data/knowledge"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages } = (await req.json()) as { messages: UIMessage[] }

  const result = streamText({
    model: google("gemini-2.5-flash"),
    system: PORTFOLIO_KNOWLEDGE,
    messages: await convertToModelMessages(messages),
  })

  return result.toUIMessageStreamResponse()
}
