import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";



  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000"

  
function Register(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e)=>{
        e.preventDefault();
        console.log("register date:", {name,email,password})

        try{
            await axios.post(`${API_URL}/api/auth/register`,
                {
                username: name,
                email,
                password,
            },
            {withCredentials: true}
        )
        navigate("/Login");
        }
        catch(err){
            console.log(err.response?.data?.message ||"registration failed")
        }
    };
    
    return(
        <div className="auth-page">
            <div className="auth-card">
            <h2>Welcome Back</h2>
            <p className="auth-subtitle">Sign in to your JOBIFY account</p>

            <form onSubmit={handleRegister}>
                <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="Enter Name" value={name} onChange={(e)=>setName(e.target.value)} required/>
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="abc@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>
                </div>

                <button type="submit" className="auth-btn">Register</button>

            </form>
            <div className="auth-links">

            <p> Already have an account? <Link to="/Login">Login</Link></p>
            <p>
                <Link to="/"> Back to Home</Link>
            </p>
            </div>
            </div>

        </div>
    )
}


export default Register