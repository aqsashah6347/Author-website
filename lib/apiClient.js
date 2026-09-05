// Thin client-side helpers for talking to our own /api/* routes.
//
// The SQLite tables in lib/db.js use snake_case columns (release_date,
// reviewer_title, ...) but every component was originally written against
// the camelCase shape in data/*.js (releaseDate, reviewerTitle, ...).
// mapKeysToCamel() bridges that gap so pages can swap a static import for
// a fetch call without rewriting how they read the object.

function toCamel(key) {
  return key.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
}

export function mapKeysToCamel(row) {
  if (!row || typeof row !== "object") return row;
  const out = {};
  for (const [key, value] of Object.entries(row)) {
    out[toCamel(key)] = value;
  }
  return out;
}

async function apiGet(path) {
  const res = await fetch(path, { cache: "no-store" });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error || `Request to ${path} failed (${res.status})`);
  }
  return res.json();
}

// ---- Books ----

export async function fetchBooks() {
  const rows = await apiGet("/api/books");
  return rows.map(mapKeysToCamel);
}

export async function fetchBook(slug) {
  const row = await apiGet(`/api/books/${slug}`);
  return mapKeysToCamel(row);
}