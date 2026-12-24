import { useState } from "react";
import "./Login.css"
import { Link } from "react-router-dom";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(email, "and", password);
    };

return (
    <div className="login-container">
        <div className="login-card">
                <h1>Welcome Back</h1>
                <p className="login-subtitle">Sign in to PlacePrep</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email address</label>
                        <input type="email" id="email" placeholder="Enter your email" value={email} onChange={(event) => setEmail(event.target.value) } required/>
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" placeholder="Enter your password" value={password} onChange={ (event) => setPassword(event.target.value) } required/>
                    </div>

                    <button type="submit" className="login-button">Sign In</button>
                </form>

                <p className="signup-text">Don't have an account? <Link to="/signup">Create account</Link></p>
        </div>
    </div>
);
};

export default Login;