# LernWerkstatt

Version 2 mit Startseite, Rückwärtskalkulator und Marketing-Werkstatt, vollständig statisch und ohne externe Ressourcen.

## GitHub Pages einrichten

1. ZIP entpacken.
2. In GitHub ein eigenes Repository `LernWerkstatt` erstellen (Public; nicht SchulBibPro).
3. In das neue Repository die entpackten Dateien direkt in dessen Hauptverzeichnis hochladen: index.html, rueckwaertskalkulation.html, marketing.html, marketing.css, marketing-daten.js, marketing.js, README.md. Nicht die ZIP-Datei und nicht den übergeordneten Ordner hochladen.
4. Über Commit changes die Dateien speichern.
5. Settings → Pages öffnen.
6. Unter Build and deployment als Source "Deploy from a branch" auswählen.
7. Branch main, Ordner /(root), Save.
8. Warten, bis GitHub unter Settings → Pages die veröffentlichte URL anzeigt. Öffnen und den Kalkulator ausprobieren.
9. Die angezeigte HTTPS-URL in Teams oder per E-Mail teilen. Bei iPad/iPhone gegebenenfalls im Browser (Safari) öffnen.

## Inhalt und Datenschutz

- index.html: Startseite, auf der weitere Lernwerkzeuge ergänzt werden können.
- rueckwaertskalkulation.html: eigenständiger Rechner ohne externe JavaScript-Bibliotheken, externe Schriftarten, Nutzerkonten oder Eingabeübertragung. Alle Rechenwerte werden im Browser verarbeitet, nicht gespeichert.
- GitHub Pages ist öffentlich. Keine Schülerdaten, Klassenarbeiten, Lösungen zu noch laufenden Prüfungen oder privaten SchulBibPro-Inhalte hochladen. Der Hostinganbieter kann übliche technische Zugriffsdaten verarbeiten; bei schulischer Nutzung die örtlichen Vorgaben beachten.
- Die Website erfordert nach der Veröffentlichung keine Installation und keinen GitHub-Account für Besucher.
- Bei vielen Geräten und Browsergrößen passt sich die Darstellung an.

## Update für ein bereits veröffentlichtes Repository

Die entpackten Dateien direkt in den vorhandenen lokalen Ordner LernWerkstatt kopieren. Vorhandene gleichnamige Dateien ersetzen. In GitHub Desktop committen und mit Push origin veröffentlichen. Die vorhandene GitHub-Pages-Adresse bleibt unverändert. Kein neues Repository erstellen.

Marketing enthält 20 fiktive Fälle mit begründeten Entscheidungen, AIDA-Zuordnung, Zielgruppen-/Werbeträgerwahl und Werbeerfolgsrechnung. Die Anzeigen sind eigens erstellte Text- und Gestaltungselemente, keine Fotos oder fremden Bilder. Die Auswertung zählt die ersten Antworten je Fall in der laufenden Sitzung; kein Login und keine dauerhafte Speicherung. Die alten Rechenfunktionen bleiben unverändert.

## Version 3: Schulformen, Tastschreiben und KLR (18.12.2026)

Die ZIP-Datei enthält die vollständige statische LernWerkstatt. Alle entpackten Dateien direkt in das bisherige Repository kopieren, vorhandene ersetzen, Änderungen committen und pushen. Die bisherige Pages-Adresse bleibt erhalten. Kein neues Repository erforderlich.

### Navigation
- BÜA: Stufe I / II; FOS: 11 / 12; BG: 11 / 12 / 13.
- Berufsschule: Groß- und Außenhandelsmanagement, IT-Berufe, MFA; je 1.–3. Ausbildungsjahr.
- Allgemeiner Bereich: Typing Academy.
- Die Zuordnung ist ein erweiterbarer Startstand, kein bestätigtes Schulformen- oder Lehrplanverzeichnis. Weitere Ausbildungsgänge, Fachrichtungen, Jahrgänge und Modulzuordnungen lassen sich zentral in der Datei navigation.js ergänzen.
- Vorhandene direkte Links zu marketing.html und rueckwaertskalkulation.html bleiben gültig.

### KLR (klr.html, klr.css, klr.js)
Berufsschule → Groß- und Außenhandelsmanagement → 3. Ausbildungsjahr → Kosten- und Leistungsrechnung.
Vier interaktive Übungen: einfache und erweiterte Ergebnistabelle, ein- und mehrstufiger BAB. Jeder Klick auf Neue Aufgabe erzeugt fiktive Ausgangsdaten. Die Korrekturspalten in der erweiterten Ergebnistabelle entsprechen dem Lernzettel LF10 (FB-Aufwand, KLR-Kosten). Im BAB werden bei Rundungsabweichungen Centbeträge der letzten empfangenden Hauptkostenstelle zugewiesen. Trainingsmodus mit Hilfen, Selbsttest ohne Rechenhilfe, Zellprüfung, Musterlösung und Rechenweg; Auswertung der ersten Prüfungen je Aufgabe in der laufenden Sitzung.

### Tastschreiben (typing.html)
Die vollständige Typing Academy wird lokal eingebunden. Lernprofile und Fortschritte liegen im lokalen Browser-Speicher, nicht auf einem Server; Backup / CSV-Export sind möglich. Auf gemeinsam genutzten Geräten nur Kürzel und keine persönlichen Daten verwenden. Die Daten sind nicht passwortgeschützt. Browserdaten können gelöscht werden; regelmäßig sichern. Ein Umzug von einer anderen Herkunft (z. B. lokale HTML-Datei zur GitHub-Pages-Adresse) erfordert Export / Import des Lernprofils.

Alle neuen Inhalte benötigen keine externen Bibliotheken, Fotos, Werbung oder Registrierung.
