import { Typography, Rating, Link } from "@mui/material";
import confetti from "canvas-confetti";
export const Footer = () => (
  
    <footer className="footer">
        <Typography 
            variant="body2"
            sx={{ color: "#ffffff" }}>
            © 2026 3050 WID-Projekt, FHNW
        </Typography>

        <Rating 
            name="footer-rating" 
            defaultValue={4}
            onChange={(event, neuerWert) => {
        if (neuerWert === 5) {
            confetti();
        }
    }}/>

        <Typography 
            variant="body2"
            sx={{ color: "#ffffff" }}>
          <Link
          href="https://www.linkedin.com/in/carmen-schwammberger-20179323a/"
          target="_blank"
          underline="always"
          sx={{ color: "#ffffff" , textDecorationColor: "#ffffff" }}>Carmen Schwammberger</Link>, 
          <Link
          href="https://www.linkedin.com/in/claudia-walti-81b110368/"
          target="_blank"
          underline="always"
          sx={{ color: "#ffffff" , textDecorationColor: "#ffffff" }}>Claudia Walti</Link>
        </Typography>
    </footer>

);