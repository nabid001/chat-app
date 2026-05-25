import { NextResponse } from "next/server";
import Ably from "ably";
import { currentUser } from "@clerk/nextjs/server";

export async function GET() {
  const user = await currentUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const client = new Ably.Rest(process.env.ABLY_API_KEY!);

  const tokenRequest = await client.auth.createTokenRequest({
    clientId: user?.id,
    // capability: JSON.stringify({
    //   "dm:*": ["publish", "subscribe", "presence"],
    // }),
  });

  return NextResponse.json(tokenRequest);
}
