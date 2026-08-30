"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const AuthContext = createContext(null);

const SESSION_KEY = "sas-auth-user";
const USERS_KEY = "sas-auth-users";

// NOTE: this is a front-end-only demo. Accounts are stored in
// localStorage in plain text purely so the sign up / login flow has
// something to check against in the browser. Swap this out for a real
// backend (hashed passwords, a database, session cookies, etc.) before
// shipping this anywhere real.

function readUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to read accounts from storage", err);
    return [];
  }
}

function writeUsers(users) {
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (err) {
    console.error("Failed to save accounts to storage", err);
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [hydrated, setHydrated] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // load any saved session once, on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch (err) {
      console.error("Failed to read session from storage", err);
    } finally {
      setHydrated(true);
    }
  }, []);

  // persist the session on every change, once we've finished the initial load
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch (err) {
      console.error("Failed to save session to storage", err);
    }
  }, [user, hydrated]);

  const signup = ({ name, email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = readUsers();

    if (users.some((u) => u.email === cleanEmail)) {
      return { success: false, error: "An account with that email already exists" };
    }

    const newUser = { name: name.trim(), email: cleanEmail, password };
    writeUsers([...users, newUser]);

    setUser({ name: newUser.name, email: newUser.email });
    setIsMenuOpen(false);
    return { success: true };
  };

  const login = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = readUsers();
    const match = users.find(
      (u) => u.email === cleanEmail && u.password === password
    );

    if (!match) {
      return { success: false, error: "Invalid email or password" };
    }

    setUser({ name: match.name, email: match.email });
    setIsMenuOpen(false);
    return { success: true };
  };

  const logout = () => setUser(null);
  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((open) => !open);

  const initial = useMemo(
    () => (user?.name ? user.name.trim().charAt(0).toUpperCase() : null),
    [user]
  );

  const value = {
    user,
    isAuthenticated: Boolean(user),
    initial,
    isMenuOpen,
    openMenu,
    closeMenu,
    toggleMenu,
    signup,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}