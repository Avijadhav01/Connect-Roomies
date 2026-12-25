import API from "../api/api";

// Get Chat Messages
export const getMessages = (roomId, userId) => {
  return API.get(`/messages/rooms/${roomId}/chat/${userId}`);
};

// Mark Messages as Read
export const markMessagesAsRead = (roomId, userId) => {
  return API.put(`/messages/rooms/${roomId}/chat/${userId}`);
};
