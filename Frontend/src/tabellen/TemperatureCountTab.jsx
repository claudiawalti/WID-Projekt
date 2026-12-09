function TemperatureCountTab({ data }) {
    return (
        <div>
            <p>Messstunden nach Temperatur</p>
            <p>Anzahl Datensätze: {data.length}</p>
        </div>
    );
}

export default TemperatureCountTab;