const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: [true, "Title required"], trim: true, maxlength: 100 },
  description: { type: String, required: [true, "Description required"], trim: true, maxlength: 500 },
  location: { type: String, required: [true, "Location required"], trim: true },
  image: { type: String, required: [true, "Image required"] }
}, { timestamps: true });

ProjectSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Project", ProjectSchema);