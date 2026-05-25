"use client";

import * as Ably from "ably";
import { AblyProvider as AblyReactProvider } from "ably/react";
import { ReactNode, useEffect, useState } from "react";

export function AblyProvider({ children }: { children: ReactNode }) {
  const [client, setClient] = useState<Ably.Realtime | null>(null);

  useEffect(() => {
    const ably = new Ably.Realtime({
      authUrl: "/api/ably-token",
    });
    setClient(ably);
    return () => {
      ably.close();
    };
  }, []);

  if (!client) return null;
  return <AblyReactProvider client={client}>{children}</AblyReactProvider>;
}
