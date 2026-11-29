"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function RecommendationPage() {
  const [watches, setWatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mood, setMood] = useState("Calm & Classic");
  const [place, setPlace] = useState("Office / University");
  const [outfitColor, setOutfitColor] = useState("Earth Tones (Brown / Beige / Olive)");
  const [result, setResult] = useState(null);

  useEffect(() => {
    async function fetchWatches() {
      const res = await fetch("/api/watches");
      const data = await res.json();
      setWatches(data);
      setLoading(false);
    }
    fetchWatches();
  }, []);

  function getRecommendation(e) {
    e.preventDefault();
    if (watches.length === 0) return;

    const today = new Date();
    const scored = watches.map((watch) => {
      let score = 0;
      const reasons = [];
      const text = `${watch.brand} ${watch.model} ${watch.movement} ${watch.strap}`.toLowerCase();

      if (mood === "Calm & Classic") {
        if (text.includes("leather") || text.includes("bambino") || text.includes("automatic")) {
          score += 3;
          reasons.push("classic mechanical character suits a calm mood");
        }
      } else if (mood === "Energetic & Sporty") {
        if (text.includes("g-shock") || text.includes("sports") || text.includes("speedmaster") || text.includes("quartz")) {
          score += 3;
          reasons.push("sporty build matches an active mood");
        }
      } else if (mood === "Sharp & Confident") {
        if (text.includes("prx") || text.includes("steel") || text.includes("omega") || text.includes("citizen")) {
          score += 3;
          reasons.push("clean metallic presence fits a sharp look");
        }
      } else if (mood === "Adventurous & Rugged") {
        if (text.includes("khaki") || text.includes("nato") || text.includes("g-shock") || text.includes("field")) {
          score += 3;
          reasons.push("rugged field/tool design fits an adventurous day");
        }
      }

      if (place === "Office / University") {
        if (text.includes("prx") || text.includes("citizen") || text.includes("seiko") || text.includes("orient")) {
          score += 3;
          reasons.push("versatile for daily desk and campus wear");
        }
      } else if (place === "Formal Event / Dinner") {
        if (text.includes("bambino") || text.includes("skeleton") || text.includes("prx") || text.includes("leather")) {
          score += 4;
          reasons.push("dressy profile pairs naturally with formal settings");
        }
      } else if (place === "Outdoor / Gym / Travel") {
        if (text.includes("g-shock") || text.includes("resin") || text.includes("nato") || text.includes("khaki")) {
          score += 4;
          reasons.push("durable strap and case handle outdoor movement easily");
        }
      } else if (place === "Casual Cafe / Hangout") {
        if (text.includes("seiko") || text.includes("speedmaster") || text.includes("hamilton") || text.includes("citizen")) {
          score += 3;
          reasons.push("relaxed everyday appeal for casual hangouts");
        }
      }

      if (outfitColor === "Earth Tones (Brown / Beige / Olive)") {
        if (text.includes("brown") || text.includes("olive") || text.includes("nato") || text.includes("leather")) {
          score += 4;
          reasons.push("warm strap tones complement earth-colored outfits");
        }
      } else if (outfitColor === "All Black / Dark Monochrome") {
        if (text.includes("black") || text.includes("gold") || text.includes("speedmaster") || text.includes("steel")) {
          score += 4;
          reasons.push("dark and metallic tones blend cleanly with monochrome outfits");
        }
      } else if (outfitColor === "White / Navy / Cool Tones") {
        if (text.includes("steel") || text.includes("prx") || text.includes("citizen") || text.includes("omega")) {
          score += 4;
          reasons.push("silver/steel accents pair crisply with white and navy");
        }
      } else if (outfitColor === "Bright / Streetwear Colors") {
        if (text.includes("g-shock") || text.includes("sports") || text.includes("gold")) {
          score += 4;
          reasons.push("bold case styling stands out with streetwear");
        }
      }

      if (watch.last_worn) {
        const lastDate = new Date(watch.last_worn);
        if (!Number.isNaN(lastDate.getTime())) {
          const daysSinceWorn = Math.max(0, Math.floor((today - lastDate) / (1000 * 60 * 60 * 24)));
          score += Math.min(daysSinceWorn, 14) * 0.1;
        }
      }

      return { watch, score, reasons };
    });

    scored.sort((a, b) => b.score - a.score);
    setResult(scored[0]);
  }

  const headingFont = "Georgia, 'Times New Roman', serif";
  const bodyFont = "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif";

  if (loading) {
    return (
      <div style={{ maxWidth: 640, margin: "64px auto", padding: "0 20px", textAlign: "center", fontFamily: bodyFont, color: "#c9bfae" }}>
        Loading collection...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "36px auto 56px", padding: "0 20px", textAlign: "center", fontFamily: bodyFont }}>
      <p style={{ margin: "0 0 6px", fontSize: "0.78rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c8a96e" }}>
        Watch Log Curator
      </p>
      <h1 style={{ margin: "0 0 8px", fontSize: "1.95rem", fontFamily: headingFont, color: "#f7f2e8" }}>
        Recommendation for Today
      </h1>
      <p style={{ margin: "0 0 24px", fontSize: "0.96rem", fontStyle: "italic", color: "#b8ae9e" }}>
        Answer three quick questions to pick the best watch from your collection.
      </p>

      <form
        onSubmit={getRecommendation}
        style={{
          display: "grid",
          gap: 16,
          textAlign: "left",
          background: "linear-gradient(180deg, #1d1a17 0%, #171412 100%)",
          border: "1px solid #2e2923",
          borderRadius: 14,
          padding: 22,
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.32)",
        }}
      >
        <div>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "#e8dfd0" }}>
            1. What is your mood today?
          </label>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            style={{ width: "100%", padding: 10, borderRadius: 8, backgroundColor: "#12100e", color: "#f3ede2", border: "1px solid #3c352d", fontFamily: bodyFont }}
          >
            <option value="Calm & Classic">Calm &amp; Classic</option>
            <option value="Energetic & Sporty">Energetic &amp; Sporty</option>
            <option value="Sharp & Confident">Sharp &amp; Confident</option>
            <option value="Adventurous & Rugged">Adventurous &amp; Rugged</option>
          </select>
        </div>

        <div>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "#e8dfd0" }}>
            2. What kind of places will you go today?
          </label>
          <select
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            style={{ width: "100%", padding: 10, borderRadius: 8, backgroundColor: "#12100e", color: "#f3ede2", border: "1px solid #3c352d", fontFamily: bodyFont }}
          >
            <option value="Office / University">Office / University</option>
            <option value="Formal Event / Dinner">Formal Event / Dinner</option>
            <option value="Outdoor / Gym / Travel">Outdoor / Gym / Travel</option>
            <option value="Casual Cafe / Hangout">Casual Cafe / Hangout</option>
          </select>
        </div>

        <div>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "#e8dfd0" }}>
            3. What are your outfit colors today?
          </label>
          <select
            value={outfitColor}
            onChange={(e) => setOutfitColor(e.target.value)}
            style={{ width: "100%", padding: 10, borderRadius: 8, backgroundColor: "#12100e", color: "#f3ede2", border: "1px solid #3c352d", fontFamily: bodyFont }}
          >
            <option value="Earth Tones (Brown / Beige / Olive)">Earth Tones (Brown / Beige / Olive)</option>
            <option value="All Black / Dark Monochrome">All Black / Dark Monochrome</option>
            <option value="White / Navy / Cool Tones">White / Navy / Cool Tones</option>
            <option value="Bright / Streetwear Colors">Bright / Streetwear Colors</option>
          </select>
        </div>

        <button
          type="submit"
          style={{
            marginTop: 4,
            padding: "10px 16px",
            borderRadius: 8,
            backgroundColor: "#c8a96e",
            color: "#161310",
            border: "1px solid #d7ba82",
            fontWeight: 700,
            fontFamily: bodyFont,
            fontSize: "0.95rem",
            cursor: "pointer",
          }}
        >
          Find My Watch
        </button>
      </form>

      {result && (
        <div
          style={{
            marginTop: 26,
            padding: 22,
            background: "linear-gradient(180deg, #1d1a17 0%, #171412 100%)",
            border: "1px solid #8d7449",
            borderRadius: 14,
            textAlign: "center",
            boxShadow: "0 10px 24px rgba(0, 0, 0, 0.4)",
          }}
        >
          <p style={{ margin: "0 0 10px", fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.18em", color: "#c8a96e" }}>
            Today&apos;s Best Match
          </p>

          {result.watch.coverimage && (
            <div
              style={{
                width: "100%",
                maxWidth: 330,
                padding: 4,
                borderRadius: 10,
                backgroundColor: "#110f0d",
                border: "1px solid #2c2620",
                margin: "0 auto 14px",
              }}
            >
              <img
                src={result.watch.coverimage}
                alt={`${result.watch.brand} ${result.watch.model}`}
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

          <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
            <span style={{ padding: "3px 10px", borderRadius: 999, fontSize: "0.78rem", fontWeight: 600, backgroundColor: "#26221c", color: "#d9be89", border: "1px solid #443929" }}>
              {result.watch.movement}
            </span>
            <span style={{ padding: "3px 10px", borderRadius: 999, fontSize: "0.78rem", fontWeight: 600, backgroundColor: "#1e241d", color: "#b8c7a6", border: "1px solid #344031" }}>
              {result.watch.accuracy_spd} s/day
            </span>
          </div>

          <h2 style={{ margin: "0 0 6px", fontSize: "1.32rem", fontFamily: headingFont, color: "#f7f2e8" }}>
            {result.watch.brand} {result.watch.model}
          </h2>

          <p style={{ margin: "4px 0 12px", fontSize: "0.92rem", color: "#cfc6b6" }}>
            <strong style={{ color: "#e8dfd0" }}>Strap:</strong> {result.watch.strap} · <strong style={{ color: "#e8dfd0" }}>Purchased:</strong> {result.watch.purchase_date || "—"}
          </p>

          {result.reasons.length > 0 && (
            <p style={{ margin: "0 0 16px", fontSize: "0.9rem", color: "#b8ae9e", lineHeight: 1.45 }}>
              <strong style={{ color: "#e2c893" }}>Why it fits today:</strong> {result.reasons.join("; ")}.
            </p>
          )}

          <Link
            href={`/watches/${result.watch.id}`}
            style={{
              display: "inline-block",
              padding: "7px 16px",
              borderRadius: 7,
              backgroundColor: "#221e1a",
              color: "#e2c893",
              border: "1px solid #493d2c",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.88rem",
            }}
          >
            View Watch Details
          </Link>
        </div>
      )}

      <p style={{ marginTop: 22 }}>
        <Link href="/watches" style={{ color: "#d4b475", textDecoration: "none", fontWeight: 600 }}>
          ← Back to Watch Log
        </Link>
      </p>
    </div>
  );
}