import React, { useContext } from "react";
import { GeneralContext } from "./GeneralContext";

const Summary = () => {
  const { funds, holdings } = useContext(GeneralContext);

  const investment = holdings.reduce((acc, h) => acc + h.avg * h.qty, 0);
  const currentValue = holdings.reduce((acc, h) => acc + h.price * h.qty, 0);
  const pnl = currentValue - investment;
  const pnlPercent = investment > 0 ? ((pnl / investment) * 100).toFixed(2) : "0.00";

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ borderBottom: "1px solid #eee", paddingBottom: "12px" }}>Hi, User!</h2>

      <div style={{ margin: "24px 0", borderBottom: "1px solid #eee", paddingBottom: "24px" }}>
        <h4>Equity</h4>
        <div style={{ display: "flex", gap: "40px", alignItems: "center" }}>
          <div>
            <h1 style={{ margin: 0 }}>₹{(funds / 1000).toFixed(2)}k</h1>
            <p style={{ color: "#888", fontSize: "13px" }}>Margin available</p>
          </div>
          <div style={{ fontSize: "13px", color: "#555" }}>
            <p>Margins used: <strong>0</strong></p>
            <p>Opening balance: <strong>₹{(funds / 1000).toFixed(2)}k</strong></p>
          </div>
        </div>
      </div>

      <div>
        <h4>Holdings ({holdings.length})</h4>
        <div style={{ display: "flex", gap: "40px", alignItems: "center" }}>
          <div>
            <h1 style={{ margin: 0, color: pnl >= 0 ? "#4caf50" : "#df514c" }}>
              ₹{(pnl / 1000).toFixed(2)}k <small style={{ fontSize: "14px" }}>({pnl >= 0 ? "+" : ""}{pnlPercent}%)</small>
            </h1>
            <p style={{ color: "#888", fontSize: "13px" }}>P&L</p>
          </div>
          <div style={{ fontSize: "13px", color: "#555" }}>
            <p>Current Value: <strong>₹{(currentValue / 1000).toFixed(2)}k</strong></p>
            <p>Investment: <strong>₹{(investment / 1000).toFixed(2)}k</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
