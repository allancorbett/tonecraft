# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Next.js 16 (App Router) application that generates text with customisable tone parameters using OpenAI or Anthropic APIs. Users adjust 8 tone sliders (friendly, formal, fantastical, mysterious, enthusiastic, serious, whimsical, dramatic) to shape the AI's output style.

## Development Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build production bundle
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

### State Management Pattern

All application state lives in `src/app/page.tsx` (no Redux/Zustand). State is persisted to localStorage using `useEffect` hooks that trigger on every change. The app auto-loads state on mount and auto-opens the settings dialog if no API key is configured.

Key state:
- `toneParams` - Object with 8 tone values (0-100)
- `inputText` - User's base prompt
- `generatedText` - AI output
- `apiProvider` - "openai" or "claude"
- `apiKey` - Stored in browser localStorage

### API Routes Architecture

**`/api/validate-key` (POST)**
- Validates API keys by making actual API calls
- OpenAI: Tests against `/v1/models` endpoint
- Claude: Sends minimal message to `/v1/messages` with Haiku model
- Called on blur of API key input field

**`/api/generate` (POST)**
- Receives tone parameters, input text, API key, and provider
- Constructs prompt with tone specifications
- Routes to appropriate AI provider (GPT-4 or Claude Haiku 4.5)
- Returns generated text

### Component Data Flow

Props-down, events-up pattern with shallow component tree:

```
page.tsx (owns all state)
├── SettingsDialog (API configuration)
├── ToneSliders (8 range inputs)
├── ToneRadar (SVG radar chart)
└── GeneratedOutput (display results)
```

**Two-way binding**: Both `ToneSliders` and `ToneRadar` update the same state through `onSliderChange` callbacks. The radar chart supports drag-to-adjust with mouse and touch events, calculating radial distance from center to determine tone values.

### Tone Color System

`src/app/lib/toneColors.ts` is the single source of truth for:
- `toneOrder` array - Defines the consistent display order for all components
- `toneColors` object - OKLCH color values for each tone

Both sliders and radar chart must use `toneOrder` (not `Object.keys()`) to maintain consistent ordering.

### CSS Variable System

`src/app/globals.css` defines a comprehensive design system using CSS variables:
- Spacing: `--space-xs` through `--space-xxl` (based on `--unit: 1rem`)
- Typography: `--font-size-sm` through `--font-size-xl`
- Colors: OKLCH color space for perceptual uniformity
- Radius: `--radius-sm` through `--radius-xl`

**Important**: Variable names cannot contain decimals (use semantic names like `--space-sm` instead of `--space-0.5`).

### Dialog Pattern

`SettingsDialog.tsx` uses the native HTML `<dialog>` element with React:
- `useRef` + `showModal()` / `close()` for imperative control
- `useEffect` syncs React state (`isOpen`) with dialog open state
- `onClose` handler ensures Escape key updates React state
- Click-outside-to-close implemented via `onClick` on dialog element

## Key Technical Details

### TypeScript Path Alias
`@/*` maps to `./src/*` (configured in tsconfig.json)

### Font Loading
Three Google Fonts loaded in `src/app/layout.tsx`:
- Funnel Display (headings)
- Funnel Sans (body)
- Courier Prime (monospace)

### API Key Security
API keys are stored in browser localStorage and sent from client to server on each request. This is **not production-ready** - in production, keys should be stored server-side with user authentication.

### Provider-Specific Models
- OpenAI: `gpt-4` with temperature 0.7
- Claude: `claude-haiku-4-5-20251001` with max_tokens 2048

## Common Patterns

### Adding a New Tone Parameter
1. Add to `ToneParameters` type in `src/app/types/index.ts`
2. Add to `toneOrder` array in `src/app/lib/toneColors.ts`
3. Add color to `toneColors` object in same file
4. Update initial state in `page.tsx`
5. Components will automatically pick up the new tone

### Modifying Prompt Structure
The prompt is constructed in `/api/generate/route.ts`. It follows this format:
```
Generate text with the following tone parameters:
[tone]: [value]%, ...

Task: [user's input text]

Please write a response that matches these tone specifications.
```

### Styling Conventions
- CSS Modules for all component styles
- PascalCase for component files (`ToneRadar.tsx`)
- Matching module files (`ToneRadar.module.css`)
- Use CSS variables from globals.css
- 2-space indentation (Prettier configured)
