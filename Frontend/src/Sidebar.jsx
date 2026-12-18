import {   Drawer,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  ToggleButton,
  ToggleButtonGroup,
  Slider,
  Button
 } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";

export const sidebarWidth = 300;

export const Sidebar = (
  { sidebarOpen,
    explore,
    standorte,
    standortGewaehlt,
    handleChange,
    datumVon,
    setDatumVon,
    datumBis,
    setDatumBis,
    zeitVon,
    setZeitVon,
    zeitBis,
    setZeitBis,
    wetterGewaehlt,
    handleWetterChange,
    wetterListe,
    alter,
    handleAlterChange,
    richtung,
    handleRichtungChange,
    temperatur,
    handleTemperaturChange,
    tempMin,
    tempMax,
    handleResetButton
  }) => (
  <Drawer 
    variant="persistent"
    anchor="left" 
    open={sidebarOpen} 
    sx = {{"& .MuiDrawer-paper": { width: sidebarWidth, boxSizing: "border-box", padding: 3, backgroundColor: "#f7dde8", color: "#392b34" }}}
    >
      {explore ? (
        <div>
          <Typography variant= "h6" sx={{ color: "#945d78" }} >Filterkriterien</Typography>
            <div className="filter"> 
              <FormControl fullWidth>
                <InputLabel id="standort-label">Standort</InputLabel>
                  <Select
                    labelId="standort-label"
                    label="Standort"
                    multiple
                    value={standortGewaehlt}
                    onChange={handleChange}
                    renderValue={(auswahl) => 
                      auswahl.length === standorte.length ? "Alle Standorte" : `${auswahl.length} Standorte`}
                  >
                  {standorte.map((name) => (
                    <MenuItem key={name} value={name}>
                      <Checkbox checked={standortGewaehlt.includes(name)} />
                      <ListItemText primary={name} />
                    </MenuItem>
                  ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth >
                  <InputLabel id="wetter-label"> Wetter </InputLabel>
                    <Select
                      labelId="wetter-label"
                      label="Wetter"
                      multiple
                      value={wetterGewaehlt}
                      onChange={handleWetterChange}
                      renderValue={(auswahl) => 
                        auswahl.length === wetterListe.length ? "Alle Wetterbedingungen" : `${auswahl.length} ausgewählt`}
                    >
                      {wetterListe.map((name) => (
                        <MenuItem key={name} value={name}>
                          <Checkbox checked={wetterGewaehlt.includes(name)} />
                          <ListItemText primary={name} />
                        </MenuItem>
                       ))}
                     </Select>
                </FormControl>
                <Typography variant="subtitle1" sx={{ color: "#392b34", fontWeight: "medium" }} >Temperatur</Typography>
                <Slider
                  value={temperatur}
                  onChange={handleTemperaturChange}
                  min={tempMin}
                  max={tempMax}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(wert) => `${wert} °C`}
                  sx={{ color: "#945d78" }}
                  />

                 <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <div className="datum">
                   <DatePicker 
                   label="Von (Datum)"
                   format="DD.MM.YYYY"
                   value = {datumVon}
                   onChange = {setDatumVon}
                   maxDate={datumBis}
                   disableFuture

                  />
                   <DatePicker 
                   label="Bis (Datum)"
                   format="DD.MM.YYYY"
                   value = {datumBis}
                   onChange = {setDatumBis}
                  minDate={datumVon}
                  disableFuture
                  />
                </div>
                <div className="zeit">
                  <TimePicker
                    label = "Von (Uhrzeit)"
                    views = {["hours"]}
                    ampm = {false}
                    value = {zeitVon}
                    onChange = {setZeitVon}
                  />

                  <TimePicker
                    label="Bis (Uhrzeit)"
                    views={["hours"]}
                    ampm={false}
                    value={zeitBis}
                    onChange={setZeitBis}
                  />
                </div>

                 </LocalizationProvider>

                 <Typography variant="subtitle1" sx={{ color: "#392b34", fontWeight: "medium" }} >Altersgruppe:</Typography>
                  <ToggleButtonGroup
                    value={alter}
                    exclusive
                    onChange={handleAlterChange}
                    fullWidth
                    size="small"
                  >
                    <ToggleButton value="alle">Alle</ToggleButton>
                    <ToggleButton value="adult">Erwachsene</ToggleButton>
                    <ToggleButton value="child">Kinder</ToggleButton>
                  </ToggleButtonGroup>

                  <Typography variant="subtitle1" sx={{ color: "#392b34", fontWeight: "medium" }} >Richtung:</Typography>
                  <ToggleButtonGroup
                  value={richtung}
                  exclusive
                  onChange={handleRichtungChange}
                  fullWidth
                  size="small"
                  sx={{ "& .MuiToggleButton-root": { textTransform: "none", fontSize: "0.8rem" } }}
                >
                  <ToggleButton value="beide">Beide</ToggleButton>
                  <ToggleButton value="bahnhof">Bahnhof</ToggleButton>
                  <ToggleButton value="see">See</ToggleButton>
                </ToggleButtonGroup>
                <Button 
                  variant="contained"
                  fullWidth 
                  onClick={handleResetButton} 
                  sx={{ backgroundColor: "#945d78", color: "#ffffff", marginTop: 2 }} >
                  Filter zurücksetzen
                </Button>
            </div>    
        </div>
      ): (
        <Typography
          sx={{
          display: "flex",
          alignItems: "center",
          height: "100%",
          textAlign: "center",
          }}>
          Filterkriterien können nur im Explorer-Modus benutzt werden!
        </Typography>
      )}
  </Drawer>
);