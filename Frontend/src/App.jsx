import "./App.css";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";
import React from "react";
import {useState } from "react";
import Switch from "@mui/material/Switch";
import daten from '../../Datengrundlagen/Teildatensatz.json'
import AnsichtFokus from "./ansichtFokus.jsx";
import AnsichtExplore from "./ansichtExplore.jsx";

const sidebarWidth = 300

function App() {
const [sidebarOpen, setSidebarOpen] = useState(false);
const [explore, setExplore] = useState(false)

 return (
    <div className="app">
      
      <Sidebar 
        sidebarOpen = {sidebarOpen} 
        onClose={() => setSidebarOpen(false)}/>

      <Footer/>
    <div
      classname = "main"
      style = {{
        marginLeft: sidebarOpen ? sidebarWidth : 0,
        width: sidebarOpen ? 'calc(100% - ${sidebarWidth}px)' : "100%",
      }}
    >
      <Header onMenuClick={() => setSidebarOpen(true)} />
    </div>
    </div>
<div className="App">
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
          <AnsichtExplore data={daten} />
        ) : (
          <AnsichtFokus data={daten} />
        )}
      </main>
    </div>
  );
}


export default App;

