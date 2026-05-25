// "use client";

// import { useEffect, useState } from "react";
// import { createAblyClient } from "@/feature/ably/components/ably-client";

// type Message = {
//   text: string;
//   sender: string;
// };

// export default function Home() {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [input, setInput] = useState("");

//   useEffect(() => {
//     const ably = createAblyClient();
//     const channel = ably.channels.get("chat-room");

//     channel.subscribe("message", (msg) => {
//       setMessages((prev) => [...prev, msg.data]);
//     });

//     return () => {
//       channel.unsubscribe();
//       ably.close();
//     };
//   }, []);

//   const sendMessage = async () => {
//     const ably = createAblyClient();
//     const channel = ably.channels.get("chat-room");

//     await channel.publish("message", {
//       text: input,
//       sender: "user",
//     });

//     setInput("");
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Simple Chat</h1>

//       <div style={{ height: 300, overflow: "auto", border: "1px solid #ccc" }}>
//         {messages.map((m, i) => (
//           <div key={i}>
//             <b>{m.sender}:</b> {m.text}
//           </div>
//         ))}
//       </div>

//       <input
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         placeholder="Type message..."
//       />

//       <button onClick={sendMessage}>Send</button>
//     </div>
//   );
// }

"use client";

import { ConnectionState } from "@/feature/ably/components/ConnectionState";
import { Messages } from "@/feature/ably/components/Messages";
import { PresenceStatus } from "@/feature/ably/components/PresenceStatus";
import { ChannelProvider } from "ably/react";
import React from "react";

const Home = () => {
  return (
    <div>
      <h1 className="text-4xl">Chat</h1>

      <div className="mt-5">
        <ChannelProvider channelName="my-first-channel">
          <ConnectionState />
          <PresenceStatus />
          <Messages />
        </ChannelProvider>
      </div>
    </div>
  );
};

export default Home;
