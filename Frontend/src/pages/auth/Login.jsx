import { useState } from "react";
import "./Login.css"
import { Link } from "react-router-dom";
import api from "../../services/api";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e){
        e.preventDefault();

        setError("");
        setSuccess("");

        try{
            setLoading(true);

            const response = await api.post("/auth/login", {
                email,
                password
            });

            sessionStorage.setItem("token", response.data.token);

            setSuccess(response.data.message);

            setEmail("");
            setPassword("");
        }
        catch(error){
            setError(error.response?.data?.message || "Login failed. Please try again.");
        }
        finally{
            setLoading(false);
        }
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

                    { error && <p className="error-message">{error}</p> }
                    { success && <p className="success-message">{success}</p> }

                    <button type="submit" className="login-button" disabled={loading} >{ loading ? "Signing In..." : "Sign In" }</button>
                </form>

                <p className="signup-text">Don't have an account? <Link to="/signup">Create account</Link></p>
        </div>
    </div>
);
};

export default Login;