const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  excerpt: { type: String, required: true, maxlength: 300 },
  content: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ["Installation", "Maintenance", "Modernization", "Safety Tips", "Technology", "Company News"]
  },
  tags: [{ type: String }],
  author: { type: String, default: "Shine Elevators" },
  image: { type: String, required: true },
  imageAlt: { type: String, required: true },

  // Professional SEO
  seo: {
    metaTitle: { type: String, required: true, maxlength: 60 },
    metaDescription: { type: String, required: true, maxlength: 160 },
    focusKeyword: { type: String, required: true },
    canonicalUrl: { type: String },
    ogTitle: { type: String },
    ogDescription: { type: String },
    ogImage: { type: String },
    keywords: [{ type: String }],
    robots: { type: String, default: "index, follow" },
    schemaType: { type: String, default: "BlogPosting" }
  },

  status: { type: String, enum: ["draft", "published"], default: "published" },
  featured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  readingTime: { type: Number, default: 3 },

}, { timestamps: true });

blogSchema.index({ slug: 1 });
blogSchema.index({ "seo.focusKeyword": 1 });

module.exports = mongoose.model("Blog", blogSchema);