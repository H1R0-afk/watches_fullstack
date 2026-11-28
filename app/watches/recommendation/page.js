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

      const wearBonus = Math.max(0, 30 - Number(watch.wear_count || 0)) * 0.05;
      score += wearBonus;

      return { watch, score, reasons };
    });

    scored.sort((a, b) => b.score - a.score);
    setResult(scored[0]);
  }

  if (loading) {
    return (
      <div style={{ maxWidth: 640, margin: "48px auto", padding: "0 20px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "36px auto", padding: "0 20px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ margin: "0 0 8px", fontSize: "1.8rem" }}>
        Recommendation for Today
      </h1>
      <p style={{ margin: "0 0 24px", fontSize: "0.95rem" }}>
        Answer three quick questions to pick the best watch from your collection.
      </p>

      <form onSubmit={getRecommendation} style={{ display: "grid", gap: 16, textAlign: "left" }}>
        <div>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>
            1. What is your mood today?
          </label>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #d1d5db" }}
          >
            <option value="Calm & Classic">Calm &amp; Classic</option>
            <option value="Energetic & Sporty">Energetic &amp; Sporty</option>
            <option value="Sharp & Confident">Sharp &amp; Confident</option>
            <option value="Adventurous & Rugged">Adventurous &amp; Rugged</option>
          </select>
        </div>

        <div>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>
            2. What kind of places will you go today?
          </label>
          <select
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #d1d5db" }}
          >
            <option value="Office / University">Office / University</option>
            <option value="Formal Event / Dinner">Formal Event / Dinner</option>
            <option value="Outdoor / Gym / Travel">Outdoor / Gym / Travel</option>
            <option value="Casual Cafe / Hangout">Casual Cafe / Hangout</option>
          </select>
        </div>

        <div>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>
            3. What are your outfit colors today?
          </label>
          <select
            value={outfitColor}
            onChange={(e) => setOutfitColor(e.target.value)}
            style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #d1d5db" }}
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
            border: "1px solid #d1d5db",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Find My Watch
        </button>
      </form>

      {result && (
        <div
          style={{
            marginTop: 28,
            padding: 20,
            border: "1px solid #e5e7eb",
            borderRadius: 12,
            textAlign: "center",
          }}
        >
          <p style={{ margin: "0 0 8px", fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            Today&apos;s Best Match
          </p>

          {result.watch.coverimage && (
            <img
              src={result.watch.coverimage}
              alt={`${result.watch.brand} ${result.watch.model}`}
              style={{
                width: "100%",
                maxWidth: 320,
                height: 190,
                objectFit: "cover",
                borderRadius: 8,
                margin: "0 auto 14px",
                display: "block",
              }}
            />
          )}

          <h2 style={{ margin: "0 0 6px", fontSize: "1.3rem" }}>
            {result.watch.brand} {result.watch.model}
          </h2>

          <p style={{ margin: "4px 0", fontSize: "0.92rem" }}>
            <strong>Movement:</strong> {result.watch.movement} · <strong>Strap:</strong> {result.watch.strap}
          </p>

          <p style={{ margin: "4px 0 12px", fontSize: "0.92rem" }}>
            <strong>Accuracy:</strong> {result.watch.accuracy_spd} s/day · <strong>Wears:</strong> {result.watch.wear_count}
          </p>

          {result.reasons.length > 0 && (
            <p style={{ margin: "0 0 16px", fontSize: "0.9rem" }}>
              <strong>Why it fits today:</strong> {result.reasons.join("; ")}.
            </p>
          )}

          <Link
            href={`/watches/${result.watch.id}`}
            style={{
              display: "inline-block",
              padding: "7px 14px",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            View Watch Details
          </Link>
        </div>
      )}

      <p style={{ marginTop: 22 }}>
        <Link href="/watches">Back to All Watches</Link>
      </p>
    </div>
  );
}