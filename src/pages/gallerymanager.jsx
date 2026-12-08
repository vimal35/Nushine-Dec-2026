import React, { useEffect, useRef, useState } from "react";
import "./gallerymanager.css";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const BACKEND_URL = (
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"
).replace(/\/$/, "");

const initialForm = {
  title: "",
  description: "",
  location: "Chennai",
  category: "",
  image: null,
};

const getImageUrl = (image) => {
  if (!image || typeof image !== "string") return "";
  if (/^(https?:\/\/|blob:|data:)/i.test(image)) return image;
  return `${BACKEND_URL}/${image.replace(/^\/+/, "")}`;
};

const normalizeCategory = (category) => {
  if (!category) return "Project";
  if (typeof category === "string") return category;
  return category.name || "Project";
};

export default function GalleryManager() {
  const fileRef = useRef(null);
  const previewRef = useRef("");

  const [form, setForm] = useState(initialForm);
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);
  const [preview, setPreview] = useState("");
  const [existingImg, setExistingImg] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [filterCategory, setFilterCategory] = useState("All Projects");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categorySaving, setCategorySaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [deletingCategory, setDeletingCategory] = useState(null);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const fetchItems = async () => {
    try {
      const response = await fetch(`${API_BASE}/gallery?limit=200`);

      if (!response.ok) {
        throw new Error("Unable to load gallery");
      }

      const result = await response.json();

      const data =
        Array.isArray(result) ||
        Array.isArray(result?.data) ||
        Array.isArray(result?.gallery)
          ? result.data || result.gallery || result
          : [];

      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Unable to connect to the gallery server.");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE}/gallery/categories`);

      if (!response.ok) {
        throw new Error("Unable to load categories");
      }

      const data = await response.json();
      const list = Array.isArray(data) ? data : [];

      setCategories(list);

      setForm((prev) => ({
        ...prev,
        category: prev.category || list[0]?.name || "",
      }));
    } catch (err) {
      setError("Unable to load gallery categories.");
    }
  };

  useEffect(() => {
    fetchItems();
    fetchCategories();
  }, []);

  const clearPreview = () => {
    if (previewRef.current) {
      URL.revokeObjectURL(previewRef.current);
      previewRef.current = "";
    }
  };

  useEffect(() => {
    return () => clearPreview();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onFile = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be below 10MB.");
      event.target.value = "";
      return;
    }

    clearPreview();

    const objectUrl = URL.createObjectURL(file);
    previewRef.current = objectUrl;

    setForm((prev) => ({
      ...prev,
      image: file,
    }));

    setPreview(objectUrl);
    setError("");
  };

  const reset = () => {
    clearPreview();

    setForm({
      ...initialForm,
      category: categories[0]?.name || "",
    });

    setEditId(null);
    setPreview("");
    setExistingImg("");

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMsg("");
    setError("");

    if (!form.category) {
      setError("Please select a category.");
      return;
    }

    if (!form.image && !editId) {
      setError("Please select a project image.");
      return;
    }

    try {
      setSaving(true);

      const fd = new FormData();

      const payload = {
        title: form.title.trim() || `${form.category} Project`,
        description: form.description.trim(),
        location: form.location.trim() || "Chennai",
        category: form.category,
        imageAlt: form.title.trim() || "Nushine Elevators Project",
      };

      fd.append("data", JSON.stringify(payload));

      if (form.image) {
        fd.append("image", form.image);
      }

      const url = editId
        ? `${API_BASE}/gallery/${editId}`
        : `${API_BASE}/gallery`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        body: fd,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save project.");
      }

      const wasEditing = Boolean(editId);

      setMsg(
        wasEditing
          ? "Project updated successfully!"
          : "New project uploaded successfully!"
      );

      reset();
      await fetchItems();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item) => {
    clearPreview();

    setForm({
      title: item.title || "",
      description: item.description || "",
      location: item.location || "Chennai",
      category: normalizeCategory(item.category),
      image: null,
    });

    setEditId(item._id);
    setExistingImg(getImageUrl(item.image));
    setPreview("");
    setMsg("");
    setError("");

    if (fileRef.current) {
      fileRef.current.value = "";
    }

    document.getElementById("gm-upload-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this gallery project? This cannot be undone."
      )
    ) {
      return;
    }

    try {
      setDeletingId(id);
      setMsg("");
      setError("");

      const response = await fetch(`${API_BASE}/gallery/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Delete failed.");
      }

      setItems((prev) => prev.filter((item) => item._id !== id));

      if (editId === id) {
        reset();
      }

      setMsg("Gallery project deleted successfully!");
    } catch (err) {
      setError(err.message || "Unable to delete project.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleAddCategory = async (event) => {
    event.preventDefault();

    const name = newCategory.trim();

    if (!name) {
      setError("Enter a category name.");
      return;
    }

    try {
      setCategorySaving(true);
      setError("");
      setMsg("");

      const response = await fetch(`${API_BASE}/gallery/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to add category.");
      }

      await fetchCategories();

      const savedCategory = normalizeCategory(result.category);

      setForm((prev) => ({
        ...prev,
        category: savedCategory === "Project" ? name : savedCategory,
      }));

      setNewCategory("");
      setMsg("New category added successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setCategorySaving(false);
    }
  };

  const handleDeleteCategory = async (category) => {
    if (
      !window.confirm(
        `Delete "${category.name}"? Categories containing projects cannot be deleted.`
      )
    ) {
      return;
    }

    try {
      setDeletingCategory(category._id);
      setError("");
      setMsg("");

      const response = await fetch(
        `${API_BASE}/gallery/categories/${category._id}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete category.");
      }

      await fetchCategories();

      if (form.category === category.name) {
        setForm((prev) => ({ ...prev, category: "" }));
      }

      if (filterCategory === category.name) {
        setFilterCategory("All Projects");
      }

      setMsg("Category deleted successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingCategory(null);
    }
  };

  const filteredItems =
    filterCategory === "All Projects"
      ? items
      : items.filter(
          (item) => normalizeCategory(item.category) === filterCategory
        );

  return (
    <div className="gm-wrap">
      {/* HEADER */}
      <header className="gm-header">
        <div className="gm-header-content">
          <div>
            <span className="gm-eyebrow">Nushine Elevators</span>
            <h1>Gallery Manager</h1>
            <p>
              Manage your project images, categories and gallery content.
            </p>
          </div>

          <div className="gm-header-stats">
            <div>
              <strong>{items.length}</strong>
              <span>Total Projects</span>
            </div>

            <div>
              <strong>{categories.length}</strong>
              <span>Categories</span>
            </div>
          </div>
        </div>
      </header>

      {/* NOTIFICATIONS */}
      {msg && (
        <div className="gm-alert success" role="status">
          <span>✓ {msg}</span>
          <button type="button" onClick={() => setMsg("")}>
            ×
          </button>
        </div>
      )}

      {error && (
        <div className="gm-alert error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={() => setError("")}>
            ×
          </button>
        </div>
      )}

      <div className="gm-main">
        {/* CATEGORY MANAGER */}
        <section className="gm-category-panel">
          <div className="gm-section-heading">
            <div>
              <span className="gm-section-label">ORGANIZATION</span>
              <h2>Manage Categories</h2>
              <p>Create and organize your gallery categories.</p>
            </div>

            <span className="gm-count">
              {categories.length} Categories
            </span>
          </div>

          <form className="gm-category-form" onSubmit={handleAddCategory}>
            <input
              type="text"
              placeholder="Enter new category name"
              value={newCategory}
              maxLength={60}
              onChange={(event) => setNewCategory(event.target.value)}
            />

            <button type="submit" disabled={categorySaving}>
              {categorySaving ? "Adding..." : "+ Add Category"}
            </button>
          </form>

          <div className="gm-category-list">
            {categories.map((category) => (
              <div className="gm-category-item" key={category._id}>
                <div>
                  <span className="gm-category-dot"></span>
                  <span>{normalizeCategory(category.name)}</span>
                </div>

                <button
                  type="button"
                  title={`Delete ${category.name}`}
                  disabled={deletingCategory === category._id}
                  onClick={() => handleDeleteCategory(category)}
                >
                  {deletingCategory === category._id ? "..." : "×"}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ADD / EDIT FORM */}
        <section className="gm-form" id="gm-upload-section">
          <div className="gm-section-heading">
            <div>
              <span className="gm-section-label">
                {editId ? "UPDATE PROJECT" : "NEW PROJECT"}
              </span>

              <h2>
                {editId ? "Edit Gallery Project" : "Upload New Project"}
              </h2>

              <p>Add project details and upload a high-quality image.</p>
            </div>

            {editId && (
              <span className="gm-edit-badge">Editing Mode</span>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="gm-form-grid">
              <div className="gm-field">
                <label htmlFor="gm-title">Project Title</label>

                <input
                  id="gm-title"
                  type="text"
                  name="title"
                  placeholder="Enter project title"
                  value={form.title}
                  maxLength={120}
                  onChange={handleChange}
                />
              </div>

              <div className="gm-field">
                <label htmlFor="gm-location">Project Location</label>

                <input
                  id="gm-location"
                  type="text"
                  name="location"
                  placeholder="Example: Chennai"
                  value={form.location}
                  onChange={handleChange}
                  maxLength={100}
                />
              </div>

              <div className="gm-field">
                <label htmlFor="gm-category">Project Category *</label>

                <select
                  id="gm-category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>

                  {categories.map((category) => (
                    <option
                      key={category._id}
                      value={normalizeCategory(category.name)}
                    >
                      {normalizeCategory(category.name)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="gm-field">
                <label htmlFor="gm-image">
                  {editId ? "Replace Project Image" : "Project Image *"}
                </label>

                <input
                  ref={fileRef}
                  id="gm-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={onFile}
                  required={!editId}
                />

                <small>
                  JPG, PNG or WEBP • Maximum 10MB
                  {editId && " • Leave empty to keep the existing image"}
                </small>
              </div>

              <div className="gm-field gm-full">
                <label htmlFor="gm-description">Project Description</label>

                <textarea
                  id="gm-description"
                  name="description"
                  placeholder="Write a short project description..."
                  value={form.description}
                  maxLength={160}
                  onChange={handleChange}
                  rows={4}
                />

                <small>{form.description.length}/160 characters</small>
              </div>
            </div>

            {/* IMAGE PREVIEW */}
            {(preview || existingImg) && (
              <div className="gm-image-preview">
                <div className="gm-preview-heading">
                  <span>IMAGE PREVIEW</span>

                  {preview && (
                    <span className="gm-new-badge">NEW IMAGE</span>
                  )}

                  {!preview && editId && (
                    <span className="gm-existing-badge">
                      CURRENT IMAGE
                    </span>
                  )}
                </div>

                <img
                  src={preview || existingImg}
                  alt="Project preview"
                />
              </div>
            )}

            {/* ACTIONS */}
            <div className="gm-form-actions">
              <button
                type="submit"
                className="gm-submit"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editId
                    ? "Update Project"
                    : "Upload Project"}
              </button>

              <button
                type="button"
                className="gm-cancel"
                onClick={reset}
              >
                {editId ? "Cancel Editing" : "Clear Form"}
              </button>
            </div>
          </form>
        </section>

        {/* PROJECT LIST */}
        <section className="gm-gallery-section">
          <div className="gm-section-heading gm-gallery-heading">
            <div>
              <span className="gm-section-label">YOUR PROJECTS</span>
              <h2>All Gallery Images</h2>
              <p>Edit, replace or delete your uploaded project images.</p>
            </div>

            <span className="gm-count">
              {filteredItems.length} Images
            </span>
          </div>

          <div className="gm-filter">
            <label htmlFor="gm-filter-select">Filter by Category</label>

            <select
              id="gm-filter-select"
              value={filterCategory}
              onChange={(event) => setFilterCategory(event.target.value)}
            >
              <option value="All Projects">All Projects</option>

              {categories.map((category) => (
                <option
                  key={category._id}
                  value={normalizeCategory(category.name)}
                >
                  {normalizeCategory(category.name)}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="gm-empty">Loading gallery images...</div>
          ) : filteredItems.length === 0 ? (
            <div className="gm-empty">
              <div className="gm-empty-icon">▧</div>
              <h3>No Gallery Images Found</h3>
              <p>Upload your first project using the form above.</p>
            </div>
          ) : (
            <div className="gm-gallery-grid">
              {filteredItems.map((item) => {
                const categoryName = normalizeCategory(item.category);

                return (
                  <article
                    className={`gm-card ${editId === item._id ? "active" : ""}`}
                    key={item._id}
                  >
                    <div className="gm-card-image">
                      <img
                        src={getImageUrl(item.image)}
                        alt={
                          item.imageAlt ||
                          item.title ||
                          "Gallery project"
                        }
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.visibility = "hidden";
                        }}
                      />

                      <span className="gm-card-category">
                        {categoryName}
                      </span>
                    </div>

                    <div className="gm-card-content">
                      <h3>{item.title || "Untitled Project"}</h3>

                      <p>
                        {item.description || "No description added."}
                      </p>

                      <span className="gm-card-location">
                        <span>⌖</span> {item.location || "Chennai"}
                      </span>

                      <div className="gm-card-actions">
                        <button
                          type="button"
                          className="gm-edit-btn"
                          onClick={() => startEdit(item)}
                        >
                          Edit / Replace
                        </button>

                        <button
                          type="button"
                          className="gm-delete-btn"
                          disabled={deletingId === item._id}
                          onClick={() => handleDelete(item._id)}
                        >
                          {deletingId === item._id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}