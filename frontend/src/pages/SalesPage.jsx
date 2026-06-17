function SalesPage({ customers = [] }) {
  const total = customers.length;
  const converted = customers.filter((c) => c.status === "Converted").length;
  const pending = customers.filter((c) => c.status === "Pending").length;
  const notInterested = customers.filter(
    (c) => c.status === "Not Interested",
  ).length;

  return (
    <div>
      {/* HEADER */}
      <div className="page-header">
        <div className="page-title">📈 Sales Dashboard</div>
        <div className="page-subtitle">Track only your sales performance</div>
      </div>

      {/* KPI CARDS */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Leads</div>
        </div>

        <div className="stat-card">
          <div className="stat-value" style={{ color: "green" }}>
            {converted}
          </div>
          <div className="stat-label">Converted</div>
        </div>

        <div className="stat-card">
          <div className="stat-value" style={{ color: "orange" }}>
            {pending}
          </div>
          <div className="stat-label">Pending</div>
        </div>

        <div className="stat-card">
          <div className="stat-value" style={{ color: "red" }}>
            {notInterested}
          </div>
          <div className="stat-label">Not Interested</div>
        </div>
      </div>

      {/* TABLE */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Sales Pipeline</span>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Assigned</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c, i) => (
              <tr key={i}>
                <td>{c.name}</td>
                <td>{c.phone}</td>

                <td>
                  <span
                    className={`badge ${c.status?.toLowerCase().replace(" ", "-")}`}
                  >
                    {c.status}
                  </span>
                </td>

                <td>{c.assigned_to || "Unassigned"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default SalesPage;
