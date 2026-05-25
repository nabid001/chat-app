"use client";

import React, { useState } from "react";
import {
  Search,
  Send,
  ChevronLeft,
  MoreVertical,
  MessageSquare,
  UserPlus,
  LogOut,
  Circle,
} from "lucide-react";

// Mock Data matching your Schema Structure
const mockCurrentUser = { id: "user_1", username: "Saitama" };

const mockFriends: any[] = [
  {
    id: "f_1",
    userOneId: "user_1",
    userTwoId: "user_2",
    status: "accepted",
    requestedById: "user_1",
    friendUser: { id: "user_2", username: "Monkey_D_Luffy" },
    lastMessage: "I am going to be the Pirate King!",
    unreadCount: 2,
    isOnline: true,
  },
  {
    id: "f_2",
    userOneId: "user_1",
    userThreeId: "user_3",
    status: "accepted",
    requestedById: "user_3",
    friendUser: { id: "user_3", username: "Roronoa_Zoro" },
    lastMessage: "Have you seen my swords?",
    unreadCount: 0,
    isOnline: false,
  },
  {
    id: "f_3",
    userOneId: "user_1",
    userFourId: "user_4",
    status: "pending",
    requestedById: "user_4",
    friendUser: { id: "user_4", username: "Water_Magician" },
    lastMessage: "Sent you a friend request",
    unreadCount: 0,
    isOnline: true,
  },
];

const mockMessages: any[] = [
  {
    id: "m_1",
    senderId: "user_2",
    receiverId: "user_1",
    content: "Yo! Are you free?",
    createdAt: new Date(),
  },
  {
    id: "m_2",
    senderId: "user_1",
    receiverId: "user_2",
    content: "Yeah, just finished groceries. What's up?",
    createdAt: new Date(),
  },
  {
    id: "m_3",
    senderId: "user_2",
    receiverId: "user_1",
    content: "I am going to be the Pirate King!",
    createdAt: new Date(),
  },
];

export default function ChatPage() {
  const [activeFriend, setActiveFriend] = useState<any>(mockFriends[0]);
  const [messages, setMessages] = useState<any[]>(mockMessages);
  const [inputMessage, setInputMessage] = useState("");
  // Mobile navigation state: false = show list, true = show active chat windows
  const [showChatMobile, setShowChatMobile] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMsg = {
      id: `m_${messages.length + 1}`,
      senderId: mockCurrentUser.id,
      receiverId: activeFriend.friendUser.id,
      content: inputMessage,
      createdAt: new Date(),
    };

    setMessages([...messages, newMsg]);
    setInputMessage("");
  };

  return (
    <div className="dark flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* SIDEBAR: Friend list & Search (Hidden on mobile if chat view is active) */}
      <aside
        className={`
        ${showChatMobile ? "hidden" : "flex"} 
        md:flex flex-col w-full md:w-80 lg:w-96 border-r border-border bg-card/50 backdrop-blur-md
      `}
      >
        {/* User Profile Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-sm tracking-wider">
              {mockCurrentUser.username.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="font-semibold text-sm">
                {mockCurrentUser.username}
              </h2>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Circle className="w-2 h-2 fill-emerald-500 text-emerald-500" />{" "}
                Online
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              className="p-2 hover:bg-accent rounded-lg text-muted-foreground transition-colors"
              title="Friend Requests"
            >
              <UserPlus className="w-5 h-5" />
            </button>
            <button
              className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-lg text-muted-foreground transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar Wrapper */}
        <div className="p-4 border-b border-border">
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search direct messages..."
              className="w-full pl-9 pr-4 py-2 bg-input/40 border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-all"
            />
          </div>
        </div>

        {/* Dynamic Friend List Items */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-3 py-2 text-xs font-semibold text-muted-foreground tracking-wider uppercase">
            Direct Messages
          </div>
          {mockFriends.map((friend) => {
            const isSelected = activeFriend?.id === friend.id;
            return (
              <button
                key={friend.id}
                onClick={() => {
                  setActiveFriend(friend);
                  setShowChatMobile(true);
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-left relative ${
                  isSelected
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-accent/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                {/* Avatar Status Area */}
                <div className="relative shrink-0">
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center font-semibold text-foreground">
                    {friend.friendUser.username.substring(0, 2).toUpperCase()}
                  </div>
                  {friend.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-background rounded-full" />
                  )}
                </div>

                {/* Body Meta Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between mb-0.5">
                    <h4 className="font-medium text-sm truncate text-foreground">
                      {friend.friendUser.username}
                    </h4>
                    <span className="text-xs text-muted-foreground shrink-0">
                      12:45 PM
                    </span>
                  </div>
                  <p className="text-xs truncate text-muted-foreground pr-4">
                    {friend.lastMessage}
                  </p>
                </div>

                {/* Badge Indicator */}
                {friend.unreadCount > 0 && (
                  <span className="absolute right-3 bottom-4 min-w-5 h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                    {friend.unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* MAIN CONVERSATION INTERFACE (Hidden on mobile if user list is active) */}
      <main
        className={`
        ${!showChatMobile ? "hidden" : "flex"} 
        md:flex flex-col flex-1 h-full bg-background relative
      `}
      >
        {activeFriend ? (
          <>
            {/* Header Area */}
            <header className="h-16 border-b border-border px-4 flex items-center justify-between bg-card/20 backdrop-blur-md z-10">
              <div className="flex items-center gap-3 min-w-0">
                {/* Back button on Mobile Viewports */}
                <button
                  onClick={() => setShowChatMobile(false)}
                  className="p-2 -ml-2 hover:bg-accent rounded-lg md:hidden text-muted-foreground"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="relative">
                  <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center font-bold text-xs">
                    {activeFriend.friendUser.username
                      .substring(0, 2)
                      .toUpperCase()}
                  </div>
                  {activeFriend.isOnline && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-background rounded-full" />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="font-semibold text-sm truncate">
                    {activeFriend.friendUser.username}
                  </h3>
                  <p className="text-xs text-muted-foreground truncate">
                    {activeFriend.isOnline ? "Active now" : "Offline"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-accent rounded-lg text-muted-foreground">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </header>

            {/* Scrollable Chat Stream Grid */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => {
                const isMe = msg.senderId === mockCurrentUser.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex w-full ${isMe ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`
                      max-w-[75%] sm:max-w-[65%] rounded-2xl px-4 py-2.5 text-sm shadow-xs
                      ${
                        isMe
                          ? "bg-primary text-primary-foreground rounded-br-xs"
                          : "bg-secondary text-secondary-foreground rounded-bl-xs"
                      }
                    `}
                    >
                      <p className="leading-relaxed wrap-break-word">
                        {msg.content}
                      </p>
                      <span
                        className={`text-[10px] block mt-1 text-right select-none opacity-70`}
                      >
                        {msg.createdAt.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input Message Form Footer */}
            <footer className="p-4 border-t border-border bg-background">
              <form
                onSubmit={handleSendMessage}
                className="flex items-center gap-2 max-w-5xl mx-auto"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={`Message @${activeFriend.friendUser.username}...`}
                  className="flex-1 bg-input/40 border border-border rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim()}
                  className="p-3 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:hover:bg-primary rounded-xl transition-all cursor-pointer shadow-xs shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </footer>
          </>
        ) : (
          /* Empty Chat Placeholder State */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground mb-4 animate-pulse">
              <MessageSquare className="w-8 h-8" />
            </div>
            <h3 className="font-semibold text-lg">No Active Conversation</h3>
            <p className="text-sm text-muted-foreground max-w-xs mt-1">
              Select a friend from the left sidebar panel to start exchanging
              real-time messages.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
