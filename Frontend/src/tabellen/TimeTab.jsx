function TimeTab({ daten }) {
    console.log("TimeTab:", daten);

    return (
        <div>
            <p>Zeitlicher Verlauf</p>
            <p>Anzahl Datensätze: {daten.length}</p>
        </div>
    );
}

export default TimeTab;