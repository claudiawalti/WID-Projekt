import { Typography } from "@mui/material";
import TimeTab from "./tabellen/TimeTab";
import LocationTab from "./tabellen/LocationTab";
import DirectionTab from "./tabellen/DirectionTab";

function AnsichtExplore({ data, richtung }) {
    
    return (
        <div className="AnsichtExplore">
            <Typography
                variant="h4" 
                component="h1" 
                sx={{
                    color: "#945d78",
                    fontWeight: "bold",
                    marginBottom: 2
                }}>
                    Explore
            </Typography>

{/*Überprüfung auf leere Daten, Darstellung Diagramme*/}            
            {data.length === 0 ? (
                <Typography
                    variant="body1" 
                    sx={{ color: "#75646e" }}>
                    Für die ausgewählten Filterkriterien sind keine Daten vorhanden.
                    Passe die Filter an, um Daten zu sehen
                </Typography>
            ) : (
                <div className="explore-grid">
                    <div className="chart-box chart-wide">
                        <Typography
                            variant="h6" 
                            component="h2" 
                            sx={{ color: "#945d78", marginBottom: 2 }}>
                            Zeitliche Entwicklung
                        </Typography>
                        <TimeTab data={data.timeline} />
                    </div>
                    <div className="chart-box">
                        <Typography 
                            variant="h6" 
                            component="h2" 
                            sx={{ color: "#945d78", marginBottom: 2 }}>
                            Standort-Vergleich
                        </Typography>
                        <LocationTab data={data.locations} />
                    </div>
                    <div className="chart-box">
                        <Typography 
                            variant="h6"
                            component="h2" 
                            sx= {{ color: "#945d78", marginBottom: 2 }}>
                            Laufrichtungsvergleich
                        </Typography>
                        <DirectionTab data={data.directions} richtung={richtung} />
                     </div>
                </div>
            )}
        </div>
    );
}

export default AnsichtExplore;