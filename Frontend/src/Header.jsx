import {Typography, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { blue } from "@mui/material/colors";

export const Header = ({onMenuClick}) => (
  <div className="header">
    <header>
      <div className="container">
      <IconButton 
        className="buttonSidebar"  
        onClick={onMenuClick}
        size = "large"
        sx={{ backgroundColor: "white", color: "black"}}
      >
          <MenuIcon fontSize="large" />
      </IconButton>

      <Typography
        variant="h4"
        sx={{ color: "black", textAlign: "center" , fontWeight: "bold"}}
        
      >
        Zürich Fussgängeranalyse
      </Typography>
      <img
      width= "300"
      src ="https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/corporate_design/ZH_L%C3%B6weFlaggeSchrift.png.zhweb-transform/content-image-large/ZH_L%C3%B6weFlaggeSchrift.1747571635633.png"
      />
    
      </div>
    </header>
    
  </div>
);
