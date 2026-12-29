import React, { useContext } from "react";
import { GeneralContext } from "./GeneralContext";

const Orders = () => {
  const { orders } = useContext(GeneralContext);

  if (!orders.length) {
    return (
      <div style={{ padding: "40px", textAlign: "center", color: "#888" }}>
        <h3>No orders yet</h3>
        <p>Place a Buy or Sell order from the Watchlist to see it here.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "24px" }}>
      <h3 style={{ marginBottom: "16px" }}>Orders ({orders.length})</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #eee", color: "#888", textAlign: "left" }}>
            <th style={{ padding: "10px 8px" }}>Type</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Price</th>
            <th>Status</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id || o.id} style={{ borderBottom: "1px solid #f2f2f2" }}>
              <td style={{ padding: "10px 8px", color: o.mode === "BUY" ? "#4184f3" : "#ff5722", fontWeight: 600 }}>
                {o.mode}
              </td>
              <td>{o.name}</td>
              <td>{o.qty}</td>
              <td>₹{Number(o.price).toFixed(2)}</td>
              <td style={{ color: "#4caf50" }}>{o.status}</td>
              <td style={{ color: "#888" }}>
                {o.createdAt ? new Date(o.createdAt).toLocaleTimeString() : o.time}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
