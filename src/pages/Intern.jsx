import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Intern.css";

function Intern() {
  const [intern, setIntern] = useState(null);

  useEffect(() => {
    fetchIntern();
  }, []);

  const fetchIntern = async () => {
    try {
      const res = await axios.get("https://ems-api-rgfn.onrender.com/api/intern");
      setIntern(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!intern) {
    return (
      <div className="text-center mt-5">
        <h4>Loading...</h4>
      </div>
    );
  }

  return (
    <div className="container-fluid intern-container">

      {/* Profile */}

      <div className="card shadow border-0 mb-4">
        <div className="card-body d-flex align-items-center">
          <img
            src={intern.profileImage}
            alt="Intern"
            className="profile-img"
          />

          <div className="ms-3">
            <h4>{intern.name}</h4>

            <p className="text-muted mb-1">
              {intern.designation}
            </p>

            <span className="badge bg-success">
              {intern.activeStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Statistics */}

      <div className="row g-3 mb-4">

        <div className="col-md-3">
          <div className="card stat-card bg-primary text-white">
            <div className="card-body">
              <h5>Total Tasks</h5>
              <h2>{intern.totalTasks}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card stat-card bg-success text-white">
            <div className="card-body">
              <h5>Completed</h5>
              <h2>{intern.completedTasks}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card stat-card bg-warning text-dark">
            <div className="card-body">
              <h5>Courses</h5>
              <h2>{intern.courses}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card stat-card bg-info text-white">
            <div className="card-body">
              <h5>Certificates</h5>
              <h2>{intern.certificates}</h2>
            </div>
          </div>
        </div>

      </div>

      {/* Tasks */}

      <div className="card shadow-sm border-0 mb-4">

        <div className="card-header bg-dark text-white">
          Assigned Tasks
        </div>

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-hover">

              <thead>
                <tr>
                  <th>#</th>
                  <th>Task</th>
                  <th>Deadline</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {intern.tasks.map((item, index) => (

                  <tr key={index}>

                    <td>{index + 1}</td>

                    <td>{item.task}</td>

                    <td>{item.deadline}</td>

                    <td>

                      <span
                        className={`badge ${
                          item.status === "Completed"
                            ? "bg-success"
                            : item.status === "In Progress"
                            ? "bg-warning text-dark"
                            : "bg-danger"
                        }`}
                      >
                        {item.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* Course Progress */}

      <div className="row">

        <div className="col-md-6 mb-4">

          <div className="card shadow-sm border-0">

            <div className="card-header bg-primary text-white">
              Course Progress
            </div>

            <div className="card-body">

              <p>React JS</p>

              <div className="progress mb-3">

                <div
                  className="progress-bar"
                  style={{ width: "80%" }}
                >
                  80%
                </div>

              </div>

              <p>Node JS</p>

              <div className="progress">

                <div
                  className="progress-bar bg-success"
                  style={{ width: "65%" }}
                >
                  65%
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Certificates */}

        <div className="col-md-6 mb-4">

          <div className="card shadow-sm border-0">

            <div className="card-header bg-success text-white">
              Certifications
            </div>

            <div className="card-body">

              <ul className="list-group">

                <li className="list-group-item">
                  React Basics Certificate
                </li>

                <li className="list-group-item">
                  JavaScript Fundamentals
                </li>

                <li className="list-group-item">
                  Web Development Essentials
                </li>

              </ul>

            </div>

          </div>

        </div>

      </div>

      {/* Upcoming Exams */}

      <div className="card shadow-sm border-0">

        <div className="card-header bg-warning">
          Upcoming Exams
        </div>

        <div className="card-body">

          <ul className="list-group">

            <li className="list-group-item d-flex justify-content-between">
              React Assessment
              <span>05 July 2026</span>
            </li>

            <li className="list-group-item d-flex justify-content-between">
              Node JS Quiz
              <span>12 July 2026</span>
            </li>

          </ul>

        </div>

      </div>

    </div>
  );
}

export default Intern;