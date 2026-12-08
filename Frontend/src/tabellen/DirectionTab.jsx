function DirectionTab( { daten }) {
    console.log("DirectionTab:", daten);

    return (
        <div>
            <p>Laufrichtungen</p>
            <p>Anzahl Datensätze: {daten.length}</p>
        </div>
    );
}

export default DirectionTab;