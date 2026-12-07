import React, {useState} from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "../Login.css";

import { useNavigate, Link } from "react-router-dom";



function Login() {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [loading,setLoading]=useState(false);

    const navigate=useNavigate();

    const handleLogin=async (e)=>{
        e.preventDefault();

        if(!email || !password){
            Swal.fire({
                icon:"warning",
                title:"Missing Fields",
                text:"Please fill all fields.",
                confirmButtonColor:"#3085d6"
            });
            return;
        }
        setLoading(true);

        try{
            const response=await axios.post(
                 "https://ems-api-rgfn.onrender.com/api/users/login",
                 {
                    email,
                    password,
                 }
            );
            console.log("Login Response:",response.data);

            localStorage.setItem(
                "token",
                response.data.token,
            );

            localStorage.setItem(
               "user",
               JSON.stringify(response.data.user) 
            );

            await Swal.fire({
                icon:"success",
                title:"Login Successful",
                text:"Welcome back!",
                timer:1500,
                showConfirmButton:false,
            });

            navigate("/");
        }catch(error){
            Swal.fire({
                icon:"error",
                title:"Login Failed",
                text:
                     error.response?.data?.message || 
                     "Something went wrong. Please try again.",
                   confirmButtonColor:"#d33"  
            });
        }finally{
            setLoading(false);
        }
    };
  return (
    <div className="login-container">
        <form className="login-form" onSubmit={handleLogin}>
            <h2>Welcome Back</h2>

            <p className="login-text">
                Please login to your account
            </p>

            <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            />

            <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            />

            <button
            type="submit"
            disabled={loading}
            >
                {loading ? "Logging in..." : "Login"}
            </button>

            <div className="bottom-text">
    <p>
        Don't have an account?{" "}
        <Link to="/register" className="register-link">
            Register
        </Link>
    </p>
</div>
            
        </form>

    </div>
  )
}

export default Login