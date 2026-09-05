// One-time seed: loads the placeholder content from data/*.js into SQLite.
// Safe to re-run — it skips any table that already has rows, so it will
// never duplicate data or overwrite edits you've made from the admin panel.
//
// Run with:  node scripts/seed.mjs

import db from "../lib/db.js";
import { books } from "../data/books.js";
import { posterCategories, posters } from "../data/posters.js";
import { blogPosts } from "../data/blog-posts.js";
import {
  readerReviews,
  awards,
  thesisResearch,
  stats,
  pressMentions,
  spotlightQuote,
  praisePhrases,
} from "../data/reviews-recognition.js";

function isEmpty(table) {
  const row = db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get();
  return row.n === 0;
}

function seedBooks() {
  if (!isEmpty("books")) return console.log("books already seeded, skipping");
  const stmt = db.prepare(`
    INSERT INTO books
      (slug, title, author, genre, tagline, description, editor, release_date,
       format, features, isbn, price, stock, reviewer, reviewer_title, quote, cover, sort_order)
    VALUES (@slug, @title, @author, @genre, @tagline, @description, @editor, @releaseDate,
            @format, @features, @isbn, @price, @stock, @reviewer, @reviewerTitle, @quote, @cover, @sort_order)
  `);
  books.forEach((b, i) => stmt.run({ ...b, sort_order: i }));
  console.log(`seeded ${books.length} books`);
}

function seedPosterCategories() {
  if (!isEmpty("poster_categories")) return console.log("poster_categories already seeded, skipping");
  const stmt = db.prepare(`INSERT INTO poster_categories (name, sort_order) VALUES (?, ?)`);
  posterCategories.forEach((name, i) => stmt.run(name, i));
  console.log(`seeded ${posterCategories.length} poster categories`);
}

function seedPosters() {
  if (!isEmpty("posters")) return console.log("posters already seeded, skipping");
  const stmt = db.prepare(`
    INSERT INTO posters (slug, title, subtitle, category, edition, year, art, sort_order)
    VALUES (@slug, @title, @subtitle, @category, @edition, @year, @art, @sort_order)
  `);
  posters.forEach((p, i) => stmt.run({ ...p, sort_order: i }));
  console.log(`seeded ${posters.length} posters`);
}

function seedBlogPosts() {
  if (!isEmpty("blog_posts")) return console.log("blog_posts already seeded, skipping");
  const stmt = db.prepare(`
    INSERT INTO blog_posts (slug, title, tag, date, excerpt, cover, views, content, sort_order)
    VALUES (@slug, @title, @tag, @date, @excerpt, @cover, @views, @content, @sort_order)
  `);
  blogPosts.forEach((p, i) =>
    stmt.run({ ...p, content: JSON.stringify(p.content), sort_order: i })
  );
  console.log(`seeded ${blogPosts.length} blog posts`);
}

function seedReaderReviews() {
  if (!isEmpty("reader_reviews")) return console.log("reader_reviews already seeded, skipping");
  const stmt = db.prepare(`
    INSERT INTO reader_reviews (quote, author, source, rating, sort_order)
    VALUES (@quote, @author, @source, @rating, @sort_order)
  `);
  readerReviews.forEach((r, i) => stmt.run({ ...r, sort_order: i }));
  console.log(`seeded ${readerReviews.length} reader reviews`);
}

function seedAwards() {
  if (!isEmpty("awards")) return console.log("awards already seeded, skipping");
  const stmt = db.prepare(`
    INSERT INTO awards (title, org, year, icon, featured, sort_order)
    VALUES (@title, @org, @year, @icon, @featured, @sort_order)
  `);
  awards.forEach((a, i) => stmt.run({ ...a, featured: a.featured ? 1 : 0, sort_order: i }));
  console.log(`seeded ${awards.length} awards`);
}

function seedThesis() {
  if (!isEmpty("thesis_research")) return console.log("thesis_research already seeded, skipping");
  db.prepare(`
    INSERT INTO thesis_research (id, university, university_initials, researcher, title, extract)
    VALUES (1, @university, @universityInitials, @researcher, @title, @extract)
  `).run(thesisResearch);
  console.log("seeded thesis_research");
}

function seedStats() {
  if (!isEmpty("stats")) return console.log("stats already seeded, skipping");
  const stmt = db.prepare(`INSERT INTO stats (value, label, icon, sort_order) VALUES (@value, @label, @icon, @sort_order)`);
  stats.forEach((s, i) => stmt.run({ ...s, sort_order: i }));
  console.log(`seeded ${stats.length} stats`);
}

function seedPressMentions() {
  if (!isEmpty("press_mentions")) return console.log("press_mentions already seeded, skipping");
  const stmt = db.prepare(`INSERT INTO press_mentions (outlet, blurb, sort_order) VALUES (@outlet, @blurb, @sort_order)`);
  pressMentions.forEach((p, i) => stmt.run({ ...p, sort_order: i }));
  console.log(`seeded ${pressMentions.length} press mentions`);
}

function seedSpotlightQuote() {
  if (!isEmpty("spotlight_quote")) return console.log("spotlight_quote already seeded, skipping");
  db.prepare(`INSERT INTO spotlight_quote (id, quote, author, role) VALUES (1, @quote, @author, @role)`).run(spotlightQuote);
  console.log("seeded spotlight_quote");
}

function seedPraisePhrases() {
  if (!isEmpty("praise_phrases")) return console.log("praise_phrases already seeded, skipping");
  const stmt = db.prepare(`INSERT INTO praise_phrases (phrase, sort_order) VALUES (?, ?)`);
  praisePhrases.forEach((p, i) => stmt.run(p, i));
  console.log(`seeded ${praisePhrases.length} praise phrases`);
}

seedBooks();
seedPosterCategories();
seedPosters();
seedBlogPosts();
seedReaderReviews();
seedAwards();
seedThesis();
seedStats();
seedPressMentions();
seedSpotlightQuote();
seedPraisePhrases();

console.log("Seed complete.");
