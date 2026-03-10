import { useState } from "react";
import API from "../services/api";
import { TextField, Button, Paper } from "@mui/material";
import { useEffect } from "react";

function Login() {

    useEffect(() => {

  const user = localStorage.getItem("user");

  if(user){
    window.location.href = "/";
  }

}, []);

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = () => {

   API.post("/auth/login", user)
    .then(res => {

      if(res.data){

        // store logged user
        localStorage.setItem("user", JSON.stringify(res.data));

        alert("Login successful");

        window.location.href = "/";
      }
      else{
        alert("Invalid credentials");
      }

    })
    .catch(err => console.log(err));
};
  return (
    <Paper style={{ padding: "30px", width: "300px", margin: "100px auto" }}>

      <h2>Login</h2>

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
        onClick={handleLogin}
      >
        Login
      </Button>

    </Paper>
  );
}

export default Login;