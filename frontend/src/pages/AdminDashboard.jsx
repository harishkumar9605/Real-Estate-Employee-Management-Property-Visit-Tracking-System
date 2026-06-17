import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import MiniCalendar from "../components/MiniCalendar";
import SalesPage from "./SalesPage";
// ── Admin Dashboard ────────────────────────────────────────────────────────────
function AdminDashboard() {
  const [showEmpModal, setShowEmpModal] = useState(false);

  const [showNotify, setShowNotify] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [currentDate, setCurrentDate] = useState(new Date());
  const prevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );
  };
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [modalType, setModalType] = useState(null);

  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
  });

  const [darkMode, setDarkMode] = useState(false);
  const [showAddEmp, setShowAddEmp] = useState(false);

  const openModal = (emp, type) => {
    setSelectedEmp(emp);
    setModalType(type);

    if (type === "edit") {
      setEditForm({
        name: emp.name || "",
        email: emp.email || "",
        phone: emp.phone || "",
        role: emp.role || "",
      });
    }
  };

  const closeModal = () => {
    setSelectedEmp(null);
    setModalType(null);
  };

  const [employees, setEmployees] = useState([]);
  useEffect(() => {
    console.log("EMPLOYEES STATE =", employees);
  }, [employees]);

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showAddCustomer, setShowAddCustomer] = useState(false);

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    status: "Interested",
  });
  const [customerList, setCustomerList] = useState([]);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  const [newEmp, setNewEmp] = useState({
    name: "",
    email: "",
    phone: "",
    role: "inside_sales",
  });

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/employees/");

      console.log("API DATA =", res.data);

      setEmployees(res.data);
    } catch (err) {
      console.log("EMPLOYEE ERROR =", err);
    }
  };
  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/customers/")
      .then((res) => {
        setCustomerList(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  const saveEmployee = async () => {
    await axios.put(
      `http://127.0.0.1:8000/api/employees/${selectedEmp.id}/`,
      editForm,
    );

    fetchEmployees();
    closeModal();
  };

  const deleteEmployee = async () => {
    await axios.delete(
      `http://127.0.0.1:8000/api/employees/${selectedEmp.id}/`,
    );

    fetchEmployees();
    closeModal();
  };

  const downloadCSV = () => {
    const headers = ["Name", "Email", "Phone", "Role"];

    const rows = employees.map((e) => [e.name, e.email, e.phone, e.role]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "employees.csv";
    link.click();
  };

  const [empFilter, setEmpFilter] = useState("All Employees");
  const [search, setSearch] = useState("");

  const filteredEmps = employees.filter((e) => {
    const matchRole =
      empFilter === "All Employees" ||
      (empFilter === "Inside Sales" && e.role === "inside_sales") ||
      (empFilter === "Outside Sales" && e.role === "outside_sales") ||
      (empFilter === "Admin" && e.role === "admin") ||
      (empFilter === "Executive" && e.role === "executive");

    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase());

    return matchRole && matchSearch;
  });

  function SettingsPage() {
    const [showProfile, setShowProfile] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [emailNotify, setEmailNotify] = useState(false);
    const [whatsappNotify, setWhatsappNotify] = useState(false);

    const [showBackup, setShowBackup] = useState(false);

    const [adminName, setAdminName] = useState(
      localStorage.getItem("adminName") || "Admin",
    );

    const [adminEmail, setAdminEmail] = useState(
      localStorage.getItem("adminEmail") || "admin@gmail.com",
    );

    const handleImageChange = (e) => {
      const file = e.target.files[0];

      if (file) {
        const imageUrl = URL.createObjectURL(file);

        setProfileImage(imageUrl);
      }
    };

    const saveProfile = () => {
      localStorage.setItem("adminName", adminName);
      localStorage.setItem("adminEmail", adminEmail);

      alert("Profile Updated Successfully");
      setShowProfile(false);
    };

    const updatePassword = () => {
      if (newPassword !== confirmPassword) {
        alert("New Password and Confirm Password do not match");
        return;
      }

      localStorage.setItem("adminPassword", newPassword);

      alert("Password Updated Successfully");

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setShowPassword(false);
    };

    const saveNotification = () => {
      localStorage.setItem("emailNotify", JSON.stringify(emailNotify));

      localStorage.setItem("whatsappNotify", JSON.stringify(whatsappNotify));

      alert("Notification Settings Saved");

      setShowNotify(false);
    };

    const createBackup = () => {
      const data = {
        adminName,
        adminEmail,
        emailNotify,
        whatsappNotify,
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "backup.json";

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      URL.revokeObjectURL(url);

      alert("Backup Downloaded Successfully");
    };

    return (
      <div>
        <div className="page-header">
          <div className="page-title">⚙️ Settings</div>
          <div className="page-subtitle">Manage your Real Estate System</div>
        </div>

        <div className="stats-grid">
          <div
            className="stat-card"
            onClick={() => setShowProfile(!showProfile)}
            style={{ cursor: "pointer" }}
          >
            <div className="stat-icon-wrap purple">👤</div>
            <div className="stat-label">Profile Settings</div>
          </div>

          <div
            className="stat-card"
            onClick={() => setShowPassword(!showPassword)}
            style={{ cursor: "pointer" }}
          >
            <div className="stat-icon-wrap orange">🔒</div>
            <div className="stat-label">Change Password</div>
          </div>

          <div
            className="stat-card"
            onClick={() => setShowNotify(!showNotify)}
            style={{ cursor: "pointer" }}
          >
            <div className="stat-icon-wrap teal">🔔</div>
            <div className="stat-label">Notifications</div>
          </div>

          <div
            className="stat-card"
            onClick={() => setShowBackup(!showBackup)}
            style={{ cursor: "pointer" }}
          >
            <div className="stat-icon-wrap amber">💾</div>
            <div className="stat-label">Backup & Security</div>
          </div>
        </div>

        {showProfile && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h3>👤 Profile Settings</h3>

              <input
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                placeholder="Admin Name"
              />

              <br />
              <br />

              <input
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="Email"
              />
              <br />
              <br />

              <button className="btn btn-primary" onClick={saveProfile}>
                Save
              </button>

              <button
                className="btn"
                onClick={() => setShowProfile(false)}
                style={{ marginLeft: "10px" }}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {showPassword && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h3>🔒 Change Password</h3>

              <input
                placeholder="Old Password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
              />

              <input
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />

              <input
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button className="btn btn-primary" onClick={updatePassword}>
                Update Password
              </button>
              <button
                className="btn"
                onClick={() => setShowPassword(false)}
                style={{ marginLeft: "10px" }}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {showBackup && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h3>💾 Backup & Security</h3>

              <button
                className="btn btn-primary"
                onClick={() => alert("Backup Created")}
              >
                Create Backup
              </button>

              <br />
              <br />

              <button
                className="btn btn-danger"
                onClick={() => alert("All Devices Logged Out")}
              >
                Logout All Devices
              </button>

              <br />
              <br />

              <button className="btn" onClick={() => setShowBackup(false)}>
                Close
              </button>
            </div>
          </div>
        )}

        <div className="card">
          <h3>🌙 Appearance</h3>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "10px",
              fontWeight: "600",
            }}
          >
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            Enable Dark Mode
          </label>
        </div>
      </div>
    );
  }

  const views = {
    dashboard: (
      <>
        <div className="page-header">
          <div className="page-title">Good morning, Admin 👋</div>
          <div className="page-subtitle">
            Here's a snapshot of today's activity.
          </div>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon-wrap orange">👥</div>
            <div className="stat-value">{employees.length}</div>
            <div className="stat-label">Total Employees</div>
            <div className="stat-trend">Live Count</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrap teal">🏢</div>
            <div className="stat-value" style={{ color: "var(--accent2)" }}>
              {customerList.length}
            </div>
            <div className="stat-label">Today's Customers</div>
            <div className="stat-trend" style={{ color: "var(--accent2)" }}>
              ↑ 12 new today
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrap amber">⭐</div>
            <div className="stat-value" style={{ color: "var(--warning)" }}>
              117
            </div>
            <div className="stat-label">Interested Leads</div>
          </div>
          <div
            className="stat-card"
            style={{ cursor: "pointer", borderStyle: "dashed" }}
            onClick={() => setActiveSub("employees")}
          >
            <div className="stat-icon-wrap purple">➕</div>
            <div
              className="stat-value"
              style={{ color: "#7c5acf", fontSize: 20, paddingTop: 4 }}
            >
              Add Employee
            </div>
            <div className="stat-label">Quick action</div>
          </div>
        </div>
        <div className="content-grid">
          <div className="card">
            <div className="card-header">
              <span className="card-title">Employee Overview</span>
              <div className="tabs">
                {["Inside", "Outside"].map((t) => (
                  <div
                    key={t}
                    className={`tab${empFilter === t + " Sales" ? " active" : ""}`}
                    onClick={() => setEmpFilter(t + " Sales")}
                  >
                    {t} Sales
                  </div>
                ))}
              </div>
            </div>
            <div className="card-body">
              {filteredEmps
                .slice(
                  (e) => e.role === empFilter || empFilter === "All Employees",
                )
                .slice(0, 5)
                .map((e) => (
                  <div className="emp-row" key={e.id}>
                    <div className="emp-avatar">{e.name[0]}</div>
                    <div className="emp-info">
                      <div className="emp-name">{e.name}</div>
                      <div className="emp-detail">
                        {e.role} · {e.email}
                      </div>
                    </div>
                    <div className="emp-actions">
                      <button onClick={() => openModal(e, "edit")}>✏️</button>
                      <button onClick={() => openModal(e, "delete")}>🗑</button>
                      <button onClick={() => openModal(e, "download")}>
                        📥
                      </button>
                      <button onClick={() => openModal(e, "info")}>ℹ️</button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
          <div className="card">
            <MiniCalendar />
          </div>
        </div>
      </>
    ),

    employees: (
      <>
        <div
          className="page-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <div className="page-title">Employees</div>
            <div className="page-subtitle">
              {filteredEmps.length} team members registered
            </div>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddEmp(true)}
          >
            + Add Employee
          </button>
        </div>
        <div className="card">
          <div className="card-header">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                placeholder="Search by name…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="tabs">
              {["All Employees", "inside Sales", "outside Sales"].map((f) => (
                <div
                  key={f}
                  className={`tab${empFilter === f ? " active" : ""}`}
                  onClick={() => setEmpFilter(f)}
                >
                  {f}
                </div>
              ))}
            </div>
          </div>
          <div className="card-body">
            {filteredEmps.map((e) => (
              <div className="emp-row" key={e.id}>
                <div className="emp-avatar">{e.name[0]}</div>
                <div className="emp-info">
                  <div className="emp-name">{e.name}</div>
                  <div className="emp-detail">
                    {e.role} · {e.email}
                  </div>
                </div>
                <div className="emp-actions">
                  <button
                    className="icon-btn danger"
                    onClick={() => {
                      axios
                        .delete(`http://127.0.0.1:8000/api/employees/${e.id}/`)
                        .then(() => {
                          setEmployees((prev) =>
                            prev.filter((emp) => emp.id !== e.id),
                          );
                        });
                    }}
                  >
                    🗑
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => {
                      setSelectedEmp(c);
                      setModalType("info");
                    }}
                  >
                    ℹ️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    ),

    customers: (
      <>
        <div
          className="page-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <div className="page-title">Customers</div>
            <div className="page-subtitle">Manage and track all leads</div>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddCustomer(true)}
          >
            + Add Customer
          </button>
        </div>
        <div className="card">
          <div className="card-header">
            <span className="card-title">All Customers</span>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customerList.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <div
                        className="emp-avatar"
                        style={{ width: 30, height: 30, fontSize: 12 }}
                      >
                        {c.name[0]}
                      </div>
                      <span style={{ fontWeight: 600 }}>{c.name}</span>
                    </div>
                  </td>
                  <td
                    style={{
                      fontFamily: "monospace",
                      fontSize: 12,
                      color: "var(--muted)",
                    }}
                  >
                    {c.phone}
                  </td>
                  <td>
                    <span
                      className={`badge ${c.status === "Interested" ? "badge-green" : c.status === "Not Interested" ? "badge-red" : "badge-yellow"}`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        className="icon-btn"
                        onClick={() => {
                          window.open(`https://wa.me/91${c.phone}`, "_blank");
                        }}
                      >
                        💬
                      </button>
                      <button
                        className="icon-btn danger"
                        onClick={async () => {
                          try {
                            await axios.delete(
                              `http://127.0.0.1:8000/api/customers/${c.id}/`,
                            );

                            setCustomerList(
                              customerList.filter(
                                (customer) => customer.id !== c.id,
                              ),
                            );
                          } catch (err) {
                            console.log(err);
                            alert("Delete failed");
                          }
                        }}
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),
    sales: <SalesPage customers={customerList} employees={employees} />,
    attendance: (
      <>
        <div className="page-header">
          <div className="page-title">Attendance Sheet</div>
          <div className="page-subtitle">
            Login & logout tracking for all employees
          </div>
        </div>
        {employees.slice(0, 4).map((e) => (
          <div className="attend-card" key={e.id}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 12,
              }}
            >
              <div className="emp-avatar">{e.name[0]}</div>
              <div>
                <div className="attend-emp">{e.name}</div>
                <div className="attend-id">
                  ID: {e.id} · {e.email}
                </div>
              </div>
            </div>
            <div
              style={{
                fontSize: 12,
                color: "var(--accent)",
                fontWeight: 600,
                marginBottom: 8,
              }}
            >
              Login / Logout Logs
            </div>
            {e.name === "Arjun" ? (
              <>
                <div
                  style={{
                    fontSize: 11,
                    color: "var(--muted)",
                    marginBottom: 6,
                  }}
                >
                  Date: 2024-03-01
                </div>
                {["16:03:13", "15:52:58", "15:51:11", "15:36:43"].map(
                  (t, i) => (
                    <div className="log-entry" key={i}>
                      <span className="log-time">{t}</span>
                      <span className="log-status">Logout time missing</span>
                    </div>
                  ),
                )}
                <div
                  style={{ fontSize: 11, color: "var(--muted)", marginTop: 8 }}
                >
                  Total hours for the day: <b>0.00</b>
                </div>
              </>
            ) : (
              <div
                style={{
                  fontSize: 13,
                  color: "var(--muted)",
                  padding: "4px 0",
                }}
              >
                No logs available for this period.
              </div>
            )}
          </div>
        ))}
      </>
    ),

    settings: <SettingsPage />,
  };

  const [activeSub, setActiveSub] = useState("dashboard");

  const navItems = [
    { id: "dashboard", icon: "🏠", label: "Dashboard" },
    { id: "employees", icon: "👔", label: "Employees" },
    { id: "sales", icon: "📈", label: "Sales" },
    { id: "customers", icon: "👥", label: "Customers" },
    { id: "attendance", icon: "📋", label: "Attendance" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">🏠</div>
          <div>
            <div className="logo-text">Real Estate</div>
            <div className="logo-sub">Admin Portal</div>
          </div>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((n) => (
            <div
              key={n.id}
              className={`nav-item${activeSub === n.id ? " active" : ""}`}
              onClick={() => setActiveSub(n.id)}
            >
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="user-card">
            <div className="user-avatar">A</div>
            <div>
              <div className="user-name">
                {localStorage.getItem("adminName") || "Admin"}
              </div>
              <div className="user-role">Super Admin</div>
            </div>
          </div>
        </div>
      </aside>
      <main className="main">
        <div className="topbar">
          <span className="topbar-title">
            {navItems.find((n) => n.id === activeSub)?.label || "Dashboard"}
          </span>
          <div className="topbar-actions">
            {/* 🔔 NOTIFICATIONS */}
            <button onClick={() => setShowNotify(true)}>🔔</button>

            <button onClick={() => setShowMessages(true)}>📨</button>

            {/* SIGN OUT */}
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                localStorage.clear();
                window.location.href = "/";
              }}
            >
              Sign Out
            </button>
          </div>
        </div>
        <div className="content">{views[activeSub] || views.dashboard}</div>
      </main>
      {showAddEmp && (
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
              padding: "20px",
              borderRadius: "10px",
              width: "350px",
            }}
          >
            <h3>Add Employee</h3>

            <input
              type="text"
              placeholder="Employee Name"
              value={newEmp.name}
              onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })}
              style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
            />

            <input
              type="email"
              placeholder="Employee Email"
              value={newEmp.email}
              onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
              style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={newEmp.phone}
              onChange={(e) => setNewEmp({ ...newEmp, phone: e.target.value })}
              style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
            />

            <select
              value={newEmp.role}
              onChange={(e) => setNewEmp({ ...newEmp, role: e.target.value })}
              style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
            >
              <option value="admin">Admin</option>
              <option value="executive">Executive</option>
              <option value="inside_sales">Inside Sales</option>
              <option value="outside_sales">Outside Sales</option>
            </select>
            <button
              className="btn btn-primary"
              onClick={async () => {
                try {
                  const res = await axios.post(
                    "http://127.0.0.1:8000/api/employees/",
                    newEmp,
                  );

                  console.log("SUCCESS:", res.data);

                  setEmployees([...employees, res.data]);

                  setNewEmp({
                    name: "",
                    email: "",
                    phone: "",
                    role: "inside_sales",
                  });

                  setShowAddEmp(false);
                } catch (err) {
                  console.log("FULL ERROR:", err);
                  console.log("RESPONSE:", err.response);
                  console.log("DATA:", err.response?.data);

                  alert(JSON.stringify(err.response?.data));
                }
              }}
            >
              Save
            </button>

            <button
              className="btn btn-danger"
              style={{ marginLeft: "10px" }}
              onClick={() => setShowAddEmp(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      {showAddCustomer && (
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
              padding: "20px",
              borderRadius: "10px",
              width: "350px",
            }}
          >
            <h3>Add Customer</h3>

            <input
              type="text"
              placeholder="Customer Name"
              value={newCustomer.name}
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  name: e.target.value,
                })
              }
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "8px",
              }}
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={newCustomer.phone}
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  phone: e.target.value,
                })
              }
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "8px",
              }}
            />

            <select
              value={newCustomer.status}
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  status: e.target.value,
                })
              }
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "8px",
              }}
            >
              <option value="Interested">Interested</option>
              <option value="Pending">Pending</option>
              <option value="Not Interested">Not Interested</option>
            </select>

            <button
              className="btn btn-primary"
              onClick={async () => {
                try {
                  const res = await axios.post(
                    "http://127.0.0.1:8000/api/customers/",
                    newCustomer,
                  );

                  setCustomerList([...customerList, res.data]);

                  setNewCustomer({
                    name: "",
                    phone: "",
                    status: "Interested",
                  });

                  setShowAddCustomer(false);
                } catch (err) {
                  console.log("FULL ERROR:", err);
                  console.log("RESPONSE:", err.response);
                  console.log("DATA:", err.response?.data);

                  alert(JSON.stringify(err.response?.data));
                }
              }}
            >
              Save
            </button>

            <button
              className="btn btn-danger"
              style={{ marginLeft: "10px" }}
              onClick={() => setShowAddCustomer(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      {showNotify && (
        <div className="modal-overlay" onClick={() => setShowNotify(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>🔔 Notifications</h2>

            <p>No new notifications</p>

            <button onClick={() => setShowNotify(false)}>Close</button>
          </div>
        </div>
      )}
      {modalType === "info" && selectedEmp && (
        <div className="modal-overlay" onClick={() => setModalType(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>ℹ️ Employee Info</h2>

            <p>
              <b>Name:</b> {selectedEmp.name}
            </p>
            <p>
              <b>Email:</b> {selectedEmp.email}
            </p>
            <p>
              <b>Role:</b> {selectedEmp.role}
            </p>
            <p>
              <b>Phone:</b> {selectedEmp.phone}
            </p>

            <button onClick={() => setModalType(null)}>Close</button>
          </div>
        </div>
      )}
      {modalType === "delete" && selectedEmp && (
        <div className="modal-overlay" onClick={() => setModalType(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>🗑 Delete Employee</h2>

            <p>Are you sure you want to delete:</p>
            <b>{selectedEmp.name}</b>

            <div style={{ marginTop: 15 }}>
              <button
                style={{ background: "red", color: "#fff", marginRight: 10 }}
                onClick={async () => {
                  try {
                    await axios.delete(
                      `http://127.0.0.1:8000/api/employees/${selectedEmp.id}/`,
                    );

                    setEmployees(
                      employees.filter((e) => e.id !== selectedEmp.id),
                    );

                    setModalType(null);
                    setSelectedEmp(null);
                  } catch (err) {
                    alert("Delete failed");
                    console.log(err);
                  }
                }}
              >
                Yes Delete
              </button>

              <button onClick={() => setModalType(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      {showMessages && (
        <div className="modal-overlay" onClick={() => setShowMessages(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>📨 Messages</h2>

            <p>No new messages</p>

            <button onClick={() => setShowMessages(false)}>Close</button>
          </div>
        </div>
      )}
      {selectedEmp && modalType && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            {modalType === "edit" && (
              <>
                <h2>✏️ Edit Employee</h2>

                <input
                  name="name"
                  value={editForm.name}
                  onChange={handleEditChange}
                />
                <input
                  name="email"
                  value={editForm.email}
                  onChange={handleEditChange}
                />
                <input
                  name="phone"
                  value={editForm.phone}
                  onChange={handleEditChange}
                />

                <button onClick={saveEmployee}>Save</button>
                <button onClick={closeModal}>Cancel</button>
              </>
            )}

            {modalType === "delete" && (
              <>
                <h2>🗑 Delete Employee</h2>
                <p>Are you sure?</p>

                <button onClick={deleteEmployee} style={{ color: "red" }}>
                  Delete
                </button>
                <button onClick={closeModal}>Cancel</button>
              </>
            )}

            {modalType === "info" && (
              <>
                <h2>ℹ️ Info</h2>
                <p>{selectedEmp.name}</p>
                <p>{selectedEmp.email}</p>
                <p>{selectedEmp.role}</p>

                <button onClick={closeModal}>Close</button>
              </>
            )}

            {modalType === "download" && (
              <>
                <h2>📥 Download</h2>
                <button onClick={downloadCSV}>Download CSV</button>
                <button onClick={closeModal}>Cancel</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
export default AdminDashboard;