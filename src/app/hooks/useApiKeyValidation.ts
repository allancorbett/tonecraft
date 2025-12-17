"use client";

import { useState } from "react";

export function useApiKeyValidation() {
  const [apiKeyError, setApiKeyError] = useState("");
  const [isValidatingKey, setIsValidatingKey] = useState(false);

  const validateApiKeyFormat = (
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

  const validateApiKey = async (
    apiKey: string,
    apiProvider: "openai" | "claude"
  ): Promise<boolean> => {
    if (!apiKey.trim()) {
      setApiKeyError("");
      return false;
    }

    // First check format
    const formatError = validateApiKeyFormat(apiKey, apiProvider);
    if (formatError) {
      setApiKeyError(formatError);
      return false;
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
        return false;
      }

      return true;
    } catch (error) {
      console.error("Error validating API key:", error);
      setApiKeyError("Failed to validate API key");
      return false;
    } finally {
      setIsValidatingKey(false);
    }
  };

  const handleApiKeyChange = (
    key: string,
    provider: "openai" | "claude",
    setApiKey: (key: string) => void
  ) => {
    setApiKey(key);
    const error = validateApiKeyFormat(key, provider);
    setApiKeyError(error);
  };

  return {
    apiKeyError,
    isValidatingKey,
    validateApiKey,
    handleApiKeyChange,
    setApiKeyError,
  };
}
