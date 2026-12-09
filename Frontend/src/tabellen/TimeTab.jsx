import { VegaLite } from "react-vega";
import timeSpec from "../diagramme/time_spec.json";

function TimeTab({ data }) {

    const mesauredData = data.filter((entry) =>
        entry.pedestrian_count !== null &&
        entry.collection_type === "measured");
    return (
        <VegaLite spec={timeSpec} data={{ timeline:mesauredData}} />
    );
}
export default TimeTab;