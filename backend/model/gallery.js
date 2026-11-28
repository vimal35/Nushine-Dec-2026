const mongoose = require("mongoose");

// GALLERY SCHEMA
const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: 160,
    },
    location: {
      type: String,
      default: "Chennai",
      trim: true,
      maxlength: 100,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
    },
    imageAlt: {
      type: String,
      default: "Shine Elevators Project",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// INDEXES
gallerySchema.index({ category: 1 });
gallerySchema.index({ createdAt: -1 });
gallerySchema.index({ category: 1, createdAt: -1 });

// CATEGORY SCHEMA
const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 60,
    },
  },
  {
    timestamps: true,
  }
);

categorySchema.index({ name: 1 }, { unique: true });

const Gallery =
  mongoose.models.Gallery || mongoose.model("Gallery", gallerySchema);

const GalleryCategory =
  mongoose.models.GalleryCategory ||
  mongoose.model("GalleryCategory", categorySchema);

// ATTACH CATEGORY MODEL
Gallery.Category = GalleryCategory;

module.exports = Gallery;