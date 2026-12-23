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

#Standortnamen bereinigen
daten["location_name"] = daten["location_name"].str.strip()

#Datum und Zeitzone umwandeln
daten["timestamp"] = pd.to_datetime(
    daten["timestamp"],
    utc = True
).dt.tz_convert("Europe/Zurich")

daten["year"] = daten["timestamp"].dt.year
daten["hour"] = daten["timestamp"].dt.hour

daten["date"] = daten["timestamp"].dt.strftime("%Y-%m-%d")

daten_gueltig = daten[(daten["collection_type"] == "measured") & (daten["unverified"] == False)].copy()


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
    {"value": "bahnhof", "label": "Bahnhof"},
    {"value": "see", "label": "See"}
]

#Fokusdaten definieren im Backend
def fokusdaten():
    fokus = daten_gueltig[
        (daten_gueltig["location_id"] == 329)
        & (daten_gueltig["year"] >= 2021)
        & (daten_gueltig["temperature"].notna())
        & (daten_gueltig["rtl_pedestrians_count"].notna())
    ].copy()

    fokus["temperaturklasse"] = (
        fokus["temperature"] // 5 * 5
    )

    temperaturen = (
        fokus.groupby("temperaturklasse")["rtl_pedestrians_count"]
        .mean()
        .reset_index()
    )

    messstunden = (
        fokus.groupby("temperaturklasse")["rtl_pedestrians_count"]
        .count()
        .reset_index()
    )

    messstunden = messstunden.rename(columns={
        "rtl_pedestrians_count": "anzahl"
    })

    return {
        "anzahlMessungen": len(fokus),
        "temperaturen": temperaturen.to_dict(orient="records"),
        "messstunden": messstunden.to_dict(orient="records")
    }

#Dynamische Filterung und Aggregation im Explore-Modus
def exploredaten(
    standorte, wetter, datumVon, datumBis, zeitVon, zeitBis, tempMin, tempMax, alter, richtung):
    df = daten_gueltig
    if standorte is not None:
        df = df[df["location_name"].isin(standorte)]
    if wetter is not None:
        df = df[df["weather_condition"].isin(wetter)]
    if datumVon is not None:
        df = df[df["date"] >= datumVon]
    if datumBis is not None:
        df = df[df["date"] <= datumBis]
    stunde = df["hour"]
    if zeitVon <= zeitBis:
        df = df[stunde.between(zeitVon, zeitBis)]
    else:
        df = df[(stunde >= zeitVon) | (stunde <= zeitBis)]
    if tempMin is not None:
        df = df[df["temperature"] >= tempMin]
    if tempMax is not None:
        df = df[df["temperature"] <= tempMax]
    df = df.copy()
    praefix = "" if alter == "alle" else alter + "_"
    df["anzahlLtr"] = df[praefix + "ltr_pedestrians_count"]
    df["anzahlRtl"] = df[praefix + "rtl_pedestrians_count"]
    
    if richtung == "beide":
        if alter == "alle":
            df["anzahl"] = df["pedestrians_count"]
        else:
            df["anzahl"] = df["anzahlLtr"] + df["anzahlRtl"]
    else:
        if richtung == "bahnhof":
            ziel = "Hauptbahnhof"
        elif richtung == "see":
            ziel = "Bürkliplatz"
        df["anzahl"] = None
        df.loc[df["ltr_label"] == ziel, "anzahl"] = df["anzahlLtr"]
        df.loc[df["rtl_label"] == ziel, "anzahl"] = df["anzahlRtl"]
    df["monat"] = df["timestamp"].dt.strftime("%Y-%m-01")

    timeline = (
        df.groupby(["monat", "location_name"])["anzahl"]
        .mean()
        .reset_index()
        .dropna()
    )
    locations = (
        df.groupby("location_name")["anzahl"]
        .mean()
        .reset_index()
        .dropna()
    )
    directions = []

    if richtung == "beide":
        links = (
            df.groupby(["location_name", "ltr_label"])["anzahlLtr"]
            .sum()
            .reset_index()
        )

        rechts = (
            df.groupby(["location_name", "rtl_label"])["anzahlRtl"]
            .sum()
            .reset_index()
        )

        links = links.rename(columns={
            "ltr_label": "direction",
            "anzahlLtr": "count"
        })

        rechts = rechts.rename(columns={
            "rtl_label": "direction",
            "anzahlRtl": "count"
        })

        directions = pd.concat([links, rechts]).to_dict(orient="records")
    return {
        "timeline": timeline.to_dict(orient="records"),
        "locations": locations.to_dict(orient="records"),
        "directions": directions
        }