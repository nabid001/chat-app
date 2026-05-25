import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getChatChannel(userA: string, userB: string) {
  return [userA, userB].sort().join(":");
}

export function getChannelName(user1: string, user2: string) {
  return ["dm", user1, user2].sort().join(":");
}
