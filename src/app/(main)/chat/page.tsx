import { ChatInterface } from "@/components/chat/ChatInterface";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/signup");
  }

  return <ChatInterface />;
}
