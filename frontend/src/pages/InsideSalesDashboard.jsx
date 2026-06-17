import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
// ── Inside Sales Dashboard ─────────────────────────────────────────────────────
function InsideSalesDashboard() {
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [activeTab, setActiveTab] = useState("calls");
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(true);

  // ── FETCH DATA ─────────────────────────
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/customers/")
      .then((res) => {
        setCalls(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  // ── FILTER DATA ────────────────────────
  const filteredCalls =
    activeTab === "calls"
      ? calls
      : calls.filter((c) => c.status?.toLowerCase() === activeTab);

  // ── UPDATE STATUS ──────────────────────
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    status: "Pending",
  });

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/api/customers/${id}/`, {
        status,
      });

      setCalls((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    } catch (err) {
      console.log(err);
    }
  };
  const addCustomer = async () => {
    try {
      if (!newCustomer.name || !newCustomer.phone) {
        Swal.fire("Missing Data", "Please fill all fields", "warning");
        return;
      }

      const res = await axios.post(
        "http://127.0.0.1:8000/api/customers/",
        newCustomer,
      );

      setCalls([...calls, res.data]);

      setNewCustomer({
        name: "",
        phone: "",
        status: "Pending",
      });

      Swal.fire("Success", "Customer Added Successfully", "success");
    } catch (err) {
      console.log(err);

      Swal.fire("Error", "Failed to add customer", "error");
    }
  };

  return (
    <div
      className="app"
      style={{ flexDirection: "column", background: "var(--bg)" }}
    >
      {/* ───────── TOPBAR ───────── */}
      <div className="topbar">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="logo">🏠</div>
          <span className="topbar-title">Inside Sales</span>
        </div>
      </div>

      {/* ───────── CONTENT ───────── */}
      <div
        className="content"
        style={{
          maxWidth: 720,
          margin: "0 auto",
          width: "100%",
          paddingBottom: 90,
        }}
      >
        {/* ADD CUSTOMER */}
        <div
          className="card"
          style={{
            padding: "24px",
            marginBottom: "20px",
            borderRadius: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "12px",
                background: "#fff3ec",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
              }}
            >
              👤
            </div>

            <div>
              <h3 style={{ margin: 0 }}>Add New Customer</h3>
              <p style={{ margin: 0, color: "#888", fontSize: "13px" }}>
                Create a new lead
              </p>
            </div>
          </div>

          <input
            className="form-input"
            placeholder="Customer Name"
            value={newCustomer.name}
            onChange={(e) =>
              setNewCustomer({ ...newCustomer, name: e.target.value })
            }
          />

          <input
            className="form-input"
            placeholder="Phone Number"
            value={newCustomer.phone}
            onChange={(e) =>
              setNewCustomer({ ...newCustomer, phone: e.target.value })
            }
          />

          <button
            className="btn btn-primary"
            style={{
              width: "100%",
              marginTop: "15px",
              height: "46px",
              fontSize: "15px",
              fontWeight: "600",
            }}
            onClick={addCustomer}
          >
            ➕ Add Customer
          </button>
        </div>
        {/* ───────── TABS ───────── */}
        <div className="card">
          <div className="tabs">
            <div
              className={`tab ${activeTab === "calls" ? "active" : ""}`}
              onClick={() => setActiveTab("calls")}
            >
              Calls
            </div>

            <div
              className={`tab ${activeTab === "interested" ? "active" : ""}`}
              onClick={() => setActiveTab("interested")}
            >
              Interested
            </div>

            <div
              className={`tab ${activeTab === "assigned" ? "active" : ""}`}
              onClick={() => setActiveTab("assigned")}
            >
              Assigned
            </div>
          </div>
        </div>

        {/* ───────── LIST ───────── */}
        <div className="card">
          {loading ? (
            <p>Loading...</p>
          ) : (
            filteredCalls.map((c) => (
              <div className="call-card" key={c.id}>
                <div className="call-avatar">👤</div>

                <div className="call-info">
                  <div className="call-name">{c.name}</div>
                  <div className="call-phone">{c.phone}</div>
                  <div className="call-time">
                    {new Date(c.created_at).toLocaleString()}
                  </div>
                  <div style={{ fontSize: 12 }}>Status: {c.status}</div>
                </div>

                {/* ───── ACTION BUTTONS ───── */}
                <div className="call-actions">
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => updateStatus(c.id, "Interested")}
                  >
                    Interested
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => updateStatus(c.id, "Not Interested")}
                  >
                    Not Now
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ───────── BOTTOM NAV ───────── */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: "var(--surface)",
          borderTop: "1px solid var(--border)",
          display: "flex",
          justifyContent: "space-around",
          padding: "10px 0",
        }}
      >
        {[
          ["🏠", "Calls"],
          ["⭐", "Interested"],
          ["📋", "Assigned"],
        ].map(([icon, label]) => (
          <div
            key={label}
            onClick={() => setActiveTab(label.toLowerCase())}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              cursor: "pointer",
              color:
                activeTab === label.toLowerCase()
                  ? "var(--accent)"
                  : "var(--muted)",
              fontSize: 12,
            }}
          >
            <span style={{ fontSize: 20 }}>{icon}</span>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
export default InsideSalesDashboard;