"use client";
import React, { useState } from "react";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    category: "Cleaning & Hygiene",
    question: "How do I safely clean a stainless steel or water-resistant watch?",
    answer:
      "First confirm the crown is pushed in or screwed down tightly. Dip a soft-bristled toothbrush into lukewarm water mixed with two drops of mild dish soap, gently brush between the bracelet links and around the bezel, rinse briefly under low-pressure lukewarm water, and pat dry with a clean microfiber cloth.",
  },
  {
    category: "Cleaning & Hygiene",
    question: "How should I clean and condition a genuine leather strap?",
    answer:
      "Never submerge leather in water or use harsh soaps. Wipe the inside lining after wearing with a slightly damp microfiber cloth to remove sweat and salt, let it air-dry away from direct sunlight, and apply a thin coat of neutral leather balm every 3 to 6 months to prevent cracking.",
  },
  {
    category: "Time & Date Adjustment",
    question: "What is the 'date-change danger zone' when adjusting a mechanical watch?",
    answer:
      "On most automatic and manual-wind watches, the date-wheel gears engage between 9:00 PM and 3:00 AM. Using the quick-set date function during those hours can strip or bend the calendar teeth. Always advance the hands to 6:30 first, quick-set the date to yesterday, and then turn the hands forward past midnight until today's date clicks over.",
  },
  {
    category: "Time & Date Adjustment",
    question: "How do I wind a stopped automatic or manual-wind watch properly?",
    answer:
      "Take the watch off your wrist first so you do not bend the crown stem at an angle. In the fully pushed-in (position 0) setting, turn the crown clockwise 25 to 30 times until the seconds hand starts sweeping smoothly. On manual-wind calibers, stop immediately once you feel firm resistance.",
  },
  {
    category: "Collector Tips",
    question: "How do I protect mechanical watches from magnetization and accuracy drift?",
    answer:
      "Keep mechanical watches away from laptop speakers, magnetic tablet covers, wireless chargers, and guitar pickups. If a watch suddenly gains 30+ seconds per day, its hairspring is likely magnetized—a watchmaker or an inexpensive demagnetizer can restore normal accuracy in seconds.",
  },
  {
    category: "Collector Tips",
    question: "How should I store solar watches (like Citizen Eco-Drive) when not wearing them?",
    answer:
      "Store solar-powered watches in a glass-top watch box or near indirect natural daylight rather than inside a dark drawer. Even 15 to 30 minutes of indirect window light per week keeps the rechargeable capacitor topped up and prevents deep-discharge degradation.",
  },
];

export default function WatchFaqPage() {
  const [openIndex, setOpenIndex] = useState(0);
  const headingFont = "Georgia, 'Times New Roman', serif";
  const bodyFont = "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif";

  return (
    <div style={{ maxWidth: 760, margin: "36px auto 56px", padding: "0 20px", textAlign: "center", fontFamily: bodyFont }}>
      <p style={{ margin: "0 0 6px", fontSize: "0.78rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c8a96e" }}>
        Horology Handbook
      </p>
      <h1 style={{ margin: "0 0 8px", fontSize: "2rem", fontFamily: headingFont, color: "#f7f2e8" }}>
        Watch Care, Adjustment &amp; FAQ
      </h1>
      <p style={{ margin: "0 0 26px", fontSize: "0.96rem", fontStyle: "italic", color: "#b8ae9e" }}>
        Essential maintenance guides for cleaning, setting time &amp; date, and preserving accuracy.
      </p>

      <div style={{ display: "grid", gap: 14, textAlign: "left" }}>
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              style={{
                background: "linear-gradient(180deg, #1d1a17 0%, #171412 100%)",
                border: isOpen ? "1px solid #8d7449" : "1px solid #2e2923",
                borderRadius: 12,
                padding: "16px 20px",
                boxShadow: "0 6px 16px rgba(0, 0, 0, 0.3)",
              }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  padding: 0,
                  textAlign: "left",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "2px 9px",
                      borderRadius: 999,
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      backgroundColor: "#26221c",
                      color: "#d9be89",
                      border: "1px solid #443929",
                      marginBottom: 6,
                    }}
                  >
                    {item.category}
                  </span>
                  <h2 style={{ margin: 0, fontSize: "1.08rem", fontFamily: headingFont, color: "#f7f2e8" }}>
                    {item.question}
                  </h2>
                </div>
                <span style={{ color: "#c8a96e", fontSize: "1.2rem", fontWeight: 700 }}>
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <p style={{ margin: "12px 0 0", paddingTop: 10, borderTop: "1px solid #2b2620", fontSize: "0.94rem", color: "#cfc6b6", lineHeight: 1.6 }}>
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <p style={{ marginTop: 26 }}>
        <Link href="/watches" style={{ color: "#d4b475", textDecoration: "none", fontWeight: 600 }}>
          ← Back to Watch Log
        </Link>
      </p>
    </div>
  );
}