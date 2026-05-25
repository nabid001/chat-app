"use client";

import { usePresence, usePresenceListener } from "ably/react";

export function PresenceStatus() {
  usePresence("my-first-channel", { status: "I'm here!" });

  const { presenceData } = usePresenceListener("my-first-channel");

  return (
    <div
      style={{
        padding: "8px 10px",
        background: "#f0f0f0",
        borderRadius: "5px",
      }}
    >
      <h3 style={{ marginTop: 0, marginBottom: "12px", fontSize: "18px" }}>
        Present ({presenceData.length})
      </h3>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {presenceData.map((member, idx) => (
          <li key={idx} style={{ padding: "4px 0", color: "#333" }}>
            <span
              style={{
                display: "inline-block",
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#28a745",
                marginRight: 6,
              }}
            />
            {member.clientId}
            {member.data?.status ? (
              <span style={{ color: "#777" }}> - {member.data.status}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
