"use client";

import type { Message } from "ably";
import { useChannel } from "ably/react";
import { useState } from "react";

export function Messages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");

  const { publish } = useChannel("my-first-channel", (message) => {
    setMessages((prev) => [...prev, message]);
  });

  const handlePublish = () => {
    if (!inputValue.trim()) return;
    publish("my-first-messages", inputValue.trim()).catch(console.error);
    setInputValue("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "4px",
          padding: "12px",
          width: "400px",
          height: "250px",
          overflowY: "auto",
          background: "#fff",
        }}
      >
        {messages.map((msg) => (
          <p
            key={msg.id}
            style={{
              margin: "4px 0",
              borderLeft: "3px solid #007bff",
              paddingLeft: "8px",
              color: "#171717",
            }}
          >
            <span style={{ color: "#777", marginRight: "6px" }}>
              {msg.clientId}:
            </span>
            {String(msg.data)}
          </p>
        ))}
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        <input
          type="text"
          value={inputValue}
          placeholder="Type a message..."
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handlePublish()}
          style={{
            flex: 1,
            padding: "10px 12px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            outline: "none",
          }}
        />
        <button
          onClick={handlePublish}
          style={{
            padding: "10px 20px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Publish
        </button>
      </div>
    </div>
  );
}
