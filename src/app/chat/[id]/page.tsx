"use client";

import ChatInterface from "@/components/ChatInterface";
import { useAuth } from "@/hooks/useAuth";
import { useChat } from "@/hooks/useChat";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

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
  const [chatNotFound, setChatNotFound] = useState(false);

  useEffect(() => {
    if (chatId && typeof chatId === "string" && chatId !== currentChatId) {
      // Check if user is authenticated first
      if (!user) {
        return; // Let the auth check below handle this
      }
      
      // Check if chat exists in user's chats
      const chatExists = chats.some((chat) => chat.id === chatId);
      
      if (chats.length > 0 && !chatExists) {
        // Chat doesn't exist, show error
        setChatNotFound(true);
        return;
      }
      
      // Try to select the chat
      selectChat(chatId);
    }
  }, [chatId, selectChat, currentChatId, user, chats]);

  // Redirect to chat if the current chat is deleted
  useEffect(() => {
    if (currentChatId && chats.length > 0) {
      const chatExists = chats.some((chat) => chat.id === currentChatId);
      if (!chatExists) {
        router.push("/");
      }
    }
  }, [chats, currentChatId, router]);

  // Show auth prompt if user is not logged in
  if (!user) {
    return (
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
    );
  }

  // Show chat not found error
  if (chatNotFound) {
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

  // Show the main chat interface
  return (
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