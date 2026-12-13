import { VegaLite } from "react-vega";
import directionSpec from "../diagramme/spec_direction.json";

function DirectionTab({ data }) {
    const measuredData = data.filter((entry) =>
        entry.collection_type === "measured" &&
        entry.ltr_pedestrians_count !== null &&
        entry.rtl_pedestrians_count !== null
    );

    const directionData = []

    for (const entry of measuredData) {
        directionData.push({
            location_name: entry.location_name,
            direction: entry.ltr_label,
            count: entry.ltr_pedestrians_count
        });

        directionData.push({
            location_name: entry.location_name,
            direction: entry.rtl_label,
            count: entry.rtl_pedestrians_count
        });
    }

    return (
        <VegaLite spec={directionSpec} data={{ directions: directionData }} />
    );
}

export default DirectionTab;