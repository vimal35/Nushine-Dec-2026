
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./blogmanager.css";

const API_URL = "http://localhost:5000/api/blogs";
const BACKEND_URL = "http://localhost:5000";

const initial = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  category: "Installation",
  tags: "",
  image: null,
  imageAlt: "",
  author: "Nushine Elevators",
  seo: {
    metaTitle: "",
    metaDescription: "",
    focusKeyword: "",
    canonicalUrl: "",
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    keywords: "",
    robots: "index, follow",
    schemaType: "BlogPosting"
  },
  status: "published",
  featured: false,
  readingTime: 3
};

const SEED = [
  {
    title: "Why ARD is Mandatory in Every Lift - Nushine Elevators Safety-First Approach",
    slug: "why-ard-mandatory-every-lift-safety",
    excerpt: "Power-cut stuck? ARD saves lives. Why Shine installs ARD in all 500+ lifts.",
    content: "<p>Nushine Elevators Chennai - 22+ years, 500+ installs, 350+ AMC. ARD in all lifts - Home, Hospital, Capsule, Hydraulic, Goods.</p><h2>What is ARD?</h2><p>Moves lift to nearest floor on power cut.</p>",
    category: "Safety Tips",
    tags: "ARD, Lift Safety, Chennai",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "ARD lift safety Chennai",
    author: "Nushine Elevators",
    seo: {
      metaTitle: "Why ARD is Mandatory in Every Lift | Nushine Elevators",
      metaDescription: "ARD safety in all lifts Chennai. 500+ installs. Call 98848 49091.",
      focusKeyword: "ARD lift",
      canonicalUrl: "",
      ogTitle: "Why ARD Mandatory",
      ogDescription: "Safety first",
      ogImage: "",
      keywords: "ARD, lift safety",
      robots: "index, follow",
      schemaType: "BlogPosting"
    },
    status: "published",
    featured: true,
    readingTime: 5
  },
  {
    title: "24-Hour Challenge: Lift Mechanical Work in 24 Hours Perungalathur",
    slug: "24-hour-lift-mechanical-work-perungalathur",
    excerpt: "Gandhimathi Constructions Perungalathur - full mechanical work in 24 hours.",
    content: "<p>24 hour completion with precision, 98% on-time material, testing.</p>",
    category: "Company News",
    tags: "Installation, Perungalathur",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "24 hour lift work",
    author: "Nushine Elevators",
    seo: {
      metaTitle: "24 Hour Lift Completion | Nushine Elevators",
      metaDescription: "24 hour lift work Perungalathur.",
      focusKeyword: "fast installation",
      canonicalUrl: "",
      ogTitle: "24 Hour Challenge",
      ogDescription: "Fast execution",
      ogImage: "",
      keywords: "installation",
      robots: "index, follow",
      schemaType: "BlogPosting"
    },
    status: "published",
    featured: false,
    readingTime: 4
  },
  {
    title: "AMC vs On-Call: Why 350+ Buildings Trust Shine Maintenance",
    slug: "lift-amc-vs-oncall-chennai-trichy",
    excerpt: "AMC with monthly check, genuine spares, immediate callback in Chennai Trichy.",
    content: "<p>350+ AMC - monthly service, ARD test, multi-brand support. Call 044 2268 1091.</p>",
    category: "Maintenance",
    tags: "AMC, Maintenance",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Lift AMC Chennai",
    author: "Nushine Elevators",
    seo: {
      metaTitle: "Lift AMC Chennai Trichy | Nushine Elevators",
      metaDescription: "350+ AMC projects. Call 044 2268 1091.",
      focusKeyword: "lift amc",
      canonicalUrl: "",
      ogTitle: "AMC vs OnCall",
      ogDescription: "AMC best",
      ogImage: "",
      keywords: "amc",
      robots: "index, follow",
      schemaType: "BlogPosting"
    },
    status: "published",
    featured: false,
    readingTime: 5
  }
];

