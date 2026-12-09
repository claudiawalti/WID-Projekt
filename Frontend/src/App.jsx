import "./App.css";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";
import React from "react";
import {useState } from "react";

const sidebarWidth = 300

function App() {
const [sidebarOpen, setSidebarOpen] = useState(false);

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
  );
}


export default App;









