import React, { useState, useEffect, useRef } from "react";
import { SocketProvider, useSocket } from "./context/SocketContext";
import { useCollabEditor } from "./hooks/useCollabEditor";
import CodeEditor from "./components/CodeEditor";
import Toolbar from "./components/Toolbar";
import UserList from "./components/UserList";
import ChatPanel from "./components/ChatPanel";
import JoinPage from "./components/JoinPage";
import "./App.css";

function EditorApp({ roomId, userName, onLeave }) {
  const { connected } = useSocket();
  const {
    code, language, users, messages, remoteCursors, joined,
    handleCodeChange, handleLanguageChange, handleCursorMove, sendMessage,
  } = useCollabEditor(roomId, userName);

  const [theme, setTheme] = useState(() => localStorage.getItem("cc-theme") || "dark");
  const [chatOpen, setChatOpen] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const prevMsgLen = useRef(messages.length);
  const currentUserId = useRef(null);

  // Identify current user
  useEffect(() => {
    if (users.length > 0) {
      const me = users.find((u) => u.name === userName);
      if (me) currentUserId.current = me.id;
    }
  }, [users, userName]);

  // Unread messages
  useEffect(() => {
    if (!chatOpen && messages.length > prevMsgLen.current) {
      const newMsgs = messages.slice(prevMsgLen.current);
      const userMsgs = newMsgs.filter(m => m.type === "user" && m.userId !== currentUserId.current);
      setUnreadCount(c => c + userMsgs.length);
    }
    prevMsgLen.current = messages.length;
  }, [messages, chatOpen]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("cc-theme", next);
  };

  return (
    <div className={`app-layout ${theme}`}>
      <Toolbar
        language={language}
        onLanguageChange={handleLanguageChange}
        theme={theme}
        onThemeToggle={toggleTheme}
        roomId={roomId}
        code={code}
        connected={connected}
        userCount={users.length}
      />

      <div className="editor-workspace">
        {/* Sidebar: users + chat toggle */}
        <div className="sidebar">
          <UserList
            users={users}
            currentUser={currentUserId.current}
            theme={theme}
          />

          <button
            className={`chat-toggle-btn ${theme} ${chatOpen ? "active" : ""}`}
            onClick={() => { setChatOpen(!chatOpen); setUnreadCount(0); }}
            title="Toggle Chat"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
            <span>Chat</span>
            {unreadCount > 0 && (
              <span className="unread-badge">{unreadCount}</span>
            )}
          </button>

          <button
            className={`sidebar-btn ${theme}`}
            onClick={onLeave}
            title="Leave Room"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>
            </svg>
            <span>Leave</span>
          </button>
        </div>

        {/* Main editor area */}
        <div className="editor-main">
          {!joined && (
            <div className={`loading-overlay ${theme}`}>
              <div className="loading-spinner" />
              <span>Connecting to room {roomId}...</span>
            </div>
          )}
          <CodeEditor
            code={code}
            language={language}
            theme={theme}
            onChange={handleCodeChange}
            onCursorMove={handleCursorMove}
            remoteCursors={remoteCursors}
          />
        </div>

        {/* Chat panel */}
        {chatOpen && (
          <ChatPanel
            messages={messages}
            onSend={sendMessage}
            currentUser={currentUserId.current}
            theme={theme}
          />
        )}
      </div>

      {/* Status bar */}
      <div className={`status-bar ${theme}`}>
        <span>Room: <strong>{roomId}</strong></span>
        <span>Language: <strong>{language}</strong></span>
        <span>{code.split("\n").length} lines</span>
        <span>{code.length} chars</span>
        <span className="status-bar-right">
          CollabCode v1.0 · Built with React + WebSockets
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const urlRoom = params.get("room");
    return urlRoom ? { roomId: urlRoom, userName: null } : null;
  });
  const [theme, setTheme] = useState(() => localStorage.getItem("cc-theme") || "dark");

  const handleJoin = (roomId, userName) => {
    setSession({ roomId, userName });
    window.history.replaceState({}, "", `?room=${roomId}`);
  };

  const handleLeave = () => {
    setSession(null);
    window.history.replaceState({}, "", "/");
  };

  // If URL has room but no username, show join with prefilled room
  if (session && !session.userName) {
    return (
      <JoinPage
        theme={theme}
        onJoin={handleJoin}
        prefillRoomId={session.roomId}
      />
    );
  }

  return (
    <SocketProvider>
      {!session ? (
        <JoinPage theme={theme} onJoin={handleJoin} />
      ) : (
        <EditorApp
          roomId={session.roomId}
          userName={session.userName}
          onLeave={handleLeave}
        />
      )}
    </SocketProvider>
  );
}
