import { useState } from "react";
import {Link, useNavigate} from "react-router-dom";
import axios from "axios"


const API_URL = import.meta.env.VITE_API_URL || "https://job-portal-r3ii.onrender.com"

function Login ({onLogin}){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("")
    const navigate= useNavigate();

    const handleLogin = async (e)=>{
         e.preventDefault();
         setError("")

    if (!email ||!password) return;

    try{
        const res = await axios.post(`${API_URL}/api/auth/login`,
            {
                email,
                password
            },
            {withCredentials: true}
        );
        const user = res.data.user;
        if (onLogin && user){
            onLogin({
                ...user,
                name: user.username || email.split("@")[0],
            });
        }
        navigate("/");
    }
    catch(err){
        setError(err.response?.data?.message || "Login failed")
    }
    };

    return(
        <div className="auth-page">
            <div className="auth-card">

            <h2>Welcome Back</h2>
            <p className="auth-subtitle">Sign in to your JOBIFY account</p>

            <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="abc@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required/>
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" placeholder="Enter password" value ={password} onChange={(e)=> setPassword(e.target.value)} required/>
                </div>
                {error && (
                    <p className="auth-error" style={{color: "#dc2626", marginBottom:"10px"}}>{error}</p>
                )}

                <button type="submit" className="auth-btn">Login</button>

            </form>
            <div className="auth=links">

            <p>Dont have an account? <Link to="/register">Register</Link></p>
            <p>
                <Link to="/">Back to Home</Link>
            </p>
            </div>
            </div>

        </div>
    );
}


export default Login