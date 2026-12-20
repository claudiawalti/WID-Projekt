from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datenverarbeitung import (
    daten,
    daten_gueltig, 
    standorte, 
    wetterListe, 
    tempMax, 
    tempMin, 
    datumMax, 
    datumMin,
    zeitMax,
    zeitMin,
    altersgruppen,
    richtungen,
    fokusdaten)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173"],
    allow_methods = ["GET"],
    allow_headers = ["Accept"]
)
#API Endpunkte
@app.get("/api")
def hallo():
    return {"message": "Hallo Claudia"}

@app.get("/api/dateninfo")
def dateninfo():
    return {
        "anzahl": len(daten),
        "davon gueltig": len(daten_gueltig)
    }
    
@app.get("/api/filter")
def get_Filterpotionen():
    return {
        "standorte": standorte,
        "wetterListe": wetterListe,
        "tempMin": tempMin,
        "tempMax": tempMax,
        "datumMin": datumMin,
        "datumMax": datumMax,
        "zeitMin": zeitMin,
        "zeitMax": zeitMax,
        "altersgruppen": altersgruppen,
        "richtungen": richtungen
    }
    
@app.get("/api/fokus")
def get_fokusdaten():
    return fokusdaten()