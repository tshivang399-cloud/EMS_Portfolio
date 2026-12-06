import React, { useState } from "react";
import axios from "axios";
import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post(
        "https://ems-api-rgfn.onrender.com/api/users",
        formData
      );

      console.log(response.data);

      alert("User Registered Successfully");

      setFormData({
        name: "",
        email: "",
        password: "",
        phone: "",
        gender: "",
      });
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card shadow-lg">
        <div className="row g-0">
          <div className="col-md-5 left-section">
            <h1>Welcome!</h1>
            <p>Please create your account and start your journey with us.</p>
            
          </div>

          <div className="col-md-7">
            <div className="p-4">
              <h2 className="text-center ">Register</h2>
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                    type="text"
                    name="name"
                    className="form-control custom-input"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    />

                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email</label>
                    <input
                    type="email"
                    name="email"
                    className="form-control custom-input"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Password</label>
                    <input
                    type="password"
                    name="password"
                    className="form-control custom-input"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Phone Number</label>
                    <input
                    type="text"
                    name="phone"
                    className="form-control custom-input"
                    placeholder="Enter Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    />
                  </div>
                  <div className="col-md-6 mb-4">
                    <label className="form-label">Gender</label>
                    <select
                    name="gender"
                    className="form-control custom-input"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>


                    </select>
                  </div>
                  <div className="col-12">
                    <button
                    type="submit"
                    className="btn register-btn w-100"
                    disabled={loading}
                    >
                      {loading ? "Registering..." : "Create Account"}
                    </button>
                  </div>

                </div>
              </form>
               
               <p className="text-center mt-3">
                Already have an account?{" "}
                <a href="/" className="login-link">
                  Login
                </a>

               </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;