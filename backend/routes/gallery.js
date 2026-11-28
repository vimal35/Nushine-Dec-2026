const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const Gallery = require("../model/gallery");
const GalleryCategory = Gallery.Category;

// =============================================
// UPLOAD DIRECTORY
// =============================================
const UPLOAD_DIR = path.join(process.cwd(), "uploads", "gallery");

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// =============================================
// DEFAULT CATEGORIES
// =============================================
const DEFAULT_CATEGORIES = [
  "Home & Residential",
  "Hospital & Commercial",
  "Industrial & Modernization",
];

// =============================================
// HELPERS
// =============================================
const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const findCategoryByName = async (name) => {
  const cleanName = String(name || "").trim();
  if (!cleanName) return null;

  return GalleryCategory.findOne({
    name: {
      $regex: `^${escapeRegex(cleanName)}$`,
      $options: "i",
    },
  });
};

const getRequestData = (req) => {
  const raw = req.body?.data;

  if (!raw) return {};

  const data = typeof raw === "string" ? JSON.parse(raw) : raw;

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Invalid gallery data.");
  }

  return data;
};

const deleteImageFile = (imagePath) => {
  if (!imagePath || typeof imagePath !== "string") return;

  const filename = path.basename(imagePath);
  const filePath = path.join(UPLOAD_DIR, filename);

  if (path.dirname(filePath) !== UPLOAD_DIR) return;

  if (fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
    } catch (error) {
      console.error("Image deletion error:", error);
    }
  }
};

const cleanupUpload = (req) => {
  if (req.file) {
    deleteImageFile(req.file.filename);
    req.file = null;
  }
};

const seedCategories = async () => {
  await GalleryCategory.bulkWrite(
    DEFAULT_CATEGORIES.map((name) => ({
      updateOne: {
        filter: { name },
        update: {
          $setOnInsert: { name },
        },
        upsert: true,
      },
    }))
  );
};

// =============================================
// MULTER STORAGE
// =============================================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const filename =
      Date.now() +
      "-" +
      Math.random().toString(36).substring(2, 9) +
      ext;

    cb(null, filename);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return cb(
        new Error("Only JPG, PNG, WEBP and GIF images are allowed.")
      );
    }

    cb(null, true);
  },
});

// =============================================
// CATEGORY ROUTES
// =============================================

// GET ALL CATEGORIES
router.get("/categories", async (req, res) => {
  try {
    await seedCategories();

    const categories = await GalleryCategory.find()
      .sort({ name: 1 })
      .lean();

    res.json(categories);
  } catch (error) {
    console.error("Fetch categories:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch categories.",
    });
  }
});

// ADD CATEGORY
router.post("/categories", async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();

    if (!name) {
      return res.status(400).json({
        message: "Category name is required.",
      });
    }

    if (name.length > 60) {
      return res.status(400).json({
        message: "Category name cannot exceed 60 characters.",
      });
    }

    const exists = await findCategoryByName(name);

    if (exists) {
      return res.status(409).json({
        message: "This category already exists.",
      });
    }

    const category = await GalleryCategory.create({
      name,
    });

    res.status(201).json({
      success: true,
      message: "Category added successfully.",
      category,
    });
  } catch (error) {
    console.error("Add category:", error);

    res.status(error.code === 11000 ? 409 : 500).json({
      message:
        error.code === 11000
          ? "This category already exists."
          : "Unable to add category.",
    });
  }
});

// DELETE CATEGORY
router.delete("/categories/:id", async (req, res) => {
  try {
    const category = await GalleryCategory.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    const used = await Gallery.exists({
      category: category.name,
    });

    if (used) {
      return res.status(400).json({
        message:
          "This category is being used by gallery images. Move or delete those images first.",
      });
    }

    await GalleryCategory.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Category deleted successfully.",
    });
  } catch (error) {
    console.error("Delete category:", error);
    res.status(500).json({
      message: "Unable to delete category.",
    });
  }
});

// =============================================
// GALLERY ROUTES
// =============================================

