import { AblyProvider } from "@/feature/ably/components/ably-provider";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main>
      <AblyProvider>{children}</AblyProvider>
    </main>
  );
};

export default layout;
