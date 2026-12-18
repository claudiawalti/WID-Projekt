import { VegaLite } from "react-vega";
import timeSpec from "../diagramme/time_spec.json";

function TimeTab({ data }) {

    const mesauredData = data.filter((entry) =>
        entry.anzahl !== null &&
        entry.collection_type === "measured");
    return (
        <div className="chart-container">
            <VegaLite spec={timeSpec} data={{ timeline:mesauredData}} />
        </div>
    );
}
export default TimeTab;