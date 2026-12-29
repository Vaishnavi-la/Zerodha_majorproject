import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { GeneralContext } from "./GeneralContext";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { funds, user, logout } = useContext(GeneralContext);

  const navItems = [
    { label: "Dashboard", path: "/" },
    { label: "Orders", path: "/orders" },
    { label: "Holdings", path: "/holdings" },
    { label: "Positions", path: "/positions" },
    { label: "Funds", path: "/funds" },
    { label: "Apps", path: "/apps" },
  ];

  const handleLogout = () => {
    setIsProfileOpen(false);
    logout();
  };

  return (
    <div
      className="menu-container"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        position: "relative",
      }}
    >
      <Link
        to="/"
        onClick={() => setSelectedMenu(0)}
        style={{ display: "flex", alignItems: "center", textDecoration: "none" }}
      >
        <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
          <path d="M2 20L10 2L18 14L26 2V20H2Z" fill="#ff5722" />
        </svg>
      </Link>

      <div className="menus" style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <ul style={{ display: "flex", listStyle: "none", gap: "20px", margin: 0, padding: 0 }}>
          {navItems.map((item, idx) => (
            <li key={item.label}>
              <Link
                to={item.path}
                onClick={() => setSelectedMenu(idx)}
                style={{
                  textDecoration: "none",
                  color: selectedMenu === idx ? "#ff5722" : "#444",
                  fontWeight: selectedMenu === idx ? "600" : "400",
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div style={{ position: "relative" }}>
          <div
            onClick={() => setIsProfileOpen((prev) => !prev)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              userSelect: "none",
            }}
          >
            <div
              style={{
                background: "#f3e5f5",
                color: "#9c27b0",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                fontWeight: 600,
              }}
            >
              {user?.name ? user.name.slice(0, 2).toUpperCase() : "ZU"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: 500 }}>
              {user?.userId || "USERID"} ▾
            </span>
          </div>

          {isProfileOpen && (
            <div
              style={{
                position: "absolute",
                top: "42px",
                right: 0,
                width: "220px",
                background: "#fff",
                border: "1px solid #e0e0e0",
                borderRadius: "6px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
                zIndex: 1000,
                padding: "12px",
                fontSize: "13px",
              }}
            >
              <div style={{ borderBottom: "1px solid #eee", paddingBottom: "8px", marginBottom: "8px" }}>
                <div style={{ fontWeight: 600 }}>{user?.name || "Demo User"}</div>
                <div style={{ color: "#888", fontSize: "11px" }}>
                  {user?.email || "user@zerodha-clone.local"}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", color: "#555" }}>
                <span>Available Margin</span>
                <strong>₹{(funds / 1000).toFixed(2)}k</strong>
              </div>

              <Link
                to="/funds"
                onClick={() => {
                  setSelectedMenu(4);
                  setIsProfileOpen(false);
                }}
                style={{ display: "block", padding: "6px 0", color: "#333", textDecoration: "none" }}
              >
                Manage Funds
              </Link>
              <Link
                to="/orders"
                onClick={() => {
                  setSelectedMenu(1);
                  setIsProfileOpen(false);
                }}
                style={{ display: "block", padding: "6px 0", color: "#333", textDecoration: "none" }}
              >
                Order Book
              </Link>

              <button
                onClick={handleLogout}
                style={{
                  width: "100%",
                  marginTop: "8px",
                  padding: "6px",
                  border: "1px solid #df514c",
                  background: "#fff",
                  color: "#df514c",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
