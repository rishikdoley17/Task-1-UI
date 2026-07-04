import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, extractErrorMessage } from "../lib/api";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const res = await api.post("/auth/register", { username, email, password });
      setSuccess(res.data.message || "Registered. Check your email to verify your account.");
      setTimeout(() => navigate("/login"), 2500);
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
          </div>

          <div style={{ marginBottom: "44px" }}>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", margin: "0 0 10px" }}>
              Blockchain · IoT · Traceability
            </p>
            <h1 style={{ color: "white", fontSize: "26px", fontWeight: 500, lineHeight: 1.3, margin: 0, letterSpacing: "-0.4px" }}>
              Join the future<br />of product<br />traceability.
            </h1>
          </div>

          {/* Steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              { step: "01", text: "Create your account" },
              { step: "02", text: "Verify your email" },
              { step: "03", text: "Access the traceability dashboard" },
            ].map(({ step, text }) => (
              <div key={step} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ width: "28px", height: "28px", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.05em" }}>{step}</span>
                </div>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "13px", margin: 0 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "11px", margin: 0, position: "relative", zIndex: 1, letterSpacing: "0.04em" }}>
          © 2026 LW3 Private Limited · Guwahati, Assam
        </p>
      </div>

      {/* Right: Register form */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "48px 40px", background: "#ffffff" }}>
        <div style={{ maxWidth: "300px", width: "100%" }}>

          <div style={{ marginBottom: "8px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#0a0a0a", borderRadius: "2px", padding: "4px 10px", marginBottom: "20px" }}>
              <div style={{ width: "5px", height: "5px", background: "#4ade80" }} />
              <span style={{ color: "white", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>New account</span>
            </div>
          </div>

          <h2 style={{ fontSize: "22px", fontWeight: 500, color: "#0a0a0a", margin: "0 0 4px", letterSpacing: "-0.3px" }}>
            Create your account
          </h2>
          <p style={{ fontSize: "14px", color: "#888", margin: "0 0 28px" }}>
            A verification link will be sent to your email.
          </p>

          {error && (
            <div style={{ background: "#fff0f0", border: "1px solid #fca5a5", borderRadius: "2px", padding: "10px 14px", marginBottom: "16px", fontSize: "13px", color: "#dc2626" }}>
              {error}
            </div>
          )}
          {success && (
            <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "2px", padding: "10px 14px", marginBottom: "16px", fontSize: "13px", color: "#16a34a" }}>
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "20px" }}>
            {[
              { label: "Username", type: "text", value: username, onChange: setUsername, placeholder: "Choose a username", minLength: 3 },
              { label: "Email", type: "email", value: email, onChange: setEmail, placeholder: "your@email.com" },
              { label: "Password", type: "password", value: password, onChange: setPassword, placeholder: "Min. 6 characters", minLength: 6 },
            ].map(({ label, type, value, onChange, placeholder, minLength }) => (
              <div key={label}>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 500, color: "#555", marginBottom: "6px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  {label}
                </label>
                <input
                  type={type}
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder={placeholder}
                  required
                  minLength={minLength}
                  style={{ width: "100%", height: "40px", border: "1px solid #d1d5db", borderRadius: "2px", background: "white", padding: "0 12px", fontSize: "14px", color: "#0a0a0a", outline: "none", boxSizing: "border-box" }}
                  onFocus={(e) => (e.target.style.borderColor = "#0a0a0a")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                />
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              style={{ width: "100%", height: "40px", background: loading ? "#444" : "#0a0a0a", color: "white", border: "none", borderRadius: "2px", fontSize: "14px", fontWeight: 500, cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", letterSpacing: "0.02em", transition: "background 0.15s" }}
            >
              {loading ? "Creating account…" : "Create account →"}
            </button>
          </form>

          <div style={{ borderTop: "0.5px solid #e5e7eb", paddingTop: "16px", textAlign: "center" }}>
            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
              Already registered?{" "}
              <Link to="/login" style={{ color: "#0a0a0a", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: "3px" }}>
                Sign in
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
