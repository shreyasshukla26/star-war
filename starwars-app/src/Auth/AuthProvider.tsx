
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type AuthState = {
  user: { username: string } | null;
  token: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
};

const AUTH_KEY = "swapp_auth";

const AuthContext = createContext<AuthState | undefined>(undefined);


function createMockToken(username: string, expiresInSeconds = 300) {
  const exp = Math.floor(Date.now() / 1000) + expiresInSeconds; // unix seconds
  const payload = { sub: username, exp };
  const token = btoa(JSON.stringify(payload)) + "." + Math.random().toString(36).slice(2);
  return { token, exp };
}

function saveToStorage(tokenObj: { token: string; exp: number; username: string }) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(tokenObj));
}
function readFromStorage(): { token: string; exp: number; username: string } | null {
  const s = localStorage.getItem(AUTH_KEY);
  if (!s) return null;
  try { return JSON.parse(s); } catch { return null; }
}
function clearStorage() {
  localStorage.removeItem(AUTH_KEY);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [token, setToken] = useState<string | null>(null);

  
  const refreshRef = React.useRef<number | null>(null);

  
  const scheduleRefresh = (expUnix: number) => {
    
    if (refreshRef.current) {
      window.clearTimeout(refreshRef.current);
      refreshRef.current = null;
    }
    const now = Math.floor(Date.now() / 1000);
    
    let secsUntil = expUnix - now - 60;
    if (secsUntil < 5) secsUntil = Math.max(2, expUnix - now - 1); 
    const ms = Math.max(1000, secsUntil * 1000);

  
    refreshRef.current = window.setTimeout(() => {
      const stored = readFromStorage();
      if (!stored) return;

      const newToken = createMockToken(stored.username, 300); 
      const obj = { token: newToken.token, exp: newToken.exp, username: stored.username };
      saveToStorage(obj);
      setToken(newToken.token);
      setUser({ username: stored.username });
      scheduleRefresh(newToken.exp);

    }, ms);
  };


  useEffect(() => {
    const s = readFromStorage();
    if (s) {
      const now = Math.floor(Date.now() / 1000);
      if (s.exp > now) {
        setToken(s.token);
        setUser({ username: s.username });
        scheduleRefresh(s.exp);
      } else {
        // expired
        clearStorage();
      }
    }
    // cleanup on unmount
    return () => {
      if (refreshRef.current) {
        window.clearTimeout(refreshRef.current);
      }
    };
  }, []);

  const login = async (username: string, password: string) => {

    const VALID_USER = "test";
    const VALID_PASS = "pass123";
    await new Promise((r) => setTimeout(r, 300));
    if (username === VALID_USER && password === VALID_PASS) {
      const tok = createMockToken(username, 300); // token valid for 5 minutes
      const obj = { token: tok.token, exp: tok.exp, username };
      saveToStorage(obj);
      setUser({ username });
      setToken(tok.token);
      scheduleRefresh(tok.exp);
      return true;
    }
    return false;
  };

  const logout = () => {
    clearStorage();
    setUser(null);
    setToken(null);
    if (refreshRef.current) {
      window.clearTimeout(refreshRef.current);
      refreshRef.current = null;
    }
  };

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      logout,
      isAuthenticated: !!user,
    }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used inside AuthProvider");
  return ctx;
}
