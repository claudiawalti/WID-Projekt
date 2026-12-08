import { useState } from 'react'
import Switch from "@mui/material/Switch";
import './App.css'
import daten from '../../Datengrundlagen/Teildatensatz.json'
import AnsichtFokus from "./ansichtFokus.jsx";
import AnsichtExplore from "./ansichtExplore.jsx";

function App() {
  const [explore, setExplore] = useState(false)

  return (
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
  )
}

export default App
