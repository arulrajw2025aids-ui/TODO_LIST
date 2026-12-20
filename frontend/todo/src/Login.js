import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = (process.env.REACT_APP_API_URL || "http://localhost:3500").replace(/\/$/, "");

function Login()
{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) =>
    {
        e.preventDefault();

        try
        {
            const response = await axios.post(
                `${API_URL}/login`,
                {
                    email,
                    password
                }
            );

            alert(response.data.message);

            setEmail("");
            setPassword("");
            navigate("/main/Home"); 
        }
        catch (err)
        {
            alert(
                err.response?.data?.message ||
                "Login Failed"
            );
        }
    };

    return (
          <div className="auth-container">

            <form onSubmit={handleLogin} className="abc">

                <h2>Login</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    required
                />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
        
    );
}

export default Login;