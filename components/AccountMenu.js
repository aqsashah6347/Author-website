"use client";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";

const EMPTY_LOGIN = { email: "", password: "" };
const EMPTY_SIGNUP = { name: "", email: "", password: "" };

export default function AccountMenu() {
  const { user, initial, isMenuOpen, openMenu, closeMenu, toggleMenu, login, signup, logout } =
    useAuth();
  const [tab, setTab] = useState("login");
  const [loginForm, setLoginForm] = useState(EMPTY_LOGIN);
  const [signupForm, setSignupForm] = useState(EMPTY_SIGNUP);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const containerRef = useRef(null);

  // close on outside click
  useEffect(() => {
    if (!isMenuOpen) return;
    const onClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        closeMenu();
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [isMenuOpen, closeMenu]);

  // reset transient form state whenever the menu closes
  useEffect(() => {
    if (!isMenuOpen) {
      setError("");
      setSubmitting(false);
      setLoginForm(EMPTY_LOGIN);
      setSignupForm(EMPTY_SIGNUP);
    }
  }, [isMenuOpen]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!/^\S+@\S+\.\S+$/.test(loginForm.email)) {
      setError("Enter a valid email");
      return;
    }
    if (!loginForm.password) {
      setError("Enter your password");
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const result = login(loginForm);
      setSubmitting(false);
      if (!result.success) setError(result.error);
    }, 500);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!signupForm.name.trim()) {
      setError("Enter your name");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(signupForm.email)) {
      setError("Enter a valid email");
      return;
    }
    if (signupForm.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const result = signup(signupForm);
      setSubmitting(false);
      if (!result.success) setError(result.error);
    }, 500);
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={toggleMenu}
        className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-300 ${
          user
            ? "bg-crimson text-cream text-xs font-mono uppercase"
            : "text-taupe hover:text-cream"
        }`}
        aria-label={user ? "Account menu" : "Sign in or sign up"}
        aria-expanded={isMenuOpen}
      >
        {user ? (
          initial
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-5 h-5"
          >
            <circle cx="12" cy="8" r="3.5" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 20c1.4-3.6 4.4-5.5 7.5-5.5s6.1 1.9 7.5 5.5"
            />
          </svg>
        )}
      </button>

      {isMenuOpen && (
        <div className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-bronze/60 bg-obsidian/95 backdrop-blur-md p-5 shadow-xl animate-contentFade z-50">
          {user ? (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-crimson text-cream text-sm font-mono uppercase shrink-0">
                  {initial}
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-cream truncate">{user.name}</p>
                  <p className="text-xs text-taupe truncate">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={logout}
                className="w-full rounded-full border border-cream/20 text-cream text-xs tracking-[0.15em] uppercase font-mono py-2 hover:bg-cream hover:text-obsidian transition-colors duration-300"
              >
                Log Out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* Tabs */}
              <div className="flex rounded-full bg-bronze/30 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setTab("login");
                    setError("");
                  }}
                  className={`flex-1 rounded-full text-xs tracking-[0.1em] uppercase font-mono py-1.5 transition-colors duration-300 ${
                    tab === "login"
                      ? "bg-cream text-obsidian"
                      : "text-cream/70 hover:text-cream"
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab("signup");
                    setError("");
                  }}
                  className={`flex-1 rounded-full text-xs tracking-[0.1em] uppercase font-mono py-1.5 transition-colors duration-300 ${
                    tab === "signup"
                      ? "bg-cream text-obsidian"
                      : "text-cream/70 hover:text-cream"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {tab === "login" ? (
                <form onSubmit={handleLoginSubmit} className="flex flex-col gap-3">
                  <Field label="Email">
                    <input
                      type="email"
                      value={loginForm.email}
                      onChange={(e) =>
                        setLoginForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className={inputClass()}
                    />
                  </Field>
                  <Field label="Password">
                    <input
                      type="password"
                      value={loginForm.password}
                      onChange={(e) =>
                        setLoginForm((f) => ({ ...f, password: e.target.value }))
                      }
                      className={inputClass()}
                    />
                  </Field>
                  {error && <p className="text-[11px] text-crimson">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-1 w-full rounded-full bg-crimson text-cream text-xs tracking-[0.15em] uppercase font-mono py-2 hover:bg-crimson/85 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300"
                  >
                    {submitting ? "Logging In..." : "Log In"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSignupSubmit} className="flex flex-col gap-3">
                  <Field label="Name">
                    <input
                      type="text"
                      value={signupForm.name}
                      onChange={(e) =>
                        setSignupForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className={inputClass()}
                    />
                  </Field>
                  <Field label="Email">
                    <input
                      type="email"
                      value={signupForm.email}
                      onChange={(e) =>
                        setSignupForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className={inputClass()}
                    />
                  </Field>
                  <Field label="Password">
                    <input
                      type="password"
                      value={signupForm.password}
                      onChange={(e) =>
                        setSignupForm((f) => ({ ...f, password: e.target.value }))
                      }
                      className={inputClass()}
                    />
                  </Field>
                  {error && <p className="text-[11px] text-crimson">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-1 w-full rounded-full bg-crimson text-cream text-xs tracking-[0.15em] uppercase font-mono py-2 hover:bg-crimson/85 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300"
                  >
                    {submitting ? "Creating Account..." : "Create Account"}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[10px] tracking-[0.15em] uppercase text-taupe">
        {label}
      </span>
      {children}
    </label>
  );
}

function inputClass() {
  return "bg-transparent border-b border-bronze/50 px-1 py-1.5 text-sm text-bone focus:outline-none focus:border-cream transition-colors duration-300";
}