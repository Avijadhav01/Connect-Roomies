import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// ================= COMPONENTS =================

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./utils/MainLayout";
import Loader from "./components/Loader";
import Chatbot from "./components/genAI/chatbot/Chatbot";

// ================= LAZY LOADED PAGES =================

// Public
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));

// Room
const AddRoom = lazy(() => import("./pages/AddRoom"));
const EditRoom = lazy(() => import("./pages/EditRoom"));
const RoomDetails = lazy(() => import("./pages/RoomDetails"));
const SearchRooms = lazy(() => import("./pages/RoomSearch"));
const FavoriteRooms = lazy(() => import("./pages/FavoriteRooms"));

// User
const Profile = lazy(() => import("./pages/Profile"));
const EditProfile = lazy(() => import("./pages/EditProfile"));
const UserDetails = lazy(() => import("./pages/UserDetails"));

// Owner
const Dashboard = lazy(() => import("./pages/Dashboard"));
const OwnerRooms = lazy(() => import("./pages/OwnerRooms"));
const RoomRequests = lazy(() => import("./pages/RoomRequests"));

// Chat
const ChatPage = lazy(() => import("./pages/ChatPage"));

// Error
const NotFound = lazy(() => import("./utils/NotFound"));

// ================= APP =================

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        {/* ================= NAVBAR ================= */}

        <Navbar />

        {/* ================= ROUTES ================= */}

        <Routes>
          {/* ==================================================
              PUBLIC ROUTES
          ================================================== */}

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ==================================================
              MAIN LAYOUT
          ================================================== */}

          <Route element={<MainLayout />}>
            {/* Public Home */}
            <Route path="/" element={<Home />} />

            {/* Protected Main Pages */}
            <Route element={<ProtectedRoute />}>
              <Route path="/search-rooms" element={<SearchRooms />} />

              <Route path="/favorites" element={<FavoriteRooms />} />
            </Route>
          </Route>

          {/* ==================================================
              PROTECTED ROUTES
          ================================================== */}

          <Route element={<ProtectedRoute />}>
            {/* ---------- ROOM MANAGEMENT ---------- */}

            <Route path="/add-room" element={<AddRoom />} />

            <Route path="/edit-room/:id" element={<EditRoom />} />

            <Route path="/room-details/:id" element={<RoomDetails />} />

            {/* ---------- USER ---------- */}

            <Route path="/profile" element={<Profile />} />

            <Route path="/profile/edit" element={<EditProfile />} />

            <Route path="/user/:id" element={<UserDetails />} />

            {/* ---------- OWNER ---------- */}

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/rooms" element={<OwnerRooms />} />

            <Route path="/requests" element={<RoomRequests />} />

            {/* ---------- CHAT ---------- */}

            <Route path="/chat/:roomId/:otherUserId" element={<ChatPage />} />
          </Route>

          {/* ==================================================
              404
          ================================================== */}

          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* ================= AI CHATBOT ================= */}

        <Chatbot />
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
