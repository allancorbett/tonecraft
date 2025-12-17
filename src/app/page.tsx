"use client";

import { HistoryItem, ToneParameters } from "@/app/types";
import { useState } from "react";
import Button from "./components/Button";
import GeneratedOutput from "./components/GeneratedOutput";
import HistoryPanel from "./components/HistoryPanel";
import SettingsDialog from "./components/SettingsDialog";
import ToneRadar from "./components/ToneRadar";
import ToneSliders from "./components/ToneSliders";
import { useLocalStorage } from "./hooks/useLocalStorage";
import styles from "./page.module.css";

export default function Home() {
  const [toneParams, setToneParams] = useLocalStorage<ToneParameters>(
    "toneParams",
    {
      friendly: 50,
      formal: 50,
      fantastical: 50,
      mysterious: 50,
      enthusiastic: 50,
      serious: 50,
      whimsical: 50,
      dramatic: 50,
    }
  );

  const [generatedText, setGeneratedText] = useLocalStorage(
    "generatedText",
    ""
  );
  const [apiProvider, setApiProvider] = useLocalStorage<"openai" | "claude">(
    "apiProvider",
    "openai"
  );
  const [apiKey, setApiKey] = useLocalStorage("apiKey", "");
  const [history, setHistory] = useLocalStorage<HistoryItem[]>("history", []);

  const [inputText, setInputText] = useState("Describe the nation of Scotland");
  const [isLoading, setIsLoading] = useState(false);
  const [apiKeyError, setApiKeyError] = useState("");
  const [isValidatingKey, setIsValidatingKey] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const validateApiKey = (
    key: string,
    provider: "openai" | "claude"
  ): string => {
    if (!key.trim()) {
      return "";
    }

    if (provider === "openai") {
      if (!key.startsWith("sk-")) {
        return "OpenAI API keys should start with 'sk-'";
      }
    } else if (provider === "claude") {
      if (!key.startsWith("sk-ant-")) {
        return "Anthropic API keys should start with 'sk-ant-'";
      }
    }

    return "";
  };

  const handleApiKeyChange = (key: string) => {
    setApiKey(key);
    const error = validateApiKey(key, apiProvider);
    setApiKeyError(error);
  };

  const handleProviderChange = (provider: "openai" | "claude") => {
    setApiProvider(provider);
    setApiKey("");
    setApiKeyError("");
  };

  const handleApiKeyBlur = async () => {
    if (!apiKey.trim()) {
      setApiKeyError("");
      return;
    }

    // First check format
    const formatError = validateApiKey(apiKey, apiProvider);
    if (formatError) {
      setApiKeyError(formatError);
      return;
    }

    // Then validate with actual API call
    setIsValidatingKey(true);
    setApiKeyError("");

    try {
      const response = await fetch("/api/validate-key", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          apiKey,
          apiProvider,
        }),
      });

      const data = await response.json();

      if (!data.valid) {
        setApiKeyError(data.error || "Invalid API key");
      } else {
        // Close the settings dialog on successful validation
        setIsSettingsOpen(false);
      }
    } catch (error) {
      console.error("Error validating API key:", error);
      setApiKeyError("Failed to validate API key");
    } finally {
      setIsValidatingKey(false);
    }
  };

  const handleSliderChange = (key: keyof ToneParameters, value: number) => {
    setToneParams((prev) => ({ ...prev, [key]: value }));
  };

  const handleLoadHistoryItem = (item: HistoryItem) => {
    setInputText(item.inputText);
    setToneParams(item.toneParams);
    setGeneratedText(item.generatedText);
    setIsHistoryOpen(false);
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleGenerate = async () => {
    if (!apiKey.trim()) {
      setIsSettingsOpen(true);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          toneParams,
          inputText,
          apiKey,
          apiProvider,
        }),
      });

      const data = await response.json();
      if (data.text) {
        setGeneratedText(data.text);

        // Save to history
        const historyItem: HistoryItem = {
          id: `${Date.now()}-${Math.random().toString(36).substring(7)}`,
          timestamp: Date.now(),
          inputText,
          toneParams: { ...toneParams },
          apiProvider,
          generatedText: data.text,
        };

        setHistory((prev) => [historyItem, ...prev]);
      } else if (data.error) {
        setGeneratedText(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error("Error generating text:", error);
      setGeneratedText("Error generating text. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.title}>
          <h1>Tonecraft</h1>
          <span className={styles.tag}>Fine-tune how your writing sounds</span>
        </span>
        <SettingsDialog
          apiProvider={apiProvider}
          apiKey={apiKey}
          apiKeyError={apiKeyError}
          isValidatingKey={isValidatingKey}
          isOpen={isSettingsOpen}
          onOpenChange={setIsSettingsOpen}
          onProviderChange={handleProviderChange}
          onApiKeyChange={handleApiKeyChange}
          onApiKeyBlur={handleApiKeyBlur}
        />
      </header>
      <main className={`${styles.main} ${generatedText ? "has-output" : null}`}>
        <section className={styles.form}>
          <div className={styles.prompt}>
            <label htmlFor="inputText">Enter the text to be fine-tuned</label>
            <textarea
              id="inputText"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={3}
            />
          </div>

          <div className={styles.sliders}>
            <h3>Tonal Adjustments</h3>
            <ToneSliders
              toneParams={toneParams}
              onSliderChange={handleSliderChange}
            />
            <ToneRadar
              toneParams={toneParams}
              onSliderChange={handleSliderChange}
            />
          </div>

          <Button
            className={styles.button}
            variant="primary"
            onClick={handleGenerate}
            disabled={isLoading}
          >
            {isLoading ? "Generating..." : "Craft text"}
          </Button>
        </section>

        {generatedText && (
          <div className={styles.output}>
            {isLoading ? (
              <p>Generating...</p>
            ) : (
              <GeneratedOutput generatedText={generatedText} />
            )}
            <HistoryPanel
              history={history}
              isOpen={isHistoryOpen}
              onOpenChange={setIsHistoryOpen}
              onLoadItem={handleLoadHistoryItem}
              onDeleteItem={handleDeleteHistoryItem}
            />
          </div>
        )}
      </main>
    </div>
  );
}
