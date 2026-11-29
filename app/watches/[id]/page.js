"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

function getWarrantyNotice(warrantyDate) {
  if (!warrantyDate) return "Not recorded";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(warrantyDate);
  if (Number.isNaN(expiry.getTime())) return warrantyDate;
  const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return `${warrantyDate} (Expired ${Math.abs(diffDays)} days ago)`;
  if (diffDays <= 60) return `${warrantyDate} (Expiring in ${diffDays} days — schedule checkup)`;
  return `${warrantyDate} (${diffDays} days remaining)`;
}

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

  const headingFont = "Georgia, 'Times New Roman', serif";
  const bodyFont = "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif";

  if (loading) {
    return (
      <div style={{ maxWidth: 640, margin: "64px auto", padding: "0 20px", textAlign: "center", fontFamily: bodyFont, color: "#c9bfae" }}>
        Loading watch details...
      </div>
    );
  }

  if (!watch) {
    return (
      <div style={{ maxWidth: 640, margin: "64px auto", padding: "0 20px", textAlign: "center", fontFamily: bodyFont, color: "#c9bfae" }}>
        {error || "Not found."}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 620, margin: "40px auto 56px", padding: "0 20px", textAlign: "center", fontFamily: bodyFont }}>
      <p style={{ margin: "0 0 6px", fontSize: "0.78rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c8a96e" }}>
        Timepiece Dossier
      </p>
      <h1 style={{ margin: "0 0 22px", fontSize: "1.95rem", fontFamily: headingFont, color: "#f7f2e8" }}>
        {watch.brand} {watch.model}
      </h1>

      <div
        style={{
          background: "linear-gradient(180deg, #1d1a17 0%, #171412 100%)",
          border: "1px solid #2e2923",
          borderRadius: 14,
          padding: 24,
          boxShadow: "0 10px 24px rgba(0, 0, 0, 0.38)",
        }}
      >
        {watch.coverimage && (
          <div
            style={{
              width: "100%",
              maxWidth: 380,
              padding: 4,
              borderRadius: 10,
              backgroundColor: "#110f0d",
              border: "1px solid #2c2620",
              margin: "0 auto 16px",
            }}
          >
            <img
              src={watch.coverimage}
              alt={watch.model}
              style={{
                width: "100%",
                height: 230,
                objectFit: "cover",
                borderRadius: 7,
                display: "block",
              }}
            />
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          <span
            style={{
              padding: "3px 10px",
              borderRadius: 999,
              fontSize: "0.78rem",
              fontWeight: 600,
              backgroundColor: "#26221c",
              color: "#d9be89",
              border: "1px solid #443929",
            }}
          >
            {watch.movement}
          </span>
          <span
            style={{
              padding: "3px 10px",
              borderRadius: 999,
              fontSize: "0.78rem",
              fontWeight: 600,
              backgroundColor: "#1e241d",
              color: "#b8c7a6",
              border: "1px solid #344031",
            }}
          >
            {Number(watch.accuracy_spd) === 0 ? "0.00 s/day" : `${watch.accuracy_spd} s/day`}
          </span>
        </div>

        <div style={{ borderTop: "1px solid #2b2620", paddingTop: 14, fontSize: "0.95rem", color: "#cfc6b6", lineHeight: 1.75 }}>
          <p style={{ margin: "4px 0" }}>
            <strong style={{ color: "#e8dfd0" }}>Strap:</strong> {watch.strap}
          </p>
          <p style={{ margin: "4px 0" }}>
            <strong style={{ color: "#e8dfd0" }}>Last Worn:</strong> {watch.last_worn || "—"}
          </p>
          <p style={{ margin: "4px 0" }}>
            <strong style={{ color: "#e8dfd0" }}>Date of Purchase:</strong> {watch.purchase_date || "—"}
          </p>
          <p style={{ margin: "4px 0" }}>
            <strong style={{ color: "#e8dfd0" }}>Service Warranty:</strong> {getWarrantyNotice(watch.warranty_date)}
          </p>
          <p style={{ margin: "6px 0 0", color: "#b8ae9e" }}>
            <strong style={{ color: "#e8dfd0" }}>Service / Notes:</strong> {watch.service_note || "—"}
          </p>
        </div>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
          <Link
            href={`/watches/${id}/edit`}
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              backgroundColor: "#c8a96e",
              color: "#161310",
              border: "1px solid #d7ba82",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "0.9rem",
            }}
          >
            Edit
          </Link>
          <button
            onClick={onDelete}
            disabled={deleting}
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              backgroundColor: "#2a1b19",
              color: "#e6a69e",
              border: "1px solid #59322e",
              fontFamily: bodyFont,
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
            }}
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
          <Link
            href="/watches"
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              backgroundColor: "#221e1a",
              color: "#e2c893",
              border: "1px solid #493d2c",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            Back
          </Link>
        </div>

        {error && <div style={{ color: "#e6a69e", marginTop: 14 }}>{error}</div>}
      </div>
    </div>
  );
}