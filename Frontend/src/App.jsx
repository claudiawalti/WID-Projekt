import "./App.css";
import { Typography } from "@mui/material";
import { useState, useEffect } from "react";
import Switch from "@mui/material/Switch";
import { Header } from "./Header";
import { Sidebar, sidebarWidth } from "./Sidebar";
import { Footer } from "./Footer";
import daten from "../../Datengrundlagen/Teildatensatz.json";
import AnsichtFokus from "./ansichtFokus.jsx";
import AnsichtExplore from "./ansichtExplore.jsx";
import dayjs from "dayjs"


const richtungAnzahl = (e, alter, richtung) => {
  if (alter === "adult") {
    if (richtung === "ltr") {
      return e.adult_ltr_pedestrians_count;
    }
    return e.adult_rtl_pedestrians_count;
  }
  if (alter === "child") {
    if (richtung === "ltr") {
      return e.child_ltr_pedestrians_count;
    }
    return e.child_rtl_pedestrians_count;
  }
  if (richtung === "ltr") {
    return e.ltr_pedestrians_count;
  }
  return e.rtl_pedestrians_count;
};

const anzahl = (e, alter, richtung) => {
  if (alter === "alle" && richtung === "beide") {
    return e.pedestrians_count;
  }

  const links = richtungAnzahl(e, alter, "ltr");
  const rechts = richtungAnzahl(e, alter, "rtl");

  if (richtung === "bahnhof") {
    if (e.ltr_label === "Hauptbahnhof") {
      return links;
    }
    if (e.rtl_label === "Hauptbahnhof") {
      return rechts;
    }
    return null;
  }
  if (richtung === "see") {
    if (e.ltr_label === "Bürkliplatz") {
      return links;
    }
    if (e.rtl_label === "Bürkliplatz") {
      return rechts;
    }
    return null;
  }
  if (links == null || rechts == null) {
    return null;
  }
  return links + rechts;
};




function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [explore, setExplore] = useState(false);

  const [standortGewaehlt, setStandortGewaehlt] = useState([]);
  const [datumVon, setDatumVon] = useState(null);
  const [datumBis, setDatumBis] = useState(null);
  const [zeitVon, setZeitVon ] = useState(dayjs().hour(0));
  const [zeitBis, setZeitBis ] = useState (dayjs().hour(23));
  const [wetterGewaehlt, setWetterGewaehlt] = useState([]);
  const [temperatur, setTemperatur] = useState([0, 1]);
  const [alter, setAlter] = useState("alle");
  const [richtung, setRichtung] = useState("beide");
  const [standorte, setStandorte] = useState([]);
  const [wetterListe, setWetterListe] = useState([]);
  const [tempMin, setTempMin] = useState(0);
  const [tempMax, setTempMax] = useState(1);
  const [filterGeladen, setFilterGeladen] = useState(false);
  const [filterFehler, setFilterFehler] = useState(false);
  const [datumMin, setDatumMin] = useState(null);
  const [datumMax, setDatumMax] = useState(null);
  const [zeitMin, setZeitMin] = useState(0);
  const [zeitMax, setZeitMax] = useState(23);
  const [altersgruppen, setAltersgruppen] = useState([]);
  const [richtungen, setRichtungen] = useState([]);
  
  useEffect(() => {
    fetch("http://localhost:8000/api/filter", {
      headers: {
        Accept: "application/json"
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error ("Filter konnten nicht geladen werden");
        }
        return response.json();
      })
      .then(data => {
        setStandorte(data.standorte);
        setWetterListe(data.wetterListe);
        setTempMin(data.tempMin);
        setTempMax(data.tempMax);
        setStandortGewaehlt(data.standorte);
        setWetterGewaehlt(data.wetterListe);
        setTemperatur([data.tempMin, data.tempMax]);
        setDatumMin(data.datumMin);
        setDatumMax(data.datumMax);
        setZeitMin(data.zeitMin);
        setZeitMax(data.zeitMax);
        setAltersgruppen(data.altersgruppen);
        setRichtungen(data.richtungen);
        setFilterGeladen(true);
      })
      .catch(error => {
        console.error(error);
        setFilterFehler(true);
      });
  }, []);


  const handleChange = (e) => setStandortGewaehlt(e.target.value);
  const handleWetterChange = (e) => setWetterGewaehlt(e.target.value);
  const handleTemperaturChange = (event, neuerWert) => setTemperatur(neuerWert);
  
  const handleAlterChange = (event, neuerWert) => {
    if (neuerWert !== null) setAlter(neuerWert);
  };
  const handleRichtungChange = (event, neuerWert) => {
  if (neuerWert !== null) setRichtung(neuerWert);
  };
  const handleResetButton = () => {
    setStandortGewaehlt(standorte);
    setWetterGewaehlt(wetterListe);
    setTemperatur([tempMin, tempMax]);
    setDatumVon(null);
    setDatumBis(null);
    setZeitVon(dayjs().hour(0));
    setZeitBis(dayjs().hour(23));
    setAlter("alle");
    setRichtung("beide");
  };


  const gefilterteDaten = daten.filter((e) => {
    const zeitpunkt = dayjs(e.timestamp);
    const datum = zeitpunkt.format("YYYY-MM-DD");
    const stunde = zeitpunkt.hour();
    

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
    temperaturPasst
  );
});

const datenMitAnzahl = gefilterteDaten.map((e) => ({
    ...e,
    anzahl: anzahl(e, alter, richtung),
    anzahlLtr: richtungAnzahl(e, alter, "ltr"),
    anzahlRtl: richtungAnzahl(e, alter, "rtl")
  }));  

if (filterFehler) {
  return<p>Filter konnten nicht geladen werden.</p>;
}
if (!filterGeladen) {
  return <p>Filter werden geladen...</p>
}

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
      handleResetButton={handleResetButton}
      datumMin={datumMin}
      datumMax={datumMax}
      zeitMin={zeitMin}
      zeitMax={zeitMax}
      altersgruppen={altersgruppen}
      richtungen={richtungen}
      />

      <div
        className="content"
        style={{
          marginLeft: sidebarOpen ? sidebarWidth : 0,
          width: sidebarOpen ? `calc(100% - ${sidebarWidth}px)` : "100%"
        }}
      >
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="main">
          <div className="switch">
            <Typography 
              variant="body1" 
              component="span" 
              sx={{ color: "#945d78", fontWeight: "bold" }} >
              Fokusfrage
            </Typography>
            <Switch
              checked={explore}
              onChange={(event) => setExplore(event.target.checked)}
              sx={{ "& .MuiSwitch-switchBase.Mui-checked": {
                color: "#945d78"
              },
              " & .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "#d889ab"
              }
            }}
            />
            <Typography 
              variant="body1" 
              component="span" 
              sx={{ color: "#945d78", fontWeight: "bold" }} >
              Explore
            </Typography>
          </div>
          {explore ? (
            <AnsichtExplore 
              key={sidebarOpen ? "offen" : "geschlossen"} 
              data={datenMitAnzahl} 
              richtung={richtung} />
          ) : (
            <AnsichtFokus 
              key={sidebarOpen ? "offen" : "geschlossen"}
              data={daten} />
          )}
        </main>

        <Footer />
      </div> 
    </div>
  );
}

export default App;