const getImageUrl = (image) => {
  if (!image) return "";
  if (typeof image !== "string") return "";
  if (image.startsWith("http") || image.startsWith("data:")) return image;
  return `${BACKEND_URL}${image.startsWith("/") ? "" : "/"}${image}`;
};

export default function BlogManager() {
  const [form, setForm] = useState(initial);
  const [blogs, setBlogs] = useState([]);
  const [editId, setEditId] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(API_URL);
      const arr = Array.isArray(res.data) ? res.data : (res.data?.data || []);
      setBlogs(arr);
    } catch (e) {
      setError("Unable to connect to blog server. Check backend :5000 is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const updateForm = (f, v) =>
    setForm((p) => ({ ...p, [f]: v }));

  const updateSEO = (f, v) =>
    setForm((p) => ({ ...p, seo: { ...p.seo, [f]: v } }));

  const handleTitle = (e) => {
    const title = e.target.value;
    const slug = title.toLowerCase().trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    setForm((p) => ({
      ...p,
      title,
      slug,
      seo: { ...p.seo, metaTitle: title.slice(0, 60), ogTitle: title }
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Select valid image.");
      return;
    }

    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);

    updateForm("image", file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const resetForm = () => {
    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);

    setForm({ ...initial, seo: { ...initial.seo } });
    setPreview(null);
    setEditId(null);
    setError("");
    setSuccess("");
  };

  const handleEdit = (b) => {
    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);

    setForm({
      ...initial,
      ...b,
      image: null,
      tags: Array.isArray(b.tags) ? b.tags.join(", ") : "",
      seo: {
        ...initial.seo,
        ...(b.seo || {}),
        keywords: Array.isArray(b.seo?.keywords)
          ? b.seo.keywords.join(", ")
          : (b.seo?.keywords || "")
      }
    });

    setPreview(getImageUrl(b.image));
    setEditId(b._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.title.trim()) return setError("Enter blog title.");
    if (!form.image && !editId) return setError("Upload featured image.");
    if (!form.imageAlt.trim()) return setError("Enter image alt text.");
    if (!form.seo.metaTitle.trim()) return setError("Enter meta title.");
    if (!form.seo.metaDescription.trim()) return setError("Enter meta description.");
    if (!form.seo.focusKeyword.trim()) return setError("Enter focus keyword.");

    try {
      setSubmitting(true);

      const payload = {
        ...form,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        readingTime: Number(form.readingTime) || 3,
        seo: {
          ...form.seo,
          keywords: form.seo.keywords.split(",").map((k) => k.trim()).filter(Boolean)
        }
      };

      if (editId) {
        const ex = blogs.find((x) => x._id === editId);
        if (ex) payload.image = ex.image;
      }

      const fd = new FormData();
      fd.append("data", JSON.stringify(payload));

      if (form.image instanceof File) fd.append("image", form.image);

      if (editId) {
        await axios.put(`${API_URL}/${editId}`, fd);
        setSuccess("Blog updated successfully!");
      } else {
        await axios.post(API_URL, fd);
        setSuccess("Blog published successfully!");
      }

      resetForm();
      await fetchBlogs();
    } catch (err) {
      setError(err.response?.data?.error || "Save failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setSuccess("Deleted!");
      if (editId === id) resetForm();
      await fetchBlogs();
    } catch {
      setError("Delete failed.");
    }
  };

  const seedDemo = async () => {
    if (!window.confirm("Add 3 Nushine Elevators demo blogs to database?")) return;

    try {
      setSeeding(true);

      for (const s of SEED) {
        const fd = new FormData();
        fd.append("data", JSON.stringify(s));
        await axios.post(API_URL, fd);
      }

      setSuccess("3 demo blogs added!");
      await fetchBlogs();
    } catch {
      setError("Seeding failed. Check backend.");
    } finally {
      setSeeding(false);
    }
  };

  const filteredBlogs = blogs.filter((b) => {
    const t = search.toLowerCase();
    return (
      b.title?.toLowerCase().includes(t) ||
      b.category?.toLowerCase().includes(t) ||
      b.slug?.toLowerCase().includes(t)
    );
  });

  return (
    <div className="manager-wrap">
      <div className="manager-header">
        <h1>Blog Manager - Nushine Elevators <span>SEO Pro</span></h1>
        <p>Add / Edit / Delete - reflects instantly in Blog page. 3 demo blogs ready to seed.</p>

        <div className="manager-top-btns">
          <button
            type="button"
            className="seed-btn"
            onClick={seedDemo}
            disabled={seeding}
          >
            {seeding ? "Adding..." : "+ Seed 3 Demo Blogs"}
          </button>

          <a href="/blog" className="view-btn">View Blog →</a>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button type="button" onClick={() => setError("")}>×</button>
        </div>
      )}

      {success && <div className="success-message">{success}</div>}

      <form className="manager-form" onSubmit={submit}>
        <div className="form-grid">
          <div className="form-card">
            <h3>📝 Content Details</h3>

            <label>Blog Title *</label>
            <input
              value={form.title}
              onChange={handleTitle}
              required
              placeholder="e.g. Why ARD is Mandatory in Home Lifts"
            />

            <div className="two-col">
              <div>
                <label>Page Slug *</label>
                <input
                  value={form.slug}
                  onChange={(e) => updateForm("slug", e.target.value)}
                  required
                />
                <small>URL: /blog/{form.slug}</small>
              </div>

              <div>
                <label>Category</label>
                <select
                  value={form.category}
                  onChange={(e) => updateForm("category", e.target.value)}
                >
                  <option>Installation</option>
                  <option>Maintenance</option>
                  <option>Modernization</option>
                  <option>Safety Tips</option>
                  <option>Technology</option>
                  <option>Company News</option>
                </select>
              </div>
            </div>

            <label>Excerpt *</label>
            <textarea
              value={form.excerpt}
              onChange={(e) => updateForm("excerpt", e.target.value)}
              maxLength={300}
              rows={3}
              required
            />

            <label>Full Content *</label>
            <textarea
              value={form.content}
              onChange={(e) => updateForm("content", e.target.value)}
              rows={8}
              required
              placeholder="HTML allowed"
            />

            <label>Tags (comma)</label>
            <input
              value={form.tags}
              onChange={(e) => updateForm("tags", e.target.value)}
              placeholder="Elevator, Safety"
            />

            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => updateForm("status", e.target.value)}
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>

            <label className="check">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => updateForm("featured", e.target.checked)}
              />
              ⭐ Featured (shows on top)
            </label>
          </div>

          <div className="form-card">
            <h3>🖼️ Media</h3>

            <label>Featured Image *</label>
            <input type="file" accept="image/*" onChange={handleImage} />

            {preview && (
              <img src={preview} className="preview-img" alt="preview" />
            )}

            <label>Image Alt *</label>
            <input
              value={form.imageAlt}
              onChange={(e) => updateForm("imageAlt", e.target.value)}
              required
              placeholder="e.g. home lift chennai"
            />

            <label>Author</label>
            <input
              value={form.author}
              onChange={(e) => updateForm("author", e.target.value)}
            />

            <label>Reading Time (min)</label>
            <input
              type="number"
              value={form.readingTime}
              onChange={(e) => updateForm("readingTime", e.target.value)}
            />
          </div>
        </div>

        <div className="seo-card">
          <h3>🚀 Advanced SEO Settings</h3>

          <div className="seo-grid">
            <div>
              <label>Meta Title (60)</label>
              <input
                value={form.seo.metaTitle}
                onChange={(e) => updateSEO("metaTitle", e.target.value)}
                maxLength={60}
                required
              />
              <span className="count">{form.seo.metaTitle.length}/60</span>
            </div>

            <div>
              <label>Focus Keyword</label>
              <input
                value={form.seo.focusKeyword}
                onChange={(e) => updateSEO("focusKeyword", e.target.value)}
                required
                placeholder="home lift chennai"
              />
            </div>

            <div className="full">
              <label>Meta Description (160)</label>
              <textarea
                value={form.seo.metaDescription}
                onChange={(e) => updateSEO("metaDescription", e.target.value)}
                maxLength={160}
                rows={2}
                required
              />
              <span className="count">{form.seo.metaDescription.length}/160</span>
            </div>

            <div>
              <label>Canonical URL</label>
              <input
                value={form.seo.canonicalUrl}
                onChange={(e) => updateSEO("canonicalUrl", e.target.value)}
                placeholder="https://shineelevators.in/blog/slug"
              />
            </div>

            <div>
              <label>Keywords (comma)</label>
              <input
                value={form.seo.keywords}
                onChange={(e) => updateSEO("keywords", e.target.value)}
              />
            </div>

            <div>
              <label>OG Title</label>
              <input
                value={form.seo.ogTitle}
                onChange={(e) => updateSEO("ogTitle", e.target.value)}
              />
            </div>

            <div>
              <label>OG Description</label>
              <input
                value={form.seo.ogDescription}
                onChange={(e) => updateSEO("ogDescription", e.target.value)}
              />
            </div>

            <div>
              <label>OG Image</label>
              <input
                value={form.seo.ogImage}
                onChange={(e) => updateSEO("ogImage", e.target.value)}
              />
            </div>

            <div>
              <label>Robots</label>
              <select
                value={form.seo.robots}
                onChange={(e) => updateSEO("robots", e.target.value)}
              >
                <option>index, follow</option>
                <option>noindex, follow</option>
                <option>index, nofollow</option>
              </select>
            </div>
          </div>

          <div className="seo-preview">
            <p>Google Preview:</p>
            <div className="g-preview">
              <span className="g-title">
                {form.seo.metaTitle || form.title || "Your Title"}
              </span>
              <span className="g-url">
                {form.seo.canonicalUrl || `https://shineelevators.in/blog/${form.slug}`}
              </span>
              <span className="g-desc">
                {form.seo.metaDescription || form.excerpt || "Description..."}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? "Please Wait..." : editId ? "Update Blog" : "Publish Blog"}
          </button>

          {editId && (
            <button type="button" onClick={resetForm} className="submit-btn cancel">
              Cancel Editing
            </button>
          )}
        </div>
      </form>

      <div className="blogs-table">
        <h3>All Blogs ({blogs.length})</h3>

        <input
          type="search"
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="table-search"
        />

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>SEO</th>
                  <th>Views</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBlogs.length ? (
                  filteredBlogs.map((b) => (
                    <tr key={b._id}>
                      <td>
                        <img
                          src={getImageUrl(b.image)}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </td>

                      <td>
                        {b.title}
                        <br />
                        <small>/{b.slug}</small>
                      </td>

                      <td>
                        <span className="badge">{b.category}</span>
                      </td>

                      <td>{b.status}</td>

                      <td>
                        <span className="seo-score">
                          {(b.seo?.metaTitle || "").length >= 30
                            ? "🟢 Good"
                            : "🟡 Improve"}
                        </span>
                      </td>

                      <td>{b.views || 0}</td>

                      <td>
                        <div className="row-btns">
                          <button
                            type="button"
                            className="edit-action-btn"
                            onClick={() => handleEdit(b)}
                          >
                            Edit
                          </button>

                          <a
  href={`/blog/${b.slug}`}
  target="_blank"
  rel="noreferrer"
  className="blog-view-link"
>
  View
</a>

                          <button
                            type="button"
                            className="del"
                            onClick={() => handleDelete(b._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">No blogs. Click Seed 3 Demo Blogs.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
