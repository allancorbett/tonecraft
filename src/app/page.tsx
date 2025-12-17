"use client";

import Button from "@/app/components/Button";
import GeneratedOutput from "@/app/components/GeneratedOutput";
import HistoryPanel from "@/app/components/HistoryPanel";
import SettingsDialog from "@/app/components/SettingsDialog";
import TonePresets from "@/app/components/TonePresets";
import ToneRadar from "@/app/components/ToneRadar";
import ToneSliders from "@/app/components/ToneSliders";
import { useApiKeyValidation } from "@/app/hooks/useApiKeyValidation";
import { useLocalStorage } from "@/app/hooks/useLocalStorage";
import { DEFAULT_INPUT, DEFAULT_TONE_PARAMS } from "@/app/lib/constants";
import { generateExampleHistory } from "@/app/lib/exampleData";
import { HistoryItem, ToneParameters } from "@/app/types";
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  // Persisted state
  const [toneParams, setToneParams] = useLocalStorage<ToneParameters>(
    "toneParams",
    DEFAULT_TONE_PARAMS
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

  // Local state
  const [inputText, setInputText] = useState(DEFAULT_INPUT);
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // API key validation hook
  const {
    apiKeyError,
    isValidatingKey,
    validateApiKey: validateApiKeyAsync,
    handleApiKeyChange: handleApiKeyChangeValidation,
    setApiKeyError,
  } = useApiKeyValidation();

  // Event handlers
  const handleApiKeyChange = (key: string) => {
    handleApiKeyChangeValidation(key, apiProvider, setApiKey);
  };

  const handleProviderChange = (provider: "openai" | "claude") => {
    setApiProvider(provider);
    setApiKey("");
    setApiKeyError("");
  };

  const handleApiKeyBlur = async () => {
    const isValid = await validateApiKeyAsync(apiKey, apiProvider);
    if (isValid) {
      setIsSettingsOpen(false);
    }
  };

  const handleSliderChange = (key: keyof ToneParameters, value: number) => {
    setToneParams((prev) => ({ ...prev, [key]: value }));
  };

  const handlePresetSelect = (presetParams: ToneParameters) => {
    setToneParams(presetParams);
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

  const handleLoadExamples = () => {
    const examples = generateExampleHistory();
    const randomExample = examples[Math.floor(Math.random() * examples.length)];
    setHistory(examples);
    setInputText(randomExample.inputText);
    setToneParams(randomExample.toneParams);
    setGeneratedText(randomExample.generatedText);
    setIsHistoryOpen(true);
  };

  const handleClearHistory = () => {
    setGeneratedText("");
    setInputText(DEFAULT_INPUT);
    setToneParams(DEFAULT_TONE_PARAMS);
    setHistory([]);
    setIsHistoryOpen(false);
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
        <div className={styles.headerActions}>
          {history.length > 0 ? (
            <Button variant="danger" onClick={handleClearHistory}>
              Clear History
            </Button>
          ) : (
            <Button variant="secondary" onClick={handleLoadExamples}>
              Load Examples
            </Button>
          )}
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
        </div>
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
            <div className={styles.presets}>
              <TonePresets onPresetSelect={handlePresetSelect} />
            </div>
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