// CREATE GALLERY IMAGE
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const data = getRequestData(req);

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload an image.",
      });
    }

    const categoryName = String(data.category || "").trim();

    if (!categoryName) {
      return res.status(400).json({
        message: "Please select a category.",
      });
    }

    const category = await findCategoryByName(categoryName);

    if (!category) {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    const item = await Gallery.create({
      title:
        String(data.title || "").trim() ||
        `${category.name} Project`,
      description: String(data.description || "").trim(),
      location:
        String(data.location || "").trim() || "Chennai",
      category: category.name,
      image: `/uploads/gallery/${req.file.filename}`,
      imageAlt:
        String(data.imageAlt || "").trim() ||
        "Shine Elevators Project",
    });

    req.file = null;

    res.status(201).json({
      success: true,
      message: "Gallery image added successfully.",
      item,
    });
  } catch (error) {
    cleanupUpload(req);
    console.error("Create gallery:", error);

    res.status(400).json({
      message: error.message || "Unable to add gallery image.",
    });
  }
});

// GET ALL GALLERY IMAGES
router.get("/", async (req, res) => {
  try {
    const { category, limit, page } = req.query;

    const filter = {};

    if (
      typeof category === "string" &&
      category.trim() &&
      category !== "All Projects"
    ) {
      filter.category = category.trim();
    }

    const pageNumber = Math.max(1, parseInt(page, 10) || 1);

    const limitNumber = Math.min(
      200,
      Math.max(1, parseInt(limit, 10) || 100)
    );

    const [items, total] = await Promise.all([
      Gallery.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * limitNumber)
        .limit(limitNumber)
        .lean(),
      Gallery.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: items,
      total,
      page: pageNumber,
      pages: Math.ceil(total / limitNumber),
    });
  } catch (error) {
    console.error("Fetch gallery:", error);
    res.status(500).json({
      message: "Unable to fetch gallery images.",
    });
  }
});

// GET SINGLE GALLERY IMAGE
router.get("/:id", async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Gallery image not found.",
      });
    }

    res.json({
      success: true,
      item,
    });
  } catch (error) {
    res.status(400).json({
      message: "Unable to fetch gallery image.",
    });
  }
});

// UPDATE GALLERY IMAGE
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Gallery image not found.",
      });
    }

    const data = getRequestData(req);

    if (data.category !== undefined) {
      const categoryName = String(data.category || "").trim();

      if (!categoryName) {
        return res.status(400).json({
          message: "Please select a category.",
        });
      }

      const category = await findCategoryByName(categoryName);

      if (!category) {
        return res.status(400).json({
          message: "Invalid category.",
        });
      }

      item.category = category.name;
    }

    if (data.title !== undefined) {
      item.title =
        String(data.title).trim() || `${item.category} Project`;
    }

    if (data.description !== undefined) {
      item.description = String(data.description).trim();
    }

    if (data.location !== undefined) {
      item.location =
        String(data.location).trim() || "Chennai";
    }

    if (data.imageAlt !== undefined) {
      item.imageAlt =
        String(data.imageAlt).trim() || "Shine Elevators Project";
    }

    const oldImage = item.image;

    if (req.file) {
      item.image = `/uploads/gallery/${req.file.filename}`;
    }

    await item.save();

    if (req.file) {
      req.file = null;
      deleteImageFile(oldImage);
    }

    res.json({
      success: true,
      message: "Gallery image updated successfully.",
      item,
    });
  } catch (error) {
    cleanupUpload(req);
    console.error("Update gallery:", error);

    res.status(400).json({
      message: error.message || "Unable to update gallery image.",
    });
  }
});

// DELETE GALLERY IMAGE
router.delete("/:id", async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Gallery image not found.",
      });
    }

    const oldImage = item.image;

    await Gallery.findByIdAndDelete(req.params.id);
    deleteImageFile(oldImage);

    res.json({
      success: true,
      message: "Gallery image deleted successfully.",
    });
  } catch (error) {
    console.error("Delete gallery:", error);
    res.status(500).json({
      message: "Unable to delete gallery image.",
    });
  }
});

// =============================================
// MULTER ERROR HANDLER
// =============================================
router.use((err, req, res, next) => {
  cleanupUpload(req);
  console.error("Gallery upload error:", err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(400).json({
    success: false,
    message:
      err.code === "LIMIT_FILE_SIZE"
        ? "Image size must be below 10MB."
        : err.message || "Gallery request failed.",
  });
});

module.exports = router;