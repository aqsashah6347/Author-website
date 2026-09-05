import { NextResponse } from "next/server";
import db from "@/lib/db";

// Small generic CRUD factory so every resource route is just a few lines.
// Table/column names below are always hard-coded at the call site (never
// taken from the request), so building the SQL with them is safe.

// Collection handlers: GET (list, ordered) + POST (create a row).
export function collectionHandlers(table, { orderBy = "sort_order", idColumn = "id" } = {}) {
  return {
    async GET() {
      const rows = db.prepare(`SELECT * FROM "${table}" ORDER BY "${orderBy}"`).all();
      return NextResponse.json(rows);
    },
    async POST(request) {
      const body = await request.json();
      const columns = Object.keys(body);
      if (columns.length === 0) {
        return NextResponse.json({ error: "No fields provided." }, { status: 400 });
      }
      const columnList = columns.map((c) => `"${c}"`).join(", ");
      const placeholders = columns.map((c) => `@${c}`).join(", ");
      const stmt = db.prepare(
        `INSERT INTO "${table}" (${columnList}) VALUES (${placeholders})`
      );
      const result = stmt.run(body);
      const lookupValue = idColumn === "id" ? result.lastInsertRowid : body[idColumn];
      const created = db
        .prepare(`SELECT * FROM "${table}" WHERE "${idColumn}" = ?`)
        .get(lookupValue);
      return NextResponse.json(created, { status: 201 });
    },
  };
}

// Item handlers: GET one, PATCH (partial update), DELETE. Every dynamic
// route folder is named [key] so params.key always holds the slug/id.
export function itemHandlers(table, { idColumn = "id" } = {}) {
  return {
    async GET(request, { params }) {
      const { key } = await params;
      const row = db.prepare(`SELECT * FROM "${table}" WHERE "${idColumn}" = ?`).get(key);
      if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
      return NextResponse.json(row);
    },
    async PATCH(request, { params }) {
      const { key } = await params;
      const body = await request.json();
      const columns = Object.keys(body);
      if (columns.length === 0) {
        return NextResponse.json({ error: "No fields provided." }, { status: 400 });
      }
      const setClause = columns.map((c) => `"${c}" = @${c}`).join(", ");
      const result = db
        .prepare(`UPDATE "${table}" SET ${setClause} WHERE "${idColumn}" = @__key`)
        .run({ ...body, __key: key });
      if (result.changes === 0) {
        return NextResponse.json({ error: "Not found." }, { status: 404 });
      }
      const updated = db.prepare(`SELECT * FROM "${table}" WHERE "${idColumn}" = ?`).get(key);
      return NextResponse.json(updated);
    },
    async DELETE(request, { params }) {
      const { key } = await params;
      const result = db.prepare(`DELETE FROM "${table}" WHERE "${idColumn}" = ?`).run(key);
      if (result.changes === 0) {
        return NextResponse.json({ error: "Not found." }, { status: 404 });
      }
      return NextResponse.json({ ok: true });
    },
  };
}

// Singleton handlers for one-row tables (id is always 1): GET + PATCH only.
export function singletonHandlers(table) {
  return {
    async GET() {
      const row = db.prepare(`SELECT * FROM "${table}" WHERE id = 1`).get();
      return NextResponse.json(row || null);
    },
    async PATCH(request) {
      const body = await request.json();
      const columns = Object.keys(body);
      if (columns.length === 0) {
        return NextResponse.json({ error: "No fields provided." }, { status: 400 });
      }
      const setClause = columns.map((c) => `"${c}" = @${c}`).join(", ");
      db.prepare(`UPDATE "${table}" SET ${setClause} WHERE id = 1`).run(body);
      const updated = db.prepare(`SELECT * FROM "${table}" WHERE id = 1`).get();
      return NextResponse.json(updated);
    },
  };
}
