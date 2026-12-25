import API from "../api/api";

// =========================
// SEND REQUEST
// =========================
export const sendRoomRequest = (roomId) =>
  API.post(`/room-requests/${roomId}`).then((res) => res.data);

// =========================
// GET REQUEST STATUS
// =========================
export const getRoomRequestStatus = (roomId) =>
  API.get(`/room-requests/status?roomId=${roomId}`).then((res) => res.data);

// =========================
// CHECK REQUEST EXISTS
// =========================
export const checkRequestExists = (roomId) =>
  API.get(`/room-requests/exists?roomId=${roomId}`).then((res) => res.data);

// =========================
// OWNER REQUESTS
// =========================
export const getOwnerRequests = () =>
  API.get("/room-requests/owner").then((res) => res.data);

// =========================
// ACCEPT REQUEST
// =========================
export const acceptRoomRequest = (requestId) =>
  API.put(`/room-requests/${requestId}/accept`).then((res) => res.data);

// =========================
// REJECT REQUEST
// =========================
export const rejectRoomRequest = (requestId) =>
  API.put(`/room-requests/${requestId}/reject`).then((res) => res.data);

// =========================
// PENDING REQUEST COUNT
// =========================
export const getPendingRequestCount = () =>
  API.get("/room-requests/count").then((res) => res.data);
