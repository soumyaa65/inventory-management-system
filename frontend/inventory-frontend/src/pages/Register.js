import { useState } from "react";
import API from "../services/api";
import { TextField, Button, Paper } from "@mui/material";

function Register() {

  const [user, setUser] = useState({
    username:"",
    email:"",
    password:""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const registerUser = () => {

    API.post("/auth/register", user)
      .then(() => {
        alert("User registered successfully");
        window.location.href = "/login";
      })
      .catch(err => console.log(err));
  };

  return (
    <Paper style={{ padding: "30px", width: "300px", margin: "100px auto" }}>

      <h2>Register</h2>

      <TextField
        label="Username"
        name="username"
        fullWidth
        margin="normal"
        onChange={handleChange}
      />

      <TextField
        label="Email"
        name="email"
        fullWidth
        margin="normal"
        onChange={handleChange}
      />

      <TextField
        label="Password"
        type="password"
        name="password"
        fullWidth
        margin="normal"
        onChange={handleChange}
      />

      <Button
        variant="contained"
        fullWidth
        onClick={registerUser}
      >
        Register
      </Button>

    </Paper>
  );
}

export default Register;