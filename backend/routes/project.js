
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Project = require("../model/project");

const router = express.Router();

const uploadDir = path.join(__dirname, "..", "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const demoProjects = [
  {
    title: "Premium Residential Passenger Lift",
    description:
      "A premium passenger lift installation designed for modern residential buildings. Features a refined stainless-steel cabin, smooth VVVF operation, emergency rescue system and reliable safety controls.",
    location: "Chennai, Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1000&q=85&auto=format&fit=crop",
  },
  {
    title: "Modern Hospital Stretcher Lift",
    description:
      "A spacious stretcher lift solution designed for hospitals and healthcare facilities. Built with convenient cabin access, smooth leveling, durable finishes and dependable operation.",
    location: "Trichy, Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&q=85&auto=format&fit=crop",
  },
  {
    title: "Luxury Villa Home Lift",
    description:
      "A customized home lift solution designed to complement contemporary villa architecture. Combines elegant cabin styling, comfortable travel, space-efficient planning and advanced safety features.",
    location: "ECR, Chennai",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=85&auto=format&fit=crop",
  },
  {
    title: "Commercial Building Elevator",
    description:
      "A dependable elevator installation for a modern commercial property. Designed to support regular passenger movement with efficient performance, quality components and professional finishing.",
    location: "Guindy, Chennai",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85&auto=format&fit=crop",
  },
  {
    title: "Industrial Goods Lift Installation",
    description:
      "A heavy-duty goods lift solution designed for industrial and warehouse applications. Built to support material movement with a robust structure, practical loading access and safety-focused operation.",
    location: "Kovilambakkam, Chennai",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1000&q=85&auto=format&fit=crop",
  },
  {
    title: "Professional Lift Installation Project",
    description:
      "A carefully executed lift installation with attention to alignment, finishing, testing and commissioning. Delivered with a focus on quality workmanship and dependable long-term performance.",
    location: "Tambaram, Chennai",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1000&q=85&auto=format&fit=crop",
  },
];

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `project-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

    if (allowed.includes(file.mimetype)) {
      return cb(null, true);
    }

    cb(new Error("Only JPG, JPEG, PNG and WEBP images are allowed."));
  },
});

const deleteUploadedImage = (imageUrl) => {
  if (!imageUrl) return;

  try {
    const filename = path.basename(new URL(imageUrl).pathname);

    if (!filename.startsWith("project-")) return;

    const filePath = path.join(uploadDir, filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    console.error("Image cleanup error:", error.message);
  }
};

// Upload project image
router.post("/upload", upload.single("image"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please select an image." });
    }

    const url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    res.status(200).json({ url });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all projects and create demo projects if collection is empty
router.get("/", async (req, res) => {
  try {
    const { search, page = 1, limit = 100 } = req.query;

    let total = await Project.countDocuments();

    if (total === 0) {
      await Project.insertMany(demoProjects);
      total = await Project.countDocuments();
    }

    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const pageNumber = Math.max(1, Number(page) || 1);
    const limitNumber = Math.min(100, Math.max(1, Number(limit) || 100));
    const skip = (pageNumber - 1) * limitNumber;

    const [data, filteredTotal] = await Promise.all([
      Project.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNumber),
      Project.countDocuments(query),
    ]);

    res.json({
      data,
      total: filteredTotal,
      page: pageNumber,
      limit: limitNumber,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single project
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    res.json({ data: project });
  } catch (error) {
    res.status(400).json({ message: "Invalid project ID." });
  }
});

// Add project
router.post("/", async (req, res) => {
  try {
    const project = await Project.create({
      title: req.body.title,
      description: req.body.description,
      location: req.body.location,
      image: req.body.image,
    });

    res.status(201).json({
      message: "Project added successfully.",
      data: project,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update project
router.put("/:id", async (req, res) => {
  try {
    const oldProject = await Project.findById(req.params.id);

    if (!oldProject) {
      return res.status(404).json({ message: "Project not found." });
    }

    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        description: req.body.description,
        location: req.body.location,
        image: req.body.image,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (
      oldProject.image &&
      oldProject.image !== updatedProject.image
    ) {
      deleteUploadedImage(oldProject.image);
    }

    res.json({
      message: "Project updated successfully.",
      data: updatedProject,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete project
router.delete("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    deleteUploadedImage(project.image);

    await Project.findByIdAndDelete(req.params.id);

    res.json({ message: "Project deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
