
import { Sparkles, SlidersHorizontal, UserRound } from "lucide-react";

export default function Header({ onNewChat, onOpenSettings }) {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-logo">S</div>
        <div className="brand-name">
          SAMYA AI <span className="brand-dot" />
        </div>
      </div>

      <div className="header-actions">
        <div className="online-status">
          <span className="online-dot" />
          AI ONLINE
        </div>

        <button
          className="icon-button"
          onClick={onNewChat}
          aria-label="New conversation"
        >
          <Sparkles size={17} />
        </button>

        <button
          className="icon-button"
          aria-label="Settings"
          onClick={onOpenSettings}
        >
          <SlidersHorizontal size={17} />
        </button>

        <div className="profile-icon">
          <UserRound size={17} />
        </div>
      </div>
    </header>
  );
}
