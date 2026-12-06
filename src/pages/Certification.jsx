import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Certification.css";
import { jsPDF } from "jspdf";

const API = "https://ems-api-rgfn.onrender.com/api/certifications";

const Certification = () => {
  const [certifications, setCertifications] = useState([]);
  const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);
const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
  name: "",
  provider: "",
  receiver: "",
  date: "",
  status: "Pending",
  progress: 0,
});

   const adminUsers = users.filter(
  (user) => user.role === "Admin"
);

const receiverUsers = users.filter(
  (user) => user.role === "Intern"
);

  // Fetch Certifications
  const fetchCertifications = async () => {
    try {
      const res = await axios.get(API);
      setCertifications(res.data);
    } catch (err) {
  console.log("Error:", err.response?.data);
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

  useEffect(() => {
  fetchCertifications();
  fetchUsers();
}, []);

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add Certification
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);

    try {
      await axios.post(API, formData);

      setFormData({
  name: "",
  provider: "",
  receiver: "",
  date: "",
  status: "Pending",
  progress: 0,
});

      fetchCertifications();
    } catch (err) {
  console.log("Error:", err.response?.data);
}
  };

  // Delete Certification
  const handleDownload = (cert) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Certification Details", 20, 20);

  doc.setFontSize(12);
  doc.text(`Certification: ${cert.name}`, 20, 40);
  doc.text(`Provider: ${cert.provider}`, 20, 50);
  doc.text(`Receiver: ${cert.receiver}`, 20, 60);
  doc.text(
    `Date: ${new Date(cert.date).toLocaleDateString()}`,
    20,
    70
  );
  doc.text(`Status: ${cert.status}`, 20, 80);
  doc.text(`Progress: ${cert.progress}%`, 20, 90);

  doc.save(`${cert.name}.pdf`);
};

  const filteredCertifications = certifications.filter((course) =>
  course.name.toLowerCase().includes(search.toLowerCase())
);


  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Certifications</h2>

      <div className="row mb-3">
  <div className="col-md-4">
    <input
      type="text"
      className="form-control"
      placeholder="Search Certification..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>
</div>

      {/* Add Form */}
      <div className="card shadow mb-4">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">

              <div className="col-md-4 mb-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Certification Name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-3">
                <select
  name="provider"
  className="form-select"
  value={formData.provider}
  onChange={handleChange}
  required
>
   <option value="">Select Provider</option>

  {adminUsers.map((user) => (
    <option key={user._id} value={user.name}>
      {user.name}
    </option>
  ))}
</select>
              </div>

              <div className="col-md-3 mb-3">
  <select
    name="receiver"
    className="form-select"
    value={formData.receiver}
    onChange={handleChange}
    required
  >
    <option value="">Select Receiver</option>

    {receiverUsers.map((user) => (
      <option key={user._id} value={user.name}>
        {user.name}
      </option>
    ))}
  </select>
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
                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Completed</option>
                  <option>In Progress</option>
                  <option>Pending</option>
                </select>
              </div>

              <div className="col-md-1 mb-3">
                <input
                  type="number"
                  name="progress"
                  min="0"
                  max="100"
                  className="form-control"
                  value={formData.progress}
                  onChange={handleChange}
                />
              </div>

            </div>

            <button className="btn btn-primary">
              Add Certification
            </button>
          </form>
        </div>
      </div>

      {/* Cards */}
      {/* Cards */}
      <div className="row">
        {filteredCertifications.length > 0 ? (
          filteredCertifications.map((cert) => (
            <div className="col-md-4 mb-4" key={cert._id}>
              <div className="card shadow h-100">
                <div className="card-body">
                  <h5>{cert.name}</h5>

                  <p>
                    <strong>Provider:</strong> {cert.provider}
                  </p>

                  <p>
  <strong>Receiver:</strong> {cert.receiver}
</p>

                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(cert.date).toLocaleDateString()}
                  </p>

                  <span
                    className={`badge ${
                      cert.status === "Completed"
                        ? "bg-success"
                        : cert.status === "In Progress"
                        ? "bg-warning text-dark"
                        : "bg-secondary"
                    }`}
                  >
                    {cert.status}
                  </span>

                  <div className="mt-3">
                    <label>Progress ({cert.progress}%)</label>

                    <div className="progress">
                      <div
                        className={`progress-bar ${
                          cert.progress === 100
                            ? "bg-success"
                            : "bg-primary"
                        }`}
                        style={{ width: `${cert.progress}%` }}
                      >
                        {cert.progress}%
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 d-flex justify-content-between">
                    <button className="btn btn-outline-primary btn-sm">
                      View
                    </button>

              <button
  className="btn btn-outline-success btn-sm"
  onClick={() => handleDownload(cert)}
>
  Download
</button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center">
            <h5 className="text-muted">
              No certifications found.
            </h5>
          </div>
        )}
      </div>
    </div>
  );
};

export default Certification;