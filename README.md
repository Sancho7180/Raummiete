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

## Desktop-App (Windows/Mac)

Im Ordner `desktop/` liegt eine eigenständige Desktop-App (Electron). Sie speichert alle Daten in **einer Datei**,
standardmäßig `Dokumente/Raummiete/raummiete-daten.json`. Unter *Verwaltung → Einstellungen → Speicherort der Daten*
lässt sich die Datei in einen gemeinsamen Ordner legen (Netzlaufwerk, Nextcloud, OneDrive) – dann arbeiten alle Rechner
mit denselben Verträgen. Vor jedem Speichern wird eine Kopie `raummiete-daten.json.bak` angelegt.

- **Fertige App herunterladen:** Reiter *Actions* → *Desktop-App bauen* → letzter Lauf → unter *Artifacts*
  `Raummiete-Windows`, `Raummiete-Mac-AppleChip` (M1–M4) oder `Raummiete-Mac-Intel`. Entpacken und `Raummiete.exe` bzw. `Raummiete.app` starten.
- **Selbst bauen:** `cd desktop && npm ci && npm run build:win` (oder `build:mac`), Ergebnis in `desktop/dist/`.
- **Zum Ausprobieren:** `cd desktop && npm ci && npm start`.

Die App ist nicht digital signiert. Windows zeigt beim ersten Start „Der Computer wurde durch Windows geschützt“:
*Weitere Informationen → Trotzdem ausführen*. Auf dem Mac: App in den Ordner *Programme* ziehen, einmal öffnen, dann *Systemeinstellungen → Datenschutz & Sicherheit → Dennoch öffnen*.

## Wichtig zur Datenspeicherung

Im Browser (außerhalb von Claude und ohne Desktop-App) werden die Verträge **nur im jeweiligen Browser** gespeichert (localStorage).
Andere Rechner oder Browser sehen sie nicht, und die Nummern sind nur dort fortlaufend.
Bitte regelmäßig unter *Verwaltung → Einstellungen → Datensicherung* eine Sicherung speichern.

Die PDF-Erstellung lädt die Bibliothek html2pdf.js (0.10.1) von cdnjs.cloudflare.com und braucht dafür Internet.

### Vertragsordner (Desktop-App)

Für jeden Vertrag legt die Desktop-App neben der Datendatei einen eigenen Ordner an, z. B. `Verträge/2026-0001 Erika Muster`. „PDF im Vertragsordner speichern“ legt Mietvertrag, Rechnung und Kassenbeleg dort ab; ein erneutes Speichern überschreibt die Datei mit dem aktuellen Stand.
