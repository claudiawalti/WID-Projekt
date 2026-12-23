import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

{/* React Anwendung starten */}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
