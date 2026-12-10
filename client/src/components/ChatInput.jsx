
import { useState, useRef, useEffect } from "react";
import { Plus, Mic, ArrowUp } from "lucide-react";

export default function ChatInput({ onSend, disabled = false }) {
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event) => {
      let transcript = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        transcript += event.results[index][0].transcript;
      }
      setMessage(transcript.trim());
    };

    recognitionRef.current = recognition;
    return () => recognition.stop();
  }, []);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || disabled) return;

    onSend(trimmedMessage);
    setMessage("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleChange = (e) => {
    setMessage(e.target.value);

    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(
      e.target.scrollHeight,
      120
    )}px`;
  };

  return (
    <div className="chat-input-wrapper">
      <form className="chat-input-shell" onSubmit={handleSubmit}>

        <button
          type="button"
          className="input-icon-button"
          aria-label="More options"
        >
          <Plus size={21} />
        </button>

        <textarea
          ref={textareaRef}
          className="chat-textarea"
          placeholder="Ask me anything about Samyadeep..."
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={disabled}
        />

        <div className="input-actions">
          <button
            type="button"
            className="input-icon-button"
            aria-label="Voice input"
            title={voiceSupported ? "Start voice input" : "Voice input not supported"}
            onClick={toggleVoiceInput}
            disabled={!voiceSupported || disabled}
          >
            <Mic size={19} className={isListening ? "mic-active" : ""} />
          </button>

          <button
            type="submit"
            className="send-button"
            disabled={!message.trim() || disabled}
            aria-label="Send message"
          >
            <ArrowUp size={20} />
          </button>
        </div>

      </form>

      <p className="input-disclaimer">
        SAMYA AI may generate responses based on Samyadeep's
        verified personal information.
      </p>
    </div>
  );
}
