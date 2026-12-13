import { VegaLite } from "react-vega";
import temperatureCountSpec from "../diagramme/spec_temperature_count.json";

function TemperatureCountTab({ data }) {
    return (
        <VegaLite spec={temperatureCountSpec} data={{ temperatures: data }} />
    );
}

export default TemperatureCountTab;