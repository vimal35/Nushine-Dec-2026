const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Blog = require("../model/blog");

// Multer Config for Blog Images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/blogs";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "-"));
  }
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    if(file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new Error("Only image allowed"), false);
  }
});

// CREATE BLOG
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const data = JSON.parse(req.body.data);
    if (req.file) data.image = `/${req.file.path.replace(/\\/g, "/")}`;
    
    if (!data.slug) {
      data.slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    }
    const blog = new Blog(data);
    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET ALL BLOGS
router.get("/", async (req, res) => {
  try {
    const { category, search, status } = req.query;
    let filter = {};
    if (category && category !== "All") filter.category = category;
    if (status) filter.status = status;
    if (search) filter.title = { $regex: search, $options: "i" };
    const blogs = await Blog.find(filter).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET SINGLE BY SLUG + View Count
router.get("/:slug", async (req, res) => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!blog) return res.status(404).json({ error: "Blog not found" });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const data = JSON.parse(req.body.data);
    if (req.file) data.image = `/${req.file.path.replace(/\\/g, "/")}`;
    const updated = await Blog.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;