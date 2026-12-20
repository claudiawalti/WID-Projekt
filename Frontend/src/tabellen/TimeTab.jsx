import { VegaLite } from "react-vega";
import timeSpec from "../diagramme/time_spec.json";

function TimeTab({ data }) {
    return (
        <div className="chart-container">
            <VegaLite spec={timeSpec} data={{ timeline: data}} />
        </div>
    );
}
export default TimeTab;