import { useEffect } from "react";
import api from "./api"
import Login from "./components/Login";
import Register from "./components/Register";
function App() {
useEffect(() => {
  api.get("/api/notes") // <- add /api here if you keep baseURL without /api
    .then(res => console.log(res.data))
    .catch(err => console.log(err.response?.status))

}, []);
  return (
    <>
    <h1>Note App</h1>
    <h2>Axios Connected</h2>
    <Login />
    <Register />
    </>
  )
}

export default App
