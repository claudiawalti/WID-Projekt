import pandas as pd
from pathlib import Path
import math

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

#Filteroptionen im Backend definieren

#Standorte und Wetterbedingungen
standorte = sorted(daten_gueltig["location_name"].dropna().unique().tolist())
wetterListe = sorted(daten_gueltig["weather_condition"].dropna().unique().tolist())

#Temperatur
tempMin = math.floor(daten_gueltig["temperature"].min())
tempMax = math.ceil(daten_gueltig["temperature"].max())

#Datum
datumMin = daten_gueltig["timestamp"].min().strftime("%Y-%m-%d")
datumMax = daten_gueltig["timestamp"].max().strftime("%Y-%m-%d")

# Uhrzeit
zeitMin = 0
zeitMax = 23

# Altersgruppe
altersgruppen = [
    {"value": "alle", "label": "Alle"},
    {"value": "adult", "label": "Erwachsene"},
    {"value": "child", "label": "Kinder"}
]

# Laufrichtung
richtungen = [
    {"value": "beide", "label": "Beide"},
    {"value": "ltr", "label": "Links → Rechts"},
    {"value": "rtl", "label": "Rechts → Links"}
]