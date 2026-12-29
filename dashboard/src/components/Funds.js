import React, { useState, useContext } from "react";
import { GeneralContext } from "./GeneralContext";

const Funds = () => {
  const { funds, addFunds, withdrawFunds } = useContext(GeneralContext);
  const [amount, setAmount] = useState("");

  const handleAction = async (type) => {
    const num = Number(amount);
    if (!num || num <= 0) return;
    if (type === "ADD") await addFunds(num);
    if (type === "WITHDRAW") await withdrawFunds(num);
    setAmount("");
  };

  return (
    <div style={{ padding: "24px", maxWidth: "520px" }}>
      <h3>Funds & Margin</h3>
      <div style={{ background: "#f9f9f9", padding: "20px", borderRadius: "8px", margin: "16px 0" }}>
        <p style={{ color: "#888", fontSize: "13px", margin: 0 }}>Available margin</p>
        <h1 style={{ margin: "6px 0 0 0" }}>₹{funds.toFixed(2)}</h1>
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="number"
          min="1"
          placeholder="Enter amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ flex: 1, padding: "10px", border: "1px solid #ddd", borderRadius: "4px" }}
        />
        <button
          onClick={() => handleAction("ADD")}
          style={{ padding: "10px 16px", background: "#4caf50", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          Add Funds
        </button>
        <button
          onClick={() => handleAction("WITHDRAW")}
          style={{ padding: "10px 16px", background: "#4184f3", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          Withdraw
        </button>
      </div>
    </div>
  );
};

export default Funds;
