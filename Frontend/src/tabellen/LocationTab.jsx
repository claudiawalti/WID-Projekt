import { VegaLite } from "react-vega";
import locationSpec from "../diagramme/location_spec.json";

function LocationTab({ data }) {
    const measuredData = data.filter((entry) =>
        entry.anzahl !== null &&
        entry.collection_type === "measured"
    );

    return(
        <VegaLite spec={locationSpec} data={{ locations: measuredData }} />
    );
}

export default LocationTab;