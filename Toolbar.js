import React, { useState } from "react";
import { LANGUAGES } from "../utils/languages";

export default function Toolbar({ language, onLanguageChange, theme, onThemeToggle, roomId, code, connected, userCount }) {
  const [copied, setCopied] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const currentLang = LANGUAGES.find((l) => l.id === language) || LANGUAGES[0];

  const handleCopyRoomId = async () => {
    const url = `${window.location.origin}?room=${roomId}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      await navigator.clipboard.writeText(roomId);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `collabcode-${roomId}.${currentLang.ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`toolbar ${theme}`}>
      <div className="toolbar-left">
        <div className="toolbar-logo">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="6" fill="#58a6ff" fillOpacity="0.2"/>
            <path d="M8 11l5 5-5 5" stroke="#58a6ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 21h8" stroke="#58a6ff" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <span className="toolbar-brand">CollabCode</span>
        </div>

        <div className="toolbar-divider" />

        {/* Language selector */}
        <div className="lang-selector-wrapper">
          <button
            className="lang-selector-btn"
            onClick={() => setLangOpen(!langOpen)}
          >
            <span>{currentLang.icon}</span>
            <span>{currentLang.label}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M7 10l5 5 5-5z"/>
            </svg>
          </button>
          {langOpen && (
            <>
              <div className="lang-backdrop" onClick={() => setLangOpen(false)} />
              <div className="lang-dropdown">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    className={`lang-option ${lang.id === language ? "active" : ""}`}
                    onClick={() => { onLanguageChange(lang.id); setLangOpen(false); }}
                  >
                    <span>{lang.icon}</span>
                    <span>{lang.label}</span>
                    {lang.id === language && <span className="lang-check">✓</span>}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="toolbar-center">
        <div className={`room-id-badge ${theme}`}>
          <span className="room-label">ROOM</span>
          <span className="room-code">{roomId}</span>
        </div>
        <div className={`connection-status ${connected ? "connected" : "disconnected"}`}>
          <span className="status-dot" />
          <span>{connected ? `${userCount} online` : "Reconnecting..."}</span>
        </div>
      </div>

      <div className="toolbar-right">
        {/* Theme toggle */}
        <button
          className="toolbar-btn icon-btn"
          onClick={onThemeToggle}
          title={theme === "dark" ? "Switch to Light" : "Switch to Dark"}
        >
          {theme === "dark" ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 7a5 5 0 100 10A5 5 0 0012 7zm0-2a1 1 0 100-2 1 1 0 000 2zm0 14a1 1 0 100 2 1 1 0 000-2zm-7-7a1 1 0 100-2 1 1 0 000 2zm14 0a1 1 0 100-2 1 1 0 000 2zM5.64 6.35a1 1 0 10-1.41-1.41 1 1 0 001.41 1.41zm12.73 12.73a1 1 0 10-1.41-1.41 1 1 0 001.41 1.41zm-12.73 0a1 1 0 10 1.41-1.41 1 1 0 00-1.41 1.41zM18.36 5.64a1 1 0 10 1.41-1.41 1 1 0 00-1.41 1.41z"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
            </svg>
          )}
        </button>

        {/* Download */}
        <button className="toolbar-btn" onClick={handleDownload} title="Download code">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
          </svg>
          <span>Download</span>
        </button>

        {/* Share */}
        <button className="toolbar-btn primary" onClick={handleCopyRoomId} title="Copy invite link">
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
              </svg>
              <span>Copied!</span>
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
              </svg>
              <span>Share</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
