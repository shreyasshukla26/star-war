import React, { useState } from "react";
import { useAuthContext } from "../Auth/AuthProvider";

export default function Login() {
  const { login } = useAuthContext();
  const [username, setUsername] = useState("test");
  const [password, setPassword] = useState("pass123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const ok = await login(username, password);
    setLoading(false);
    if (!ok) setError("Invalid credentials. Try username: test, password: pass123");
  };

  return (
    <div className="min-h-screen flex items-center justify-center-1 bg-black text-gray-100">
      <div className="w-80 bg-gray-900 p-8 rounded-2xl shadow-2xl border border-yellow-500/40 text-center">
        <h3 className="text-2xl font-extrabold mb-6 text-yellow-400">
          Sign In
        </h3>

        <form onSubmit={handleSubmit} className="flex-1 flex-col gap-5" >
           <div className="p-4 mt-3">
           <input
        className="w-full mt-3 p-4 px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-400 text-sm"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        className="w-full mt-3 p-4 px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-400 text-sm"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      </div> 


          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            disabled={loading}
            className="w-full py-2 bg-yellow-400 text-black font-semibold rounded-md hover:brightness-95 transition-all duration-300"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-4 text-xs text-gray-400">
          Hint: <span className="text-yellow-300 font-medium">test / pass123</span>
        </p>
      </div>
    </div>
  );
}
