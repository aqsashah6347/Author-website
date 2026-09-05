"use client";

import { useRouter } from "next/navigation";

export default function AdminHome() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <main style={{ minHeight: "100vh", padding: 40, background: "#141210", color: "#e8e3d8" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Admin</h1>
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 14px",
            borderRadius: 8,
            border: "1px solid #33302b",
            background: "transparent",
            color: "#e8e3d8",
            cursor: "pointer",
          }}
        >
          Log out
        </button>
      </div>
      <p style={{ opacity: 0.7 }}>
        You're logged in. Pencil-icon inline editing on the public pages is next —
        browse the site normally and edit icons will appear once that's wired up.
      </p>
    </main>
  );
}