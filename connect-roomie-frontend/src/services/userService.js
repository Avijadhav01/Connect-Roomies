import API from "../api/api";

// =========================
// PROFILE
// =========================

// Get logged-in user's profile
export const getMyProfile = () => API.get("/users/me").then((res) => res.data);

// Update logged-in user's profile
export const updateMyProfile = (data) =>
  API.put("/users/me", data).then((res) => res.data);

// Delete logged-in user's account
export const deleteMyProfile = () =>
  API.delete("/users/me").then((res) => res.data);

// =========================
// USER
// =========================

// Get user profile by ID
export const getUserById = (id) =>
  API.get(`/users/${id}`).then((res) => res.data);

// =========================
// ROOM MEMBERSHIP
// =========================

// Get current user's room
export const getMyRoom = () =>
  API.get("/users/my-room").then((res) => res.data);

// Get all rooms related to current user
export const getMyRooms = () =>
  API.get("/users/my-rooms").then((res) => res.data);

// Leave current room
export const leaveRoom = () =>
  API.put("/users/leave-room").then((res) => res.data);

// =========================
// ROOM MEMBER MANAGEMENT
// =========================

// Remove member from room (owner action)
export const removeMember = (roomId, userId) =>
  API.delete(`/rooms/${roomId}/members/${userId}`).then((res) => res.data);

// Get members of a room
export const getRoomMembers = (roomId) =>
  API.get(`/rooms/${roomId}/members`).then((res) => res.data);

export const isUserOnline = (userId) =>
  API.get(`/users/${userId}/online`).then((res) => res.data);
