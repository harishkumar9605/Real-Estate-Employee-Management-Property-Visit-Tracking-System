import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

// ── Login Page ─────────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  return (
    <div className="login-wrap">
      <div className="login-left">
        <div className="login-left-content">
          <div className="login-left-icon">🏠</div>
          <div className="login-brand">Real Estate</div>
          <div className="login-tagline">
            Your all-in-one platform to manage properties, leads, and your team
            — effortlessly.
          </div>
          <div className="login-stats">
            <div>
              <div className="login-stat-num">216+</div>
              <div className="login-stat-label">Active Leads</div>
            </div>
            <div>
              <div className="login-stat-num">23</div>
              <div className="login-stat-label">Team Members</div>
            </div>
            <div>
              <div className="login-stat-num">117</div>
              <div className="login-stat-label">Interested</div>
            </div>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-wrap">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 28,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                background: "linear-gradient(135deg,#c96c2a,#e8853a)",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                boxShadow: "0 4px 12px rgba(201,108,42,0.3)",
              }}
            >
              🏠
            </div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontWeight: 800,
                fontSize: 18,
                color: "#1a1714",
              }}
            >
              Real Estate
            </div>
          </div>
          <div className="login-form-title">Welcome back 👋</div>
          <div className="login-form-sub">
            Sign in to manage your properties and team
          </div>

          <div style={{ marginBottom: 22 }}>
            <div className="form-label">Sign in as</div>
            <div className="role-selector">
              {["admin", "executive", "inside_sales", "outside_sales"].map(
                (r) => (
                  <div
                    key={r}
                    className={`role-chip${role === r ? " active" : ""}`}
                    onClick={() => setRole(r)}
                  >
                    {r
                      .replace("_", " ")
                      .replace(/\b\w/g, (c) => c.toUpperCase())}
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email address</label>
            <input
              className="form-input"
              placeholder="you@realestate.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="btn-login" onClick={() => onLogin(role)}>
            Sign in →
          </button>
        </div>
      </div>
    </div>
  );
}
export default LoginPage;