"use client";

import OptionWheel from "./OptionWheel";

const BLOG_POSTS = [
  { label: "The Silent Corridor", href: "/blog/the-silent-corridor" },
  { label: "Letters Never Sent", href: "/blog/letters-never-sent" },
  { label: "Autumn's Last Breath", href: "/blog/autumns-last-breath" },
  { label: "Notes from the Attic", href: "/blog/notes-from-the-attic" },
  { label: "The Unfinished Draft", href: "/blog/the-unfinished-draft" },
  { label: "Between Two Chapters", href: "/blog/between-two-chapters" },
];

const POSTERS = [
  "The Hollow Estate",
  "Whispers of Ash",
  "The Cartographer's Grief",
  "Ember & Bone",
  "The Quiet Inheritance",
  "Salt for the Dead",
];

export default function BlogsPostersWheel() {
  return (
    <section
      id="articles"
      className="relative min-h-screen w-full bg-obsidian overflow-hidden flex items-stretch"
    >
      {/* left: blogs */}
      <div className="relative flex-1 flex flex-col justify-center">
        <span className="absolute top-16 left-16 text-[10px] tracking-[0.35em] uppercase text-taupe">
          Blogs
        </span>
        <OptionWheel
          items={BLOG_POSTS}
          defaultSelected={2}
          textColor="#8c857b"
          activeColor="#f4f0eb"
          side="left"
          fontSize={2.1}
          spacing={1.4}
          curve={1}
          tilt={6}
          blur={2}
          fade={0.28}
          smoothing={250}
          inset={80}
          loop={false}
          draggable
        />
      </div>

      {/* divider */}
      <div className="hidden md:block w-px bg-bronze/50 my-24" />

      {/* right: posters */}
      <div className="relative flex-1 flex flex-col justify-center">
        <span className="absolute top-16 right-16 text-[10px] tracking-[0.35em] uppercase text-taupe">
          Posters
        </span>
        <OptionWheel
          items={POSTERS}
          defaultSelected={2}
          textColor="#8c857b"
          activeColor="#f4f0eb"
          side="right"
          fontSize={2.1}
          spacing={1.4}
          curve={1}
          tilt={6}
          blur={2}
          fade={0.28}
          smoothing={250}
          inset={80}
          loop={false}
          draggable
        />
      </div>
    </section>
  );
}