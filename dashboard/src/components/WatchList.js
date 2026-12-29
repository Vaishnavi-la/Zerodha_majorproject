import React, { useState, useContext } from "react";
import { GeneralContext } from "./GeneralContext";

const watchlistData = [
  { name: "INFY", price: 1555.45, percent: "-1.60%", isDown: true },
  { name: "ONGC", price: 116.8, percent: "-0.09%", isDown: true },
  { name: "TCS", price: 3194.8, percent: "-0.25%", isDown: true },
  { name: "KPITTECH", price: 266.45, percent: "3.54%", isDown: false },
  { name: "QUICKHEAL", price: 308.55, percent: "-0.15%", isDown: true },
  { name: "WIPRO", price: 577.75, percent: "0.32%", isDown: false },
  { name: "M&M", price: 779.8, percent: "-0.01%", isDown: true },
  { name: "RELIANCE", price: 2112.4, percent: "1.44%", isDown: false },
  { name: "HUL", price: 512.4, percent: "1.04%", isDown: false },
];

const WatchList = () => {
  const [search, setSearch] = useState("");
  const [hovered, setHovered] = useState(null);
  const { setSelectedStock } = useContext(GeneralContext);

  const filtered = watchlistData.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="watchlist-container">
      <div style={{ display: "flex", alignItems: "center", borderBottom: "1px solid #eee", padding: "10px 12px" }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search eg: infy, bse, nifty..."
          style={{ border: "none", outline: "none", flex: 1, fontSize: "13px" }}
        />
        <span style={{ fontSize: "12px", color: "#999", marginLeft: "8px", whiteSpace: "nowrap" }}>
          {filtered.length} / 50
        </span>
      </div>

      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {filtered.map((stock) => (
          <li
            key={stock.name}
            onMouseEnter={() => setHovered(stock.name)}
            onMouseLeave={() => setHovered(null)}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 14px",
              borderBottom: "1px solid #f2f2f2",
              background: hovered === stock.name ? "#fafafa" : "#fff",
            }}
          >
            <span style={{ color: stock.isDown ? "#df514c" : "#4caf50", fontWeight: 500 }}>
              {stock.name}
            </span>

            {hovered === stock.name ? (
              <div style={{ display: "flex", gap: "6px" }}>
                <button
                  onClick={() => setSelectedStock({ ...stock, mode: "BUY" })}
                  style={{ background: "#4184f3", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "3px", cursor: "pointer" }}
                >
                  Buy
                </button>
                <button
                  onClick={() => setSelectedStock({ ...stock, mode: "SELL" })}
                  style={{ background: "#ff5722", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "3px", cursor: "pointer" }}
                >
                  Sell
                </button>
              </div>
            ) : (
              <div style={{ fontSize: "13px", display: "flex", gap: "10px" }}>
                <span style={{ color: "#999" }}>{stock.percent}</span>
                <span style={{ color: stock.isDown ? "#df514c" : "#4caf50" }}>{stock.price}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WatchList;
