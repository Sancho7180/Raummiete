# Mietverträge Gemeinderäume

Internes Werkzeug zum Erstellen von Mietverträgen und Rechnungen für die Gemeinderäume.
Eine einzige Datei (`index.html`), kein Server und keine Installation nötig.

## Funktionen

- **Neuer Vertrag:** Mieter, Termin, Räume mit eigenem Preis, Mitarbeiter- und Reinigungspauschale,
  Kaution mit „bezahlt“-Haken, Schlüsselchip-Nr.; Vertragsnummer fortlaufend pro Rechnungsjahr.
- **Mietvertrag als PDF** mit Nutzungsbedingungen als Anlage.
- **Verwaltung:** alle Verträge, Suche, Bearbeiten, Löschen, Kaution bezahlt.
- **Rechnung erzeugen:** Kaution zurückgezahlt, Schlüsselchip zurückgegeben (sonst Pauschale),
  bis zu drei Schäden/Reparaturen; Rechnung als PDF.
- **Kostenübersicht** pro Jahr, nach Monat und nach Raum; Export als CSV.
- **Datensicherung:** alle Verträge als JSON-Datei sichern und wieder einlesen.

## Benutzen

- Lokal: `index.html` im Browser öffnen.
- Online: in den Repository-Einstellungen unter *Pages* den Branch `main` (Ordner `/`) auswählen.
  Die App ist dann unter `https://<benutzer>.github.io/<repository>/` erreichbar.

## Wichtig zur Datenspeicherung

Außerhalb von Claude werden die Verträge **nur im jeweiligen Browser** gespeichert (localStorage).
Andere Rechner oder Browser sehen sie nicht, und die Nummern sind nur dort fortlaufend.
Bitte regelmäßig unter *Verwaltung → Einstellungen → Datensicherung* eine Sicherung speichern.

Die PDF-Erstellung lädt die Bibliothek html2pdf.js (0.10.1) von cdnjs.cloudflare.com und braucht dafür Internet.
