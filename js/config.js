// ---------------------------------------------------------------------------
// Zentrale Einstellungen
// Alle Texte (Deutsch / Englisch) stehen in js/i18n.js.
// ---------------------------------------------------------------------------
window.SITE = {
  // Daten: echte Daten (R-Export) und synthetischer Fallback
  dataUrl: "data/speeches.json",
  demoUrl: "data/speeches.demo.json",
  // Redetexte: eine Datei je Person (<Nummer>.json), wird erst bei Klick geladen
  textUrl: "data/texts",

  // Link zum Blogbeitrag je Sprache.
  blogUrl: { de: "https://www.politik-wissenschaft.org/2026/12/14/einfache-botschaften-einfache-sprache-die-sprachkomplexitat-der-afd/", en: "https://www.politik-wissenschaft.org/2026/12/14/einfache-botschaften-einfache-sprache-die-sprachkomplexitat-der-afd/" },

  // Einzeiler „Befund der Studie“ unter jeder Grafik anzeigen (false = ausblenden)
  showFindings: true,

  // Autoren-Box auf der Startseite. Fotos liegen lokal unter assets/team/
  // (ohne Datei erscheinen die Initialen).
  team: [
    {
      name: "Nick Schlitter",
      linkedin: "https://www.linkedin.com/in/nick-schlitter/",
      photo: "assets/team/nick-schlitter.jpeg"
    },
    {
      name: "Noah Schulz",
      linkedin: "https://www.linkedin.com/in/noah-schulz-971031301/",
      photo: "assets/team/noah-schulz.jpeg"
    }
  ]
};
