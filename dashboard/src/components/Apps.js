import React, { useState } from "react";

const initialApps = [
  { id: 1, name: "Console", desc: "Backoffice reports, P&L statements, and tax harvesting.", connected: true },
  { id: 2, name: "Coin", desc: "Commission-free direct mutual funds and SIP investments.", connected: true },
  { id: 3, name: "Smallcase", desc: "Invest in curated thematic baskets of stocks & ETFs.", connected: false },
  { id: 4, name: "Streak", desc: "Create, backtest, and deploy trading algorithms without coding.", connected: false },
  { id: 5, name: "Sensibull", desc: "Options trading platform with strategy builder and analytics.", connected: false },
  { id: 6, name: "GoldenPi", desc: "Invest online in corporate bonds and debentures.", connected: false },
];

const Apps = () => {
  const [apps, setApps] = useState(initialApps);
  const [filter, setFilter] = useState("ALL");

  const toggleConnection = (id) => {
    setApps((prev) =>
      prev.map((app) => (app.id === id ? { ...app, connected: !app.connected } : app))
    );
  };

  const visibleApps = apps.filter((app) => {
    if (filter === "CONNECTED") return app.connected;
    if (filter === "AVAILABLE") return !app.connected;
    return true;
  });

  return (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h3 style={{ margin: 0 }}>Connected Apps</h3>
        <div style={{ display: "flex", gap: "8px" }}>
          {["ALL", "CONNECTED", "AVAILABLE"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: "6px 12px",
                borderRadius: "4px",
                border: "1px solid #ddd",
                background: filter === tab ? "#4184f3" : "#fff",
                color: filter === tab ? "#fff" : "#444",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
        {visibleApps.map((app) => (
          <div
            key={app.id}
            style={{
              border: "1px solid #eee",
              borderRadius: "6px",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              background: "#fff",
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h4 style={{ margin: "0 0 8px 0" }}>{app.name}</h4>
                <span
                  style={{
                    fontSize: "11px",
                    padding: "2px 8px",
                    borderRadius: "10px",
                    background: app.connected ? "#e8f5e9" : "#f5f5f5",
                    color: app.connected ? "#2e7d32" : "#777",
                  }}
                >
                  {app.connected ? "Connected" : "Available"}
                </span>
              </div>
              <p style={{ fontSize: "13px", color: "#666", margin: "0 0 16px 0" }}>{app.desc}</p>
            </div>
            <button
              onClick={() => toggleConnection(app.id)}
              style={{
                padding: "8px",
                border: app.connected ? "1px solid #df514c" : "none",
                background: app.connected ? "#fff" : "#4184f3",
                color: app.connected ? "#df514c" : "#fff",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              {app.connected ? "Disconnect" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Apps;
