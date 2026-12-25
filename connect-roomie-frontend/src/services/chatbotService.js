// src/services/chatbotService.js

import API from "../api/api";

export const sendChatMessage = async (query) => {
  const response = await API.post(`/rag/chat`, {
    query,
  });

  return response.data;
};
