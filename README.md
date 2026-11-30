# Einfache Botschaften, einfache Sprache?
## Interaktive Webseite zur Sprachkomplexität im Deutschen Bundestag (2017–2025)


## Aufbau der Seite
- **Überblick** (Startseite): Kurzzusammenfassung, Link zum Blogbeitrag, Erklärung „Was ist Surprisal?“, vier Ergebnis-Boxen, Autoren-Box.
- **Analysen** als Tabs in der oberen Leiste: Fraktion, Geschlecht, Bildung, Alter, Regierung & Opposition. Jede zeigt immer alle Reden (bzw. Personen) im Filter – keine Stichproben. Im Plot lässt sich nach Namen suchen.
- **Top 5**: die Personen (Durchschnitt) oder Reden mit der niedrigsten und höchsten Surprisal im Filter. Ein Klick klappt den Redetext auf.
- **Redetexte**: Klick auf einen Punkt zeigt die Rede im Detail-Panel; bei Personen alle ihre Reden zum Aufklappen.
- Sprache umschaltbar (DE / EN, oben rechts). Direkter Link auf eine Sprache: `?lang=en`.

## Struktur
```
index.html          Seitengerüst (Startseite, Top 5)
css/style.css       Design (responsive)
js/config.js        Blog-URL, Team, Befund-Zeile an/aus  
js/i18n.js          alle Texte in Deutsch und Englisch   
js/charts.js        Chart-Engine (Canvas: Dot-Histogramme, Streudiagramm)
js/app.js           Daten laden, Tabs, Filter, Suche, Detail-Panel, Top 5
js/vendor/d3.min.js D3 v7
assets/logo.svg     Logo und Favicon
assets/team/        Fotos der Autoren
data/speeches.json       Daten: Metadaten + Surprisal
data/texts/<nr>.json     Redetexte, eine Datei je Person
data/speeches.demo.json  synthetische Daten für Pretest
R/export_web_data.R      Export der Daten (Metadaten + Surprisal)
tools/make_demo_data.py  erzeugt die synthetischen Demo-Daten
```

## to-do
1. **Blog-Link:** In `js/config.js` bei `blogUrl` die URLs eintragen (je Sprache), sobald der Blog publiziert wurde. Solange dort `"#"` steht, sind die Blog-Links Platzhalter ohne Ziel.

