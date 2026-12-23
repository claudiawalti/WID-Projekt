import "./App.css";
import { Typography } from "@mui/material";
import { useState, useEffect } from "react";
import Switch from "@mui/material/Switch";
import { Header } from "./Header";
import { Sidebar, sidebarWidth } from "./Sidebar";
import { Footer } from "./Footer";
import AnsichtFokus from "./ansichtFokus.jsx";
import AnsichtExplore from "./ansichtExplore.jsx";
import dayjs from "dayjs"

{/*Definition States für Darstellung*/}
function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [explore, setExplore] = useState(false);

{/*Definition States für Filter*/}  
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
  const [datumMin, setDatumMin] = useState(null);
  const [datumMax, setDatumMax] = useState(null);
  const [zeitMin, setZeitMin] = useState(0);
  const [zeitMax, setZeitMax] = useState(23);
  const [altersgruppen, setAltersgruppen] = useState([]);
  const [richtungen, setRichtungen] = useState([]);
  const [exploreDaten, setExploreDaten] = useState({timeline: [], locations: [], directions: []});;
  
  {/*Filtermöglichkeiten abrufen*/}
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
        setZeitVon(dayjs().hour(data.zeitMin));
        setZeitBis(dayjs().hour(data.zeitMax));
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

 {/*Explore-Daten abrufen*/} 
  useEffect(() => {
  if (!explore) return;

  if (standortGewaehlt.length === 0 || wetterGewaehlt.length === 0) {
    setExploreDaten({
        timeline: [],
        locations: [],
        directions: []
    });
    return;
}

{/*Query-Parameter erstellen*/}
  const params = new URLSearchParams();

  standortGewaehlt.forEach(wert => params.append("standorte", wert));
  wetterGewaehlt.forEach(wert => params.append("wetter", wert));

  if (datumVon) {
    params.set("datumVon", datumVon.format("YYYY-MM-DD"));
  }

  if (datumBis) {
    params.set("datumBis", datumBis.format("YYYY-MM-DD"));
  }

  params.set("zeitVon", zeitVon ? zeitVon.hour() : zeitMin);
  params.set("zeitBis", zeitBis ? zeitBis.hour() : zeitMax);
  params.set("tempMin", temperatur[0]);
  params.set("tempMax", temperatur[1]);
  params.set("alter", alter);
  params.set("richtung", richtung);

  fetch(`http://localhost:8000/api/explore?${params}`, {
    headers: {
      Accept: "application/json"
    }
  })
    .then(response => {
      if (!response.ok) {
        throw new Error("Explore-Daten konnten nicht geladen werden");
      }
      return response.json();
    })
    .then(data => setExploreDaten(data))
    .catch(error => console.error(error));

}, [
  explore, standortGewaehlt, wetterGewaehlt,
  datumVon, datumBis, zeitVon, zeitBis,
  temperatur, alter, richtung
]);

{/*Event Handler*/}
  const handleChange = (e) => setStandortGewaehlt(e.target.value);
  const handleWetterChange = (e) => setWetterGewaehlt(e.target.value);
  const handleTemperaturChange = (event, neuerWert) => setTemperatur(neuerWert);
  
  const handleAlterChange = (event, neuerWert) => {
    if (neuerWert !== null) setAlter(neuerWert);
  };
  const handleRichtungChange = (event, neuerWert) => {
  if (neuerWert !== null) setRichtung(neuerWert);
  };

 {/*Reset der Filter*/} 
  const handleResetButton = () => {
    setStandortGewaehlt(standorte);
    setWetterGewaehlt(wetterListe);
    setTemperatur([tempMin, tempMax]);
    setDatumVon(null);
    setDatumBis(null);
    setZeitVon(dayjs().hour(zeitMin));
    setZeitBis(dayjs().hour(zeitMax));
    setAlter("alle");
    setRichtung("beide");
  };

{/*Props an Sidebar übergeben*/}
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

{/*Dynamische Breite*/}
      <div
        className="content"
        style={{
          marginLeft: sidebarOpen ? sidebarWidth : 0,
          width: sidebarOpen ? `calc(100% - ${sidebarWidth}px)` : "100%"
        }}
      >

{/*Header, Footer und Switch-Button*/}        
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
              data={exploreDaten} 
              richtung={richtung} />
          ) : (
            <AnsichtFokus 
              key={sidebarOpen ? "offen" : "geschlossen"} />
          )}
        </main>

        <Footer />
      </div> 
    </div>
  );
}

export default App;