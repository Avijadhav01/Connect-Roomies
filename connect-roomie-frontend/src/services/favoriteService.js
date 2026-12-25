import API from "../api/api";

// ===============================
// ❤️ GET ALL FAVORITE ROOMS
// ===============================
export const getFavorites = async () => {
  return await API.get("/favorites");
};

// ===============================
// ❤️ CHECK IF ROOM IS FAVORITE
// ===============================
export const checkFavorite = async (roomId) => {
  return await API.get(`/favorites/check/${roomId}`);
};

// ===============================
// ❤️ TOGGLE FAVORITE (ADD/REMOVE)
// ===============================
export const toggleFavorite = async (roomId) => {
  return await API.post(`/favorites/toggle/${roomId}`);
};

// ===============================
// ❤️ ADD TO FAVORITES (if separate API exists)
// ===============================
export const addFavorite = async (roomId) => {
  return await API.post(`/favorites/add/${roomId}`);
};

// ===============================
// 💔 REMOVE FROM FAVORITES
// ===============================
export const removeFavorite = async (roomId) => {
  return await API.delete(`/favorites/remove/${roomId}`);
};

// ===============================
// 🗑 REMOVE BY FAVORITE ID (optional)
// ===============================
export const removeFavoriteById = async (favoriteId) => {
  return await API.delete(`/favorites/${favoriteId}`);
};
