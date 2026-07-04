import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, extractErrorMessage } from "../lib/api";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { username, password });
      login(res.data.token, username);
      navigate("/products");
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>

      {/* Left: LW3 branding panel */}
      <div style={{ background: "#0a0a0a", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "44px 40px", position: "relative", overflow: "hidden" }}>

        {/* Pixel grid background */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.04 }} aria-hidden="true">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="pixelgrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <rect width="12" height="12" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pixelgrid)" />
          </svg>
        </div>

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* LW3 Pixel Logo */}
          <div style={{ marginBottom: "52px" }}>
            <svg width="80" height="30" viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="LW3 logo">
              {/* L */}
              <rect x="0" y="0" width="6" height="22" fill="white" />
              <rect x="0" y="16" width="14" height="6" fill="white" />
              {/* W */}
              <rect x="18" y="0" width="6" height="28" fill="white" />
              <rect x="30" y="0" width="6" height="28" fill="white" />
              <rect x="42" y="0" width="6" height="28" fill="white" />
              <rect x="18" y="22" width="12" height="6" fill="white" />
              <rect x="36" y="22" width="12" height="6" fill="white" />
              {/* 3 */}
              <rect x="52" y="0" width="14" height="6" fill="white" />
              <rect x="60" y="0" width="6" height="14" fill="white" />
              <rect x="52" y="11" width="14" height="6" fill="white" />
              <rect x="60" y="11" width="6" height="17" fill="white" />
              <rect x="52" y="22" width="14" height="6" fill="white" />
            </svg>
          </div>

          <div style={{ marginBottom: "44px" }}>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", margin: "0 0 10px" }}>
              Blockchain · IoT · Traceability
            </p>
            <h1 style={{ color: "white", fontSize: "26px", fontWeight: 500, lineHeight: 1.3, margin: 0, letterSpacing: "-0.4px" }}>
              Every product.<br />Every step.<br />Verified.
            </h1>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[
              "Digital Product Passports (DPP)",
              "IoT-powered authenticity tracking",
              "Anti-counterfeit supply chain management",
              "Battery Aadhaar for EV traceability",
            ].map((feature) => (
              <div key={feature} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", background: "white", flexShrink: 0 }} />
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "13px", margin: 0, lineHeight: 1.4 }}>
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "11px", margin: 0, position: "relative", zIndex: 1, letterSpacing: "0.04em" }}>
          © 2026 LW3 Private Limited · Guwahati, Assam
        </p>
      </div>

      {/* Right: Login form */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "48px 40px", background: "#ffffff" }}>
        <div style={{ maxWidth: "300px", width: "100%" }}>

          <div style={{ marginBottom: "8px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#0a0a0a", borderRadius: "2px", padding: "4px 10px", marginBottom: "20px" }}>
              <div style={{ width: "5px", height: "5px", background: "#4ade80" }} />
              <span style={{ color: "white", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>Secure access</span>
            </div>
          </div>

          <h2 style={{ fontSize: "22px", fontWeight: 500, color: "#0a0a0a", margin: "0 0 4px", letterSpacing: "-0.3px" }}>
            Sign in to LW3
          </h2>
          <p style={{ fontSize: "14px", color: "#888", margin: "0 0 28px" }}>
            Access the product traceability dashboard.
          </p>

          {error && (
            <div style={{ background: "#fff0f0", border: "1px solid #fca5a5", borderRadius: "2px", padding: "10px 14px", marginBottom: "16px", fontSize: "13px", color: "#dc2626" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "20px" }}>
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 500, color: "#555", marginBottom: "6px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
                autoFocus
                style={{ width: "100%", height: "40px", border: "1px solid #d1d5db", borderRadius: "2px", background: "white", padding: "0 12px", fontSize: "14px", color: "#0a0a0a", outline: "none", boxSizing: "border-box" }}
                onFocus={(e) => (e.target.style.borderColor = "#0a0a0a")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 500, color: "#555", marginBottom: "6px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{ width: "100%", height: "40px", border: "1px solid #d1d5db", borderRadius: "2px", background: "white", padding: "0 12px", fontSize: "14px", color: "#0a0a0a", outline: "none", boxSizing: "border-box" }}
                onFocus={(e) => (e.target.style.borderColor = "#0a0a0a")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ width: "100%", height: "40px", background: loading ? "#444" : "#0a0a0a", color: "white", border: "none", borderRadius: "2px", fontSize: "14px", fontWeight: 500, cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", letterSpacing: "0.02em", transition: "background 0.15s" }}
            >
              {loading ? "Signing in…" : "Sign in →"}
            </button>
          </form>

          <div style={{ borderTop: "0.5px solid #e5e7eb", paddingTop: "16px", textAlign: "center" }}>
            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
              No account?{" "}
              <Link to="/register" style={{ color: "#0a0a0a", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: "3px" }}>
                Register here
              </Link>
            </p>
          </div>

          <div style={{ marginTop: "24px", borderTop: "0.5px solid #e5e7eb", paddingTop: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "14px", color: "#aaa" }}>🔒</span>
            <p style={{ fontSize: "11px", color: "#aaa", margin: 0, letterSpacing: "0.02em" }}>
              Protected by blockchain-grade authentication
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
