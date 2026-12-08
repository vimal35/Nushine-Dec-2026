import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  X,
  Upload,
  Image as ImageIcon,
  MapPin,
  FolderOpen,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ExternalLink,
  Save,
  Building2,
} from "lucide-react";
import "./projectmanager.css";

const API = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const BACKEND_URL = (
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"
).replace(/\/$/, "");

const EMPTY_FORM = {
  title: "",
  description: "",
  location: "",
  image: "",
};

const getImageUrl = (image) => {
  if (!image || typeof image !== "string") return "";
  if (/^(https?:\/\/|blob:|data:)/i.test(image)) return image;
  return `${BACKEND_URL}/${image.replace(/^\/+/, "")}`;
};

export default function ProjectManager() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const fileRef = useRef(null);
  const notifyTimer = useRef(null);

  const notify = (type, text) => {
    setMessage({ type, text });

    window.clearTimeout(notifyTimer.current);
    notifyTimer.current = window.setTimeout(() => {
      setMessage(null);
    }, 4000);
  };

  const fetchProjects = async () => {
    setLoading(true);

    try {
      const response = await fetch(`${API}/projects?limit=100`);

      if (!response.ok) {
        throw new Error("Unable to load projects.");
      }

      const result = await response.json().catch(() => ({}));
      const data = Array.isArray(result.data)
        ? result.data
        : Array.isArray(result.projects)
          ? result.projects
          : Array.isArray(result)
            ? result
            : [];

      setList(data);
    } catch (error) {
      notify("error", error.message || "Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Project Manager | Nushine Elevators";
    fetchProjects();

    return () => {
      window.clearTimeout(notifyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!selectedProject && !showForm) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      if (selectedProject) {
        setSelectedProject(null);
      } else if (showForm) {
        setShowForm(false);
        setEditId(null);
        setForm(EMPTY_FORM);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProject, showForm]);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return list;

    return list.filter((project) =>
      [project.title, project.description, project.location]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [list, search]);

  const updateField = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const openAddForm = () => {
    setEditId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    setSelectedProject(null);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditId(null);
    setForm(EMPTY_FORM);
  };

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      notify("error", "Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      notify("error", "Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setUploading(true);

    const data = new FormData();
    data.append("image", file);

    try {
      const response = await fetch(`${API}/projects/upload`, {
        method: "POST",
        body: data,
      });

      const result = await response.json().catch(() => ({}));
      const uploadedUrl = result.url || result.image;

      if (!response.ok || !uploadedUrl) {
        throw new Error(result.message || "Image upload failed.");
      }

      updateField("image", String(uploadedUrl));
      notify("success", "Project image uploaded successfully.");
    } catch (error) {
      notify("error", error.message || "Unable to upload image.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      image: form.image.trim(),
    };

    if (
      !payload.title ||
      !payload.description ||
      !payload.location ||
      !payload.image
    ) {
      notify("error", "Please complete all required fields.");
      return;
    }

    if (payload.description.length < 20) {
      notify("error", "Please enter a more detailed description.");
      return;
    }

    setSaving(true);

    try {
      const url = editId
        ? `${API}/projects/${editId}`
        : `${API}/projects`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || "Unable to save project.");
      }

      await fetchProjects();
      closeForm();

      notify(
        "success",
        editId
          ? "Project updated successfully."
          : "New project published successfully."
      );
    } catch (error) {
      notify("error", error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (project) => {
    setEditId(project._id);

    setForm({
      title: project.title || "",
      description: project.description || "",
      location: project.location || "",
      image: project.image || "",
    });

    setSelectedProject(null);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingId(project._id);

    try {
      const response = await fetch(
        `${API}/projects/${project._id}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete project.");
      }

      setList((previous) =>
        previous.filter((item) => item._id !== project._id)
      );

      setSelectedProject(null);
      notify("success", "Project deleted successfully.");
    } catch (error) {
      notify("error", error.message || "Delete failed.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="pm-page">
      <div className="pm-shell">
        <header className="pm-header">
          <div className="pm-header-left">
            <div className="pm-brand-icon">
              <Building2 size={23} />
            </div>

            <div>
              <span className="pm-overline">Nushine Elevators / ADMIN</span>
              <h1>Project Manager</h1>
              <p>Manage your elevator installation portfolio.</p>
            </div>
          </div>

          <div className="pm-header-actions">
            <Link
              to="/projects"
              target="_blank"
              rel="noreferrer"
              className="pm-outline-btn"
            >
              <ExternalLink size={16} />
              View Website
            </Link>

            <button
              type="button"
              className="pm-primary-btn"
              onClick={openAddForm}
            >
              <Plus size={18} />
              Add New Project
            </button>
          </div>
        </header>

        {message && (
          <div className={`pm-notice ${message.type}`}>
            {message.type === "success" ? (
              <CheckCircle2 size={19} />
            ) : (
              <AlertCircle size={19} />
            )}

            <span>{message.text}</span>

            <button type="button" onClick={() => setMessage(null)}>
              <X size={17} />
            </button>
          </div>
        )}

        <section className="pm-stats">
          <div className="pm-stat-card">
            <div className="pm-stat-icon blue">
              <FolderOpen size={21} />
            </div>
            <div>
              <span>Total Projects</span>
              <strong>{list.length}</strong>
            </div>
          </div>

          <div className="pm-stat-card">
            <div className="pm-stat-icon green">
              <CheckCircle2 size={21} />
            </div>
            <div>
              <span>Published Projects</span>
              <strong>{list.length}</strong>
            </div>
          </div>

          <div className="pm-stat-card">
            <div className="pm-stat-icon navy">
              <ImageIcon size={21} />
            </div>
            <div>
              <span>Projects With Images</span>
              <strong>{list.filter((item) => item.image).length}</strong>
            </div>
          </div>
        </section>

        {showForm && (
          <section className="pm-editor">
            <div className="pm-editor-head">
              <div>
                <span className="pm-overline">
                  {editId ? "UPDATE PORTFOLIO" : "NEW PORTFOLIO ITEM"}
                </span>

                <h2>{editId ? "Edit Project" : "Create New Project"}</h2>

                <p>
                  Add project information and upload an installation image.
                </p>
              </div>

              <button
                type="button"
                className="pm-close-btn"
                onClick={closeForm}
                aria-label="Close editor"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="pm-editor-grid">
                <div className="pm-fields">
                  <label className="pm-field">
                    <span>
                      Project Title <b>*</b>
                    </span>

                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) =>
                        updateField("title", e.target.value)
                      }
                      placeholder="Ex: Premium Residential Passenger Lift"
                      maxLength={100}
                      required
                    />

                    <small>{form.title.length}/100 characters</small>
                  </label>

                  <label className="pm-field">
                    <span>
                      Project Description <b>*</b>
                    </span>

                    <textarea
                      rows={5}
                      value={form.description}
                      onChange={(e) =>
                        updateField("description", e.target.value)
                      }
                      placeholder="Describe the lift installation, features, design and work completed..."
                      maxLength={500}
                      required
                    />

                    <small>{form.description.length}/500 characters</small>
                  </label>

                  <label className="pm-field">
                    <span>
                      Project Location <b>*</b>
                    </span>

                    <div className="pm-input-icon">
                      <MapPin size={17} />

                      <input
                        type="text"
                        value={form.location}
                        onChange={(e) =>
                          updateField("location", e.target.value)
                        }
                        placeholder="Ex: Chennai, Tamil Nadu"
                        required
                      />
                    </div>
                  </label>

                  <label className="pm-field">
                    <span>Image URL</span>

                    <input
                      type="url"
                      value={form.image}
                      onChange={(e) =>
                        updateField("image", e.target.value)
                      }
                      placeholder="https://example.com/project-image.jpg"
                    />

                    <small>
                      You can paste an image URL or upload a photo below.
                    </small>
                  </label>

                  <div className="pm-upload-area">
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/jpg"
                      onChange={handleUpload}
                      hidden
                    />

                    <button
                      type="button"
                      className="pm-upload-btn"
                      disabled={uploading}
                      onClick={() => fileRef.current?.click()}
                    >
                      {uploading ? (
                        <RefreshCw size={19} className="pm-spin" />
                      ) : (
                        <Upload size={19} />
                      )}

                      {uploading ? "Uploading Image..." : "Upload Image"}
                    </button>

                    <span>JPG, PNG or WEBP · Maximum 5 MB</span>
                  </div>
                </div>

                <aside className="pm-preview-panel">
                  <div className="pm-preview-heading">
                    <span>LIVE PREVIEW</span>
                    <Eye size={17} />
                  </div>

                  <article className="pm-preview-card">
                    <div className="pm-preview-image">
                      {form.image ? (
                        <img
                          src={getImageUrl(form.image)}
                          alt="Project preview"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="pm-image-placeholder">
                          <ImageIcon size={38} />
                          <span>Project image preview</span>
                        </div>
                      )}

                      <span className="pm-preview-tag">PROJECT</span>
                    </div>

                    <div className="pm-preview-content">
                      <h3>{form.title || "Your Project Title"}</h3>

                      <p>
                        {form.description ||
                          "Your project description will appear here once you add the details."}
                      </p>

                      <div>
                        <MapPin size={15} />
                        {form.location || "Project Location"}
                      </div>
                    </div>
                  </article>

                  <div className="pm-preview-tip">
                    <CheckCircle2 size={17} />
                    <span>
                      This is a preview of how your project will appear in
                      your website portfolio.
                    </span>
                  </div>
                </aside>
              </div>

              <div className="pm-form-footer">
                <button
                  type="button"
                  className="pm-cancel-btn"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="pm-primary-btn"
                  disabled={saving || uploading}
                >
                  {saving ? (
                    <RefreshCw size={17} className="pm-spin" />
                  ) : (
                    <Save size={17} />
                  )}

                  {saving
                    ? "Saving..."
                    : editId
                      ? "Update Project"
                      : "Publish Project"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="pm-content">
          <div className="pm-content-head">
            <div>
              <span className="pm-overline">YOUR PORTFOLIO</span>
              <h2>All Projects</h2>
              <p>Manage, edit and publish your installation projects.</p>
            </div>

            <button
              type="button"
              className="pm-refresh-btn"
              onClick={fetchProjects}
              disabled={loading}
            >
              <RefreshCw
                size={16}
                className={loading ? "pm-spin" : ""}
              />
              Refresh
            </button>
          </div>

          <div className="pm-toolbar">
            <div className="pm-search">
              <Search size={18} />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by project title, description or location..."
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <span className="pm-result-count">
              {filteredProjects.length} Projects
            </span>
          </div>

          {loading ? (
            <div className="pm-loading">
              <RefreshCw size={26} className="pm-spin" />
              <span>Loading projects...</span>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="pm-empty">
              <div>
                <FolderOpen size={35} />
              </div>

              <h3>{search ? "No matching projects" : "No projects yet"}</h3>

              <p>
                {search
                  ? "Try another search term."
                  : "Add your first installation project to get started."}
              </p>

              {search ? (
                <button
                  type="button"
                  className="pm-primary-btn"
                  onClick={() => setSearch("")}
                >
                  Clear Search
                </button>
              ) : (
                <button
                  type="button"
                  className="pm-primary-btn"
                  onClick={openAddForm}
                >
                  <Plus size={17} />
                  Add First Project
                </button>
              )}
            </div>
          ) : (
            <div className="pm-project-grid">
              {filteredProjects.map((project, index) => (
                <article className="pm-project-card" key={project._id}>
                  <div className="pm-project-image">
                    <img
                      src={getImageUrl(project.image)}
                      alt={project.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.opacity = "0.2";
                      }}
                    />

                    <span className="pm-project-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <button
                      type="button"
                      className="pm-image-view"
                      onClick={() => setSelectedProject(project)}
                      title="Preview project"
                    >
                      <Eye size={17} />
                    </button>
                  </div>

                  <div className="pm-project-body">
                    <span className="pm-project-label">
                      ELEVATOR INSTALLATION
                    </span>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="pm-project-location">
                      <MapPin size={15} />
                      <span>{project.location}</span>
                    </div>

                    <div className="pm-project-actions">
                      <button
                        type="button"
                        className="pm-edit-action"
                        onClick={() => handleEdit(project)}
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        className="pm-view-action"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Eye size={15} />
                        Preview
                      </button>

                      <button
                        type="button"
                        className="pm-delete-action"
                        disabled={deletingId === project._id}
                        onClick={() => handleDelete(project)}
                      >
                        {deletingId === project._id ? (
                          <RefreshCw size={15} className="pm-spin" />
                        ) : (
                          <Trash2 size={15} />
                        )}
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="pm-footer">
          <span>Nushine Elevators · PROJECT MANAGEMENT</span>
          <span>Portfolio Administration</span>
        </footer>
      </div>

      {selectedProject && (
        <div
          className="pm-modal"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="pm-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="pm-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>

            <div className="pm-modal-image">
              <img
                src={getImageUrl(selectedProject.image)}
                alt={selectedProject.title}
              />
            </div>

            <div className="pm-modal-content">
              <span className="pm-overline">PROJECT DETAILS</span>

              <h2>{selectedProject.title}</h2>

              <div className="pm-modal-location">
                <MapPin size={17} />
                {selectedProject.location}
              </div>

              <p>{selectedProject.description}</p>

              <div className="pm-modal-actions">
                <button
                  type="button"
                  className="pm-primary-btn"
                  onClick={() => handleEdit(selectedProject)}
                >
                  <Pencil size={16} />
                  Edit Project
                </button>

                <button
                  type="button"
                  className="pm-cancel-btn"
                  onClick={() => setSelectedProject(null)}
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}