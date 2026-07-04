import { useEffect, useState, type FormEvent } from "react";
import { api, extractErrorMessage, type Product } from "../lib/api";
import { useAuth } from "../context/AuthContext";

const emptyForm = { name: "", mfg_date: "", origin: "" };

const inputStyle = {
  width: "100%",
  height: "38px",
  border: "1px solid #d1d5db",
  borderRadius: "2px",
  background: "white",
  padding: "0 12px",
  fontSize: "14px",
  color: "#0a0a0a",
  outline: "none",
  boxSizing: "border-box" as const,
};

export default function ProductsPage() {
  const { username, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  async function loadProducts() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<Product[]>("/products");
      setProducts(res.data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadProducts(); }, []);

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setFormError(null);
    setFormOpen(true);
  }

  function openEdit(p: Product) {
    setEditingId(p._id);
    setForm({ name: p.name, mfg_date: p.mfg_date?.slice(0, 10) ?? "", origin: p.origin });
    setFormError(null);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setFormError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, form);
      } else {
        await api.post("/products", form);
      }
      closeForm();
      await loadProducts();
    } catch (err) {
      setFormError(extractErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      setDeleteConfirm(null);
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f9f9f9", fontFamily: "Inter, sans-serif" }}>

      {/* Top navbar */}
      <div style={{ background: "#0a0a0a", padding: "0 32px", height: "52px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <svg width="56" height="22" viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="LW3">
            <rect x="0" y="0" width="6" height="22" fill="white" />
            <rect x="0" y="16" width="14" height="6" fill="white" />
            <rect x="18" y="0" width="6" height="28" fill="white" />
            <rect x="30" y="0" width="6" height="28" fill="white" />
            <rect x="42" y="0" width="6" height="28" fill="white" />
            <rect x="18" y="22" width="12" height="6" fill="white" />
            <rect x="36" y="22" width="12" height="6" fill="white" />
            <rect x="52" y="0" width="14" height="6" fill="white" />
            <rect x="60" y="0" width="6" height="14" fill="white" />
            <rect x="52" y="11" width="14" height="6" fill="white" />
            <rect x="60" y="11" width="6" height="17" fill="white" />
            <rect x="52" y="22" width="14" height="6" fill="white" />
          </svg>
          <div style={{ width: "1px", height: "20px", background: "rgba(255,255,255,0.15)" }} />
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase" }}>Product Ledger</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "5px", height: "5px", background: "#4ade80" }} />
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px" }}>{username}</span>
          </div>
          <button
            onClick={logout}
            style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)", borderRadius: "2px", padding: "5px 12px", fontSize: "12px", cursor: "pointer", letterSpacing: "0.04em" }}
          >
            Sign out
          </button>
        </div>
      </div>

      {/* Page content */}
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "40px 32px" }}>

        {/* Page header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "32px" }}>
          <div>
            <p style={{ color: "#888", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", margin: "0 0 6px" }}>LW3 · Traceability Dashboard</p>
            <h1 style={{ fontSize: "24px", fontWeight: 500, color: "#0a0a0a", margin: 0, letterSpacing: "-0.4px" }}>Product registry</h1>
            <p style={{ fontSize: "14px", color: "#888", margin: "4px 0 0" }}>
              {loading ? "Loading…" : `${products.length} product${products.length !== 1 ? "s" : ""} on record`}
            </p>
          </div>
          {!formOpen && (
            <button
              onClick={openCreate}
              style={{ background: "#0a0a0a", color: "white", border: "none", borderRadius: "2px", padding: "10px 18px", fontSize: "13px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", letterSpacing: "0.02em" }}
            >
              + Add product
            </button>
          )}
        </div>

        {/* Form panel */}
        {formOpen && (
          <div style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: "2px", marginBottom: "24px", overflow: "hidden" }}>
            <div style={{ background: "#0a0a0a", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ color: "white", fontSize: "13px", fontWeight: 500, letterSpacing: "0.04em" }}>
                {editingId ? "Edit product entry" : "New product entry"}
              </span>
              <button onClick={closeForm} style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: "18px", lineHeight: 1, padding: "0 4px" }}>×</button>
            </div>
            <div style={{ padding: "24px 20px" }}>
              {formError && (
                <div style={{ background: "#fff0f0", border: "1px solid #fca5a5", borderRadius: "2px", padding: "10px 14px", marginBottom: "16px", fontSize: "13px", color: "#dc2626" }}>
                  {formError}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 500, color: "#555", marginBottom: "6px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Product name</label>
                    <input style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Laptop" required
                      onFocus={(e) => (e.target.style.borderColor = "#0a0a0a")}
                      onBlur={(e) => (e.target.style.borderColor = "#d1d5db")} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 500, color: "#555", marginBottom: "6px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Mfg. date</label>
                    <input style={inputStyle} type="date" value={form.mfg_date} onChange={(e) => setForm({ ...form, mfg_date: e.target.value })} required
                      onFocus={(e) => (e.target.style.borderColor = "#0a0a0a")}
                      onBlur={(e) => (e.target.style.borderColor = "#d1d5db")} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 500, color: "#555", marginBottom: "6px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Origin</label>
                    <input style={inputStyle} value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value })} placeholder="e.g. India" required
                      onFocus={(e) => (e.target.style.borderColor = "#0a0a0a")}
                      onBlur={(e) => (e.target.style.borderColor = "#d1d5db")} />
                  </div>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button type="submit" disabled={submitting}
                    style={{ background: submitting ? "#444" : "#0a0a0a", color: "white", border: "none", borderRadius: "2px", padding: "9px 18px", fontSize: "13px", fontWeight: 500, cursor: submitting ? "not-allowed" : "pointer" }}>
                    {submitting ? "Saving…" : editingId ? "Save changes" : "Add to registry"}
                  </button>
                  <button type="button" onClick={closeForm}
                    style={{ background: "transparent", color: "#555", border: "1px solid #d1d5db", borderRadius: "2px", padding: "9px 18px", fontSize: "13px", cursor: "pointer" }}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={{ background: "#fff0f0", border: "1px solid #fca5a5", borderRadius: "2px", padding: "10px 14px", marginBottom: "16px", fontSize: "13px", color: "#dc2626" }}>
            {error}
          </div>
        )}

        {/* Products table */}
        <div style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: "2px", overflow: "hidden" }}>

          {/* Table header */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 120px", padding: "10px 20px", background: "#0a0a0a" }}>
            {["Product name", "Mfg. date", "Origin", ""].map((h) => (
              <span key={h} style={{ fontSize: "11px", fontWeight: 500, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{h}</span>
            ))}
          </div>

          {/* Empty state */}
          {!loading && products.length === 0 && (
            <div style={{ padding: "60px 20px", textAlign: "center" }}>
              <div style={{ width: "40px", height: "40px", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <span style={{ fontSize: "18px" }}>📦</span>
              </div>
              <p style={{ fontSize: "15px", fontWeight: 500, color: "#0a0a0a", margin: "0 0 6px" }}>No products registered</p>
              <p style={{ fontSize: "13px", color: "#888", margin: "0 0 20px" }}>Add your first product to start tracking its lifecycle.</p>
              <button onClick={openCreate}
                style={{ background: "#0a0a0a", color: "white", border: "none", borderRadius: "2px", padding: "9px 18px", fontSize: "13px", fontWeight: 500, cursor: "pointer" }}>
                + Add first product
              </button>
            </div>
          )}

          {/* Rows */}
          {products.map((p, i) => (
            <div key={p._id}>
              {/* Delete confirm inline */}
              {deleteConfirm === p._id ? (
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 120px", padding: "14px 20px", background: "#fff8f8", borderTop: i > 0 ? "1px solid #f5e0e0" : undefined, alignItems: "center" }}>
                  <span style={{ fontSize: "13px", color: "#dc2626", gridColumn: "1 / 3" }}>Remove <strong>{p.name}</strong> from registry?</span>
                  <div style={{ display: "flex", gap: "8px", gridColumn: "3 / 5", justifyContent: "flex-end" }}>
                    <button onClick={() => handleDelete(p._id)}
                      style={{ background: "#dc2626", color: "white", border: "none", borderRadius: "2px", padding: "6px 14px", fontSize: "12px", cursor: "pointer", fontWeight: 500 }}>
                      Remove
                    </button>
                    <button onClick={() => setDeleteConfirm(null)}
                      style={{ background: "transparent", color: "#555", border: "1px solid #d1d5db", borderRadius: "2px", padding: "6px 14px", fontSize: "12px", cursor: "pointer" }}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 120px", padding: "14px 20px", borderTop: i > 0 ? "1px solid #f3f4f6" : undefined, alignItems: "center" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#fafafa")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "white")}>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 500, color: "#0a0a0a", margin: 0 }}>{p.name}</p>
                    <p style={{ fontSize: "11px", color: "#aaa", margin: "2px 0 0", fontFamily: "monospace" }}>{p._id.slice(-8).toUpperCase()}</p>
                  </div>
                  <span style={{ fontSize: "13px", color: "#555", fontFamily: "monospace" }}>
                    {p.mfg_date ? new Date(p.mfg_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—"}
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <div style={{ width: "5px", height: "5px", background: "#0a0a0a", flexShrink: 0 }} />
                    <span style={{ fontSize: "13px", color: "#555" }}>{p.origin}</span>
                  </div>
                  <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                    <button onClick={() => openEdit(p)}
                      style={{ background: "transparent", border: "1px solid #e5e7eb", color: "#555", borderRadius: "2px", padding: "5px 12px", fontSize: "12px", cursor: "pointer" }}>
                      Edit
                    </button>
                    <button onClick={() => setDeleteConfirm(p._id)}
                      style={{ background: "transparent", border: "1px solid #fca5a5", color: "#dc2626", borderRadius: "2px", padding: "5px 12px", fontSize: "12px", cursor: "pointer" }}>
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Table footer */}
          {products.length > 0 && (
            <div style={{ padding: "10px 20px", borderTop: "1px solid #f3f4f6", background: "#fafafa", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "12px", color: "#aaa" }}>
                {products.length} entr{products.length !== 1 ? "ies" : "y"} · LW3 Product Registry
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "5px", height: "5px", background: "#4ade80" }} />
                <span style={{ fontSize: "12px", color: "#aaa" }}>Live</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}