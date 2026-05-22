# CollabCode — Real-Time Collaborative Code Editor

> Like Google Docs, but for code. Multiple developers can edit the same file simultaneously with live cursor tracking, group chat, and syntax highlighting for 13+ languages.

![CollabCode](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-WebSockets-339933?style=flat-square&logo=node.js)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4.x-010101?style=flat-square&logo=socket.io)
![CodeMirror](https://img.shields.io/badge/CodeMirror-6-orange?style=flat-square)

---

## ✨ Features

- **Real-time code sync** — Changes broadcast instantly to all collaborators via WebSockets
- **Live cursors** — See every user's cursor position and selections with color-coded highlights
- **13+ Languages** — JavaScript, TypeScript, Python, Java, C++, C, Rust, Go, SQL, HTML, CSS, JSON, Markdown
- **Syntax highlighting** — Powered by CodeMirror 6 with full language support
- **Group chat** — Built-in chat panel with system notifications (join/leave events)
- **Shareable rooms** — Generate and share a room link; anyone with the link can join
- **Download code** — Export the current file with correct extension
- **Dark/Light theme** — VS Code-style dark mode and GitHub-style light mode, persisted in localStorage
- **Auto-complete** — Language-aware code completion
- **Bracket matching** — Auto-close and highlight matching brackets
- **Fold/unfold** — Code folding for all supported languages
- **Status bar** — Live line count, character count, room info

---

## 🏗️ Architecture

```
collabcode/
├── server/                  # Node.js + Express + Socket.IO
│   ├── index.js             # WebSocket server, room management
│   └── package.json
├── client/                  # React + CodeMirror 6
│   ├── src/
│   │   ├── App.js           # Root component, session management
│   │   ├── App.css          # Full UI stylesheet
│   │   ├── context/
│   │   │   └── SocketContext.js    # Socket.IO React context
│   │   ├── hooks/
│   │   │   └── useCollabEditor.js  # Core collaboration logic
│   │   ├── components/
│   │   │   ├── CodeEditor.js  # CodeMirror 6 wrapper
│   │   │   ├── Toolbar.js     # Top bar: language, theme, share, download
│   │   │   ├── UserList.js    # Online users with colored avatars
│   │   │   ├── ChatPanel.js   # Real-time chat
│   │   │   └── JoinPage.js    # Landing / room join
│   │   └── utils/
│   │       └── languages.js   # Language configs + starter code
│   └── package.json
└── package.json             # Root: runs both with concurrently
```

### How real-time sync works

1. User types → `CodeEditor` fires `onChange` → `useCollabEditor.handleCodeChange`
2. Hook emits `code-change` event via Socket.IO to the server
3. Server broadcasts `code-update` to all other sockets in the room
4. Other clients receive the update → React state updates → CodeMirror rerenders

```
User A types           Server               User B, C...
─────────────────────────────────────────────────────────
code-change ────────►  broadcast ─────────► code-update
cursor-move ────────►  broadcast ─────────► cursor-update
send-message ───────►  broadcast ─────────► chat-message
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/collabcode.git
cd collabcode

# 2. Install all dependencies (server + client)
npm run install:all

# 3. Run both server and client together
npm run dev
```

This starts:
- **Backend** on `http://localhost:3001`
- **Frontend** on `http://localhost:3000`

Open `http://localhost:3000`, create a room, copy the invite link, and open it in another browser tab (or share with a friend).

### Running separately

```bash
# Terminal 1 — Server
cd server && npm run dev

# Terminal 2 — Client
cd client && npm start
```

---

## 🌐 Deployment (Free)

### Option 1: Railway (Recommended — easiest)
1. Push to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Add `server/` as the root directory, set start command: `node index.js`
4. Set `REACT_APP_SERVER_URL` in the client's environment to your Railway URL
5. Deploy client on [Vercel](https://vercel.com) or [Netlify](https://netlify.com)

### Option 2: Render
1. Create a Web Service for the `server/` folder
2. Build command: `npm install`, Start: `node index.js`
3. Deploy client to Vercel

### Environment Variables

**Server** (optional):
```
PORT=3001
```

**Client** (for production):
```
REACT_APP_SERVER_URL=https://your-server.railway.app
```

---

## 🔧 Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Frontend | React 18 | Component model, hooks |
| Editor | CodeMirror 6 | Best-in-class web editor, modular |
| Real-time | Socket.IO | WebSockets with fallback, rooms built-in |
| Backend | Express + Node.js | Lightweight, fast |
| Styling | Pure CSS + Google Fonts | No runtime overhead |

---

## 📋 Key Concepts Demonstrated

- **WebSocket rooms** — Multiple isolated sessions via Socket.IO rooms
- **Real-time state sync** — Operational broadcast model (last-write-wins)
- **React Context + custom hooks** — Clean separation of socket logic
- **CodeMirror 6 extensions** — Composable editor plugins
- **Concurrent users** — `ConcurrentHashMap`-style in-memory store
- **Event-driven architecture** — Pub/sub via Socket.IO events
- **Responsive UI** — Works on desktop and tablet

---

## 🎯 Resume Talking Points

- Built a real-time collaborative editor handling **concurrent edits** from multiple users using **WebSocket broadcast**
- Integrated **CodeMirror 6** with support for 13 programming languages and features like autocomplete, bracket matching, and code folding
- Implemented **live cursor tracking** synced across clients using Socket.IO events
- Designed a **room-based architecture** where each session is isolated with its own code state, user list, and chat history
- Applied **React Context** and custom hooks for clean socket state management across the component tree

---

## 📄 License

MIT — free to use, modify, and deploy.
