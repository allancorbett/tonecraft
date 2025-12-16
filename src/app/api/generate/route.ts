import { RequestBody, ToneParameters } from "@/app/types";
import { NextRequest, NextResponse } from "next/server";

function buildTonePrompt(
  toneParams: ToneParameters,
  inputText: string
): string {
  const toneDescriptions = Object.entries(toneParams)
    .map(([key, value]) => `${key}: ${value}%`)
    .join(", ");

  return `Generate text with the following tone parameters: ${toneDescriptions}.

Task: ${inputText}

Please write a response that matches these tone specifications as closely as possible.`;
}

async function generateWithOpenAI(
  prompt: string,
  apiKey: string
): Promise<string> {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error?.message || `OpenAI API error: ${response.statusText}`
    );
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

async function generateWithClaude(
  prompt: string,
  apiKey: string
): Promise<string> {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error?.message || `Claude API error: ${response.statusText}`
    );
  }

  const data = await response.json();
  return data.content[0].text;
}

export async function POST(request: NextRequest) {
  try {
    const body: RequestBody = await request.json();
    const { toneParams, inputText, apiKey, apiProvider } = body;

    if (!inputText) {
      return NextResponse.json(
        { error: "Input text is required" },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key is required" },
        { status: 400 }
      );
    }

    const prompt = buildTonePrompt(toneParams, inputText);

    let generatedText: string;

    if (apiProvider === "openai") {
      generatedText = await generateWithOpenAI(prompt, apiKey);
    } else if (apiProvider === "claude") {
      generatedText = await generateWithClaude(prompt, apiKey);
    } else {
      return NextResponse.json(
        { error: "Invalid API provider" },
        { status: 400 }
      );
    }

    return NextResponse.json({ text: generatedText });
  } catch (error) {
    console.error("Error generating text:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to generate text",
      },
      { status: 500 }
    );
  }
}
