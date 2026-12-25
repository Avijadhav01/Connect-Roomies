// src/components/chatbot/Chatbot.jsx

import { useEffect, useRef, useState } from "react";

import ChatbotBubble from "./ChatbotBubble";
import ChatbotWindow from "./ChatbotWindow";

import { sendChatMessage } from "../../../services/chatbotService";

const initialMessages = [
  {
    id: 1,
    role: "assistant",
    content: "Hello! 👋 I'm the Connect Roomies assistant. How can I help you?",
  },
];

const Chatbot = () => {
  const [open, setOpen] = useState(false);

  const [messages, setMessages] = useState(initialMessages);

  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Send message to backend
  const handleSendMessage = async (query) => {
    if (!query.trim() || loading) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: query.trim(),
    };

    // Immediately show user's message
    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await sendChatMessage(query.trim());

      const assistantMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: response.answer || "Sorry, I couldn't generate an answer.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chatbot error:", error);

      const errorMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: "Sorry, I couldn't process your request. Please try again.",
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  // Clear chat history
  const handleRefreshChat = () => {
    if (loading) {
      return;
    }

    setMessages(initialMessages);
  };

  // Open / close chatbot
  const handleToggleChat = () => {
    setOpen((prev) => !prev);
  };

  // Close chatbot
  const handleCloseChat = () => {
    setOpen(false);
  };

  return (
    <>
      {/* Floating chatbot button */}
      <ChatbotBubble open={open} onClick={handleToggleChat} />

      {/* Chat window */}
      {open && (
        <ChatbotWindow
          messages={messages}
          loading={loading}
          messagesEndRef={messagesEndRef}
          onSendMessage={handleSendMessage}
          onRefresh={handleRefreshChat}
          onClose={handleCloseChat}
        />
      )}
    </>
  );
};

export default Chatbot;
