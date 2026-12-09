import { Drawer,IconButton, List, ListItemButton, ListItemText } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export const Sidebar = ({ sidebarOpen, onClose }) => (
  <div
  className="containerSidebar"
  >
  <Drawer 
    variant="persistent"
    anchor="left" 
    open={sidebarOpen} 
    onClose={onClose}>
     <div style={{ width: 300, padding: 30}}>
      Hier kommt der Inhalt der Sidebar hin
    </div>
    <IconButton 
        aria-label="close drawer" 
        onClick={onClose}>
         <CloseIcon />    
    </IconButton>
  </Drawer>
  </div>
);