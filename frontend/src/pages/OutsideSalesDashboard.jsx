import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";


// ── Outside Sales Dashboard ────────────────────────────────────────────────────
function OutsideSalesDashboard() {
  const [profilePreview, setProfilePreview] = useState(null);
  const [profileFile, setProfileFile] = useState(null);
  const [profileImage, setProfileImage] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [employee, setEmployee] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupTitle, setPopupTitle] = useState("");
  const [popupData, setPopupData] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [activeTab, setActiveTab] = useState("home");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/customers/")
      .then((res) => {
        console.log("CUSTOMERS =", res.data);

        setCustomers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("ERROR =", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/employees/")
      .then((res) => {
        const outsideEmployee = res.data.find(
          (e) => e.role === "outside_sales",
        );

        setEmployee(outsideEmployee);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const saveProfile = async () => {
    try {
      console.log("SAVE STARTED");

      const formData = new FormData();

      formData.append("name", employee.name || "");
      formData.append("email", employee.email || "");
      formData.append("phone", employee.phone || "");

      if (profileFile) {
        formData.append("profile_pic", profileFile);
      }

      const res = await axios.put(
        `http://127.0.0.1:8000/api/employees/${employee.id}/`,
        formData,
      );

      console.log("SUCCESS:", res.data);

      alert("Profile Updated Successfully ✅");

      setEditMode(false);
      setProfileFile(null);
      setProfilePreview(null);
    } catch (err) {
      console.log("ERROR:", err.response?.data || err);
      alert("Update failed ❌ check console");
    }
  };

  const startVisit = async (id) => {
    try {
      await axios.patch(
        `http://127.0.0.1:8000/api/customers/${id}/start-visit/`,
      );

      alert("Visit Started");
    } catch (err) {
      console.log(err);
    }
  };

  const completeVisit = async (id) => {
    try {
      await axios.patch(
        `http://127.0.0.1:8000/api/customers/${id}/complete-visit/`,
      );

      alert("Visit Completed");
    } catch (err) {
      console.log(err);
    }
  };

  const openPopup = (type) => {
    if (type === "assigned") {
      setPopupTitle("Assigned Customers");
      setPopupData(customers);
    }

    if (type === "interested") {
      setPopupTitle("Interested Customers");
      setPopupData(customers.filter((c) => c.status === "Interested"));
    }

    if (type === "completed") {
      setPopupTitle("Completed Visits");
      setPopupData(customers.filter((c) => c.visit_completed));
    }

    setShowPopup(true);
  };
  return (
    <div
      className="app"
      style={{
        flexDirection: "column",
        background: "var(--bg)",
        minHeight: "100vh",
      }}
    >
      {/* TOPBAR */}

      <div className="topbar">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="logo">🏠</div>

          <div>
            <div className="topbar-title">Real Estate</div>

            <div
              style={{
                fontSize: 12,
                color: "var(--accent2)",
              }}
            >
              Outside Sales
            </div>
          </div>
        </div>

        <button
          className="btn btn-danger btn-sm"
          onClick={() => window.location.reload()}
        >
          Sign Out
        </button>
      </div>

      {/* CONTENT */}

      <div
        className="content"
        style={{
          maxWidth: 800,
          margin: "0 auto",
          width: "100%",
          paddingBottom: 90,
        }}
      >
        {activeTab === "home" && (
          <>
            <div className="page-header">
              <div className="page-title">👋 Welcome Back</div>

              <div className="page-subtitle">
                Manage your field visits and customer meetings efficiently.
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                gap: "20px",
                marginTop: "20px",
              }}
            >
              {/* Assigned Customers */}
              <div
                className="card"
                onClick={() => openPopup("assigned")}
                style={{
                  textAlign: "center",
                  padding: "25px",
                  borderRadius: "18px",
                  transition: "0.3s",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: "40px" }}>👥</div>

                <h2 style={{ margin: "10px 0" }}>{customers.length}</h2>

                <p style={{ color: "#666" }}>Assigned Customers</p>
              </div>

              {/* Interested */}
              <div
                className="card"
                onClick={() => openPopup("interested")}
                style={{
                  textAlign: "center",
                  padding: "25px",
                  borderRadius: "18px",
                  transition: "0.3s",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: "40px" }}>⭐</div>

                <h2 style={{ margin: "10px 0" }}>
                  {customers.filter((c) => c.status === "Interested").length}
                </h2>

                <p style={{ color: "#666" }}>Interested Customers</p>
              </div>

              {/* Completed */}
              <div
                className="card"
                onClick={() => openPopup("completed")}
                style={{
                  textAlign: "center",
                  padding: "25px",
                  borderRadius: "18px",
                  transition: "0.3s",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: "40px" }}>✅</div>

                <h2 style={{ margin: "10px 0" }}>
                  {customers.filter((c) => c.visit_completed).length}
                </h2>

                <p style={{ color: "#666" }}>Completed Visits</p>
              </div>
            </div>
          </>
        )}

        {showPopup && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
            }}
          >
            <div
              style={{
                background: "#fff",
                width: "90%",
                maxWidth: 500,
                borderRadius: 20,
                padding: 20,
                maxHeight: "80vh",
                overflowY: "auto",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 20,
                }}
              >
                <h3>{popupTitle}</h3>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => setShowPopup(false)}
                >
                  ✖
                </button>
              </div>

              {popupData.length === 0 ? (
                <p>No Data Found</p>
              ) : (
                popupData.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      padding: 12,
                      marginBottom: 10,
                      border: "1px solid #eee",
                      borderRadius: 12,
                    }}
                  >
                    <strong>{c.name}</strong>
                    <br />
                    ****{c.phone?.slice(-4)}
                    <br />
                    <span
                      style={{
                        color:
                          c.status === "Interested"
                            ? "green"
                            : c.status === "Completed"
                              ? "blue"
                              : "#777",
                      }}
                    >
                      {c.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === "assigned" && (
          <>
            <div className="page-header">
              <div className="page-title">Assigned Customers</div>

              <div className="page-subtitle">Today's Scheduled Visits</div>
            </div>

            {loading ? (
              <p>Loading...</p>
            ) : (
              customers.map((c) => (
                <div key={c.id} className="call-card">
                  <div className="call-avatar">👤</div>

                  <div className="call-info">
                    <div className="call-name">{c.name}</div>

                    <div className="call-phone">
                      ****
                      {c.phone?.slice(-4)}
                    </div>

                    <div className="call-time">Scheduled Visit</div>

                    <div
                      style={{
                        marginTop: 6,
                        display: "inline-block",
                        padding: "4px 10px",
                        borderRadius: 20,
                        fontSize: 12,
                        fontWeight: 600,
                        background:
                          c.status === "Interested"
                            ? "#fff3e0"
                            : c.status === "Completed"
                              ? "#e8f5e9"
                              : "#f5f5f5",
                        color:
                          c.status === "Interested"
                            ? "#f57c00"
                            : c.status === "Completed"
                              ? "#2e7d32"
                              : "#666",
                      }}
                    >
                      {c.status}
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <a
                      href={`tel:${c.phone}`}
                      className="btn btn-primary btn-sm"
                      style={{ textDecoration: "none" }}
                    >
                      📞 Call
                    </a>

                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => startVisit(c.id)}
                    >
                      📍 Reached
                    </button>

                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => completeVisit(c.id)}
                    >
                      ✅ Complete
                    </button>

                    <button className="btn btn-secondary btn-sm">
                      📷 Selfie
                    </button>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {activeTab === "profile" && (
          <>
            <div className="page-header">
              <div className="page-title">My Profile</div>
              <div className="page-subtitle">Manage your account details</div>
            </div>

            <div
              className="card"
              style={{
                padding: 30,
                borderRadius: 24,
                maxWidth: 600,
                margin: "0 auto",
              }}
            >
              {/* PROFILE DP */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginBottom: 25,
                }}
              >
                <div style={{ position: "relative" }}>
                  {/* IMAGE OR EMPTY AVATAR */}
                  {profilePreview || employee?.profile_pic ? (
                    <img
                      src={profilePreview || employee?.profile_pic}
                      alt="Profile"
                      style={{
                        width: 130,
                        height: 130,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "4px solid #ff6b35",
                        boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: 130,
                        height: 130,
                        borderRadius: "50%",
                        background: "#f2f2f2",
                        border: "4px solid #ff6b35",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 40,
                        color: "#999",
                        fontWeight: "bold",
                      }}
                    >
                      👤
                    </div>
                  )}

                  {/* CAMERA ICON */}
                  {editMode && (
                    <label
                      style={{
                        position: "absolute",
                        bottom: 5,
                        right: 5,
                        background: "#ff6b35",
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        cursor: "pointer",
                        fontSize: 16,
                        border: "2px solid #fff",
                      }}
                    >
                      📷
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            setProfileFile(file);
                            setProfilePreview(URL.createObjectURL(file));
                          }
                        }}
                      />
                    </label>
                  )}
                </div>

                <div style={{ marginTop: 10, fontWeight: 600 }}>
                  {employee?.name || "User"}
                </div>
              </div>

              {/* FORM */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 15,
                }}
              >
                <div>
                  <label>Name </label>
                  <input
                    className="form-control"
                    value={employee?.name || ""}
                    disabled={!editMode}
                    onChange={(e) =>
                      setEmployee({ ...employee, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label>Email </label>
                  <input
                    className="form-control"
                    value={employee?.email || ""}
                    disabled={!editMode}
                    onChange={(e) =>
                      setEmployee({ ...employee, email: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label>Phone </label>
                  <input
                    className="form-control"
                    value={employee?.phone || ""}
                    disabled={!editMode}
                    onChange={(e) =>
                      setEmployee({ ...employee, phone: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label>Role </label>
                  <input
                    className="form-control"
                    value={employee?.role || ""}
                    disabled
                  />
                </div>
              </div>

              {/* BUTTONS */}
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  justifyContent: "center",
                  marginTop: 25,
                }}
              >
                {!editMode ? (
                  <button
                    className="btn btn-primary"
                    onClick={() => setEditMode(true)}
                  >
                    ✏️ Edit Profile
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        console.log("🔥 BUTTON CLICKED");
                        alert("Changes Saved !");
                      }}
                    >
                      SAVE
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() => {
                        setEditMode(false);
                        setProfileFile(null);
                        setProfilePreview(null);
                      }}
                    >
                      ❌ Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* BOTTOM NAV */}

      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: "#fff",
          borderTop: "1px solid #ddd",
          display: "flex",
          justifyContent: "space-around",
          padding: "10px 0",
        }}
      >
        {[
          ["🏠", "home"],
          ["👥", "assigned"],
          ["👤", "profile"],
        ].map(([icon, tab]) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              cursor: "pointer",
              textAlign: "center",
              color: activeTab === tab ? "var(--accent)" : "#888",
            }}
          >
            <div>{icon}</div>

            <div
              style={{
                fontSize: 12,
              }}
            >
              {tab}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OutsideSalesDashboard;