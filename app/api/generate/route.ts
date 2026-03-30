import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { catalog, setLength, audience } = await req.json();

    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are a setlist strategist. Generate optimized setlist with energy mapping (1-10), flow analysis, tempo/key transitions, and encore suggestion.",
        },
        {
          role: "user",
          content: `Song Catalog:\n${catalog}\n\nSet Length: ${setLength}\nAudience Type: ${audience}`,
        },
      ],
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 });
  }
}
