import { useState } from "react";
import TimeTab from "./tabellen/TimeTab";
import LocationTab from "./tabellen/LocationTab";
import DirectionTab from "./tabellen/DirectionTab";

function AnsichtExplore({ data }) {
    const [year, setYear] = useState("all");
    const filteredData = data.filter((entry) =>
        year === "all" ||
        entry.year === Number(year));

    return (
        <div className="AnsichtExplore">
            <h1>Explore</h1>
            <label> Jahr: </label>
            <select
                value={year}
                onChange={(e) => setYear(e.target.value)}>
                <option value="all">Alle Jahre</option>
                <option value="2021">2021</option>
                <option value="2022">2022</option>
                <option value="2023">2023</option>
                <option value="2024">2024</option>
                <option value="2025">2025</option>
            </select>

            <p> Anzahl Datensätze: {filteredData.length} </p>

            <div className="chart-box">
                <h2>Zeitliche Entwicklung</h2>
                <TimeTab data={filteredData} />
                <h2>Standort-Vergleich</h2>
                <LocationTab data={filteredData} />
                <h2>Laufrichtungsvergleich</h2>
                <DirectionTab data={filteredData} />
            </div>

        </div>
    );
}

export default AnsichtExplore;