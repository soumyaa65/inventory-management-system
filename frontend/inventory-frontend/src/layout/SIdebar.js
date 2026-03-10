import { Drawer, List, ListItem, ListItemText } from "@mui/material";

const drawerWidth = 200;

function Sidebar() {

  const menuItems = [
    { text: "Dashboard" },
    { text: "Products" },
    { text: "Analytics" }
  ];

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box"
        }
      }}
    >
      <List>
        {menuItems.map((item, index) => (
          <ListItem button key={index}>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;