require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const blogRoutes = require("./routes/blog");
const galleryRoutes = require("./routes/gallery");
const projectRoutes = require("./routes/project");

const app = express();
const PORT = process.env.PORT || 5000;

// FIXED CORS - Allow all
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

console.log("⏳ Connecting to MongoDB...");
mongoose.set('strictQuery', false);
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/shineElevators", { serverSelectionTimeoutMS: 5000 })
.then(() => console.log("✅ MongoDB Connected - Shine Elevators"))
.catch(err => console.log("❌ Mongo Error:", err.message));

app.use("/api/blogs", blogRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/projects", projectRoutes);

app.get("/", (req, res) => res.send("🚀 Shine Elevators API Running..."));
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));