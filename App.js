import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import Register from "./pages/Register"; // <-- Already added
import Chat from "./pages/Chat";


// ProtectedRoute component
function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn"); // check if user is logged in
  if (!isLoggedIn) {
    alert("Access Restricted! Please login or register first.");
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <div>
      <Routes>
        {/* Home page: no Navbar */}
        <Route path="/" element={<Home />} />

        {/* Dashboard: protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Dashboard />
              </>
            </ProtectedRoute>
          }
        />

        {/* Quiz: protected */}
        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Quiz />
              </>
            </ProtectedRoute>
          }
        />

        {/* Result: protected */}
        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Result />
              </>
            </ProtectedRoute>
          }
        />

        {/* Login: always accessible */}
        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
            </>
          }
        />
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Chat />
              </>
            </ProtectedRoute>
          }
        />

        {/* Register: always accessible */}
        <Route
          path="/register"
          element={
            <>
              <Navbar />
              <Register />
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;