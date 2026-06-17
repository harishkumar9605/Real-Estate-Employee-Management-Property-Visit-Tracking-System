import { useState } from "react";
// ── Mini Calendar ──────────────────────────────────────────────────────────────
function MiniCalendar() {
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

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysArray = [];

  // previous empty cells
  for (let i = 0; i < firstDay; i++) {
    daysArray.push(null);
  }

  // actual days
  for (let d = 1; d <= daysInMonth; d++) {
    daysArray.push(d);
  }

  const today = new Date();

  return (
    <div className="mini-cal">
      {/* HEADER */}
      <div className="cal-header">
        <span className="cal-title">
          {currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </span>

        <div style={{ display: "flex", gap: 5 }}>
          <button className="cal-nav" onClick={prevMonth}>
            ‹
          </button>
          <button className="cal-nav" onClick={nextMonth}>
            ›
          </button>
        </div>
      </div>

      {/* DAYS LABEL */}
      <div className="cal-grid">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div key={d} className="cal-day-label">
            {d}
          </div>
        ))}

        {/* DAYS */}
        {daysArray.map((d, i) => {
          const isToday =
            d &&
            d === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

          return (
            <div key={i} className={`cal-day ${isToday ? "today" : ""}`}>
              {d || ""}
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default MiniCalendar;