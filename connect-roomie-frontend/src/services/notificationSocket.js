import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let notificationClient = null;
let requestSubscription = null;

export const connectRequestNotifications = (userId, onNotification) => {
  const token = localStorage.getItem("token");

  notificationClient = new Client({
    webSocketFactory: () => new SockJS(import.meta.env.VITE_WS_URL),

    connectHeaders: {
      Authorization: `Bearer ${token}`,
    },

    reconnectDelay: 5000,

    onConnect: () => {
      requestSubscription = notificationClient.subscribe(
        `/topic/room-requests/${userId}`,
        (message) => {
          onNotification(JSON.parse(message.body));
        },
      );
    },
  });

  notificationClient.activate();
};

export const disconnectRequestNotifications = () => {
  requestSubscription?.unsubscribe();
  requestSubscription = null;

  if (notificationClient) {
    notificationClient.deactivate();
    notificationClient = null;
  }
};
