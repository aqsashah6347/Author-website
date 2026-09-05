"use client";

import { useEffect, useRef, useState } from "react";
import { useEditMode } from "@/context/EditModeContext";

// Generic inline-edit wrapper.
//
//   <Editable
//     as="h1"
//     value={book.title}
//     endpoint={`/api/books/${book.slug}`}
//     field="title"
//     className="font-serif text-4xl text-cream"
//   />
//
// For visitors (or when edit mode is off) this renders exactly like a
// plain <Tag className={className}>{value}</Tag> — no extra markup, no
// behavior change. Only when the logged-in admin has edit mode on does it
// grow a pencil icon that turns into an input/textarea and PATCHes
// `endpoint` with `{ [field]: newValue }` on save.

function PencilIcon({ className }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M13.4 3.3l3.3 3.3L7.2 16.1H3.9v-3.3L13.4 3.3z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Editable({
  value,
  endpoint,
  field,
  as: Tag = "span",
  multiline = false,
  className = "",
  placeholder = "Click the pencil to add text",
  onSaved,
}) {
  const { canEdit } = useEditMode();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  // Keep the draft in sync if the underlying value changes from outside
  // (e.g. another tab saved it) while we're not mid-edit.
  useEffect(() => {
    if (!editing) setDraft(value ?? "");
  }, [value, editing]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      const len = inputRef.current.value.length;
      inputRef.current.setSelectionRange?.(len, len);
    }
  }, [editing]);

  // Not the admin, or edit mode is off: render plain content, nothing else.
  if (!canEdit) {
    return <Tag className={className}>{value}</Tag>;
  }

  async function handleSave() {
    const nextValue = draft;
    if (nextValue === (value ?? "")) {
      setEditing(false);
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: nextValue }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || "Couldn't save that change.");
      }
      setEditing(false);
      onSaved?.(data?.[field] ?? nextValue, data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    setDraft(value ?? "");
    setEditing(false);
    setError(null);
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      handleCancel();
    }
    if (e.key === "Enter" && !multiline) {
      e.preventDefault();
      handleSave();
    }
  }

  if (editing) {
    const Field = multiline ? "textarea" : "input";
    return (
      <span className="editable-editing not-prose inline-block w-full max-w-full align-middle">
        <Field
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          disabled={saving}
          rows={multiline ? 4 : undefined}
          placeholder={placeholder}
          className={`w-full rounded-[2px] border border-dashed border-bronze bg-obsidian-deep px-2 py-1 text-cream outline-none focus:border-cream/70 disabled:opacity-60 ${className}`}
        />
        {error && (
          <span className="mt-1 block text-[11px] text-crimson">{error}</span>
        )}
      </span>
    );
  }

  return (
    <Tag className={`${className} group/editable relative`}>
      {value ? (
        value
      ) : (
        <span className="italic text-taupe/70">{placeholder}</span>
      )}
      <button
        type="button"
        onClick={() => setEditing(true)}
        aria-label={`Edit ${field}`}
        className="ml-1.5 inline-flex align-middle opacity-0 transition-opacity group-hover/editable:opacity-100 hover:!opacity-100 text-cream/80 hover:text-cream"
        style={{ width: "0.85em", height: "0.85em" }}
      >
        <PencilIcon className="h-full w-full" />
      </button>
    </Tag>
  );
}