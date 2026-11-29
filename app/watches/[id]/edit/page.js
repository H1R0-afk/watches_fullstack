"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function EditWatchPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({
    brand: "",
    model: "",
    movement: "",
    strap: "",
    accuracy_spd: "",
    last_worn: "",
    purchase_date: "",
    warranty_date: "",
    service_note: "",
    coverimage: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/watches/${id}`);
      const data = await res.json();
      if (res.ok) {
        setForm({
          brand: data.brand ?? "",
          model: data.model ?? "",
          movement: data.movement ?? "",
          strap: data.strap ?? "",
          accuracy_spd: data.accuracy_spd ?? "",
          last_worn: data.last_worn ?? "",
          purchase_date: data.purchase_date ?? "",
          warranty_date: data.warranty_date ?? "",
          service_note: data.service_note ?? "",
          coverimage: data.coverimage ?? "",
        });
      } else {
        setError(data?.error || data?.message || "Not found");
      }
      setLoading(false);
    })();
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/watches/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          accuracy_spd: form.accuracy_spd ? Number(form.accuracy_spd) : 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Update failed");
      router.push(`/watches/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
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
  const labelStyle = {
    display: "block",
    textAlign: "left",
    fontSize: "0.85rem",
    color: "#c8a96e",
    marginBottom: 4,
    fontWeight: 600,
  };

  if (loading) {
    return (
      <div style={{ maxWidth: 600, margin: "64px auto", padding: "0 20px", textAlign: "center", fontFamily: bodyFont, color: "#c9bfae" }}>
        Loading watch...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "40px auto 56px", padding: "0 20px", textAlign: "center", fontFamily: bodyFont }}>
      <p style={{ margin: "0 0 6px", fontSize: "0.78rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c8a96e" }}>
        Watch Log Entry
      </p>
      <h1 style={{ margin: "0 0 22px", fontSize: "1.9rem", fontFamily: headingFont, color: "#f7f2e8" }}>
        Edit Watch
      </h1>

      <form
        onSubmit={onSubmit}
        style={{
          display: "grid",
          gap: 12,
          background: "linear-gradient(180deg, #1d1a17 0%, #171412 100%)",
          border: "1px solid #2e2923",
          borderRadius: 14,
          padding: 24,
          boxShadow: "0 10px 24px rgba(0, 0, 0, 0.38)",
        }}
      >
        <input name="brand" placeholder="Brand" value={form.brand} onChange={onChange} required style={inputStyle} />
        <input name="model" placeholder="Model" value={form.model} onChange={onChange} required style={inputStyle} />
        <input name="movement" placeholder="Movement (e.g. Automatic, Quartz)" value={form.movement} onChange={onChange} required style={inputStyle} />
        <input name="strap" placeholder="Strap (e.g. Leather, Stainless Steel)" value={form.strap} onChange={onChange} required style={inputStyle} />
        <input name="accuracy_spd" placeholder="Accuracy (s/day, e.g. 6.5)" value={form.accuracy_spd} onChange={onChange} style={inputStyle} />

        <div>
          <label style={labelStyle}>Last Worn Date</label>
          <input type="date" name="last_worn" value={form.last_worn} onChange={onChange} style={inputStyle} />
        </div>

        <div>
          <label style={labelStyle}>Date of Purchase</label>
          <input type="date" name="purchase_date" value={form.purchase_date} onChange={onChange} style={inputStyle} />
        </div>

        <div>
          <label style={labelStyle}>Warranty Expiration Date</label>
          <input type="date" name="warranty_date" value={form.warranty_date} onChange={onChange} style={inputStyle} />
        </div>

        <textarea name="service_note" placeholder="Service & Maintenance Notes" rows={4} value={form.service_note} onChange={onChange} style={inputStyle} />
        <input name="coverimage" placeholder="Photo URL" value={form.coverimage} onChange={onChange} style={inputStyle} />

        <button
          disabled={saving}
          style={{
            marginTop: 4,
            padding: "10px 18px",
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
          {saving ? "Saving..." : "Save Changes"}
        </button>

        {error && <div style={{ color: "#e6a69e" }}>{error}</div>}
      </form>

      <p style={{ marginTop: 20 }}>
        <Link href={`/watches/${id}`} style={{ color: "#d4b475", textDecoration: "none", fontWeight: 600 }}>
          ← Cancel
        </Link>
      </p>
    </div>
  );
}