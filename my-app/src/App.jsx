import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

const api = axios.create({
  baseURL: "http://localhost:5000/api/users",
});

const INITIAL_FORM = {
  name: "",
  email: "",
  age: "",
  role: "student",
};

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "?"
  );
}

function getErrorMessage(err, fallback) {
  return err?.response?.data?.message || err?.response?.data?.error || err?.message || fallback;
}

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });

  const fileInputRef = useRef(null);
  const formSectionRef = useRef(null);
  const objectUrlRef = useRef("");

  const clearObjectUrl = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = "";
    }
  };

  useEffect(() => {
    return () => clearObjectUrl();
  }, []);

  // Fetch all students from backend
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/");
      setStudents(Array.isArray(data) ? data : data?.users || []);
    } catch (err) {
      setStatus({
        type: "error",
        message: getErrorMessage(err, "Failed to fetch students"),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    api
      .get("/")
      .then(({ data }) => {
        if (active) {
          setStudents(Array.isArray(data) ? data : data?.users || []);
        }
      })
      .catch((err) => {
        if (active) {
          setStatus({
            type: "error",
            message: getErrorMessage(err, "Failed to fetch students"),
          });
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatus({ type: "error", message: "Please select a valid image file." });
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setStatus({ type: "error", message: "Image size must be 5 MB or less." });
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    clearObjectUrl();
    const localPreview = URL.createObjectURL(file);
    objectUrlRef.current = localPreview;
    setImageFile(file);
    setPreviewUrl(localPreview);
    setStatus({ type: "", message: "" });
  };

  const resetForm = () => {
    clearObjectUrl();
    setForm(INITIAL_FORM);
    setImageFile(null);
    setPreviewUrl("");
    setEditingId(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Add new student or update existing student using FormData + Axios
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const parsedAge = Number(form.age);

    if (!trimmedName || !trimmedEmail || !Number.isInteger(parsedAge) || parsedAge <= 0) {
      setStatus({
        type: "error",
        message: "Please provide a valid name, email, and positive whole-number age.",
      });
      return;
    }

    const payload = new FormData();
    payload.append("name", trimmedName);
    payload.append("email", trimmedEmail);
    payload.append("age", String(parsedAge));
    payload.append("role", form.role || "student");
    if (imageFile) {
      payload.append("image", imageFile);
    }

    try {
      setSubmitting(true);

      if (editingId) {
        const { data } = await api.put(`/${editingId}`, payload);
        const updatedUser = data?.user;
        if (updatedUser) {
          setStudents((prev) =>
            prev.map((item) => ((item._id || item.id) === editingId ? updatedUser : item))
          );
        } else {
          await fetchStudents();
        }
        resetForm();
        setStatus({
          type: "success",
          message: data?.message || "Student updated successfully!",
        });
      } else {
        const { data } = await api.post("/", payload);
        const createdUser = data?.user;
        if (createdUser) {
          setStudents((prev) => [...prev, createdUser]);
        } else {
          await fetchStudents();
        }
        resetForm();
        setStatus({
          type: "success",
          message: data?.message || "Student added successfully!",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: getErrorMessage(
          err,
          editingId ? "Failed to update student" : "Failed to add student"
        ),
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Populate form for editing
  const startEdit = (student) => {
    clearObjectUrl();
    const studentId = student._id || student.id;
    setEditingId(studentId);
    setForm({
      name: student.name || "",
      email: student.email || "",
      age: student.age !== undefined ? String(student.age) : "",
      role: student.role || "student",
    });
    setImageFile(null);
    setPreviewUrl(student.imageUrl || "");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setStatus({ type: "", message: "" });
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Delete student (passes role: "admin" in body as required by checkRole middleware)
  const handleDelete = async (id) => {
    setStatus({ type: "", message: "" });
    setDeletingId(id);

    try {
      const { data } = await api.delete(`/${id}`, {
        data: { role: "admin" },
      });

      setStudents((prev) => prev.filter((student) => (student._id || student.id) !== id));
      if (editingId === id) {
        resetForm();
      }
      setStatus({
        type: "success",
        message: data?.message || "Student deleted successfully!",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message: getErrorMessage(err, "Failed to delete student"),
      });
    } finally {
      setDeletingId(null);
    }
  };

  const filteredStudents = students.filter((student) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      student.name?.toLowerCase().includes(query) ||
      student.email?.toLowerCase().includes(query) ||
      student.role?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="container">
      <header className="page-header">
        <div>
          <h1>Student Management System</h1>
          <p className="subtitle">Add, view, update, and manage student profiles</p>
        </div>
        <div className="count-badge">
          <span>{students.length}</span>
          <small>{students.length === 1 ? "Student" : "Students"}</small>
        </div>
      </header>

      {status.message && (
        <div className={`alert ${status.type === "error" ? "alert-error" : "alert-success"}`}>
          <span>{status.message}</span>
          <button
            type="button"
            className="alert-dismiss"
            onClick={() => setStatus({ type: "", message: "" })}
            aria-label="Close message"
          >
            &times;
          </button>
        </div>
      )}

      <div className="layout-grid">
        {/* Add / Edit Student Form */}
        <section className="form-box" ref={formSectionRef}>
          <div className="section-head">
            <h2>{editingId ? "Edit Student" : "Add New Student"}</h2>
            {editingId && (
              <span className="editing-pill">Editing Mode</span>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter student full name"
                value={form.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter student email"
                value={form.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="age">Age</label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  placeholder="Enter age"
                  value={form.age}
                  onChange={handleInputChange}
                  min="1"
                  step="1"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  name="role"
                  value={form.role}
                  onChange={handleInputChange}
                >
                  <option value="student">student</option>
                  <option value="admin">admin</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="image">
                Profile Image {editingId && "(upload to replace current photo)"}
              </label>
              <input
                ref={fileInputRef}
                id="image"
                name="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </div>

            {previewUrl && (
              <div className="preview-box">
                <img src={previewUrl} alt="Profile preview" className="preview-img" />
                <div className="preview-meta">
                  <span>{imageFile ? imageFile.name : "Current profile image"}</span>
                  {imageFile && (
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => {
                        clearObjectUrl();
                        setImageFile(null);
                        const currentStudent = editingId
                          ? students.find((s) => (s._id || s.id) === editingId)
                          : null;
                        setPreviewUrl(currentStudent?.imageUrl || "");
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                    >
                      Remove selected file
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="form-actions">
              <button type="submit" disabled={submitting}>
                {submitting
                  ? editingId
                    ? "Updating..."
                    : "Adding..."
                  : editingId
                    ? "Update Student"
                    : "Add Student"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={resetForm}
                  disabled={submitting}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Display All Students */}
        <section className="users-box">
          <div className="list-toolbar">
            <h2>All Students</h2>
            <div className="toolbar-actions">
              <input
                type="search"
                className="search-input"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                className="secondary-btn"
                onClick={fetchStudents}
                disabled={loading}
              >
                {loading ? "Loading..." : "Refresh"}
              </button>
            </div>
          </div>

          {loading ? (
            <p className="empty-text">Loading students...</p>
          ) : filteredStudents.length === 0 ? (
            <p className="empty-text">
              {students.length === 0
                ? "No students found. Add a student to get started."
                : "No students match your search."}
            </p>
          ) : (
            <div className="students-list">
              {filteredStudents.map((student) => {
                const studentId = student._id || student.id;
                const isDeleting = deletingId === studentId;
                const isEditingThis = editingId === studentId;

                return (
                  <div
                    className={`user-card ${isEditingThis ? "editing-card" : ""}`}
                    key={studentId}
                  >
                    <div className="student-info">
                      {student.imageUrl ? (
                        <img
                          src={student.imageUrl}
                          alt={student.name}
                          className="student-avatar"
                        />
                      ) : (
                        <div className="student-avatar-fallback">
                          {getInitials(student.name)}
                        </div>
                      )}

                      <div className="student-details">
                        <div className="student-title-row">
                          <h3>{student.name}</h3>
                          <span className={`role-tag role-${student.role || "student"}`}>
                            {student.role || "student"}
                          </span>
                        </div>
                        <p className="student-email">{student.email}</p>
                        <p className="student-age">Age: {student.age}</p>
                      </div>
                    </div>

                    <div className="card-actions">
                      <button
                        type="button"
                        className="edit-btn"
                        onClick={() => startEdit(student)}
                        disabled={isDeleting}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDelete(studentId)}
                        disabled={isDeleting}
                      >
                        {isDeleting ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
