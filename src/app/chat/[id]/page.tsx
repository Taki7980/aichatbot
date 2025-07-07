"use client";

import ChatInterface from "@/components/ChatInterface";
import { useAuth } from "@/hooks/useAuth";
import { useChat } from "@/hooks/useChat";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

const SingleChatPage = () => {
  const {
    messages,
    selectChat,
    currentChatId,
    isAnonymous,
    isLoading,
    sendMessage,
    selectedAI,
    setSelectedAI,
    createNewChat,
    chats,
  } = useChat();
  const { user } = useAuth();
  const params = useParams();
  const router = useRouter();
  const chatId = params?.id;

  useEffect(() => {
    if (chatId && typeof chatId === "string" && chatId !== currentChatId) {
      selectChat(chatId);
    }
  }, [chatId, selectChat, currentChatId]);
  //   Redirect to chat if the current chat is deleted
  useEffect(() => {
    if (currentChatId && chats.length > 0) {
      const chatExists = chats.some((chat) => chat.id === currentChatId);
      if (!chatExists) {
        router.push("/");
      }
    }
  }, [chats, currentChatId, router]);

  return isAnonymous && !user ? (
    <div className="flex-1">
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Welcome to AI Chat Bot</h1>
          <p className="mb-6">
            Please sign in or sign up to start chatting with AI assistants.
          </p>
          <button
            onClick={() => router.push("/auth")}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Sign In / Sign Up
          </button>
        </div>
      </div>
    </div>
  ) : (
    <div className="h-screen flex gap-1">
      <ChatInterface
        messages={messages}
        isAnonymous={isAnonymous}
        isLoading={isLoading}
        sendMessage={sendMessage}
        selectedAI={selectedAI}
        setSelectedAI={setSelectedAI}
        user={user}
        currentChatId={currentChatId}
        createNewChat={createNewChat}
        routerPush={(url: string) => router.push(url)}
      />
    </div>
  );
};

export default SingleChatPage;
