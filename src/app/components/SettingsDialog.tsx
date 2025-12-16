import { useEffect, useRef } from "react";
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
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    onOpenChange(false);
  };

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const rect = dialog.getBoundingClientRect();
    const isInDialog =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;

    if (!isInDialog) {
      handleClose();
    }
  };

  return (
    <>
      <button
        className={`${styles.triggerButton} ${
          !apiKey || !apiProvider ? styles.needed : styles.configured
        }`}
        onClick={() => onOpenChange(true)}
      >
        {!apiKey || !apiProvider ? "API Key Required" : "API Key Settings"}
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        onClick={handleDialogClick}
        onClose={handleClose}
      >
        <header className={styles.dialogHeader}>
          <h2>Settings</h2>
          <button
            className={styles.closeButton}
            onClick={handleClose}
            aria-label="Close"
          >
            ×
          </button>
        </header>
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
                Your API key is stored only in your browser and never sent to
                any third party except the selected API provider.
              </p>
            </div>
          </div>
        </section>
      </dialog>
    </>
  );
}
