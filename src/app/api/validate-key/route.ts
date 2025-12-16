import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { apiKey, apiProvider } = await request.json();

    if (!apiKey || !apiProvider) {
      return NextResponse.json(
        { error: "Missing API key or provider" },
        { status: 400 }
      );
    }

    if (apiProvider === "openai") {
      // Test OpenAI API key by listing models
      const response = await fetch("https://api.openai.com/v1/models", {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });

      if (!response.ok) {
        const error = await response.json();
        return NextResponse.json(
          { valid: false, error: error.error?.message || "Invalid API key" },
          { status: 200 }
        );
      }

      return NextResponse.json({ valid: true });
    } else if (apiProvider === "claude") {
      // Test Anthropic API key with a minimal message
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 1,
          messages: [{ role: "user", content: "test" }],
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        return NextResponse.json(
          {
            valid: false,
            error: error.error?.message || "Invalid API key",
          },
          { status: 200 }
        );
      }

      return NextResponse.json({ valid: true });
    }

    return NextResponse.json(
      { error: "Invalid provider" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error validating API key:", error);
    return NextResponse.json(
      { error: "Failed to validate API key" },
      { status: 500 }
    );
  }
}
