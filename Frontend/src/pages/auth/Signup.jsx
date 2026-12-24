import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import './Signup.css';

const Signup = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e){
        e.preventDefault();

        setError("");
        setSuccess("");

        if(password !== confirmPassword){
            setError("Passwords do not match!");
            return;
        }

        if(password.length < 8){
            setError("Password must be at least 8 characters long");
            return;
        }

        try{
            setLoading(true);

            const response = await api.post("/auth/register",{
                name,
                email,
                password
            });

            sessionStorage.setItem("token", response.data.token);

            setSuccess(response.data.message);

            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");
        }
        catch(error){
            setError(error.response?.data?.message || "Registration failed. Please try again.");
        }
        finally{
            setLoading(false);
        }
    }

    return (
        <div className="signup-container">
            <div className="signup-card">
                <h1>Welcome to PlacePrep</h1>
                <p className="signup-subtitle">Create your account</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" value={name} placeholder="Enter your name" onChange={ (e)=>setName(e.target.value) } required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email address</label>
                        <input type="email" id="email" value={email} placeholder="Enter your email" onChange={ (e)=>setEmail(e.target.value) } required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" value={password} placeholder="Enter your password" onChange={ (e)=>setPassword(e.target.value) } required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input type="password" id="confirmPassword" value={confirmPassword} placeholder="Confirm your password" onChange={ (e)=>setConfirmPassword(e.target.value) } required />
                    </div>

                    { error && <p className="error-message">{error}</p> }
                    { success && <p className="success-message">{success}</p> }

                    <button type="submit" className="signup-button" disabled={loading} >{ loading ? "Creating account..." : "Create Account" }</button>
                </form>
                <p className="login-text">Already have an account? <Link to="/login">Sign In</Link></p>
            </div>
        </div>
    );
};

export default Signup;