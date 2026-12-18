import pandas as pd
from pathlib import Path

#Dateipfad
dateipfad = (
    Path(__file__).resolve().parent.parent
    / "Datengrundlagen"
    / "Gesamtdatensatz.csv"
)

#Gesamtdatensatz einlesen
daten = pd.read_csv(dateipfad)

daten["location_name"] = daten["location_name"].str.strip()

daten["timestamp"] = pd.to_datetime(
    daten["timestamp"],
    utc = True
).dt.tz_convert("Europe/Zurich")

daten["year"] = daten["timestamp"].dt.year
daten["month"] = daten["timestamp"].dt.month
daten["day"] = daten["timestamp"].dt.day
daten["hour"] = daten["timestamp"].dt.hour

daten_gueltig = daten[(daten["collection_type"] == "measured") & (daten["unverified"] == False)].copy()

print("Gesamtdatensätze:", len(daten))
print("davon gültig:", len(daten_gueltig))