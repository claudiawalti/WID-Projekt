import { VegaLite } from "react-vega";
import locationSpec from "../diagramme/location_spec.json";

function LocationTab({ data }) {
    return(
        <VegaLite spec={locationSpec} data={{ locations: data }} />
    );
}

export default LocationTab;