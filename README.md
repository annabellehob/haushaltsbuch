# Haushaltsbuch

Eine kleine Web-Anwendung zum Erfassen von **Einnahmen und Ausgaben**.
Man trägt Beträge mit Beschreibung und Kategorie ein, sieht die
Gesamtsummen und eine einfache Auswertung der Ausgaben nach Kategorie.
Die Einträge werden im Browser gespeichert und bleiben so erhalten.

Das Projekt zeigt einen typischen Ablauf aus der Wirtschaftsinformatik:
Daten erfassen -> speichern -> auswerten -> darstellen.

## Technik

- HTML für den Aufbau
- CSS für die Gestaltung (responsiv, mit Dark-Mode)
- JavaScript für die Logik
- Speicherung über `localStorage` (Browser-Speicher)

Es werden keine zusätzlichen Bibliotheken benötigt.

## Starten

Die Datei `index.html` im Browser öffnen (Doppelklick).

## Funktionen

- Einträge mit Beschreibung, Betrag, Art (Einnahme/Ausgabe) und Kategorie
- Prüfung der Eingaben (Beschreibung und gültiger Betrag)
- Kennzahlen: Einnahmen, Ausgaben und Saldo
- Auswertung der Ausgaben nach Kategorie als Balken
- Einträge einzeln oder komplett löschen
- Beträge im deutschen Format (z.B. 1.234,50 €)

## Dateien

- `index.html` - Aufbau der Seite
- `style.css` - Gestaltung
- `script.js` - Logik (Erfassen, Speichern, Auswerten)

## Mögliche Erweiterungen

- Filter nach Monat oder Kategorie
- Export der Einträge als CSV-Datei
- eigene Kategorien anlegen
