import React from "react";

function getInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function UserList({ users, currentUser, theme }) {
  const isDark = theme === "dark";

  return (
    <div className={`user-list ${isDark ? "dark" : "light"}`}>
      <div className="user-list-header">
        <span className="pulse-dot" />
        <span>{users.length} online</span>
      </div>
      <div className="user-list-avatars">
        {users.map((user, i) => (
          <div
            key={user.id}
            className="user-avatar-wrapper"
            style={{ zIndex: users.length - i }}
            title={user.name + (user.id === currentUser ? " (You)" : "")}
          >
            <div
              className="user-avatar"
              style={{
                backgroundColor: user.color,
                border: user.id === currentUser ? "2px solid white" : "2px solid transparent",
                boxShadow: `0 0 0 2px ${user.color}40`,
              }}
            >
              {getInitials(user.name)}
            </div>
            {user.id === currentUser && (
              <div className="you-badge">You</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
