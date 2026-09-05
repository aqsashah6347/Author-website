"use client";

import Link from "next/link";
import { useEditMode } from "@/context/EditModeContext";

// Only ever renders anything for the logged-in admin. Sits fixed in the
// corner on every page so they can flip between "editing" (pencils showing)
// and "viewing" (site exactly as visitors see it) without leaving the page.
export default function EditModeToggle() {
  const { isAdmin, checked, editMode, toggleEditMode } = useEditMode();

  if (!checked || !isAdmin) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex items-center gap-2 rounded-full border border-bronze bg-obsidian/95 px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur">
      <button
        type="button"
        onClick={toggleEditMode}
        className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] uppercase tracking-[0.15em] transition-colors ${
          editMode
            ? "bg-cream text-obsidian"
            : "bg-transparent text-cream/80 hover:text-cream"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            editMode ? "bg-obsidian" : "bg-taupe"
          }`}
        />
        {editMode ? "Editing" : "Viewing"}
      </button>
      <Link
        href="/admin"
        className="text-[11px] uppercase tracking-[0.15em] text-taupe hover:text-cream transition-colors px-1"
      >
        Admin
      </Link>
    </div>
  );
}