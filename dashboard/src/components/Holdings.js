import React, { useContext } from "react";
import { GeneralContext } from "./GeneralContext";

const Holdings = () => {
  const { holdings, setSelectedStock } = useContext(GeneralContext);

  const totalInvestment = holdings.reduce((acc, s) => acc + s.avg * s.qty, 0);
  const currentValue = holdings.reduce((acc, s) => acc + s.price * s.qty, 0);
  const totalPnl = currentValue - totalInvestment;
  const pnlPct = totalInvestment > 0 ? ((totalPnl / totalInvestment) * 100).toFixed(2) : "0.00";

  return (
    <div style={{ padding: "24px" }}>
      <h3 style={{ marginBottom: "16px" }}>Holdings ({holdings.length})</h3>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #eee", color: "#888", textAlign: "left" }}>
            <th style={{ padding: "10px 8px" }}>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((stock) => {
            const curValue = stock.price * stock.qty;
            const pnl = curValue - stock.avg * stock.qty;
            const isProfit = pnl >= 0;

            return (
              <tr key={stock.name} style={{ borderBottom: "1px solid #f2f2f2" }}>
                <td style={{ padding: "12px 8px", fontWeight: 500 }}>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>₹{stock.avg.toFixed(2)}</td>
                <td>₹{stock.price.toFixed(2)}</td>
                <td>₹{curValue.toFixed(2)}</td>
                <td style={{ color: isProfit ? "#4caf50" : "#df514c", fontWeight: 500 }}>
                  {isProfit ? "+" : ""}₹{pnl.toFixed(2)}
                </td>
                <td>
                  <button
                    onClick={() => setSelectedStock({ name: stock.name, price: stock.price, mode: "BUY" })}
                    style={{ marginRight: "6px", background: "#4184f3", color: "#fff", border: "none", padding: "3px 8px", borderRadius: "3px", cursor: "pointer" }}
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => setSelectedStock({ name: stock.name, price: stock.price, mode: "SELL" })}
                    style={{ background: "#ff5722", color: "#fff", border: "none", padding: "3px 8px", borderRadius: "3px", cursor: "pointer" }}
                  >
                    Sell
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div style={{ display: "flex", gap: "48px", marginTop: "28px", paddingTop: "16px", borderTop: "1px solid #eee" }}>
        <div>
          <h4 style={{ margin: 0 }}>₹{totalInvestment.toFixed(2)}</h4>
          <p style={{ fontSize: "12px", color: "#888" }}>Total investment</p>
        </div>
        <div>
          <h4 style={{ margin: 0 }}>₹{currentValue.toFixed(2)}</h4>
          <p style={{ fontSize: "12px", color: "#888" }}>Current value</p>
        </div>
        <div>
          <h4 style={{ margin: 0, color: totalPnl >= 0 ? "#4caf50" : "#df514c" }}>
            {totalPnl >= 0 ? "+" : ""}₹{totalPnl.toFixed(2)} ({totalPnl >= 0 ? "+" : ""}{pnlPct}%)
          </h4>
          <p style={{ fontSize: "12px", color: "#888" }}>P&L</p>
        </div>
      </div>
    </div>
  );
};

export default Holdings;
