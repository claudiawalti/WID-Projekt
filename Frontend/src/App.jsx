import "./App.css";
import { useState } from "react";
import Switch from "@mui/material/Switch";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";
import daten from "../../Datengrundlagen/Teildatensatz.json";
import AnsichtFokus from "./ansichtFokus.jsx";
import AnsichtExplore from "./ansichtExplore.jsx";

const sidebarWidth = 300;

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [explore, setExplore] = useState(false);

  return (
    <div className="app">
      <Sidebar
        sidebarOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div
        className="content"
        style={{
          marginLeft: sidebarOpen ? sidebarWidth : 0,
          transition: "margin-left 0.3s",
        }}
      >
        <Header onMenuClick={() => setSidebarOpen(true)} />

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

      <Footer />
    </div>
  );
}

export default App;