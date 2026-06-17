import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

// ── Executive Dashboard ────────────────────────────────────────────────────────
function ExecutiveDashboard() {
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    status: "Pending",
  });

  const changePassword = () => {
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      Swal.fire({
        icon: "warning",
        title: "Fill All Fields",
      });
      return;
    }

    if (passwords.new !== passwords.confirm) {
      Swal.fire({
        icon: "error",
        title: "Passwords Do Not Match",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Password Changed",
      text: "Password updated successfully",
    });

    setPasswords({
      current: "",
      new: "",
      confirm: "",
    });
  };

  const updateProfile = async () => {
    try {
      localStorage.setItem("executiveProfile", JSON.stringify(profile));

      Swal.fire({
        icon: "success",
        title: "Profile Updated",
        text: "Your profile has been updated successfully.",
        confirmButtonColor: "#2563eb",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Something went wrong.",
      });
    }
  };

  const [profile, setProfile] = useState({
    name: "Executive User",
    email: "executive@example.com",
    phone: "9876543210",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    role: "inside_sales",
  });

  const addEmployee = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/employees/",
        newEmployee,
      );

      setEmployees([...employees, res.data]);

      setShowAddEmp(false);

      Swal.fire("Success", "Employee Added", "success");
    } catch (err) {
      console.log(err.response?.data);

      Swal.fire("Error", JSON.stringify(err.response?.data), "error");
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

      setCustomers([...customers, res.data]);

      setNewCustomer({
        name: "",
        phone: "",
        status: "Pending",
      });

      Swal.fire("Success", "Customer Added Successfully", "success");

      setActiveSection("customers");
    } catch (err) {
      console.log(err);

      Swal.fire("Error", "Failed to add customer", "error");
    }
  };
  const deleteEmployee = async (id) => {
    const result = await Swal.fire({
      title: "Delete Employee?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/employees/${id}/`);

      setEmployees(employees.filter((emp) => emp.id !== id));

      Swal.fire("Deleted", "Employee removed", "success");
    } catch (err) {
      Swal.fire("Error", "Delete failed", "error");
    }
  };

  const deleteCustomer = async (id) => {
    const result = await Swal.fire({
      title: "Delete Customer?",
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/customers/${id}/`);

      setCustomers(customers.filter((c) => c.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const [activeSection, setActiveSection] = useState("employees");
  const [showAddEmp, setShowAddEmp] = useState(false);

  // ── DATA STATES ─────────────────────────────
  const [employees, setEmployees] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [search, setSearch] = useState("");

  // ── API LOAD (READY) ────────────────────────
  useEffect(() => {
    fetchEmployees();
    fetchCustomers();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/employees/");
      console.log("EMPLOYEES DATA:", res.data);
      setEmployees(res.data);
    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  const fetchCustomers = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/customers/");
      console.log("CUSTOMERS:", res.data);
      setCustomers(res.data);
    } catch (err) {
      console.log("Customer fetch error:", err);

      setCustomers([
        { id: 1, name: "John Doe", phone: "9999999999", status: "Interested" },
        {
          id: 2,
          name: "Sara Khan",
          phone: "8888888888",
          status: "Not Interested",
        },
      ]);
    }
  };

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Do you want to logout?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Logout",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.clear();
        sessionStorage.clear();

        window.location.href = "/";
      }
    });
  };

  // ── SEARCH FILTER ───────────────────────────
  const filteredEmployees = Array.isArray(employees)
    ? employees.filter((e) =>
        e.name?.toLowerCase().includes(search.toLowerCase()),
      )
    : [];
  const safeCustomers = Array.isArray(customers) ? customers : [];
  return (
    <div className="app">
      {/* ── SIDEBAR ───────────────────────── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">🏠</div>
          <div>
            <div className="logo-text">Real Estate</div>
            <div className="logo-sub">Executive</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {[
            ["employees", "👔", "Employees"],
            ["customers", "👥", "Customers"],
            ["addcustomer", "➕", "Add Customer"],
            ["assign", "🔀", "Assign Customer"],
            ["settings", "⚙️", "Settings"],
          ].map(([id, icon, label]) => (
            <div
              key={id}
              className={`nav-item ${activeSection === id ? "active" : ""}`}
              onClick={() => setActiveSection(id)}
            >
              <span className="nav-icon">{icon}</span>
              {label}
            </div>
          ))}
          <div className="nav-item" onClick={handleLogout}>
            <span className="nav-icon">🚪</span>
            Logout
          </div>
        </nav>
      </aside>

      {/* ── MAIN ───────────────────────────── */}
      <main className="main">
        <div className="topbar">
          <div className="topbar-title">{activeSection.toUpperCase()}</div>

          <div className="topbar-actions"></div>
          {activeSection === "employees" && (
            <button
              className="btn btn-primary"
              onClick={() => setShowAddEmp(true)}
            >
              + Add Employee
            </button>
          )}
          {activeSection === "employees" && showAddEmp && (
            <div className="modal-overlay">
              <div className="modal-card">
                <h2>Add Employee</h2>

                <input
                  placeholder="Name"
                  value={newEmployee.name}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, name: e.target.value })
                  }
                />

                <input
                  placeholder="Email"
                  value={newEmployee.email}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, email: e.target.value })
                  }
                />

                <input
                  placeholder="Phone"
                  value={newEmployee.phone}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, phone: e.target.value })
                  }
                />

                <select
                  value={newEmployee.role}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, role: e.target.value })
                  }
                >
                  <option value="inside_sales">Inside Sales</option>
                  <option value="outside_sales">Outside Sales</option>
                  <option value="executive">Executive</option>
                </select>

                <button onClick={addEmployee}>Save Employee</button>
              </div>
            </div>
          )}
        </div>

        <div className="content">
          {activeSection === "addcustomer" && (
            <div
              className="card"
              style={{
                maxWidth: "600px",
                margin: "40px auto",
                padding: "30px",
              }}
            >
              <h2 style={{ textAlign: "center" }}>Add Customer</h2>

              <input
                className="input"
                placeholder="Name"
                value={newCustomer.name}
                onChange={(e) =>
                  setNewCustomer({
                    ...newCustomer,
                    name: e.target.value,
                  })
                }
              />

              <input
                className="input"
                placeholder="Phone"
                value={newCustomer.phone}
                onChange={(e) =>
                  setNewCustomer({
                    ...newCustomer,
                    phone: e.target.value,
                  })
                }
              />

              <select
                className="input"
                value={newCustomer.status}
                onChange={(e) =>
                  setNewCustomer({
                    ...newCustomer,
                    status: e.target.value,
                  })
                }
              >
                <option value="Pending">Pending</option>
                <option value="Interested">Interested</option>
                <option value="Not Interested">Not Interested</option>
                <option value="Completed">Completed</option>
              </select>

              <button
                className="btn btn-primary"
                onClick={addCustomer}
                style={{ width: "100%" }}
              >
                Save Customer
              </button>
              {showAddCustomerModal && (
                <div className="modal-overlay">
                  <div className="modal-card">
                    <h2>Add Customer</h2>

                    <input
                      placeholder="Name"
                      value={newCustomer.name}
                      onChange={(e) =>
                        setNewCustomer({
                          ...newCustomer,
                          name: e.target.value,
                        })
                      }
                    />

                    <input
                      placeholder="Phone"
                      value={newCustomer.phone}
                      onChange={(e) =>
                        setNewCustomer({
                          ...newCustomer,
                          phone: e.target.value,
                        })
                      }
                    />

                    <select
                      value={newCustomer.status}
                      onChange={(e) =>
                        setNewCustomer({
                          ...newCustomer,
                          status: e.target.value,
                        })
                      }
                    >
                      <option value="Interested">Interested</option>
                      <option value="Pending">Pending</option>
                      <option value="Not Interested">Not Interested</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <button onClick={addCustomer}>Save Customer</button>

                    <button onClick={() => setShowAddCustomerModal(false)}>
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── EMPLOYEES ─────────────────── */}
          {activeSection === "employees" && (
            <>
              <div className="page-header">
                <div className="page-title">Employee Details</div>
                <div className="page-subtitle">
                  {filteredEmployees.length} team members
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <div className="search-box">
                    🔍
                    <input
                      placeholder="Search employees..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>

                {filteredEmployees.map((e) => (
                  <div className="emp-row" key={e.id}>
                    <div className="emp-avatar">{e.name?.charAt(0)}</div>

                    <div className="emp-info">
                      <div className="emp-name">{e.name}</div>
                      <div className="emp-detail">{e.role}</div>
                    </div>

                    <div className="emp-actions">
                      <button
                        className="icon-btn danger"
                        onClick={() => deleteEmployee(e.id)}
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── CUSTOMERS ─────────────────── */}
          {activeSection === "customers" && (
            <>
              <div className="page-header">
                <div className="page-title">Customers</div>
                <div className="page-subtitle">Interested and active leads</div>
              </div>

              <div className="card">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {safeCustomers.map((c) => (
                      <tr key={c.id}>
                        <td>{c.name}</td>
                        <td>{c.phone}</td>
                        <td>{c.status}</td>
                        <td>
                          <button
                            className="icon-btn danger"
                            onClick={() => deleteCustomer(c.id)}
                          >
                            🗑
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          {/* ── ASSIGN ───────────────────── */}
          {activeSection === "assign" && (
            <div className="card">
              <div className="page-title">Assign Customer</div>

              {safeCustomers.map((c) => (
                <div className="emp-row" key={c.id}>
                  <div className="emp-info">
                    <div className="emp-name">{c.name}</div>

                    <div className="emp-detail">{c.phone}</div>
                  </div>

                  <select className="input" style={{ width: "250px" }}>
                    {employees
                      .filter((e) => e.role === "inside_sales")
                      .map((emp) => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name}
                        </option>
                      ))}
                  </select>

                  <button className="btn btn-primary">Assign</button>
                </div>
              ))}
            </div>
          )}

          {activeSection === "settings" && (
            <>
              <div className="page-header">
                <div className="page-title">Settings</div>
                <div className="page-subtitle">Manage account settings</div>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: 20,
                }}
              >
                {/* Profile */}

                <div className="card">
                  <h3>👤 My Profile</h3>

                  <input
                    className="input"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        name: e.target.value,
                      })
                    }
                  />

                  <input
                    className="input"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        email: e.target.value,
                      })
                    }
                  />

                  <input
                    className="input"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        phone: e.target.value,
                      })
                    }
                  />

                  <button className="btn btn-primary" onClick={updateProfile}>
                    Update Profile
                  </button>
                </div>

                {/* Password */}

                <div className="card">
                  <h3>🔒 Change Password</h3>

                  <input
                    className="input"
                    type="password"
                    placeholder="Current Password"
                    value={passwords.current}
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        current: e.target.value,
                      })
                    }
                  />

                  <input
                    className="input"
                    type="password"
                    placeholder="New Password"
                    value={passwords.new}
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        new: e.target.value,
                      })
                    }
                  />

                  <input
                    className="input"
                    type="password"
                    placeholder="Confirm Password"
                    value={passwords.confirm}
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        confirm: e.target.value,
                      })
                    }
                  />

                  <button className="btn btn-primary" onClick={changePassword}>
                    Change Password
                  </button>
                </div>

                {/* Theme */}

                <div className="card">
                  <h3>🌙 Appearance</h3>

                  <label>
                    <input
                      type="checkbox"
                      checked={darkMode}
                      onChange={() => setDarkMode(!darkMode)}
                    />
                    Enable Dark Mode
                  </label>
                </div>

                {/* Logout */}

                <div className="card">
                  <button className="btn btn-danger" onClick={handleLogout}>
                    🚪 Logout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default ExecutiveDashboard;