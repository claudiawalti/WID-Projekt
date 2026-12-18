from fastapi import FastAPI
from datenverarbeitung import daten, daten_gueltig

app = FastAPI()
@app.get("/api")
def hallo():
    return {"message": "Hallo Claudia"}

@app.get("/api/dateninfo")
def dateninfo():
    return {
        "anzahl": len(daten),
        "davon gueltig": len(daten_gueltig)
    }