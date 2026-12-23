import { Typography } from "@mui/material";
import TemperatureTab from "./tabellen/TemperatureTab";
import TemperatureCountTab from "./tabellen/TemperatureCountTab";
import { useState, useEffect } from "react";

function AnsichtFokus() {
    const [fokusDaten, setFokusDaten] = useState({
    anzahlMessungen: null,
    temperaturen: [],
    messstunden: []
});

{/*API-Anfrage*/}
    useEffect(() => {
        fetch("http://localhost:8000/api/fokus", {
            headers: {
                Accept: "application/json"
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error ("Daten der Fokusansicht konnten nicht geladen werden");
                }
                return response.json();
            })
            .then(data => {
                setFokusDaten(data);
            })
            .catch(error => {
                console.error(error)
            });
    }, []);

    return (
        <div className="AnsichtFokus">
            <Typography
                variant="h4" 
                component="h1" 
                sx={{ color: "#945d78", fontWeight: "bold", marginBottom: 2 }} >
                Temperatur und Fussgängerfrequenz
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
                Zeitraum: 2021 bis 2025
            </Typography>
            <Typography 
                variant="body2"
                sx={{ color: "#75646e" }} >
                Grundlage: Gesamtdatensatz.csv
            </Typography>
            <Typography 
                variant="body2"
                sx={{ color: "#75646e", marginBottom: 3 }} >
                Anzahl Messungen: {fokusDaten.anzahlMessungen}
            </Typography>

            <div className="focus-grid">
                
{/*Darstellung der Diagramme*/}
                <div className="chart-box">
                    <Typography
                        variant="h6"
                        component="h2" 
                        sx={{ color: "#945d78", marginBottom: 2 }} >
                        Fussgänger pro Stunde und Temperatur
                    </Typography>
                    <TemperatureTab data={fokusDaten.temperaturen} />
                </div>

                <div className="chart-box">
                    <Typography
                        variant="h6" 
                        component="h2" 
                        sx={{ color: "#945d78", marginBottom: 2 }} >
                        Messstunden pro Temperaturklasse
                    </Typography>
                    <TemperatureCountTab data={fokusDaten.messstunden} />
                </div>
            </div>
        </div>
    );
}

export default AnsichtFokus;