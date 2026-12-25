import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from "firebase/firestore";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";

import { db } from "../firebase";

import "./ClientProjectTracker.css";

const PROJECT_STATUSES = ["Planning", "In Progress", "Review", "Completed"];
const EMPTY_PROJECT = {
  clientName: "",
  projectName: "",
  status: "Planning",
  nextMilestone: "",
  targetDate: ""
};

function ClientProjectTracker() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_PROJECT);

  useEffect(() => {
    let ignore = false;

    async function loadProjects() {
      try {
        const projectQuery = query(
          collection(db, "projects"),
          orderBy("updatedAt", "desc")
        );
        const snapshot = await getDocs(projectQuery);

        if (!ignore) {
          setProjects(snapshot.docs.map((project) => ({
            id: project.id,
            ...project.data()
          })));
          setLoadError("");
        }
      } catch (error) {
        console.error("Project loading error:", error);

        if (!ignore) {
          setLoadError(
            "Unable to load projects. Check Firestore access and make sure the updated rules are published."
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    void loadProjects();

    return () => {
      ignore = true;
    };
  }, []);

  const resetForm = () => {
    setFormData(EMPTY_PROJECT);
    setEditingId(null);
    setShowForm(false);
    setFormError("");
  };

  const openNewProjectForm = () => {
    setFormData(EMPTY_PROJECT);
    setEditingId(null);
    setFormError("");
    setSuccessMessage("");
    setShowForm(true);
  };

  const openEditProjectForm = (project) => {
    setFormData({
      clientName: project.clientName || "",
      projectName: project.projectName || "",
      status: project.status || "Planning",
      nextMilestone: project.nextMilestone || "",
      targetDate: project.targetDate || ""
    });
    setEditingId(project.id);
    setFormError("");
    setSuccessMessage("");
    setShowForm(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
    setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSaving) return;

    const project = {
      clientName: formData.clientName.trim(),
      projectName: formData.projectName.trim(),
      status: formData.status,
      nextMilestone: formData.nextMilestone.trim(),
      targetDate: formData.targetDate
    };

    if (
      project.clientName.length < 1 ||
      project.clientName.length > 150 ||
      project.projectName.length < 1 ||
      project.projectName.length > 150 ||
      !PROJECT_STATUSES.includes(project.status) ||
      project.nextMilestone.length > 240 ||
      (project.targetDate &&
        !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(project.targetDate))
    ) {
      setFormError("Please check the project details and try again.");
      return;
    }

    setIsSaving(true);
    setFormError("");
    setLoadError("");
    setSuccessMessage("");

    try {
      if (editingId) {
        await updateDoc(doc(db, "projects", editingId), {
          ...project,
          updatedAt: serverTimestamp()
        });

        setProjects((previousProjects) =>
          previousProjects.map((item) =>
            item.id === editingId ? { ...item, ...project } : item
          )
        );
        setSuccessMessage("Project updated.");
      } else {
        const projectRef = await addDoc(collection(db, "projects"), {
          ...project,
          updatedAt: serverTimestamp()
        });

        setProjects((previousProjects) => [
          { id: projectRef.id, ...project },
          ...previousProjects
        ]);
        setSuccessMessage("Project added.");
      }

      setShowForm(false);
      setEditingId(null);
      setFormData(EMPTY_PROJECT);
    } catch (error) {
      console.error("Project save error:", error);
      setFormError(
        "Unable to save the project. Check Firestore access and try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (project) => {
    const confirmed = window.confirm(
      `Delete the project "${project.projectName}" for ${project.clientName}? This cannot be undone.`
    );

    if (!confirmed || deletingId !== null) return;

    setDeletingId(project.id);
    setLoadError("");
    setSuccessMessage("");

    try {
      await deleteDoc(doc(db, "projects", project.id));
      setProjects((previousProjects) =>
        previousProjects.filter((item) => item.id !== project.id)
      );
      setSuccessMessage("Project deleted.");

      if (editingId === project.id) {
        resetForm();
      }
    } catch (error) {
      console.error("Project deletion error:", error);
      setLoadError("Unable to delete the project. Check Firestore access and try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="project-tracker-section" aria-labelledby="project-tracker-title">
      <div className="project-tracker-header">
        <div>
          <span className="dashboard-eyebrow">PHASE 4 · PROJECT TRACKING</span>
          <h2 id="project-tracker-title">Client Projects</h2>
          <p>
            Track agreed projects, current status, next milestone and target date.
          </p>
        </div>

        <button
          type="button"
          className="project-add-btn"
          onClick={openNewProjectForm}
          disabled={showForm || isSaving || deletingId !== null}
        >
          <Plus size={17} />
          Add Project
        </button>
      </div>

      {loadError && (
        <p className="project-tracker-message error" role="alert">
          {loadError}
        </p>
      )}

      {successMessage && (
        <p className="project-tracker-message success" role="status">
          {successMessage}
        </p>
      )}

      {showForm && (
        <form className="project-form" onSubmit={handleSubmit}>
          <div className="project-form-heading">
            <h3>{editingId ? "Edit Project" : "Add Client Project"}</h3>
            <button
              type="button"
              className="project-cancel-icon"
              onClick={resetForm}
              aria-label="Close project form"
              disabled={isSaving}
            >
              <X size={19} />
            </button>
          </div>

          <div className="project-form-grid">
            <label className="project-field">
              Client name
              <input
                name="clientName"
                type="text"
                value={formData.clientName}
                onChange={handleChange}
                maxLength={150}
                autoComplete="organization"
                required
              />
            </label>

            <label className="project-field">
              Project name
              <input
                name="projectName"
                type="text"
                value={formData.projectName}
                onChange={handleChange}
                maxLength={150}
                required
              />
            </label>

            <label className="project-field">
              Status
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                {PROJECT_STATUSES.map((status) => (
                  <option value={status} key={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>

            <label className="project-field">
              Target date
              <input
                name="targetDate"
                type="date"
                value={formData.targetDate}
                onChange={handleChange}
              />
            </label>

            <label className="project-field project-field-wide">
              Next milestone
              <input
                name="nextMilestone"
                type="text"
                value={formData.nextMilestone}
                onChange={handleChange}
                maxLength={240}
                placeholder="For example: approve homepage design"
              />
            </label>
          </div>

          {formError && (
            <p className="project-tracker-message error" role="alert">
              {formError}
            </p>
          )}

          <div className="project-form-actions">
            <button
              type="button"
              className="project-secondary-btn"
              onClick={resetForm}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="project-add-btn"
              disabled={isSaving}
            >
              <Save size={16} />
              {isSaving ? "Saving..." : editingId ? "Save Changes" : "Save Project"}
            </button>
          </div>
        </form>
      )}

      {isLoading && (
        <div className="project-empty-state">Loading client projects...</div>
      )}

      {!isLoading && !loadError && projects.length === 0 && (
        <div className="project-empty-state">
          <h3>No client projects yet</h3>
          <p>Add a project after its scope has been agreed with a client.</p>
        </div>
      )}

      {!isLoading && projects.length > 0 && (
        <div className="project-tracker-list">
          {projects.map((project) => {
            const status = PROJECT_STATUSES.includes(project.status)
              ? project.status
              : "Unknown";

            return (
              <article className="tracked-project-card" key={project.id}>
                <div className="tracked-project-heading">
                  <div>
                    <span>{project.clientName}</span>
                    <h3>{project.projectName}</h3>
                  </div>
                  <span
                    className={`tracked-project-status ${status
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                  >
                    {status}
                  </span>
                </div>

                <div className="tracked-project-details">
                  <div>
                    <span>Next milestone</span>
                    <strong>{project.nextMilestone || "Not set"}</strong>
                  </div>
                  <div>
                    <span>Target date</span>
                    <strong>{project.targetDate || "Not set"}</strong>
                  </div>
                </div>

                <div className="tracked-project-actions">
                  <button
                    type="button"
                    className="project-edit-btn"
                    onClick={() => openEditProjectForm(project)}
                    disabled={showForm || deletingId !== null || isSaving}
                  >
                    <Pencil size={15} />
                    Edit
                  </button>
                  <button
                    type="button"
                    className="project-delete-btn"
                    onClick={() => {
                      void handleDelete(project);
                    }}
                    disabled={showForm || deletingId !== null || isSaving}
                    aria-label={`Delete ${project.projectName} for ${project.clientName}`}
                  >
                    <Trash2 size={15} />
                    {deletingId === project.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ClientProjectTracker;
