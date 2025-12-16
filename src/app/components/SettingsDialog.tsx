import Button from "./Button";
import Dialog from "./Dialog";
import styles from "./SettingsDialog.module.css";

interface SettingsDialogProps {
  apiProvider: "openai" | "claude";
  apiKey: string;
  apiKeyError?: string;
  isValidatingKey?: boolean;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onProviderChange: (provider: "openai" | "claude") => void;
  onApiKeyChange: (key: string) => void;
  onApiKeyBlur: () => void;
}

export default function SettingsDialog({
  apiProvider,
  apiKey,
  apiKeyError,
  isValidatingKey,
  isOpen,
  onOpenChange,
  onProviderChange,
  onApiKeyChange,
  onApiKeyBlur,
}: SettingsDialogProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="Settings"
      trigger={
        <Button
          variant={!apiKey || !apiProvider ? "warning" : "success"}
          onClick={() => onOpenChange(true)}
        >
          {!apiKey || !apiProvider ? "API Key Required" : "API Key Settings"}
        </Button>
      }
    >
      <section className={styles.dialogContent}>
        <h6>Provider</h6>
        <div className={styles.providerSelection}>
          <label>
            <input
              type="radio"
              value="openai"
              checked={apiProvider === "openai"}
              onChange={(e) =>
                onProviderChange(e.target.value as "openai" | "claude")
              }
            />
            OpenAI
          </label>
          <label>
            <input
              type="radio"
              value="claude"
              checked={apiProvider === "claude"}
              onChange={(e) =>
                onProviderChange(e.target.value as "openai" | "claude")
              }
            />
            Anthropic
          </label>
        </div>
        <div className={styles.inputSection}>
          <label htmlFor="apiKey">API Key</label>
          <input
            id="apiKey"
            type="password"
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value)}
            onBlur={onApiKeyBlur}
            placeholder={`Enter your ${
              apiProvider === "openai" ? "OpenAI" : "Anthropic"
            } API key`}
            className={apiKeyError ? styles.inputError : ""}
            disabled={isValidatingKey}
          />
          {isValidatingKey && (
            <p className={styles.validatingText}>Validating API key...</p>
          )}
          {apiKeyError && !isValidatingKey && (
            <p className={styles.errorText}>{apiKeyError}</p>
          )}
          <div className={styles.helpText}>
            <p>
              {apiProvider === "openai" ? (
                <>
                  Get your OpenAI API key from{" "}
                  <a
                    href="https://platform.openai.com/api-keys"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    platform.openai.com/api-keys
                  </a>
                </>
              ) : (
                <>
                  Get your Anthropic API key from{" "}
                  <a
                    href="https://console.anthropic.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    console.anthropic.com
                  </a>
                </>
              )}
              .
            </p>
            <p>
              Your API key is stored only in your browser and never sent to any
              third party except the selected API provider.
            </p>
          </div>
        </div>
      </section>
    </Dialog>
  );
}
