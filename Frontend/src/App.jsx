import "./App.css";
import { useState } from "react";
import Switch from "@mui/material/Switch";
import { Header } from "./Header";
import { Sidebar, sidebarWidth } from "./Sidebar";
import { Footer } from "./Footer";
import daten from "../../Datengrundlagen/Teildatensatz.json";
import AnsichtFokus from "./ansichtFokus.jsx";
import AnsichtExplore from "./ansichtExplore.jsx";
import dayjs from "dayjs"


const standorte = [...new Set(daten.map((e) => e.location_name.trim()))];
const wetterListe = [...new Set(daten.map((e) => e.weather_condition))];

const temperaturen = daten.map((e) => e.temperature).filter((wert) => wert !== null);
const tempMin = Math.floor(Math.min(...temperaturen));
const tempMax = Math.ceil(Math.max(...temperaturen));

const anzahl = (e, alter, richtung) => {
  let erwachsene = e.adult_ltr_pedestrians_count + e.adult_rtl_pedestrians_count;
  let kinder = e.child_ltr_pedestrians_count + e.child_rtl_pedestrians_count;

  if (richtung === "ltr") {
    erwachsene = e.adult_ltr_pedestrians_count;
    kinder = e.child_ltr_pedestrians_count;
  }
  if (richtung === "rtl") {
    erwachsene = e.adult_rtl_pedestrians_count;
    kinder = e.child_rtl_pedestrians_count;
  }

  if (alter === "adult") return erwachsene;
  if (alter === "child") return kinder;
  return erwachsene + kinder;
};

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [explore, setExplore] = useState(false);

  const [standortGewaehlt, setStandortGewaehlt] = useState(standorte);
  const [datumVon, setDatumVon] = useState(null);
  const [datumBis, setDatumBis] = useState(null);
  const [zeitVon, setZeitVon ] = useState(dayjs().hour(0));
  const [zeitBis, setZeitBis ] = useState (dayjs().hour(23));
  const [wetterGewaehlt, setWetterGewaehlt] = useState(wetterListe);
  const [temperatur, setTemperatur] = useState([tempMin, tempMax]);
  const [alter, setAlter] = useState("alle");
  const [richtung, setRichtung] = useState("beide");
  


  const handleChange = (e) => setStandortGewaehlt(e.target.value);
  const handleWetterChange = (e) => setWetterGewaehlt(e.target.value);
  const handleTemperaturChange = (event, neuerWert) => setTemperatur(neuerWert);
  
  const handleAlterChange = (event, neuerWert) => {
    if (neuerWert !== null) setAlter(neuerWert);
  }
  const handleRichtungChange = (event, neuerWert) => {
  if (neuerWert !== null) setRichtung(neuerWert);
};

  const gefilterteDaten = daten.filter((e) => {
    const datum = e.timestamp.slice(0, 10);

    const stunde = new Date(e.timestamp.replace(" ", "T")).getHours();

    const von = zeitVon ? zeitVon.hour() : 0;
    const bis = zeitBis ? zeitBis.hour() : 23;

    const imZeitfenster =
      von <= bis
        ? stunde >= von && stunde <= bis
        : stunde >= von || stunde <= bis;

    const temperaturFilterAktiv =
      temperatur[0] !== tempMin ||
      temperatur[1] !== tempMax;

    const temperaturPasst =
      !temperaturFilterAktiv ||
      (
        e.temperature != null &&
        e.temperature >= temperatur[0] &&
        e.temperature <= temperatur[1]
      );
  
  return (
    standortGewaehlt.includes(e.location_name.trim()) &&
    wetterGewaehlt.includes(e.weather_condition) &&
    (!datumVon || datum >= datumVon.format("YYYY-MM-DD")) &&
    (!datumBis || datum <= datumBis.format("YYYY-MM-DD")) &&
    imZeitfenster &&
    e.temperature >= temperatur[0] &&
    e.temperature <= temperatur[1]
  );
});

 const datenMitAnzahl = gefilterteDaten.map((e) => ({
    ...e,
    anzahl: anzahl(e, alter, richtung)
  }));
  

  console.log(gefilterteDaten.length);
  console.log(datenMitAnzahl[0])
  console.log(datenMitAnzahl.reduce((summe, e) => summe + e.anzahl, 0));
 

  return (
    <div className="app">
      <Sidebar 
      sidebarOpen = {sidebarOpen} 
      explore ={explore}
      standorte = {standorte}
      standortGewaehlt = {standortGewaehlt}
      handleChange = {handleChange}
      datumVon = {datumVon}
      setDatumVon = {setDatumVon}
      datumBis = {datumBis}
      setDatumBis = {setDatumBis}
      zeitVon = {zeitVon}
      setZeitVon = {setZeitVon}
      zeitBis = {zeitBis}
      setZeitBis = {setZeitBis}
      wetterGewaehlt = {wetterGewaehlt}
      setWetterGewaehlt = {setWetterGewaehlt}
      handleWetterChange = {handleWetterChange}
      wetterListe = {wetterListe}
      alter = {alter}
      handleAlterChange = {handleAlterChange}
      richtung = {richtung}
      handleRichtungChange = {handleRichtungChange}
      tempMin = {tempMin}
      tempMax = {tempMax}
      temperatur={temperatur}
      handleTemperaturChange={handleTemperaturChange}
      />

      <div
        className="content"
        style={{
          marginLeft: sidebarOpen ? sidebarWidth : 0,
          transition: "margin-left 0.3s",
        }}
      >
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="main">
          <div className="switch">
            <span>Fokusfrage</span>
            <Switch
              checked={explore}
              onChange={(event) => setExplore(event.target.checked)}
            />
            <span>Explore</span>
          </div>

          {explore ? (
            <AnsichtExplore data={datenMitAnzahl} />
          ) : (
            <AnsichtFokus data={daten} />
          )}
        </main>

        <Footer />
      </div> 
    </div>
  );
}

export default App;