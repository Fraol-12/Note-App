import { useState } from "react";
import axios from "axios";

function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword ] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const res = await axios.post("https://note-app-g2wf.onrender.com/api/auth/register", {email, password });
            localStorage.setItem("token", res.data.token);
            alert("Register Log in successful!");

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
                <button type="submit">Register</button>
                {error && <p style={{ color: "Red" }}>{error}</p>}
        </form>
    );
}

export default Register;