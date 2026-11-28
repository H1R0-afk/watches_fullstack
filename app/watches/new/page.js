"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewWatchPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    brand: "",
    model: "",
    movement: "",
    strap: "",
    accuracy_spd: "",
    last_worn: "",
    wear_count: "",
    service_note: "",
    coverimage: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/watches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          accuracy_spd: form.accuracy_spd ? Number(form.accuracy_spd) : 0,
          wear_count: form.wear_count ? Number(form.wear_count) : 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Create failed");
      router.push(`/watches/${data.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: "36px auto", padding: "0 20px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ margin: "0 0 18px", fontSize: "1.75rem" }}>Add Watch</h1>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
        <input name="brand" placeholder="Brand" value={form.brand} onChange={onChange} required style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        <input name="model" placeholder="Model" value={form.model} onChange={onChange} required style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        <input name="movement" placeholder="Movement (e.g. Automatic, Quartz)" value={form.movement} onChange={onChange} required style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        <input name="strap" placeholder="Strap (e.g. Leather, Resin)" value={form.strap} onChange={onChange} required style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        <input name="accuracy_spd" placeholder="Accuracy (s/day, e.g. 6.5)" value={form.accuracy_spd} onChange={onChange} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        <input name="last_worn" placeholder="Last Worn Date (YYYY-MM-DD)" value={form.last_worn} onChange={onChange} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        <input name="wear_count" placeholder="Wear Count" value={form.wear_count} onChange={onChange} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        <textarea name="service_note" placeholder="Service & Maintenance Notes" rows={4} value={form.service_note} onChange={onChange} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        <input name="coverimage" placeholder="Photo URL" value={form.coverimage} onChange={onChange} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />

        <button
          disabled={saving}
          style={{ padding: "9px 16px", borderRadius: 6, border: "1px solid #d1d5db", fontWeight: 600, cursor: "pointer" }}
        >
          {saving ? "Saving..." : "Create"}
        </button>

        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>

      <p style={{ marginTop: 16 }}>
        <Link href="/watches">Back</Link>
      </p>
    </div>
  );
}