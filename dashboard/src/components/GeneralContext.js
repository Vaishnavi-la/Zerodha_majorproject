import React, { useState, useEffect, createContext } from "react";
import axios from "axios";

const API = "https://zerodha-majorproject-yb4q.onrender.com";

export const GeneralContext = createContext();

export const GeneralContextProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("zerodha_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [funds, setFunds] = useState(37400);
  const [holdings, setHoldings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);

  const loadUserData = async (email) => {
    try {
      const [hRes, oRes] = await Promise.all([
        axios.get(`${API}/allHoldings?email=${encodeURIComponent(email)}`),
        axios.get(`${API}/allOrders?email=${encodeURIComponent(email)}`),
      ]);
      setHoldings(hRes.data);
      setOrders(oRes.data);
    } catch (err) {
      console.error("Failed to load user data:", err.message);
    }
  };

  useEffect(() => {
    if (user?.email) {
      setFunds(user.funds ?? 37400);
      loadUserData(user.email);
    }
  }, [user]);

  const login = async ({ email, password }) => {
    const res = await axios.post(`${API}/login`, { email, password });
    setUser(res.data.user);
    setFunds(res.data.user.funds);
    localStorage.setItem("zerodha_user", JSON.stringify(res.data.user));
  };

  const signup = async ({ name, email, password }) => {
    const res = await axios.post(`${API}/signup`, { name, email, password });
    setUser(res.data.user);
    setFunds(res.data.user.funds);
    localStorage.setItem("zerodha_user", JSON.stringify(res.data.user));
  };

  const logout = () => {
    setUser(null);
    setHoldings([]);
    setOrders([]);
    localStorage.removeItem("zerodha_user");
  };

  const placeOrder = async ({ name, qty, price, mode }) => {
    if (!user) return;
    try {
      const res = await axios.post(`${API}/newOrder`, {
        userEmail: user.email,
        name,
        qty,
        price,
        mode,
      });
      setFunds(res.data.funds);
      setHoldings(res.data.holdings);
      setOrders(res.data.orders);
      const updatedUser = { ...user, funds: res.data.funds };
      setUser(updatedUser);
      localStorage.setItem("zerodha_user", JSON.stringify(updatedUser));
      setSelectedStock(null);
    } catch (err) {
      alert(err.response?.data?.message || "Order failed");
    }
  };

  const updateFunds = async (amount, type) => {
    if (!user) return;
    const res = await axios.post(`${API}/updateFunds`, {
      userEmail: user.email,
      amount,
      type,
    });
    setFunds(res.data.funds);
    const updatedUser = { ...user, funds: res.data.funds };
    setUser(updatedUser);
    localStorage.setItem("zerodha_user", JSON.stringify(updatedUser));
  };

  return (
    <GeneralContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        funds,
        holdings,
        orders,
        selectedStock,
        setSelectedStock,
        placeOrder,
        addFunds: (amt) => updateFunds(amt, "ADD"),
        withdrawFunds: (amt) => updateFunds(amt, "WITHDRAW"),
      }}
    >
      {children}
    </GeneralContext.Provider>
  );
};
