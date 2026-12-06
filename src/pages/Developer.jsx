import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Developer.css";
import "bootstrap/dist/css/bootstrap.min.css";

function Developer() {
  const [developer, setDeveloper] = useState({
    name: "",
    role: "",
    email: "",
    experience: "",
    image: "",
    skills: [],
    stats: {},
    projects: [],
  });

  useEffect(() => {
    fetchDeveloper();
  }, []);

  const fetchDeveloper = async () => {
    try {
      const res = await axios.get("https://ems-api-rgfn.onrender.com/api/developer");
      setDeveloper(res.data);
    } catch (error) {
      console.log("Error fetching developer:", error);
    }
  };

  return (
    <div className="container py-4 developer-page">

      {/* Profile Section */}
      <div className="row">

        <div className="col-lg-4 mb-4">
          <div className="card shadow border-0 developer-card">
            <div className="card-body text-center">

              <img
                src={developer.image}
                alt="Developer"
                className="developer-img"
              />

              <h3 className="mt-3">{developer.name}</h3>

              <p className="text-muted">{developer.role}</p>

              <button className="btn btn-primary">
                View Profile
              </button>

            </div>
          </div>
        </div>

        {/* Information */}

        <div className="col-lg-8">

          <div className="card shadow border-0 mb-4">
            <div className="card-header bg-primary text-white">
              <h5>Developer Information</h5>
            </div>

            <div className="card-body">
              <div className="row">

                <div className="col-md-6 mb-3">
                  <strong>Name :</strong> {developer.name}
                </div>

                <div className="col-md-6 mb-3">
                  <strong>Role :</strong> {developer.role}
                </div>

                <div className="col-md-6 mb-3">
                  <strong>Email :</strong> {developer.email}
                </div>

                <div className="col-md-6 mb-3">
                  <strong>Experience :</strong> {developer.experience}
                </div>

              </div>
            </div>
          </div>

          {/* Skills */}

          <div className="card shadow border-0">

            <div className="card-header bg-success text-white">
              <h5>Technical Skills</h5>
            </div>

            <div className="card-body">

              {developer.skills.map((skill, index) => (

                <div key={index}>

                  <p>{skill.name}</p>

                  <div className="progress mb-3">

                    <div
                      className="progress-bar"
                      style={{ width: `${skill.percentage}%` }}
                    >
                      {skill.percentage}%
                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

      {/* Statistics */}

      <div className="row mt-4">

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm stat-card">
            <div className="card-body text-center">
              <h2>{developer.stats.completedProjects}</h2>
              <p>Projects Completed</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm stat-card">
            <div className="card-body text-center">
              <h2>{developer.stats.activeProjects}</h2>
              <p>Active Projects</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm stat-card">
            <div className="card-body text-center">
              <h2>{developer.stats.totalTasks}</h2>
              <p>Total Tasks</p>
            </div>
          </div>
        </div>

      </div>

      {/* Projects */}

      <div className="card shadow border-0">

        <div className="card-header bg-dark text-white">
          <h5>Recent Projects</h5>
        </div>

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead className="table-primary">
                <tr>
                  <th>#</th>
                  <th>Project Name</th>
                  <th>Technology</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {developer.projects.map((project, index) => (

                  <tr key={index}>

                    <td>{index + 1}</td>

                    <td>{project.name}</td>

                    <td>{project.technology}</td>

                    <td>

                      <span
                        className={`badge ${
                          project.status === "Completed"
                            ? "bg-success"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {project.status}
                      </span>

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

export default Developer;