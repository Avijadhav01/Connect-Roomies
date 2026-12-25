import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let stompClient = null;
let chatSubscription = null;
let statusSubscription = null;

const buildConversationKey = (roomId, user1, user2) => {
  const first = Math.min(user1, user2);
  const second = Math.max(user1, user2);

  return `${roomId}_${first}_${second}`;
};

export const connectSocket = (
  roomId,
  currentUserId,
  otherUserId,
  onMessageReceived,
  onStatusChange,
) => {
  const conversationKey = buildConversationKey(
    roomId,
    currentUserId,
    otherUserId,
  );

  const socket = new SockJS(import.meta.env.VITE_WS_URL);

  const token = localStorage.getItem("token");

  stompClient = new Client({
    webSocketFactory: () => socket,

    connectHeaders: {
      Authorization: `Bearer ${token}`,
    },

    reconnectDelay: 5000,

    onConnect: () => {
      console.log("WebSocket connected");

      // Chat messages
      chatSubscription = stompClient.subscribe(
        `/topic/chat/${conversationKey}`,
        (message) => {
          const data = JSON.parse(message.body);
          onMessageReceived(data);
        },
      );

      // Online / Offline status
      statusSubscription = stompClient.subscribe(
        `/topic/status/${otherUserId}`,
        (message) => {
          const status = JSON.parse(message.body);
          console.log("Status update:", status);
          onStatusChange(status);
        },
      );
    },

    onWebSocketClose: (event) => {
      console.log("WebSocket closed:", event);
    },

    onWebSocketError: (error) => {
      console.error("WebSocket error:", error);
    },

    onStompError: (frame) => {
      console.error("STOMP error:", frame.headers["message"]);
      console.error("STOMP details:", frame.body);
    },
  });

  stompClient.activate();
};

export const sendSocketMessage = (message) => {
  if (stompClient?.connected) {
    stompClient.publish({
      destination: "/app/chat.send",
      body: JSON.stringify(message),
    });
  } else {
    console.log("WebSocket not connected");
  }
};

export const disconnectSocket = () => {
  chatSubscription?.unsubscribe();
  statusSubscription?.unsubscribe();

  chatSubscription = null;
  statusSubscription = null;

  if (stompClient) {
    stompClient.deactivate();
    stompClient = null;
  }
};
