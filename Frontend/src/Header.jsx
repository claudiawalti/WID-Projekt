import {Typography, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export const Header = ({onMenuClick}) => (
  <div className="header">
    <header>
      <div className="container">
      <IconButton 
        className="buttonSidebar"  
        onClick={onMenuClick}
        size = "large"
        sx={{ backgroundColor: "#ffffff", color: "#d889ab"}}
      >
          <MenuIcon fontSize="large" />
      </IconButton>

      <Typography
        variant="h4"
        sx={{ color: "#ffffff", textAlign: "center" , fontWeight: "bold", fontSize: "1.8rem" }}
        
      >
        Zürich Fussgängeranalyse
      </Typography>
      <img
      src ="https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/corporate_design/ZH_L%C3%B6weFlaggeSchrift.png.zhweb-transform/content-image-large/ZH_L%C3%B6weFlaggeSchrift.1747571635633.png"
      alt="Logo Kanton Zürich"
      />
    
      </div>
    </header>
    
  </div>
);
