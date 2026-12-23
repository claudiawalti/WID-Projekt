from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from datenverarbeitung import (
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
    fokusdaten,
    exploredaten)

#Fast-API Anwendung erstellen
app = FastAPI()

#CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173"],
    allow_methods = ["GET"],
    allow_headers = ["Accept"]
)
#API Endpunkte
@app.get("/api/filter")
def get_filterpotionen():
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

@app.get("/api/explore")
def get_exploredaten(
    standorte: list[str] | None = Query(default=None),
    wetter: list[str] | None = Query(default=None),
    datumVon: str | None = None,
    datumBis: str | None = None,
    zeitVon: int = 0,
    zeitBis: int = 23,
    tempMin: float | None = None,
    tempMax: float | None = None,
    alter: str = "alle",
    richtung: str = "beide"
):
    return exploredaten(
        standorte, wetter, datumVon, datumBis, zeitVon, zeitBis, tempMin, tempMax, alter, richtung
    )
    