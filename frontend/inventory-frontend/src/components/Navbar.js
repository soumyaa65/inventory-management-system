import { AppBar, Toolbar, Typography, Switch } from "@mui/material";
import { useState } from "react";

function Navbar() {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <AppBar position="static">

      <Toolbar>

        <Typography variant="h6" style={{ flexGrow: 1 }}>
          Inventory Dashboard
        </Typography>

        Dark Mode
        <Switch
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />

      </Toolbar>

    </AppBar>
  );
}

export default Navbar;