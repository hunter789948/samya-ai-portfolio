
import { useState, useRef, useEffect } from "react";

import Header from "./components/Header";
import WelcomeScreen from "./components/WelcomeScreen";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() =>
    localStorage.getItem("samya-ai-sound") !== "off"
  );

  const chatEndRef = useRef(null);
  const activeRequestRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  // Cancel any active request when the app unmounts
  useEffect(() => {
    return () => {
      activeRequestRef.current?.abort();
    };
  }, []);

  // Send message to Gemini
  const handleSendMessage = async (text) => {
    const trimmedText = text.trim();

    if (!trimmedText || isLoading) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedText,
    };

    // Preserve previous conversation history
    const history = messages.map(({ role, content }) => ({
      role,
      content,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const controller = new AbortController();
    activeRequestRef.current = controller;

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmedText,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to get AI response."
        );
      }

      if (!data.reply) {
        throw new Error("Gemini returned an empty response.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.reply,
        },
      ]);

    } catch (error) {
      // Ignore requests cancelled by starting a new chat
      if (error.name === "AbortError") return;

      console.error("Samya AI error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            error.message ||
            "I'm having trouble connecting right now. Please try again.",
        },
      ]);

    } finally {
      if (activeRequestRef.current === controller) {
        activeRequestRef.current = null;
        setIsLoading(false);
      }
    }
  };

  // Start a fresh conversation
  const handleNewChat = () => {
    activeRequestRef.current?.abort();
    activeRequestRef.current = null;

    setMessages([]);
    setIsLoading(false);
  };

  const toggleSound = () => {
    setSoundEnabled((current) => {
      const next = !current;
      localStorage.setItem("samya-ai-sound", next ? "on" : "off");
      return next;
    });
  };

  return (
    <div className="app-container">

      <Header
        onNewChat={handleNewChat}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="main-content">

        {messages.length === 0 ? (
          <WelcomeScreen
            onPromptSelect={handleSendMessage}
          />
        ) : (
          <ChatWindow
            messages={messages}
            isLoading={isLoading}
          />
        )}

        <div ref={chatEndRef} />

        <ChatInput
          onSend={handleSendMessage}
          disabled={isLoading}
        />

      </main>

      <footer className="app-footer">
        Designed & developed by Samyadeep Mondal
        <span>•</span>
        Powered by Gemini AI
      </footer>

      {settingsOpen && (
        <div
          className="settings-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSettingsOpen(false);
            }
          }}
        >
          <section
            className="settings-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
          >
            <div className="settings-heading">
              <div>
                <span className="settings-kicker">PREFERENCES</span>
                <h2 id="settings-title">Samya AI settings</h2>
              </div>
              <button
                type="button"
                className="settings-close"
                aria-label="Close settings"
                onClick={() => setSettingsOpen(false)}
              >
                ×
              </button>
            </div>

            <button
              type="button"
              className="settings-row"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
            >
              <span>
                <strong>Interface sounds</strong>
                <small>Enable subtle interaction feedback</small>
              </span>
              <span className={`toggle ${soundEnabled ? "active" : ""}`}>
                <span />
              </span>
            </button>

            <button
              type="button"
              className="settings-row"
              onClick={handleNewChat}
            >
              <span>
                <strong>Start a new chat</strong>
                <small>Clear this conversation</small>
              </span>
              <span className="settings-action">Clear</span>
            </button>
          </section>
        </div>
      )}

    </div>
  );
}

export default App;
