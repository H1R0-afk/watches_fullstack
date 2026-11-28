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
    wear_count: "",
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
          wear_count: data.wear_count ?? "",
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
          wear_count: form.wear_count ? Number(form.wear_count) : 0,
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

  if (loading) {
    return (
      <div style={{ maxWidth: 600, margin: "48px auto", padding: "0 20px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "36px auto", padding: "0 20px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ margin: "0 0 18px", fontSize: "1.75rem" }}>Edit Watch</h1>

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
          {saving ? "Saving..." : "Save changes"}
        </button>

        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>

      <p style={{ marginTop: 16 }}>
        <Link href={`/watches/${id}`}>Cancel</Link>
      </p>
    </div>
  );
}