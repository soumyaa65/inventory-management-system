import { AppBar, Toolbar, Typography } from "@mui/material";

function Navbar() {

    const logout = () => {

  localStorage.removeItem("user");

  window.location.href = "/login";
};

  return (
    <AppBar position="static">

      <Toolbar>
        <Typography variant="h6">
          Inventory Management System
        </Typography>
      </Toolbar>

<Button color="inherit" onClick={logout}>
  Logout
</Button>

    </AppBar>

  );
}

export default Navbar;