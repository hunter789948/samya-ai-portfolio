
import { motion } from "framer-motion";
import { Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function AIMessage({ content }) {
  const [copied, setCopied] = useState(false);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Could not copy message.");
    }
  };

  return (
    <motion.div
      className="message-row ai-message"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="ai-avatar">
        <Sparkles size={17} />
      </div>

      <div className="message-content">
        <div className="message-label">
          SAMYA AI
          <span>REPRESENTATIVE</span>
        </div>

        <div className="ai-message-bubble">
          <div className="markdown-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content}
            </ReactMarkdown>
          </div>

          <button
            className="copy-button"
            onClick={copyMessage}
            type="button"
            aria-label="Copy response"
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ChatWindow({
  messages = [],
  isLoading = false,
}) {
  return (
    <div className="chat-window">
      {messages.map((message) => (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`message-row ${
            message.role === "user" ? "user-message" : ""
          }`}
        >
          {message.role === "user" ? (
            <div className="user-message-bubble">
              {message.content}
            </div>
          ) : (
            <AIMessage content={message.content} />
          )}
        </motion.div>
      ))}

      {isLoading && (
        <motion.div
          className="typing-row"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="ai-avatar">
            <Sparkles size={17} />
          </div>

          <div className="typing-indicator">
            <span />
            <span />
            <span />
            <small>Samya AI is thinking</small>
          </div>
        </motion.div>
      )}
    </div>
  );
}
