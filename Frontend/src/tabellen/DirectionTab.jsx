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

    return (
        <VegaLite spec={directionSpec} data={{ directions: data }} />
    );
}

export default DirectionTab;