import { Typography } from "@mui/material";
import { VegaLite } from "react-vega";
import directionSpec from "../diagramme/spec_direction.json";

function DirectionTab({ data, richtung }) {

    if (richtung !== "beide") {
        return(
            <Typography 
                variant="body2" 
                sx={{ color: "#75646e" }}>
                Wähle beide Laufrichtungen aus, wenn du sie miteinander vergleichen möchtest.
            </Typography>
        );
    }

    const measuredData = data.filter((entry) =>
        entry.collection_type === "measured" &&
        entry.anzahlLtr !== null &&
        entry.anzahlRtl !== null
    );

    const directionData = []

    for (const entry of measuredData) {
        directionData.push({
            location_name: entry.location_name,
            direction: entry.ltr_label,
            count: entry.anzahlLtr
        });

        directionData.push({
            location_name: entry.location_name,
            direction: entry.rtl_label,
            count: entry.anzahlRtl
        });
    }


    return (
        <VegaLite spec={directionSpec} data={{ directions: directionData }} />
    );
}

export default DirectionTab;