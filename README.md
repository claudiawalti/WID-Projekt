# WID-Projekt: Temperatur und Fussgängerfrequenz in Zürich

Projektarbeit im Modul 3050 «Webprogrammierung und interaktive Datenvisualisierung» (FHNW, HS26).

## Inhalt und Fokus


Die Web-Applikation untersucht, wie die Lufttemperatur die Passantenfrequenz an der Bahnhofstrasse in Zürich beeinflusst. 
Grundlage sind die stündlichen Laserscanner-Zählungen der Stadt Zürich an vier Standorten (Open Data Portal der Stadt Zürich).

**Fokusfrage:**
Bei welcher Temperatur gehen die meisten Fussgänger am Standort Bahnhofstrasse Mitte vom Bahnhof in Richtung See?

Das Diagramm zeigt für jede 5-Grad-Temperaturklasse die durchschnittliche Anzahl Fussgänger pro Stunde in dieser Richtung.

**Explore-Modus:**
**Explore-Modus:** Der gesamte Datensatz lässt sich nach Standort, Wetter, Datum, Uhrzeit, Temperatur, Altersgruppe und Richtung filtern.

## Status & Ziele
Es sind keine Änderungen geplant.

## Aufbau

- `Frontend/` – React-App (Vite, MUI)
- `Backend/` – FastAPI-Server, der die Daten filtert
- `Datengrundlagen/` – Datensatz


## Voraussetzungen

- Node.js (inklusive npm)
- Python 3.12

## Server Standorten

Frontend und Backend laufen als zwei getrennte Prozesse. Dafür zwei Terminals öffnen.

### Backend
```bash
cd Backend
python -m pip install fastapi uvicorn pandas
python -m uvicorn main:app --reload
```
Das Backend läuft danach auf http://localhost:8000.

### 2. Frontend (Terminal 2)

```bash
cd Frontend
npm install
npm run dev
```

Die App ist danach unter http://localhost:5173 erreichbar.

## Testen

1. Backend prüfen: http://localhost:8000/api/filter im Browser öffnen. Es erscheint Text mit den Filteroptionen.
2. App öffnen: http://localhost:5173. Zwischen «Fokusfrage» und «Explore» wechseln und Filter verwenden.

## Autorinnen
- Carmen Schwammberger (carmen.schwammberger@students.fhnw.ch), Claudia Walti (claudia.walti@students.fhnw.ch) (FHNW, Modul 3050 WID)
- Datum: 22.12.2026

Datenquelle: Open Data Portal der Stadt Zürich