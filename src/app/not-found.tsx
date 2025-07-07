"use client";
import { useChat } from "@/hooks/useChat";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const { createNewChat } = useChat();
  const router = useRouter();
  return (
    <div className="flex-1">
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Chat Not Found</h1>
            <p className="mb-6">
              The chat you&apos;re looking for doesn&apos;t exist or you don&apos;t have access to it.
            </p>
            <div className="space-x-4">
              <button
                onClick={() => router.push("/")}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Go to Home
              </button>
              <button
                onClick={() => createNewChat()}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Start New Chat
              </button>
            </div>
          </div>
        </div>
      </div>
  );
}