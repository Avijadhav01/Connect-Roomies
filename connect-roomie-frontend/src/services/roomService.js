import API from "../api/api";

// ✅ Get all rooms (public)
export const getRooms = () => API.get("/rooms");

// ✅ Get room by ID
export const getRoomById = (id) => API.get(`/rooms/${id}`);

// ✅ Create room (JWT required)
export const createRoom = (data) => API.post("/rooms", data);

// ✅ Update room
export const updateRoom = (id, data) => API.put(`/rooms/${id}`, data);

// ✅ Delete room
export const deleteRoom = (id) => API.delete(`/rooms/${id}`);

// 🔍 FILTER APIs

// ✅ By location
export const getRoomsByLocation = (location) =>
  API.get(`/rooms/location/${location}`);

// ✅ By rent range
export const getRoomsByRentRange = (min, max) =>
  API.get(`/rooms/rent?min=${min}&max=${max}`);

// ✅ By availability
export const getRoomsByAvailability = (status) =>
  API.get(`/rooms/available?status=${status}`);

// ✅ Flexible search
export const searchRooms = (params) => API.get("/rooms/search", { params });

// 👥 MEMBERS

// ✅ Get members
export const getRoomMembers = (roomId) => API.get(`/rooms/${roomId}/members`);

// ✅ Remove member
export const removeUserFromRoom = (roomId, userId) =>
  API.delete(`/rooms/${roomId}/members/${userId}`);

export const joinRoom = (roomId) => {
  return API.post(`/rooms/${roomId}/join`);
};

export const leaveRoom = () => {
  return API.post(`/rooms/leave`);
};
