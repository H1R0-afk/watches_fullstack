"use client";
import React, { useState } from "react";
import Link from "next/link";

const BRAND_SERVICE_OPTIONS = [
  { brand: "All Watch Brands", query: "authorized watch repair and service center" },
  { brand: "Seiko", query: "Seiko authorized service center watch repair" },
  { brand: "Citizen", query: "Citizen watch service center repair" },
  { brand: "Casio / G-Shock", query: "Casio G-Shock service center battery replacement" },
  { brand: "Tissot / Hamilton / Omega (Swatch Group)", query: "Swatch Group Tissot Omega watch service center" },
];

export default function ServiceCentersPage() {
  const [city, setCity] = useState("Bangkok / Rangsit");
  const [selectedBrand, setSelectedBrand] = useState(BRAND_SERVICE_OPTIONS[0].query);
  const [geoStatus, setGeoStatus] = useState("");

  function openMapSearch(e) {
    e.preventDefault();
    const searchTerms = `${selectedBrand} near ${city}`.trim();
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchTerms)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function findNearCurrentLocation() {
    if (!navigator.geolocation) {
      setGeoStatus("Geolocation is not supported by your browser. Enter a city or district above.");
      return;
    }
    setGeoStatus("Detecting your current location...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setGeoStatus("Location found! Opening nearby watch service centers...");
        const url = `https://www.google.com/maps/search/${encodeURIComponent(selectedBrand)}/@${latitude},${longitude},14z`;
        window.open(url, "_blank", "noopener,noreferrer");
      },
      () => {
        setGeoStatus("Location access was blocked. Enter your city or neighborhood above instead.");
      }
    );
  }

  const headingFont = "Georgia, 'Times New Roman', serif";
  const bodyFont = "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif";
  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    backgroundColor: "#12100e",
    color: "#f3ede2",
    border: "1px solid #3c352d",
    fontFamily: bodyFont,
    fontSize: "0.95rem",
  };

  return (
    <div style={{ maxWidth: 660, margin: "36px auto 56px", padding: "0 20px", textAlign: "center", fontFamily: bodyFont }}>
      <p style={{ margin: "0 0 6px", fontSize: "0.78rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c8a96e" }}>
        Authorized Care Locator
      </p>
      <h1 style={{ margin: "0 0 8px", fontSize: "1.95rem", fontFamily: headingFont, color: "#f7f2e8" }}>
        Find Watch Service Near You
      </h1>
      <p style={{ margin: "0 0 24px", fontSize: "0.96rem", fontStyle: "italic", color: "#b8ae9e" }}>
        Locate certified watchmakers, battery &amp; gasket technicians, and brand service centers.
      </p>

      <form
        onSubmit={openMapSearch}
        style={{
          display: "grid",
          gap: 16,
          textAlign: "left",
          background: "linear-gradient(180deg, #1d1a17 0%, #171412 100%)",
          border: "1px solid #2e2923",
          borderRadius: 14,
          padding: 24,
          boxShadow: "0 10px 24px rgba(0, 0, 0, 0.38)",
        }}
      >
        <div>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "#e8dfd0" }}>
            1. Select Watch Brand or Service Type
          </label>
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            style={inputStyle}
          >
            {BRAND_SERVICE_OPTIONS.map((opt) => (
              <option key={opt.brand} value={opt.query}>
                {opt.brand}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "#e8dfd0" }}>
            2. City, Mall, or Neighborhood
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Future Park Rangsit, CentralWorld Bangkok, Siam..."
            style={inputStyle}
          />
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
          <button
            type="submit"
            style={{
              flex: 1,
              minWidth: 180,
              padding: "10px 16px",
              borderRadius: 8,
              backgroundColor: "#c8a96e",
              color: "#161310",
              border: "1px solid #d7ba82",
              fontWeight: 700,
              fontFamily: bodyFont,
              fontSize: "0.94rem",
              cursor: "pointer",
            }}
          >
            Search on Google Maps
          </button>

          <button
            type="button"
            onClick={findNearCurrentLocation}
            style={{
              flex: 1,
              minWidth: 180,
              padding: "10px 16px",
              borderRadius: 8,
              backgroundColor: "#221e1a",
              color: "#e2c893",
              border: "1px solid #493d2c",
              fontWeight: 600,
              fontFamily: bodyFont,
              fontSize: "0.94rem",
              cursor: "pointer",
            }}
          >
            Use My Current Location
          </button>
        </div>

        {geoStatus && (
          <p style={{ margin: "4px 0 0", fontSize: "0.88rem", color: "#c8a96e", textAlign: "center" }}>
            {geoStatus}
          </p>
        )}
      </form>

      <div
        style={{
          marginTop: 22,
          padding: 18,
          borderRadius: 12,
          backgroundColor: "#181512",
          border: "1px solid #2e2923",
          textAlign: "left",
          fontSize: "0.9rem",
          color: "#b8ae9e",
          lineHeight: 1.6,
        }}
      >
        <p style={{ margin: "0 0 6px", fontWeight: 700, color: "#e8dfd0" }}>
          Checklist Before Dropping Off a Watch for Service:
        </p>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          <li>Bring your stamped warranty card or proof of purchase if the warranty is still active.</li>
          <li>Request a water-resistance pressure test whenever the caseback is opened for battery or movement service.</li>
          <li>Ask the watchmaker not to polish vintage or special-edition cases if you want to keep factory edges sharp.</li>
        </ul>
      </div>

      <p style={{ marginTop: 24 }}>
        <Link href="/watches" style={{ color: "#d4b475", textDecoration: "none", fontWeight: 600 }}>
          ← Back to Watch Log
        </Link>
      </p>
    </div>
  );
}