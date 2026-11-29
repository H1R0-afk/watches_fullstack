"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

function getWarrantyStatus(warrantyDate) {
  if (!warrantyDate) {
    return { label: "No Warranty Date", tone: "neutral", daysLeft: null };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(warrantyDate);
  if (Number.isNaN(expiry.getTime())) {
    return { label: `Warranty: ${warrantyDate}`, tone: "neutral", daysLeft: null };
  }
  const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) {
    return { label: `Warranty Expired (${warrantyDate})`, tone: "expired", daysLeft: diffDays };
  }
  if (diffDays <= 60) {
    return { label: `Warranty Ends in ${diffDays}d (${warrantyDate})`, tone: "warning", daysLeft: diffDays };
  }
  return { label: `Warranty Until ${warrantyDate}`, tone: "active", daysLeft: diffDays };
}

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function Page() {
  const [watches, setWatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [hoveredId, setHoveredId] = useState(null);
  const [wearingId, setWearingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [movementFilter, setMovementFilter] = useState("All");
  const [showReminders, setShowReminders] = useState(false);
  const [clockText, setClockText] = useState({ local: "", utc: "", tick: false });
  const scrollRef = useRef(null);

  useEffect(() => {
    async function fetchWatches() {
      try {
        const res = await fetch("/api/watches");
        const data = await res.json();
        if (!res.ok || !Array.isArray(data)) {
          setWatches([]);
          setErrorMsg(data?.error || "Failed to load watches from /api/watches.");
        } else {
          setWatches(data);
          setErrorMsg("");
        }
      } catch (err) {
        setWatches([]);
        setErrorMsg(err.message || "Network error while loading watches.");
      } finally {
        setLoading(false);
      }
    }
    fetchWatches();
  }, []);

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      setClockText({
        local: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        utc: now.toLocaleTimeString("en-GB", {
          timeZone: "UTC",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
        tick: now.getSeconds() % 2 === 0,
      });
    }
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  async function handleWearToday(item) {
    const todayStr = getTodayIso();
    setWearingId(item.id);
    try {
      const res = await fetch(`/api/watches/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...item,
          last_worn: todayStr,
        }),
      });
      if (res.ok) {
        setWatches((prev) =>
          prev.map((w) => (w.id === item.id ? { ...w, last_worn: todayStr } : w))
        );
      }
    } finally {
      setWearingId(null);
    }
  }

  function scrollCarousel(direction) {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 390,
      behavior: "smooth",
    });
  }

  const headingFont = "Georgia, 'Times New Roman', serif";
  const bodyFont = "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif";

  if (loading) {
    return (
      <div style={{ maxWidth: 1120, margin: "64px auto", padding: "0 20px", textAlign: "center", fontFamily: bodyFont, color: "#c9bfae" }}>
        Loading collection...
      </div>
    );
  }

  const safeWatches = Array.isArray(watches) ? watches : [];
  const todayStr = getTodayIso();

  const avgDrift =
    safeWatches.length > 0
      ? (
          safeWatches.reduce((acc, w) => acc + Math.abs(Number(w.accuracy_spd || 0)), 0) /
          safeWatches.length
        ).toFixed(2)
      : "0.00";

  const activeWarranties = safeWatches.filter((w) => {
    const st = getWarrantyStatus(w.warranty_date);
    return st.tone === "active" || st.tone === "warning";
  }).length;

  const latestWornWatch = [...safeWatches]
    .filter((w) => w.last_worn)
    .sort((a, b) => String(b.last_worn).localeCompare(String(a.last_worn)))[0];

  const movementCategories = ["All", "Automatic", "Solar", "Quartz", "Manual"];

  const filteredWatches = safeWatches.filter((item) => {
    const matchesSearch =
      !searchQuery.trim() ||
      `${item.brand} ${item.model} ${item.strap} ${item.movement}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesMovement =
      movementFilter === "All" ||
      String(item.movement || "")
        .toLowerCase()
        .includes(movementFilter.toLowerCase());

    return matchesSearch && matchesMovement;
  });

  const reminders = safeWatches
    .map((w) => {
      const status = getWarrantyStatus(w.warranty_date);
      const highDrift = Math.abs(Number(w.accuracy_spd || 0)) >= 8;
      if (status.tone === "expired") {
        return `${w.brand} ${w.model}: warranty expired on ${w.warranty_date} (consider routine service check)`;
      }
      if (status.tone === "warning") {
        return `${w.brand} ${w.model}: warranty expires in ${status.daysLeft} days (${w.warranty_date}) — book free warranty inspection soon`;
      }
      if (highDrift) {
        return `${w.brand} ${w.model}: accuracy at ${w.accuracy_spd} s/day — regulation or demagnetization recommended`;
      }
      return null;
    })
    .filter(Boolean);

  return (
    <div className="watch-page-wrap" style={{ maxWidth: 1180, margin: "24px auto 56px", padding: "0 20px", fontFamily: bodyFont }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
          padding: "8px 16px",
          marginBottom: 18,
          borderRadius: 999,
          backgroundColor: "#191613",
          border: "1px solid #2d2721",
          fontSize: "0.82rem",
          color: "#b8ae9e",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: clockText.tick ? "#d4b475" : "#6e5a36",
              transition: "background-color 0.25s ease",
              display: "inline-block",
            }}
          />
          <span style={{ letterSpacing: "0.1em", textTransform: "uppercase", color: "#c8a96e", fontWeight: 700 }}>
            Chronometer Reference
          </span>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <span>
            <strong style={{ color: "#e8dfd0" }}>Local:</strong> {clockText.local || "--:--:--"}
          </span>
          <span>
            <strong style={{ color: "#e8dfd0" }}>UTC:</strong> {clockText.utc || "--:--:--"}
          </span>
        </div>
      </div>

      <header style={{ textAlign: "center", marginBottom: 22 }}>
        <p style={{ margin: "0 0 6px", fontSize: "0.78rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#c8a96e" }}>
          Personal Horology Archive
        </p>
        <h1 className="watch-title" style={{ margin: "0 0 8px", fontSize: "2.9rem", fontWeight: 700, fontFamily: headingFont, letterSpacing: "0.05em", color: "#f7f2e8" }}>
          Caliber &amp; Co.
        </h1>
        <p style={{ margin: 0, fontSize: "1.02rem", fontStyle: "italic", color: "#b8ae9e", letterSpacing: "0.02em" }}>
          Watch Rotation, Accuracy &amp; Service Tracker
        </p>
      </header>

      {errorMsg && (
        <div
          style={{
            maxWidth: 880,
            margin: "0 auto 16px",
            padding: "12px 16px",
            borderRadius: 10,
            backgroundColor: "#2b1918",
            border: "1px solid #5e312d",
            color: "#e8a59e",
            textAlign: "center",
          }}
        >
          {errorMsg}
        </div>
      )}

      <div
        className="watch-filter-bar"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 14,
          padding: "12px 16px",
          borderRadius: 12,
          backgroundColor: "#181512",
          border: "1px solid #2b2620",
        }}
      >
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {movementCategories.map((cat) => {
            const active = movementFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setMovementFilter(cat)}
                style={{
                  padding: "5px 12px",
                  borderRadius: 999,
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  fontFamily: bodyFont,
                  cursor: "pointer",
                  backgroundColor: active ? "#c8a96e" : "#211d19",
                  color: active ? "#161310" : "#cfc6b6",
                  border: active ? "1px solid #d7ba82" : "1px solid #35302a",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", width: "100%", maxWidth: 420, justifyContent: "flex-end" }}>
          <input
            className="watch-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by brand, model, strap..."
            style={{
              padding: "6px 12px",
              borderRadius: 8,
              backgroundColor: "#12100e",
              color: "#f3ede2",
              border: "1px solid #3c352d",
              fontFamily: bodyFont,
              fontSize: "0.88rem",
              minWidth: 0,
              width: "100%",
              maxWidth: 240,
            }}
          />
          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            aria-label="Scroll left"
            style={{
              padding: "6px 12px",
              borderRadius: 8,
              backgroundColor: "#1e1b18",
              color: "#e2c893",
              border: "1px solid #3c352d",
              cursor: "pointer",
              fontFamily: bodyFont,
              fontWeight: 600,
            }}
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            aria-label="Scroll right"
            style={{
              padding: "6px 12px",
              borderRadius: 8,
              backgroundColor: "#1e1b18",
              color: "#e2c893",
              border: "1px solid #3c352d",
              cursor: "pointer",
              fontFamily: bodyFont,
              fontWeight: 600,
            }}
          >
            Next →
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="watch-carousel"
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 22,
          overflowX: "auto",
          padding: "6px 4px 18px",
          marginBottom: 24,
          scrollSnapType: "x mandatory",
        }}
      >
        {filteredWatches.map((item) => {
          const isHovered = hoveredId === item.id;
          const isWornToday = item.last_worn === todayStr;
          const warranty = getWarrantyStatus(item.warranty_date);

          let warrantyBadgeStyle = {
            backgroundColor: "#211e1b",
            color: "#c5bba9",
            border: "1px solid #35302a",
          };
          if (warranty.tone === "active") {
            warrantyBadgeStyle = {
              backgroundColor: "#1d261d",
              color: "#b8d1ae",
              border: "1px solid #354734",
            };
          } else if (warranty.tone === "warning") {
            warrantyBadgeStyle = {
              backgroundColor: "#2b2214",
              color: "#ecc478",
              border: "1px solid #6b5025",
            };
          } else if (warranty.tone === "expired") {
            warrantyBadgeStyle = {
              backgroundColor: "#2b1918",
              color: "#e8a59e",
              border: "1px solid #5e312d",
            };
          }

          return (
            <article
              key={item.id}
              className="watch-card"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                flex: "0 0 365px",
                scrollSnapAlign: "start",
                background: "linear-gradient(180deg, #1d1a17 0%, #171412 100%)",
                border: isWornToday
                  ? "1px solid #c8a96e"
                  : isHovered
                  ? "1px solid #8d7449"
                  : "1px solid #2e2923",
                borderRadius: 14,
                padding: 20,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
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
                    position: "relative",
                    width: "100%",
                    padding: 4,
                    borderRadius: 10,
                    backgroundColor: "#110f0d",
                    border: "1px solid #2c2620",
                    marginBottom: 14,
                  }}
                >
                  {isWornToday && (
                    <span
                      style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        padding: "3px 10px",
                        borderRadius: 999,
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        backgroundColor: "rgba(22, 19, 16, 0.88)",
                        color: "#e2c893",
                        border: "1px solid #c8a96e",
                      }}
                    >
                      On Wrist Today
                    </span>
                  )}
                  <img
                    src={item.coverimage}
                    alt={`${item.brand} ${item.model}`}
                    style={{
                      width: "100%",
                      height: 200,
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
                  gap: 6,
                  flexWrap: "wrap",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: 999,
                    fontSize: "0.76rem",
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
                    fontSize: "0.76rem",
                    fontWeight: 600,
                    backgroundColor: "#1e241d",
                    color: "#b8c7a6",
                    border: "1px solid #344031",
                  }}
                >
                  {Number(item.accuracy_spd) === 0 ? "0.00 s/day" : `${item.accuracy_spd} s/day`}
                </span>
              </div>

              <h2 style={{ margin: "0 0 6px", fontSize: "1.2rem", fontFamily: headingFont, letterSpacing: "0.02em", color: "#f7f2e8" }}>
                {item.brand} {item.model}
              </h2>

              <p style={{ margin: "3px 0", fontSize: "0.9rem", color: "#cfc6b6" }}>
                <strong style={{ color: "#e8dfd0" }}>Strap:</strong> {item.strap} · <strong style={{ color: "#e8dfd0" }}>Last Worn:</strong> {item.last_worn || "—"}
              </p>

              <p style={{ margin: "3px 0 8px", fontSize: "0.9rem", color: "#cfc6b6" }}>
                <strong style={{ color: "#e8dfd0" }}>Date of Purchase:</strong> {item.purchase_date || "—"}
              </p>

              <span
                style={{
                  display: "inline-block",
                  padding: "3px 11px",
                  borderRadius: 999,
                  fontSize: "0.76rem",
                  fontWeight: 600,
                  marginBottom: 10,
                  ...warrantyBadgeStyle,
                }}
              >
                {warranty.label}
              </span>

              {item.service_note && (
                <p style={{ margin: "4px 0 16px", fontSize: "0.87rem", color: "#a99f8e", lineHeight: 1.45 }}>
                  <strong style={{ color: "#cfc5b4" }}>Service / Notes:</strong> {item.service_note}
                </p>
              )}

              <div style={{ marginTop: "auto", paddingTop: 6, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => handleWearToday(item)}
                  disabled={wearingId === item.id || isWornToday}
                  style={{
                    padding: "7px 14px",
                    borderRadius: 7,
                    backgroundColor: isWornToday ? "#1e261d" : "#c8a96e",
                    color: isWornToday ? "#b8d1ae" : "#161310",
                    border: isWornToday ? "1px solid #354734" : "1px solid #d7ba82",
                    fontFamily: bodyFont,
                    fontSize: "0.86rem",
                    fontWeight: 700,
                    cursor: isWornToday ? "default" : "pointer",
                  }}
                >
                  {wearingId === item.id ? "Updating..." : isWornToday ? "✓ Worn Today" : "Wear Today"}
                </button>

                <Link
                  href={`/watches/${item.id}`}
                  style={{
                    display: "inline-block",
                    padding: "7px 14px",
                    borderRadius: 7,
                    backgroundColor: "#221e1a",
                    color: "#e2c893",
                    border: "1px solid #493d2c",
                    textDecoration: "none",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                  }}
                >
                  View Details
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <section style={{ borderTop: "1px solid #2b2620", paddingTop: 24 }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
          <Link
            href="/watches/new"
            style={{
              display: "inline-block",
              padding: "9px 16px",
              borderRadius: 8,
              backgroundColor: "#c8a96e",
              color: "#161310",
              border: "1px solid #d7ba82",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "0.9rem",
            }}
          >
            + Add New Watch
          </Link>
          <Link
            href="/watches/recommendation"
            style={{
              display: "inline-block",
              padding: "9px 16px",
              borderRadius: 8,
              backgroundColor: "#1e1b18",
              color: "#e6dccb",
              border: "1px solid #3c352d",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            Recommendation for Today
          </Link>
          <Link
            href="/watches/faq"
            style={{
              display: "inline-block",
              padding: "9px 16px",
              borderRadius: 8,
              backgroundColor: "#1e1b18",
              color: "#e6dccb",
              border: "1px solid #3c352d",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            Watch Care &amp; FAQ
          </Link>
          <Link
            href="/watches/service-centers"
            style={{
              display: "inline-block",
              padding: "9px 16px",
              borderRadius: 8,
              backgroundColor: "#1e1b18",
              color: "#e6dccb",
              border: "1px solid #3c352d",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            Find Service Near You
          </Link>
        </div>

        <div
          className="watch-stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 14,
            marginBottom: 18,
          }}
        >
          <div
            style={{
              padding: "14px 18px",
              borderRadius: 12,
              background: "linear-gradient(180deg, #1b1815 0%, #161311 100%)",
              border: "1px solid #2e2923",
            }}
          >
            <p style={{ margin: "0 0 4px", fontSize: "0.74rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a99f8e" }}>
              Collection Size
            </p>
            <p style={{ margin: 0, fontSize: "1.3rem", fontWeight: 700, fontFamily: headingFont, color: "#f7f2e8" }}>
              {safeWatches.length} Watches
            </p>
          </div>

          <div
            style={{
              padding: "14px 18px",
              borderRadius: 12,
              background: "linear-gradient(180deg, #1b1815 0%, #161311 100%)",
              border: "1px solid #2e2923",
            }}
          >
            <p style={{ margin: "0 0 4px", fontSize: "0.74rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a99f8e" }}>
              Mean Daily Drift
            </p>
            <p style={{ margin: 0, fontSize: "1.3rem", fontWeight: 700, fontFamily: headingFont, color: "#b8c7a6" }}>
              ±{avgDrift} s/day
            </p>
          </div>

          <div
            style={{
              padding: "14px 18px",
              borderRadius: 12,
              background: "linear-gradient(180deg, #1b1815 0%, #161311 100%)",
              border: "1px solid #2e2923",
            }}
          >
            <p style={{ margin: "0 0 4px", fontSize: "0.74rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a99f8e" }}>
              Active Warranties
            </p>
            <p style={{ margin: 0, fontSize: "1.3rem", fontWeight: 700, fontFamily: headingFont, color: "#d9be89" }}>
              {activeWarranties} / {safeWatches.length} Active
            </p>
          </div>

          <div
            style={{
              padding: "14px 18px",
              borderRadius: 12,
              background: "linear-gradient(180deg, #1b1815 0%, #161311 100%)",
              border: "1px solid #2e2923",
            }}
          >
            <p style={{ margin: "0 0 4px", fontSize: "0.74rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a99f8e" }}>
              Latest Wrist Check
            </p>
            <p style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700, fontFamily: headingFont, color: "#f7f2e8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {latestWornWatch ? `${latestWornWatch.brand} ${latestWornWatch.model}` : "None logged yet"}
            </p>
          </div>
        </div>

        {reminders.length > 0 && (
          <div
            style={{
              padding: "12px 16px",
              borderRadius: 12,
              background: "linear-gradient(180deg, #241d15 0%, #1b1611 100%)",
              border: "1px solid #7c5f32",
              textAlign: "left",
              maxWidth: "100%",
              overflowWrap: "anywhere",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <p style={{ margin: 0, fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e2be79" }}>
                Service &amp; Warranty Reminders ({reminders.length})
              </p>
              <button
                type="button"
                onClick={() => setShowReminders((prev) => !prev)}
                style={{
                  padding: "4px 10px",
                  borderRadius: 6,
                  backgroundColor: "#2b2217",
                  color: "#e8cb90",
                  border: "1px solid #6b5025",
                  fontFamily: bodyFont,
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {showReminders ? "Hide List" : `View ${reminders.length} Alerts`}
              </button>
            </div>

            {showReminders && (
              <ul style={{ margin: "10px 0 0", paddingLeft: 18, color: "#e8dfd0", fontSize: "0.9rem", lineHeight: 1.55 }}>
                {reminders.map((msg, i) => (
                  <li key={i}>{msg}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>
    </div>
  );
}