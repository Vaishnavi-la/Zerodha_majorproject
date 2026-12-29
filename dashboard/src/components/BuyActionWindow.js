import React, { useState, useContext } from "react";
import { GeneralContext } from "./GeneralContext";

const BuyActionWindow = () => {
  const { selectedStock, setSelectedStock, placeOrder } = useContext(GeneralContext);
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(selectedStock?.price || 0);

  if (!selectedStock) return null;

  const isBuy = selectedStock.mode === "BUY";

  return (
    <div style={{
      position: "fixed", bottom: "20px", right: "20px", width: "300px",
      background: "#fff", border: "1px solid #ddd", borderRadius: "6px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.15)", zIndex: 1000, overflow: "hidden"
    }}>
      <div style={{ background: isBuy ? "#4184f3" : "#ff5722", color: "#fff", padding: "12px 16px", fontWeight: 600 }}>
        {selectedStock.mode} {selectedStock.name}
      </div>
      <div style={{ padding: "16px", display: "flex", gap: "10px" }}>
        <label style={{ fontSize: "12px", flex: 1 }}>
          Qty
          <input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} style={{ width: "100%", padding: "6px", marginTop: "4px" }} />
        </label>
        <label style={{ fontSize: "12px", flex: 1 }}>
          Price (₹)
          <input type="number" step="0.05" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: "100%", padding: "6px", marginTop: "4px" }} />
        </label>
      </div>
      <div style={{ padding: "12px 16px", background: "#f9f9f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "12px" }}>Total: ₹{(qty * price).toFixed(2)}</span>
        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={() => setSelectedStock(null)} style={{ padding: "6px 12px", border: "1px solid #ccc", background: "#fff", cursor: "pointer" }}>
            Cancel
          </button>
          <button
            onClick={() => placeOrder({ name: selectedStock.name, qty, price, mode: selectedStock.mode })}
            style={{ padding: "6px 12px", border: "none", background: isBuy ? "#4184f3" : "#ff5722", color: "#fff", cursor: "pointer" }}
          >
            {selectedStock.mode}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
