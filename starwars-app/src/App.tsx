// src/App.tsx
import React from "react";
import { AuthProvider, useAuthContext } from "./Auth/AuthProvider";
import Home from "./Pages/Home";
import Login from "./components/Login";

function AppInner() {
  const { isAuthenticated, user, logout } = useAuthContext();
  return (
    <div className="min-h-screen bg-black text-gray-100">
      <header className="flex items-center justify-between p-4 max-w-6xl mx-auto">
        <div />
        <div className="flex items-center gap-4">
          {isAuthenticated && <div className="text-sm text-gray-300">Hi, {user?.username}</div>}
          {isAuthenticated ? (
            <button onClick={logout} className="px-3 py-1 bg-gray-800 rounded">Logout</button>
          ) : null}
        </div>
      </header>

      <main className="px-4 py-6 max-w-6xl mx-auto">
        {isAuthenticated ? <Home /> : <Login />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
