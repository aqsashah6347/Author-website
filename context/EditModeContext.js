"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const EditModeContext = createContext(null);

// Wraps the whole app. Figures out (via the admin_session cookie, through
// /api/auth/me) whether the current visitor is the logged-in admin, and if
// so, exposes an `editMode` flag that <Editable> components check before
// showing their pencil icons. Regular visitors always get isAdmin: false,
// so canEdit is always false for them and every <Editable> just renders
// plain content.

export function EditModeProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [checked, setChecked] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await res.json();
      const authed = Boolean(data?.isAuthed);
      setIsAdmin(authed);
      // Default edit mode on as soon as we detect an admin session, so
      // pencils show up right away after logging in. If the session drops
      // (e.g. logout in another tab), force edit mode back off.
      setEditMode((prev) => (authed ? prev || true : false));
    } catch (err) {
      console.error("Failed to check admin session", err);
      setIsAdmin(false);
      setEditMode(false);
    } finally {
      setChecked(true);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggleEditMode = useCallback(() => {
    setEditMode((prev) => !prev);
  }, []);

  const value = {
    isAdmin,
    checked,
    editMode,
    canEdit: isAdmin && editMode,
    setEditMode,
    toggleEditMode,
    refreshAdminStatus: refresh,
  };

  return (
    <EditModeContext.Provider value={value}>
      {children}
    </EditModeContext.Provider>
  );
}

export function useEditMode() {
  const ctx = useContext(EditModeContext);
  if (!ctx) {
    throw new Error("useEditMode must be used within an EditModeProvider");
  }
  return ctx;
}