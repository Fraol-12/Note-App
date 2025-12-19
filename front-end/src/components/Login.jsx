import { useState } from "react";
import axios from "axios";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword ] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const res = await axios.post("https://note-app-g2wf.onrender.com/api/auth/login",
                
                {email, password });
            localStorage.setItem("token", res.data.token);
            alert("Login successful!");

        } catch (err) {
            setError("Invalid email or password");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
             type="text"
             placeholder="Email"
             value={email}
             onChange={(e) => setEmail(e.target.value)} 
             />

            <input
                type="password"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
                />
                <button type="submit">Login</button>
                {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
    );
}

export default Login;