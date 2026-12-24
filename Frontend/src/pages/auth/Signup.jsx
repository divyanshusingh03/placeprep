import { useState } from "react";
import { Link } from "react-router-dom";
import './Signup.css';

const Signup = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e){
        e.preventDefault();

        if(password !== confirmPassword){
            setError("Passwords do not match!");
            return;
        }

        setError("");

        console.log("Name: ", name, "Email: ", email);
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

                    <button type="submit" className="signup-button">Create Account</button>
                </form>
                <p className="login-text">Already have an account? <Link to="/login">Sign In</Link></p>
            </div>
        </div>
    );
};

export default Signup;