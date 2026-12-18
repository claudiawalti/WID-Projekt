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

console.log(fokusDaten);

    return (
        <div className="fokusAnsicht">
            <h1>Temperature und Fussgängerfrequenz</h1>
            <p>
                Bei welcher Temperatur gehen die meisten Fussgänger
                am Standort Bahnhofstrasse Mitte vom Bahnhof in
                Richtung See?
            </p>
            <p>Zeitraum: 2015 bis 2026</p>
            <p>Grundlage: Teildatensatz.json</p>
            <p>Anzahl Messungen: {fokusDaten.length}</p>

            <div className="tabellen">
                <h2>Fussgänger pro Stunde und Temperatur</h2>
                <TemperatureTab data={fokusDaten} />
            </div>

            <div className="tabellen">
                <h2>Fussgänger pro Temperaturklasse</h2>
                <TemperatureCountTab data={fokusDaten} />
            </div>
        </div>
    );
}

export default AnsichtFokus;