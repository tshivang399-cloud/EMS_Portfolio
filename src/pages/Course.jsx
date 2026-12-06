import axios from "axios";
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Course.css";

const API = "https://ems-api-rgfn.onrender.com/api/courses";

const Course = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [provider, setProvider] = useState("");
  const [instructor, setInstructor] = useState("");
  const [receiver, setReceiver] = useState("");
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("Not Started");
  const [progress, setProgress] = useState(0);

  const [showModal, setShowModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [editId, setEditId] = useState(null);


  const adminUsers = users.filter(
  (user) => user.role === "Admin"
);

const instructorUsers = users.filter(
  (user) => user.role === "Instructor"
);

const receiverUsers = users.filter(
  (user) => user.role === "Intern"
);

  useEffect(() => {
  fetchCourses();
  fetchUsers();
}, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get(API);
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchUsers = async () => {
  try {
    const response = await axios.get(
      "https://ems-api-rgfn.onrender.com/api/users"
    );

    setUsers(response.data);
  } catch (error) {
    console.error("Error fetching users:", error);
  } finally {
    setLoading(false);
  }
};

  const clearForm = () => {
  setTitle("");
  setProvider("");
  setReceiver("");
  setInstructor("");
  setDuration("");
  setStatus("Not Started");
  setProgress(0);
  setEditId(null);
};


  const addCourse = async () => {
    try {
      await axios.post(API, {
  title,
   provider,
   receiver,
  instructor,
 
  duration,
  status,
  progress,
});

      fetchCourses();
      clearForm();
      setShowModal(false);
    } catch (err) {
      console.log(err);
    }
  };

  const openEditModal = (course) => {
  setEditId(course._id);
  setTitle(course.title);
  setProvider(course.provider);
  setReceiver(course.receiver);
  setInstructor(course.instructor);
  setDuration(course.duration);
  setStatus(course.status);
  setProgress(course.progress);
};

  const updateCourse = async () => {
    try {
      await axios.put(`${API}/${editId}`, {
  title,
  provider,
  receiver,
  instructor,
  duration,
  status,
  progress,
});

      fetchCourses();
      clearForm();
      setShowModal(false);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      fetchCourses();
    } catch (err) {
      console.log(err);
    }
  };

  const openViewModal = (course) => {
    setSelectedCourse(course);
    setViewModal(true);
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    
  <div className="container py-4">
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h2 className="fw-bold">Course Management</h2>
    </div>

    <div className="mb-4">
      <input
        type="text"
        className="form-control"
        placeholder="Search Course..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
    <div className="card shadow mb-4">
  <div className="card-header bg-success text-white">
    <h5 className="mb-0">Add New Course</h5>
  </div>

  <div className="card-body">

    <div className="row">

      <div className="col-md-6 mb-3">
        <input
          className="form-control"
          placeholder="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="col-md-6 mb-3">
  <select
  className="form-select"
  value={provider}
  onChange={(e) => setProvider(e.target.value)}
>
  <option value="">Select Provider</option>

  {adminUsers.map((user) => (
    <option key={user._id} value={user.name}>
      {user.name}
    </option>
  ))}
</select>

</div>

<div className="col-md-6 mb-3">
  <select
    className="form-select"
    value={receiver}
    onChange={(e) => setReceiver(e.target.value)}
  >
    <option value="">Select Receiver</option>

    {receiverUsers.map((user) => (
      <option key={user._id} value={user.name}>
        {user.name}
      </option>
    ))}
  </select>
</div>



      <div className="col-md-6 mb-3">
    <select
  className="form-select"
  value={instructor}
  onChange={(e) => setInstructor(e.target.value)}
>
  <option value="">Select Instructor</option>

  {instructorUsers.map((user) => (
    <option key={user._id} value={user.name}>
      {user.name}
    </option>
  ))}
</select>
      </div>

      <div className="col-md-6 mb-3">
        <input
          className="form-control"
          placeholder="Duration"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />
      </div>

      <div className="col-md-3 mb-3">
        <select
          className="form-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Not Started</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>

      <div className="col-md-3 mb-3">
        <input
          type="number"
          className="form-control"
          placeholder="Progress"
          value={progress}
          onChange={(e) => setProgress(e.target.value)}
        />
      </div>

    </div>

    <button className="btn btn-success" onClick={addCourse}>
      Add Course
    </button>

  </div>
</div>

    <div className="row">
      {filteredCourses.map((course) => (
        <div className="col-md-6 col-lg-4 mb-4" key={course._id}>
          <div className="card shadow-lg border-0 course-card h-100">
            <div className="card-body">

              <h4 className="text-primary">{course.title}</h4>

              <p>
            <strong>Provider:</strong> {course.provider}
              </p>

              <p>
  <strong>Receiver:</strong> {course.receiver}
</p>

              <p>
                <strong>Instructor:</strong> {course.instructor}
              </p>

              <p>
                <strong>Duration:</strong> {course.duration}
              </p>

              <span
                className={`badge ${
                  course.status === "Completed"
                    ? "bg-success"
                    : course.status === "In Progress"
                    ? "bg-primary"
                    : "bg-secondary"
                }`}
              >
                {course.status}
              </span>

              <div className="mt-3">
                <small>Progress ({course.progress}%)</small>

                <div className="progress mt-1">
                  <div
                    className="progress-bar"
                    style={{ width: `${course.progress}%` }}
                  >
                    {course.progress}%
                  </div>
                </div>
              </div>

              <div className="mt-4 d-flex justify-content-between">

                <button
                  className="btn btn-info btn-sm"
                  onClick={() => openViewModal(course)}
                >
                  View
                </button>

                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => openEditModal(course)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteCourse(course._id)}
                >
                  Delete
                </button>

              </div>

            </div>
          </div>
        </div>
      ))}
    </div>


    {/* View Modal */}

    {viewModal && selectedCourse && (
      <div
        className="modal fade show d-block"
        style={{ background: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5>Course Details</h5>

              <button
                className="btn-close"
                onClick={() => setViewModal(false)}
              ></button>
            </div>

            <div className="modal-body">

              <h4>{selectedCourse.title}</h4>

              <p>
          <strong>Provider:</strong> {selectedCourse.provider}
             </p>

             <p>
  <strong>Receiver:</strong> {selectedCourse.receiver}
</p>

              <p>
                <strong>Instructor:</strong>{" "}
                {selectedCourse.instructor}
              </p>

              <p>
                <strong>Duration:</strong>{" "}
                {selectedCourse.duration}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedCourse.status}
              </p>

              <p>
                <strong>Progress:</strong>{" "}
                {selectedCourse.progress}%
              </p>

            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setViewModal(false)}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      </div>
    )}

  </div>

);
};

export default Course;