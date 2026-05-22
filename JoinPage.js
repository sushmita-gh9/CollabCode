import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function JoinPage({ onJoin, theme }) {
  const [mode, setMode] = useState("create"); // "create" | "join"
  const [roomId, setRoomId] = useState("");
  const [userName, setUserName] = useState("");
  const [error, setError] = useState("");
  const isDark = theme === "dark";

  const handleCreate = async () => {
    if (!userName.trim()) { setError("Please enter your name"); return; }
    try {
      const res = await fetch("/api/rooms", { method: "POST" });
      const data = await res.json();
      onJoin(data.roomId, userName.trim());
    } catch {
      // fallback: generate client-side
      const id = uuidv4().substring(0, 8).toUpperCase();
      onJoin(id, userName.trim());
    }
  };

  const handleJoin = () => {
    if (!userName.trim()) { setError("Please enter your name"); return; }
    if (!roomId.trim()) { setError("Please enter a Room ID"); return; }
    onJoin(roomId.trim().toUpperCase(), userName.trim());
  };

  const handleKey = (e) => {
    if (e.key === "Enter") mode === "create" ? handleCreate() : handleJoin();
  };

  return (
    <div className={`join-page ${isDark ? "dark" : "light"}`}>
      {/* Animated background grid */}
      <div className="grid-bg" />

      <div className="join-card">
        <div className="join-logo">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#58a6ff" fillOpacity="0.15"/>
              <path d="M8 11l5 5-5 5" stroke="#58a6ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 21h8" stroke="#58a6ff" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h1 className="logo-title">CollabCode</h1>
            <p className="logo-sub">Real-time collaborative code editor</p>
          </div>
        </div>

        <div className="join-tabs">
          <button
            className={`join-tab ${mode === "create" ? "active" : ""}`}
            onClick={() => { setMode("create"); setError(""); }}
          >
            Create Room
          </button>
          <button
            className={`join-tab ${mode === "join" ? "active" : ""}`}
            onClick={() => { setMode("join"); setError(""); }}
          >
            Join Room
          </button>
        </div>

        <div className="join-form">
          <div className="form-group">
            <label className="form-label">Your Name</label>
            <input
              className="form-input"
              value={userName}
              onChange={(e) => { setUserName(e.target.value); setError(""); }}
              onKeyDown={handleKey}
              placeholder="e.g. Alice"
              maxLength={32}
              autoFocus
            />
          </div>

          {mode === "join" && (
            <div className="form-group">
              <label className="form-label">Room ID</label>
              <input
                className="form-input monospace"
                value={roomId}
                onChange={(e) => { setRoomId(e.target.value.toUpperCase()); setError(""); }}
                onKeyDown={handleKey}
                placeholder="e.g. A1B2C3D4"
                maxLength={16}
              />
            </div>
          )}

          {error && <div className="form-error">{error}</div>}

          <button
            className="join-btn"
            onClick={mode === "create" ? handleCreate : handleJoin}
          >
            {mode === "create" ? "🚀 Create New Room" : "🔗 Join Room"}
          </button>
        </div>

        <div className="join-features">
          {["Real-time sync", "Live cursors", "Group chat", "12+ languages"].map((f) => (
            <div key={f} className="feature-chip">
              <span className="check">✓</span> {f}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
