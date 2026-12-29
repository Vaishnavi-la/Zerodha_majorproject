require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = process.env.PORT || 3002;
const MONGO_URL = process.env.MONGO_URL;

app.use(cors());
app.use(bodyParser.json());

// -------------------- SCHEMAS & MODELS --------------------
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userId: { type: String, required: true },
  funds: { type: Number, default: 37400 },
});
const UserModel = mongoose.models.user || mongoose.model("user", UserSchema);

const HoldingsSchema = new mongoose.Schema({
  userEmail: String,
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
});
const HoldingsModel =
  mongoose.models.holding || mongoose.model("holding", HoldingsSchema);

const PositionsSchema = new mongoose.Schema({
  userEmail: String,
  product: String,
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
});
const PositionsModel =
  mongoose.models.position || mongoose.model("position", PositionsSchema);

const OrdersSchema = new mongoose.Schema({
  userEmail: String,
  name: String,
  qty: Number,
  price: Number,
  mode: String, // "BUY" or "SELL"
  status: { type: String, default: "EXECUTED" },
  createdAt: { type: Date, default: Date.now },
});
const OrdersModel =
  mongoose.models.order || mongoose.model("order", OrdersSchema);

// -------------------- DEFAULT SEED DATA --------------------
const defaultHoldings = [
  { name: "INFY", qty: 2, avg: 1500.0, price: 1555.45 },
  { name: "TCS", qty: 1, avg: 3200.0, price: 3194.8 },
  { name: "RELIANCE", qty: 5, avg: 2050.0, price: 2112.4 },
  { name: "WIPRO", qty: 10, avg: 560.0, price: 577.75 },
  { name: "KPITTECH", qty: 8, avg: 250.0, price: 266.45 },
];

// -------------------- AUTH ROUTES --------------------
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await UserModel.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId =
      name.trim().slice(0, 2).toUpperCase() +
      Math.floor(1000 + Math.random() * 9000);

    const newUser = await UserModel.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      userId,
      funds: 37400,
    });

    // Give new user starter holdings so dashboard isn't empty
    await HoldingsModel.insertMany(
      defaultHoldings.map((h) => ({ ...h, userEmail: newUser.email }))
    );

    res.status(201).json({
      user: {
        name: newUser.name,
        email: newUser.email,
        userId: newUser.userId,
        funds: newUser.funds,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Signup failed", error: err.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email: email?.toLowerCase() });
    if (!user) return res.status(401).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

    res.json({
      user: {
        name: user.name,
        email: user.email,
        userId: user.userId,
        funds: user.funds,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
});

// -------------------- TRADING & DATA ROUTES --------------------
app.get("/allHoldings", async (req, res) => {
  const { email } = req.query;
  const query = email ? { userEmail: email.toLowerCase() } : {};
  const holdings = await HoldingsModel.find(query);
  res.json(holdings);
});

app.get("/allPositions", async (req, res) => {
  const { email } = req.query;
  const query = email ? { userEmail: email.toLowerCase() } : {};
  const positions = await PositionsModel.find(query);
  res.json(positions);
});

app.get("/allOrders", async (req, res) => {
  const { email } = req.query;
  const query = email ? { userEmail: email.toLowerCase() } : {};
  const orders = await OrdersModel.find(query).sort({ createdAt: -1 });
  res.json(orders);
});

app.post("/newOrder", async (req, res) => {
  try {
    const { userEmail, name, qty, price, mode } = req.body;
    const email = userEmail.toLowerCase();
    const quantity = Number(qty);
    const unitPrice = Number(price);
    const total = quantity * unitPrice;

    const user = await UserModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (mode === "BUY") {
      if (user.funds < total) {
        return res.status(400).json({ message: "Insufficient funds" });
      }
      user.funds -= total;

      const existing = await HoldingsModel.findOne({ userEmail: email, name });
      if (existing) {
        const newQty = existing.qty + quantity;
        existing.avg = (existing.avg * existing.qty + total) / newQty;
        existing.qty = newQty;
        existing.price = unitPrice;
        await existing.save();
      } else {
        await HoldingsModel.create({
          userEmail: email,
          name,
          qty: quantity,
          avg: unitPrice,
          price: unitPrice,
        });
      }
    } else if (mode === "SELL") {
      const existing = await HoldingsModel.findOne({ userEmail: email, name });
      if (!existing || existing.qty < quantity) {
        return res.status(400).json({ message: "Not enough shares to sell" });
      }
      user.funds += total;
      existing.qty -= quantity;
      if (existing.qty <= 0) {
        await HoldingsModel.deleteOne({ _id: existing._id });
      } else {
        await existing.save();
      }
    }

    await user.save();
    await OrdersModel.create({
      userEmail: email,
      name,
      qty: quantity,
      price: unitPrice,
      mode,
    });

    const holdings = await HoldingsModel.find({ userEmail: email });
    const orders = await OrdersModel.find({ userEmail: email }).sort({ createdAt: -1 });
    res.json({ funds: user.funds, holdings, orders });
  } catch (err) {
    res.status(500).json({ message: "Order failed", error: err.message });
  }
});

app.post("/updateFunds", async (req, res) => {
  try {
    const { userEmail, amount, type } = req.body; // type: "ADD" | "WITHDRAW"
    const user = await UserModel.findOne({ email: userEmail.toLowerCase() });
    if (!user) return res.status(404).json({ message: "User not found" });

    const amt = Number(amount);
    if (type === "ADD") user.funds += amt;
    if (type === "WITHDRAW") user.funds = Math.max(0, user.funds - amt);

    await user.save();
    res.json({ funds: user.funds });
  } catch (err) {
    res.status(500).json({ message: "Failed to update funds", error: err.message });
  }
});

// -------------------- START SERVER --------------------

app.get("/", (req, res) => {
  res.send("Zerodha Backend is running!");
});

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("DB connected!");
    app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
  });
