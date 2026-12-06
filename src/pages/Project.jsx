import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Project.css";

const API = "https://ems-api-rgfn.onrender.com/api/projects";

function Project() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
const [showView, setShowView] = useState(false);
const [selectedProject, setSelectedProject] = useState(null);
const [editId, setEditId] = useState(null);

const [formData, setFormData] = useState({
  name: "",
  description: "",
  technology: "",
  progress: 0,
  status: "Pending",
  deadline: ""
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};


  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
  try {
    const res = await axios.get(API);

    console.log("API Response:", res.data);

    if (Array.isArray(res.data)) {
      setProjects(res.data);
    } else {
      console.error("Unexpected API response:", res.data);
      setProjects([]);
    }
  } catch (error) {
    console.error("Error fetching projects:", error);
    setProjects([]);
  } finally {
    setLoading(false);
  }
};

  const filteredProjects = Array.isArray(projects)
  ? projects.filter((project) =>
      (project.name || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  : [];
  const handleEdit = (project) => {
  setEditId(project._id);

  setFormData({
    name: project.name,
    description: project.description,
    technology: project.technology.join(", "),
    progress: project.progress,
    status: project.status,
    deadline: project.deadline,
  });

  setShowModal(true);
};
const handleDelete = async (id) => {
  if (!window.confirm("Delete this project?")) return;

  try {
    await axios.delete(`${API}/${id}`);
    fetchProjects();
  } catch (err) {
    console.log(err);
  }
};
const handleView = (project) => {
  setSelectedProject(project);
  setShowView(true);
};


  const handleSubmit = async (e) => {
  e.preventDefault();

  const data = {
    ...formData,
    technology: formData.technology
      .split(",")
      .map((item) => item.trim()),
  };

  try {
    if (editId) {
      await axios.put(`${API}/${editId}`, data);
    } else {
      await axios.post(API, data);
    }

    fetchProjects();
    setShowModal(false);

    setFormData({
      name: "",
      description: "",
      technology: "",
      progress: 0,
      status: "Pending",
      deadline: "",
    });

    setEditId(null);
  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
        <h2 className="fw-bold text-primary">My Projects</h2>

        <input
          type="text"
          className="form-control search-box"
          placeholder="Search Projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
  className="btn btn-success"
  onClick={() => {
    setShowModal(true);
    setEditId(null);

    setFormData({
      name: "",
      description: "",
      technology: "",
      progress: 0,
      status: "Pending",
      deadline: "",
    });
  }}
>
  + Add Project
</button>
      </div>

      {loading ? (
        <div className="text-center mt-5">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : (
        <div className="row">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <div className="col-lg-4 col-md-6 mb-4" key={project._id}>
                <div className="card shadow project-card h-100">
                  <div className="card-body">

                    <h4 className="project-title">
                      {project.name}
                    </h4>

                    <p className="text-muted">
                      {project.description}
                    </p>

                    <h6>Technology</h6>

                    <div className="mb-3">
                      {project.technology?.map((tech, index) => (
                        <span
                          key={index}
                          className="badge bg-primary me-2 mb-2"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <h6>Progress</h6>

                    <div className="progress mb-3">
                      <div
                        className={`progress-bar ${
                          project.progress === 100
                            ? "bg-success"
                            : project.progress > 60
                            ? "bg-info"
                            : "bg-warning"
                        }`}
                        style={{ width: `${project.progress}%` }}
                      >
                        {project.progress}%
                      </div>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                      <span
                        className={`badge ${
                          project.status === "Completed"
                            ? "bg-success"
                            : project.status === "Pending"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {project.status}
                      </span>

                      <span className="text-secondary">
                        {project.deadline}
                      </span>
                    </div>

                    <div className="d-flex gap-2">

<button
className="btn btn-primary w-100"
onClick={() => handleView(project)}
>
View
</button>

<button
className="btn btn-warning w-100"
onClick={() => handleEdit(project)}
>
Edit
</button>

<button
className="btn btn-danger w-100"
onClick={() => handleDelete(project._id)}
>
Delete
</button>

</div>

                  </div>
                </div>
              </div>
            ))
          ) : (
            <h5 className="text-center text-danger">
              No Projects Found
            </h5>
          )}
        </div>
      )}
      {showModal && (
<div
className="modal fade show d-block"
tabIndex="-1"
style={{ background: "rgba(0,0,0,.5)" }}
>

<div className="modal-dialog modal-lg">

<div className="modal-content">

<div className="modal-header">

<h5>

{editId ? "Edit Project" : "Add Project"}

</h5>

<button
className="btn-close"
onClick={() => setShowModal(false)}
></button>

</div>

<form onSubmit={handleSubmit}>

<div className="modal-body">

<input
className="form-control mb-3"
name="name"
placeholder="Project Name"
value={formData.name}
onChange={handleChange}
/>

<textarea
className="form-control mb-3"
rows="3"
name="description"
placeholder="Description"
value={formData.description}
onChange={handleChange}
/>

<input
className="form-control mb-3"
name="technology"
placeholder="React, Node, MongoDB"
value={formData.technology}
onChange={handleChange}
/>

<input
type="number"
className="form-control mb-3"
name="progress"
placeholder="Progress"
value={formData.progress}
onChange={handleChange}
/>

<select
className="form-select mb-3"
name="status"
value={formData.status}
onChange={handleChange}
>

<option>Pending</option>

<option>In Progress</option>

<option>Completed</option>

</select>

<input
type="date"
className="form-control"
name="deadline"
value={formData.deadline}
onChange={handleChange}
/>

</div>

<div className="modal-footer">

<button
type="button"
className="btn btn-secondary"
onClick={() => setShowModal(false)}
>
Cancel
</button>

<button
type="submit"
className="btn btn-success"
>
{editId ? "Update" : "Save"}
</button>

</div>

</form>

</div>

</div>

</div>
)}
{showView && selectedProject && (

<div
className="modal fade show d-block"
tabIndex="-1"
style={{ background: "rgba(0,0,0,.5)" }}
>

<div className="modal-dialog">

<div className="modal-content">

<div className="modal-header">

<h5>{selectedProject.name}</h5>

<button
className="btn-close"
onClick={() => setShowView(false)}
></button>

</div>

<div className="modal-body">

<p>
<strong>Description:</strong>
<br />
{selectedProject.description}
</p>

<p>
<strong>Technology:</strong>
<br />
{selectedProject.technology.join(", ")}
</p>

<p>
<strong>Status:</strong>
{selectedProject.status}
</p>

<p>
<strong>Progress:</strong>
{selectedProject.progress}%
</p>

<p>
<strong>Deadline:</strong>
{selectedProject.deadline}
</p>

</div>

</div>

</div>

</div>

)}
    </div>
  );
}

export default Project;