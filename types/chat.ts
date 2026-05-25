export interface User {
  id: string;
  username: string;
}

export interface Friend {
  id: string;
  userOneId: string;
  userTwoId: string;
  status: "pending" | "accepted" | "blocked";
  requestedById: string;
  friendUser: User; // Joined user data
  lastMessage?: string;
  unreadCount?: number;
  isOnline?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: Date;
}
