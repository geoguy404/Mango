# Mango – Abinoten

Mango ist eine schnelle, lokale Übersicht für Abinoten. Die Web-App hilft dabei, Fächer und Halbjahre zu verwalten, einzelne Leistungen einzutragen und den gewichteten Punkteschnitt sowie die entsprechende Note zu berechnen.

Die Anwendung ist für Desktop und Smartphone optimiert und kann als Progressive Web App (PWA) installiert werden.

## Funktionen

- Verwaltung von Fächern für vier Halbjahre
- Grund- und Leistungskurse mit anpassbarer Gewichtung
- Individuelle Gewichtung von schriftlichen Leistungen und sonstigen Leistungen
- Eingabe von Zeugnisnoten oder einzelnen Teilnoten
- Automatische Vorschau des berechneten Punktschnitts
- Gesamtschnitt mit LK-/Faktorberücksichtigung
- Umrechnung von Punkteschnitten in Noten
- Standardkatalog mit Fächern aus vielen Bildungsbereichen
- Eigene Fächer mit bis zu 60 Zeichen
- Anpassbare Themes und auswählbare Nachkommastellen
- Sicherung und Wiederherstellung als JSON-Datei
- Lokale Datenspeicherung im Browser
- Offline-Unterstützung als installierbare PWA
- Desktop- und Mobile-Navigation

## Voraussetzungen

Für die lokale Nutzung wird ein aktueller Browser benötigt. Für die PWA-Funktionen wie Installation und Offlinebetrieb sollte Mango über HTTPS oder auf `localhost` bereitgestellt werden.

Die App benötigt keine externen Bibliotheken oder Build-Tools.

## Starten

### Direkt im Browser

Öffne [index.html](./index.html) direkt in einem Browser.

Hinweis: Der Offline-Cache und die Service-Worker-Registrierung funktionieren bei Nutzung über die Datei-Adresse `file://` nicht. Verwende für die vollständige PWA-Funktionalität einen lokalen Webserver.

### Mit einem lokalen Webserver

#### Python

```powershell
python -m http.server 8000
```

Danach die Adresse <http://localhost:8000> öffnen.

#### Node.js

```powershell
npx serve .
```

Falls der lokale Server einen anderen Port verwendet, öffne die angezeigte Adresse im Browser.

## Installation als PWA

### Desktop

1. Mango über einen lokalen oder öffentlichen HTTPS-Webserver öffnen.
2. Das Installationssymbol in der Browser-Adressleiste auswählen.
3. Die Installation bestätigen.

### Smartphone

#### Android

1. Mango in Chrome öffnen.
2. Das Browsermenü öffnen.
3. **Zum Startbildschirm hinzufügen** oder **App installieren** auswählen.

#### iPhone und iPad

1. Mango in Safari öffnen.
2. Auf **Teilen** tippen.
3. **Zum Home-Bildschirm** auswählen.

## Daten und Datenschutz

Mango speichert Noten, Fächer und Einstellungen ausschließlich lokal im Browser mittels `localStorage`.

Es werden keine Daten an einen Server übertragen und kein Konto benötigt.

Für eine sichere Sicherung stehen in den Einstellungen die folgenden Funktionen zur Verfügung:

- **Sicherung exportieren**: Lädt alle Noten und Fächer als JSON-Datei herunter.
- **Sicherung importieren**: Stellt eine vorher exportierte Mango-Sicherung wieder her.
- **Theme exportieren/importieren**: Überträgt ein angepasstes Farbschema.

Beim Löschen der Browserdaten können alle lokal gespeicherten Inhalte verloren gehen. Daher sollte regelmäßig eine Sicherung exportiert werden.

## Bedienung

1. Öffne eines der vier Halbjahre oder den Gesamtschnitt.
2. Mit **Fach hinzufügen** ein Fach aus dem Katalog wählen oder ein eigenes Fach anlegen.
3. Im Fachdialog Zeugnisnoten oder einzelne schriftliche und sonstige Leistungen eintragen.
4. Kursart, Gewichtung und aktive Halbjahre festlegen.
5. Mit **Speichern** die Eingabe übernehmen.

Die Punkte können als ganze Zahlen von 0 bis 15 eingegeben werden. Noch nicht abschließend festgelegte Ergebnisse werden in der Übersicht als vorläufige Werte dargestellt.

## Dateistruktur

```text
index.html              Anwendung, Oberfläche und Berechnungslogik
manifest.webmanifest    Metadaten und PWA-Konfiguration
service-worker.js       Offline-Cache und Service-Worker-Logik
icons/                  PWA- und App-Symbole
README.md               Projektdokumentation
```

## PWA-Veröffentlichung

Für GitHub Pages oder einen anderen statischen Host müssen alle Dateien des Projektordners veröffentlicht werden. Der Service Worker nutzt einen lokalen Cache-Bereich für Mango und aktualisiert gespeicherte Dateien bei erfolgreicher Netzwerkantwort.

Beispiel für die Veröffentlichung auf GitHub Pages:

1. Den Projektordner in ein GitHub-Repositorium übernehmen.
2. Unter **Settings → Pages** die Veröffentlichung aus dem gewünschten Branch und Ordner aktivieren.
3. Die angezeigte GitHub-Pages-Adresse öffnen.

## Technischer Überblick

- Reine HTML-, CSS- und JavaScript-Anwendung
- Keine Runtime-Abhängigkeiten
- Lokale Speicherung mit `localStorage`
- Progressive Web App via Web App Manifest und Service Worker
- Responsive Layouts für Desktop und Smartphones
- Unterstützung für Dark-/Light-Farbschemen je nach gewähltem Theme

## Hinweise

- Die App enthält keine Abiturprüfungen in der Berechnung.
- Die Note wird aus dem ungerundeten Punkteschnitt abgeleitet.