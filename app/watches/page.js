"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Page() {
  const [watches, setWatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    async function fetchWatches() {
      const res = await fetch("/api/watches");
      const data = await res.json();
      setWatches(data);
      setLoading(false);
    }
    fetchWatches();
  }, []);

  const headingFont = "Georgia, 'Times New Roman', serif";
  const bodyFont = "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif";

  if (loading) {
    return (
      <div style={{ maxWidth: 980, margin: "64px auto", padding: "0 20px", textAlign: "center", fontFamily: bodyFont, color: "#c9bfae" }}>
        Loading collection...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 980, margin: "36px auto 56px", padding: "0 20px", fontFamily: bodyFont }}>
      <header style={{ textAlign: "center", marginBottom: 34 }}>
        <p style={{ margin: "0 0 6px", fontSize: "0.78rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#c8a96e" }}>
          Personal Horology Archive
        </p>
        <h1 style={{ margin: "0 0 8px", fontSize: "2.45rem", fontWeight: 700, fontFamily: headingFont, letterSpacing: "0.04em", color: "#f7f2e8" }}>
          Watch Log
        </h1>
        <p style={{ margin: "0 auto 22px", fontSize: "1.02rem", fontStyle: "italic", color: "#b8ae9e", letterSpacing: "0.02em" }}>
          Watch Rotation, Accuracy &amp; Service Tracker
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <Link
            href="/watches/new"
            style={{
              display: "inline-block",
              padding: "9px 18px",
              borderRadius: 8,
              backgroundColor: "#c8a96e",
              color: "#161310",
              border: "1px solid #d7ba82",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "0.92rem",
              letterSpacing: "0.02em",
            }}
          >
            + Add New Watch
          </Link>
          <Link
            href="/watches/recommendation"
            style={{
              display: "inline-block",
              padding: "9px 18px",
              borderRadius: 8,
              backgroundColor: "#1e1b18",
              color: "#e6dccb",
              border: "1px solid #3c352d",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.92rem",
              letterSpacing: "0.02em",
            }}
          >
            Recommendation for Today
          </Link>
        </div>

        <div style={{ width: 90, height: 1, backgroundColor: "#3a3229", margin: "26px auto 0" }} />
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 22,
        }}
      >
        {watches.map((item) => {
          const isHovered = hoveredId === item.id;
          return (
            <article
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                background: "linear-gradient(180deg, #1d1a17 0%, #171412 100%)",
                border: isHovered ? "1px solid #8d7449" : "1px solid #2e2923",
                borderRadius: 14,
                padding: 20,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                minWidth: 0,
                boxShadow: isHovered
                  ? "0 12px 26px rgba(0, 0, 0, 0.45)"
                  : "0 6px 16px rgba(0, 0, 0, 0.3)",
                transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                transition: "all 0.2s ease",
              }}
            >
              {item.coverimage && (
                <div
                  style={{
                    width: "100%",
                    maxWidth: 350,
                    padding: 4,
                    borderRadius: 10,
                    backgroundColor: "#110f0d",
                    border: "1px solid #2c2620",
                    marginBottom: 14,
                  }}
                >
                  <img
                    src={item.coverimage}
                    alt={`${item.brand} ${item.model}`}
                    style={{
                      width: "100%",
                      height: 195,
                      objectFit: "cover",
                      borderRadius: 7,
                      display: "block",
                    }}
                  />
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 8,
                  flexWrap: "wrap",
                  marginBottom: 10,
                }}
              >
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
                  {item.movement}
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
                  {Number(item.accuracy_spd) === 0 ? "0.00 s/day" : `${item.accuracy_spd} s/day`}
                </span>
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: 999,
                    fontSize: "0.78rem",
                    backgroundColor: "#211e1b",
                    color: "#c5bba9",
                    border: "1px solid #35302a",
                  }}
                >
                  {item.wear_count} wears
                </span>
              </div>

              <h2 style={{ margin: "0 0 6px", fontSize: "1.22rem", fontFamily: headingFont, letterSpacing: "0.02em", color: "#f7f2e8" }}>
                {item.brand} {item.model}
              </h2>

              <p style={{ margin: "4px 0", fontSize: "0.92rem", color: "#cfc6b6" }}>
                <strong style={{ color: "#e8dfd0" }}>Strap:</strong> {item.strap} · <strong style={{ color: "#e8dfd0" }}>Last Worn:</strong> {item.last_worn || "—"}
              </p>

              {item.service_note && (
                <p style={{ margin: "8px 0 16px", fontSize: "0.89rem", maxWidth: 380, color: "#a99f8e", lineHeight: 1.45 }}>
                  <strong style={{ color: "#cfc5b4" }}>Service / Notes:</strong> {item.service_note}
                </p>
              )}

              <div style={{ marginTop: "auto", paddingTop: 6 }}>
                <Link
                  href={`/watches/${item.id}`}
                  style={{
                    display: "inline-block",
                    padding: "7px 16px",
                    borderRadius: 7,
                    backgroundColor: "#221e1a",
                    color: "#e2c893",
                    border: "1px solid #493d2c",
                    textDecoration: "none",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                  }}
                >
                  View Details
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}