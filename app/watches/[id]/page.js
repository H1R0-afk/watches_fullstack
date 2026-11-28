"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function Page() {
  const { id } = useParams();
  const router = useRouter();
  const [watch, setWatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchWatch() {
      const res = await fetch(`/api/watches/${id}`);
      if (res.ok) {
        const data = await res.json();
        setWatch(data);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data?.message || "Not found");
      }
      setLoading(false);
    }
    fetchWatch();
  }, [id]);

  async function onDelete() {
    if (!confirm("Delete this watch? This cannot be undone.")) return;
    setDeleting(true);
    setError("");
    try {
      const res = await fetch(`/api/watches/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || data?.message || "Delete failed");
      router.push("/watches");
    } catch (e) {
      setError(e.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div style={{ maxWidth: 640, margin: "48px auto", padding: "0 20px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
        Loading...
      </div>
    );
  }

  if (!watch) {
    return (
      <div style={{ maxWidth: 640, margin: "48px auto", padding: "0 20px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
        {error || "Not found."}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "36px auto", padding: "0 20px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ margin: "0 0 16px", fontSize: "1.75rem" }}>
        {watch.brand} {watch.model}
      </h1>

      {watch.coverimage && (
        <img
          src={watch.coverimage}
          alt={watch.model}
          style={{
            width: "100%",
            maxWidth: 360,
            height: 240,
            objectFit: "cover",
            borderRadius: 10,
            margin: "0 auto 18px",
            display: "block",
          }}
        />
      )}

      <p style={{ margin: "6px 0" }}><strong>Movement:</strong> {watch.movement}</p>
      <p style={{ margin: "6px 0" }}><strong>Strap:</strong> {watch.strap}</p>
      <p style={{ margin: "6px 0" }}><strong>Accuracy:</strong> {watch.accuracy_spd} s/day</p>
      <p style={{ margin: "6px 0" }}><strong>Last Worn:</strong> {watch.last_worn || "—"}</p>
      <p style={{ margin: "6px 0" }}><strong>Wear Count:</strong> {watch.wear_count}</p>
      <p style={{ margin: "6px 0" }}><strong>Service / Notes:</strong> {watch.service_note || "—"}</p>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 14, marginTop: 22 }}>
        <Link
          href={`/watches/${id}/edit`}
          style={{ padding: "7px 14px", borderRadius: 6, border: "1px solid #d1d5db", textDecoration: "none" }}
        >
          Edit
        </Link>
        <button
          onClick={onDelete}
          disabled={deleting}
          style={{ padding: "7px 14px", borderRadius: 6, border: "1px solid #d1d5db", cursor: "pointer" }}
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
        <Link
          href="/watches"
          style={{ padding: "7px 14px", borderRadius: 6, border: "1px solid #d1d5db", textDecoration: "none" }}
        >
          Back
        </Link>
      </div>

      {error && <div style={{ color: "crimson", marginTop: 12 }}>{error}</div>}
    </div>
  );
}