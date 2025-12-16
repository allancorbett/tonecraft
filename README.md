# Tone Text Generator

A Next.js application that generates text with customizable tone parameters using OpenAI or Claude AI APIs.

## Features

- 8 adjustable tone sliders: Friendly, Formal, Fantastical, Mysterious, Enthusiastic, Serious, Whimsical, and Dramatic
- Support for both OpenAI (GPT-4) and Claude Sonnet 4.5 APIs
- Easy API key input directly in the UI
- Clean, minimal UI with no styling frameworks
- Real-time text generation based on tone parameters

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Select your AI provider:**
   - Choose either OpenAI (GPT-4) or Claude (Anthropic)

2. **Enter your API key:**
   - For OpenAI: Get your API key from [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - For Claude: Get your API key from [console.anthropic.com](https://console.anthropic.com/)
   - Paste your API key into the password field

3. **Configure your prompt:**
   - Enter or modify the base text prompt (default: "Describe the nation of Scotland")

4. **Adjust tone parameters:**
   - Use the 8 sliders to set tone percentages (0-100%) for:
     - Friendly
     - Formal
     - Fantastical
     - Mysterious
     - Enthusiastic
     - Serious
     - Whimsical
     - Dramatic

5. **Generate text:**
   - Click "Generate Text" to create text matching your tone specifications
   - The generated text will appear below the button

## How It Works

The app sends your tone parameters and base text to the LLM API with a prompt like:

```
Generate text with the following tone parameters: friendly: 20%, formal: 80%, fantastical: 50%, mysterious: 30%, enthusiastic: 60%, serious: 40%, whimsical: 70%, dramatic: 90%

Task: Describe the nation of Scotland

Please write a response that matches these tone specifications as closely as possible.
```

The AI then generates text that attempts to match the specified tone percentages.

## Security Note

Your API key is sent directly to the AI provider's API and is not stored anywhere. Each request includes your API key in the headers. For production use, consider implementing server-side API key storage.

## Technology Stack

- Next.js 16 (App Router)
- TypeScript
- React
- Vanilla CSS (no Tailwind or other frameworks)
- OpenAI GPT-4 API or Anthropic Claude Sonnet 4.5 API
