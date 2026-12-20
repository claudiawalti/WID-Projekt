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

def fokusdaten():
    fokus = daten_gueltig[
        (daten_gueltig["location_id"] == 329)
        & (daten_gueltig["year"] >= 2021)
        & (daten_gueltig["temperature"].notna())
        & (daten_gueltig["rtl_pedestrians_count"].notna())
    ]
    fokus = fokus[
        ["temperature", "rtl_pedestrians_count"]
    ]
    return fokus.to_dict(orient="records")

def exploredaten(
    standorte, wetter, datumVon, datumBis, zeitVon, zeitBis, tempMin, tempMax, alter, richtung):
    df = daten_gueltig.copy()
    if standorte is not None:
        df = df[df["location_name"].isin(standorte)]
    if wetter is not None:
        df = df[df["weather_condition"].isin(wetter)]
    if datumVon is not None:
        df = df[df["timestamp"].dt.strftime("%Y-%m-%d") >= datumVon]
    if datumBis is not None:
        df = df[df["timestamp"].dt.strftime("%Y-%m-%d") <= datumBis]
    stunde = df["timestamp"].dt.hour
    if zeitVon <= zeitBis:
        df = df[stunde.between(zeitVon, zeitBis)]
    else:
        df = df[(stunde >= zeitVon) | (stunde <= zeitBis)]
    if tempMin is not None:
        df = df[df["temperature"] >= tempMin]
    if tempMax is not None:
        df = df[df["temperature"] <= tempMax]
    df=df.copy()
    praefix = "" if alter == "alle" else alter + "_"
    df["anzahlLtr"] = df[praefix + "ltr_pedestrians_count"]
    df["anzahlRtl"] = df[praefix + "rtl_pedestrians_count"]
    
    if richtung == "beide":
        if alter == "alle":
            df["anzahl"] = df["pedestrians_count"]
        else:
            df["anzahl"] = df["anzahlLtr"] + df["anzahlRtl"]
    else:
        ziel = "Hauptbahnhof" if richtung == "bahnhof" else "Bürkliplatz"
        df["anzahl"] = None
        df.loc[df["ltr_label"] == ziel, "anzahl"] = df["anzahlLtr"]
        df.loc[df["rtl_label"] == ziel, "anzahl"] = df["anzahlRtl"]
    df = df[[
        "timestamp", "location_name", "collection_type", "ltr_label", "rtl_label", "anzahl", "anzahlLtr", "anzahlRtl"
    ]].copy()
    
    df["timestamp"] = df["timestamp"].astype(str)
    
    return df.astype(object).where(df.notna(), None).to_dict(orient="records")