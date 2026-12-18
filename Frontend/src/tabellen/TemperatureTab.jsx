import { VegaLite } from "react-vega";
import temperatureSpec from "../diagramme/spec_temperature.json";

function TemperatureTab({ data }) {
    return (
        <VegaLite spec={temperatureSpec} data={{ temperatures: data }} />
    );
}

export default TemperatureTab;