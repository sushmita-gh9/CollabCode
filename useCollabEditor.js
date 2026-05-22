import { useState, useEffect, useCallback, useRef } from "react";
import { useSocket } from "../context/SocketContext";

export function useCollabEditor(roomId, userName) {
  const { emit, on, off, connected } = useSocket();
  const [code, setCode] = useState("// Loading...");
  const [language, setLanguage] = useState("javascript");
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [remoteCursors, setRemoteCursors] = useState({});
  const [joined, setJoined] = useState(false);
  const isLocalChange = useRef(false);

  // Join room when connected
  useEffect(() => {
    if (!connected || !roomId || !userName) return;
    emit("join-room", { roomId, userName });
  }, [connected, roomId, userName, emit]);

  // Listen for room state (initial load)
  useEffect(() => {
    const unsub = on("room-state", ({ code: c, language: l, users: u, messages: m }) => {
      setCode(c);
      setLanguage(l);
      setUsers(u);
      setMessages(m);
      setJoined(true);
    });
    return unsub;
  }, [on]);

  // Code updates from others
  useEffect(() => {
    const unsub = on("code-update", ({ code: c }) => {
      isLocalChange.current = true;
      setCode(c);
      setTimeout(() => { isLocalChange.current = false; }, 0);
    });
    return unsub;
  }, [on]);

  // Language updates
  useEffect(() => {
    const unsub = on("language-update", ({ language: l }) => setLanguage(l));
    return unsub;
  }, [on]);

  // User events
  useEffect(() => {
    const unsub1 = on("user-joined", ({ users: u }) => setUsers(u));
    const unsub2 = on("user-left", ({ userId, users: u }) => {
      setUsers(u);
      setRemoteCursors((prev) => {
        const next = { ...prev };
        delete next[userId];
        return next;
      });
    });
    return () => { unsub1(); unsub2(); };
  }, [on]);

  // Cursor updates
  useEffect(() => {
    const unsub = on("cursor-update", ({ userId, cursor, selection, color, name }) => {
      setRemoteCursors((prev) => ({
        ...prev,
        [userId]: { cursor, selection, color, name, updatedAt: Date.now() },
      }));
    });
    return unsub;
  }, [on]);

  // Chat messages
  useEffect(() => {
    const unsub = on("chat-message", (msg) => {
      setMessages((prev) => [...prev.slice(-199), msg]);
    });
    return unsub;
  }, [on]);

  // Actions
  const handleCodeChange = useCallback((newCode) => {
    setCode(newCode);
    emit("code-change", { roomId, code: newCode });
  }, [emit, roomId]);

  const handleLanguageChange = useCallback((lang) => {
    setLanguage(lang);
    emit("language-change", { roomId, language: lang });
  }, [emit, roomId]);

  const handleCursorMove = useCallback((cursor, selection) => {
    emit("cursor-move", { roomId, cursor, selection });
  }, [emit, roomId]);

  const sendMessage = useCallback((text) => {
    emit("send-message", { roomId, text });
  }, [emit, roomId]);

  return {
    code,
    language,
    users,
    messages,
    remoteCursors,
    joined,
    handleCodeChange,
    handleLanguageChange,
    handleCursorMove,
    sendMessage,
  };
}
