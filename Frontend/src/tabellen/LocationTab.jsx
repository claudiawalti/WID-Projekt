function LocationTab({ daten }) {
    console.log("LocationTab:", daten);

    return (
        <div>
            <p>Standortvergleich</p>
            <p>Anzahl Datensätze: {daten.length}</p>
        </div>
    );
}

export default LocationTab;