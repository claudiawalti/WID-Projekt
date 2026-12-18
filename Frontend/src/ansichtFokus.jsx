import { Typography } from "@mui/material";
import TemperatureTab from "./tabellen/TemperatureTab";
import TemperatureCountTab from "./tabellen/TemperatureCountTab";

function AnsichtFokus({ data }) {
    const fokusDaten = data.filter((entry) => 
        entry.location_id === 329 &&
        entry.year >= 2015 &&
        entry.temperature !== null &&
        entry.rtl_pedestrians_count !== null &&
        entry.collection_type === "measured" &&
        entry.unverified === false
    );

    return (
        <div className="AnsichtFokus">
            <Typography
                variant="h4" 
                component="h1" 
                sx={{ color: "#945d78", fontWeight: "bold", marginBottom: 2 }} >
                Temperature und Fussgängerfrequenz
            </Typography>
            <Typography 
            variant="body1"
            sx={{ color: "#75646e", marginBottom: 2 }} >
                Bei welcher Temperatur gehen die meisten Fussgänger
                am Standort Bahnhofstrasse Mitte vom Bahnhof in
                Richtung See?
            </Typography>
            <Typography
                variant="body2" 
                sx={{ color: "#75646e" }} >
                Zeitraum: 2015 bis 2026
            </Typography>
            <Typography 
                variant="body2"
                sx={{ color: "#75646e" }} >
                Grundlage: Teildatensatz.json
            </Typography>
            <Typography 
                variant="body2"
                sx={{ color: "#75646e", marginBottom: 3 }} >
                Anzahl Messungen: {fokusDaten.length}
            </Typography>

            <div className="focus-grid">

                <div className="chart-box">
                    <Typography
                        variant="h6"
                        component="h2" 
                        sx={{ color: "#945d78", marginBottom: 2 }} >
                        Fussgänger pro Stunde und Temperatur
                    </Typography>
                    <TemperatureTab data={fokusDaten} />
                </div>

                <div className="chart-box">
                    <Typography
                        variant="h6" 
                        component="h2" 
                        sx={{ color: "#945d78", marginBottom: 2 }} >
                        Fussgänger pro Temperaturklasse
                    </Typography>
                    <TemperatureCountTab data={fokusDaten} />
                </div>
            </div>
        </div>
    );
}

export default AnsichtFokus;