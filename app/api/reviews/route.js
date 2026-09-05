import { NextResponse } from "next/server";
import db from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const rows = db
    .prepare(
      "SELECT id, author, quote, rating, source, created_at FROM reviews ORDER BY id DESC"
    )
    .all();

  return NextResponse.json(rows);
}

export async function POST(request) {
  const body = await request.json();
  const { author, quote, rating } = body;

  if (!author?.trim() || !quote?.trim()) {
    return NextResponse.json(
      { error: "Name and review text are required." },
      { status: 400 }
    );
  }

  const safeRating = Number(rating);
  if (!Number.isInteger(safeRating) || safeRating < 1 || safeRating > 5) {
    return NextResponse.json(
      { error: "Rating must be a whole number from 1 to 5." },
      { status: 400 }
    );
  }

  const stmt = db.prepare(
    "INSERT INTO reviews (author, quote, rating, source) VALUES (?, ?, ?, ?)"
  );
  const result = stmt.run(author.trim(), quote.trim(), safeRating, "Website");

  const newReview = db
    .prepare(
      "SELECT id, author, quote, rating, source, created_at FROM reviews WHERE id = ?"
    )
    .get(result.lastInsertRowid);

  return NextResponse.json(newReview, { status: 201 });
}