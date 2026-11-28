"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Page() {
  const [watches, setWatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWatches() {
      const res = await fetch("/api/watches");
      const data = await res.json();
      setWatches(data);
      setLoading(false);
    }
    fetchWatches();
  }, []);

  if (loading) {
    return (
      <div style={{ maxWidth: 980, margin: "48px auto", padding: "0 20px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 980, margin: "36px auto", padding: "0 20px", fontFamily: "system-ui, sans-serif" }}>
      <header style={{ textAlign: "center", marginBottom: 28 }}>
        <h1 style={{ margin: "0 0 6px", fontSize: "2.1rem", fontWeight: 700 }}>
          Watch Log
        </h1>
        <p style={{ margin: "0 0 18px", fontSize: "1rem", opacity: 0.8 }}>
          Watch Rotation, Accuracy &amp; Service Tracker
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <Link
            href="/watches/new"
            style={{
              display: "inline-block",
              padding: "8px 16px",
              borderRadius: 8,
              border: "1px solid #d1d5db",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            + Add New Watch
          </Link>
          <Link
            href="/watches/recommendation"
            style={{
              display: "inline-block",
              padding: "8px 16px",
              borderRadius: 8,
              border: "1px solid #d1d5db",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Recommendation for Today
          </Link>
        </div>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 20,
        }}
      >
        {watches.map((item) => (
          <article
            key={item.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              padding: 18,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              minWidth: 0,
            }}
          >
            {item.coverimage && (
              <img
                src={item.coverimage}
                alt={`${item.brand} ${item.model}`}
                style={{
                  width: "100%",
                  maxWidth: 340,
                  height: 190,
                  objectFit: "cover",
                  borderRadius: 8,
                  marginBottom: 14,
                }}
              />
            )}

            <h2 style={{ margin: "0 0 6px", fontSize: "1.15rem" }}>
              {item.brand} {item.model}
            </h2>

            <p style={{ margin: "4px 0", fontSize: "0.92rem" }}>
              <strong>Movement:</strong> {item.movement} · <strong>Strap:</strong> {item.strap}
            </p>

            <p style={{ margin: "4px 0", fontSize: "0.92rem" }}>
              <strong>Accuracy:</strong> {item.accuracy_spd} s/day · <strong>Wears:</strong> {item.wear_count} · <strong>Last Worn:</strong> {item.last_worn || "—"}
            </p>

            {item.service_note && (
              <p style={{ margin: "8px 0 14px", fontSize: "0.9rem", maxWidth: 380 }}>
                <strong>Service / Notes:</strong> {item.service_note}
              </p>
            )}

            <div style={{ marginTop: "auto", paddingTop: 6 }}>
              <Link
                href={`/watches/${item.id}`}
                style={{
                  display: "inline-block",
                  padding: "6px 14px",
                  borderRadius: 6,
                  border: "1px solid #d1d5db",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                }}
              >
                View Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}