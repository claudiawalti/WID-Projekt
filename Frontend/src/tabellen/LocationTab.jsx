import { VegaLite } from "react-vega";
import locationSpec from "../diagramme/location_spec.json";

function LocationTab({ data }) {
    const measuredData = data.filter((entry) =>
        entry.pedestrians_count !== null &&
        entry.collection_type === "measured"
    );

    return(
        <VegaLite spec={locationSpec} data={{ locations: measuredData }} />
    );
}

export default LocationTab;