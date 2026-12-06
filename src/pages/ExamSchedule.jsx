import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ExamSchedule.css";
import "bootstrap/dist/css/bootstrap.min.css";

const API = "https://ems-api-rgfn.onrender.com/api/exams";

function ExamSchedule() {
  const [exams, setExams] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    examName: "",
    date: "",
    time: "",
    duration: "",
    status: "Upcoming",
  });

  useEffect(() => {
    fetchExams();
  }, []);

  // Get Exams
  const fetchExams = async () => {
    try {
      const res = await axios.get(API);
      setExams(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add / Update Exam
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, formData);
      } else {
        await axios.post(API, formData);
      }

      setFormData({
        examName: "",
        date: "",
        time: "",
        duration: "",
        status: "Upcoming",
      });

      setEditId(null);
      fetchExams();
    } catch (err) {
      console.log(err);
    }
  };

  // Edit
  const handleEdit = (exam) => {
    setEditId(exam._id);

    setFormData({
      examName: exam.examName,
      date: exam.date.split("T")[0],
      time: exam.time,
      duration: exam.duration,
      status: exam.status,
    });
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Delete this exam?")) {
      try {
        await axios.delete(`${API}/${id}`);
        fetchExams();
      } catch (err) {
        console.log(err);
      }
    }
  };

  // Search
  const filteredExams = exams.filter((exam) =>
    exam.examName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container-fluid exam-container">

      {/* Form */}

      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white">
          <h4>{editId ? "Update Exam" : "Add Exam"}</h4>
        </div>

        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-3 mb-3">
                <input
                  type="text"
                  name="examName"
                  className="form-control"
                  placeholder="Exam Name"
                  value={formData.examName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2 mb-3">
                <input
                  type="date"
                  name="date"
                  className="form-control"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2 mb-3">
                <input
                  type="text"
                  name="time"
                  className="form-control"
                  placeholder="10:00 AM"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2 mb-3">
                <input
                  type="text"
                  name="duration"
                  className="form-control"
                  placeholder="60 Min"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2 mb-3">
                <select
                  className="form-select"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Upcoming</option>
                  <option>Scheduled</option>
                  <option>Completed</option>
                </select>
              </div>

              <div className="col-md-1 mb-3">
                <button className="btn btn-success w-100">
                  {editId ? "Update" : "Add"}
                </button>
              </div>

            </div>

          </form>

        </div>
      </div>

      {/* Table */}

      <div className="card shadow-sm border-0">

        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Exam Schedule</h4>

          <input
            type="text"
            className="form-control w-25"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-hover align-middle">

              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Exam Name</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredExams.map((exam, index) => (

                  <tr key={exam._id}>

                    <td>{index + 1}</td>

                    <td>{exam.examName}</td>

                    <td>{new Date(exam.date).toLocaleDateString()}</td>

                    <td>{exam.time}</td>

                    <td>{exam.duration}</td>

                    <td>

                      <span
                        className={`badge ${
                          exam.status === "Completed"
                            ? "bg-success"
                            : exam.status === "Upcoming"
                            ? "bg-warning text-dark"
                            : "bg-info"
                        }`}
                      >
                        {exam.status}
                      </span>

                    </td>

                    <td>

                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() => handleEdit(exam)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(exam._id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ExamSchedule;