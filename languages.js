import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { cpp } from "@codemirror/lang-cpp";
import { rust } from "@codemirror/lang-rust";
import { go } from "@codemirror/lang-go";
import { sql } from "@codemirror/lang-sql";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { json } from "@codemirror/lang-json";
import { markdown } from "@codemirror/lang-markdown";

export const LANGUAGES = [
  { id: "javascript", label: "JavaScript", ext: "js", extension: javascript({ jsx: true, typescript: false }), icon: "🟨" },
  { id: "typescript", label: "TypeScript", ext: "ts", extension: javascript({ jsx: true, typescript: true }), icon: "🔷" },
  { id: "python", label: "Python", ext: "py", extension: python(), icon: "🐍" },
  { id: "java", label: "Java", ext: "java", extension: java(), icon: "☕" },
  { id: "cpp", label: "C++", ext: "cpp", extension: cpp(), icon: "⚙️" },
  { id: "c", label: "C", ext: "c", extension: cpp(), icon: "🔧" },
  { id: "rust", label: "Rust", ext: "rs", extension: rust(), icon: "🦀" },
  { id: "go", label: "Go", ext: "go", extension: go(), icon: "🐹" },
  { id: "sql", label: "SQL", ext: "sql", extension: sql(), icon: "🗄️" },
  { id: "html", label: "HTML", ext: "html", extension: html(), icon: "🌐" },
  { id: "css", label: "CSS", ext: "css", extension: css(), icon: "🎨" },
  { id: "json", label: "JSON", ext: "json", extension: json(), icon: "📋" },
  { id: "markdown", label: "Markdown", ext: "md", extension: markdown(), icon: "📝" },
];

export function getLanguage(id) {
  return LANGUAGES.find((l) => l.id === id) || LANGUAGES[0];
}

export const STARTER_CODE = {
  javascript: `// CollabCode — Real-Time Collaborative Editor
// Multiple people can edit this file simultaneously!

function greet(name) {
  return \`Hello, \${name}! Welcome to CollabCode.\`;
}

class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
    return this;
  }

  emit(event, ...args) {
    (this.events[event] || []).forEach(fn => fn(...args));
  }
}

const emitter = new EventEmitter();
emitter.on('welcome', (name) => console.log(greet(name)));
emitter.emit('welcome', 'World');`,

  python: `# CollabCode — Real-Time Collaborative Editor
# Multiple people can edit this file simultaneously!

from dataclasses import dataclass
from typing import List, Optional
import asyncio

@dataclass
class User:
    id: str
    name: str
    color: str
    
class CollabRoom:
    def __init__(self, room_id: str):
        self.room_id = room_id
        self.users: List[User] = []
        self.code: str = ""
    
    def join(self, user: User) -> None:
        self.users.append(user)
        print(f"{user.name} joined room {self.room_id}")
    
    def update_code(self, new_code: str, user: User) -> None:
        self.code = new_code
        print(f"Code updated by {user.name}")

room = CollabRoom("ABC123")
alice = User("1", "Alice", "#FF6B6B")
room.join(alice)`,

  java: `// CollabCode — Real-Time Collaborative Editor
import java.util.*;
import java.util.concurrent.*;

public class CollabEditor {
    private final String roomId;
    private final Map<String, User> users = new ConcurrentHashMap<>();
    private volatile String code = "";
    
    public record User(String id, String name, String color) {}
    
    public CollabEditor(String roomId) {
        this.roomId = roomId;
    }
    
    public synchronized void join(User user) {
        users.put(user.id(), user);
        System.out.printf("%s joined room %s%n", user.name(), roomId);
    }
    
    public synchronized void updateCode(String newCode, String userId) {
        User user = users.get(userId);
        if (user != null) {
            this.code = newCode;
            System.out.printf("Code updated by %s%n", user.name());
        }
    }
    
    public static void main(String[] args) {
        CollabEditor editor = new CollabEditor("ROOM-001");
        editor.join(new User("1", "Alice", "#FF6B6B"));
        editor.updateCode("// Hello from Alice!", "1");
    }
}`,

  cpp: `// CollabCode — Real-Time Collaborative Editor
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>
#include <memory>

struct User {
    std::string id;
    std::string name;
    std::string color;
    
    User(std::string id, std::string name, std::string color)
        : id(std::move(id)), name(std::move(name)), color(std::move(color)) {}
};

class CollabRoom {
private:
    std::string roomId;
    std::unordered_map<std::string, std::shared_ptr<User>> users;
    std::string code;

public:
    explicit CollabRoom(std::string id) : roomId(std::move(id)) {}
    
    void join(std::shared_ptr<User> user) {
        users[user->id] = user;
        std::cout << user->name << " joined room " << roomId << std::endl;
    }
    
    void updateCode(const std::string& newCode, const std::string& userId) {
        if (auto it = users.find(userId); it != users.end()) {
            code = newCode;
            std::cout << "Updated by " << it->second->name << std::endl;
        }
    }
};

int main() {
    auto room = std::make_unique<CollabRoom>("ROOM-001");
    auto alice = std::make_shared<User>("1", "Alice", "#FF6B6B");
    room->join(alice);
    return 0;
}`,
};
