# Changelog

Format nach [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), Versionierung nach [SemVer](https://semver.org/lang/de/).
Regel: Jeder Pull Request erhöht die Version in `package.json` (Patch: 1.0.1, 1.0.2 …; grössere Änderungen: Minor: 1.1.0, 1.2.0 …), siehe [CONTRIBUTING](CONTRIBUTING.md).

## [1.5.0] - 2027-01-02

### Added
- Install button in the header and footer: Chrome and Edge open the native installation prompt, and iPhone and iPad show step-by-step instructions for adding the app to the home screen. Other browsers get brief manual instructions in the footer. The entry is hidden when the app is installed or running standalone. Existing PWA manifest, service worker and approved icon are unchanged. Calculations and rule data are unchanged. Version bump 1.4.13 to 1.5.0.

## [1.4.13] - 2027-01-01

### Added
- `AGENTS.md`: prompt cache stability rules for agents to reduce token costs. Version bump 1.4.12 to 1.4.13 (required for every non-Dependabot PR).

## [1.4.12] - 2026-12-24

### Changed
- Dependabot: version updates for npm dependencies and GitHub Actions now run monthly instead of weekly; minor and patch updates are grouped for GitHub Actions as well. Cooldown of 4 days is unchanged. Version bump 1.4.11 → 1.4.12 (required for every non-Dependabot PR).

## [1.4.11] - 2026-12-19

### Changed
- Replaced the Vitest test runner with `@rstest/core` 0.12.6 so Vite is no longer a transitive dependency. This removes the critical Vite advisory GHSA-p4f5-76q4-ffq7 (CVE-2026-140097) from the lockfile. Test scripts, CI, and test imports now use Rstest. The calculation engine is unchanged. Version bump 1.4.10 → 1.4.11.

## [1.4.10] - 2026-12-01

### Changed
- Docs only: `docs/quellen.md` now records that the federal decree on additional AHV funding through a VAT increase (8.1% to 8.5%) was rejected at the vote of 29 November 2026 (55.20% No, 44.80% Yes; provisional official final result). The 13th AHV pension amount is unchanged, so the app still calculates as before. Sources: abstimmungen.admin.ch proposal 6900 and the EDI release of 29.11.2026. Version bump 1.4.9 → 1.4.10 (required for every PR, including documentation).

## [1.4.9] - 2026-11-29

### Changed
- Docs only: new `AGENTS.md` sections on branch hygiene, English GitHub issues, and English-on-GitHub for new commits (docs, comments, identifiers), including the exception that user-facing UI strings may stay German or localized. German UI copy uses Swiss spelling (ss, not ß). Existing German docs and code are unchanged. Version bump 1.4.8 → 1.4.9 (required for every PR, including documentation). The app still calculates as before.

## [1.4.8] - 2026-11-27

### Added
- Clickable redesign prototype under `prototype/` (static HTML, CSS and JavaScript; no calculation engine). It is excluded from the app lint, tests and production build. Preview: https://ruhestandsrechner-prototyp.pstubner.workers.dev/. Production GitHub Pages are unchanged. Source: tag `archive/prototype-redesign` (commit e228fe3, 24.11.2026).

## [1.4.7] - 2026-11-22

### Geändert
- Nur Werkzeuge, kein App-Code, keine Regeländerung: Umstellung von npm auf pnpm 10.34.9 (`packageManager`, `pnpm-lock.yaml` aus `pnpm import`, `package-lock.json` entfällt, `.npmrc` mit `ignore-scripts=true`). Workflows `deploy`, `regeljahr` und `security` installieren mit `pnpm install --frozen-lockfile --ignore-scripts` und prüfen mit `pnpm audit`. Keine Paketversion geändert, `pnpm audit` 0 Funde.
- Neue Paketversionen kommen erst ins Projekt, wenn sie mindestens 4 Tage alt sind: `pnpm-workspace.yaml` mit `minimumReleaseAge: 5760`, Dependabot-`cooldown` 4 Tage. Keine Ausnahme nötig.
- Geheimnis-Scan und Datenschutz-Guard nehmen `pnpm-lock.yaml` statt `package-lock.json` aus. `AGENTS.md`: Regel «nur pnpm».

## [1.4.6] - 2026-11-22

### Geändert
- Nur Dokumentation und `.gitignore`: neuer Abschnitt «Zusammenarbeit mehrerer Agents» in `AGENTS.md` (ein Branch pro Aufgabe und Agent, nur PRs, Sicherheitsprüfung, STATUS.md mit Commit, keine Secrets, empfohlene lokale MCP-Server) und Hinweis in der README, damit lokale Agents wie Google Antigravity das Repo übernehmen können. Kein App-Code, keine Regeländerung.
- Nachtrag nach Stabschef-Prüfung: im Abschnitt «Zusammenarbeit mehrerer Agents» die strenge Merge-Regel (Head-SHA an Stabschef, auf Ok warten, Merge erst nach Ja des Projektinhabers).

## [1.4.5] - 2026-11-20

### Geändert
- Nur Einrichtung für Cursor Cloud Agents: `.cursor/environment.json` erlaubt über `mcpServerAllowlist` nur den gehosteten Graphify-MCP (weniger Tool-Beschreibungen pro Anfrage, weniger Tokens). Neue Regel «MCP-Liste schlank halten» im Cloud-Abschnitt von AGENTS.md. Die App rechnet unverändert.

## [1.4.4] - 2026-11-16

### Geändert
- Nur Einrichtung für Cursor Cloud Agents: `.cursor/environment.json`, Install-Skript mit gepinnten Releases (ripgrep 14.1.1, ast-grep 0.51.2, codebase-memory-mcp 0.12.1) und SHA-256, `.cursorignore`, Abschnitt «Cursor Cloud specific instructions» in AGENTS.md. Binaries nur unter `~/.local/bin` (kein `sudo`). `.codebase-memory/` in `.gitignore` und `.cursorignore`. Die App rechnet unverändert.

## [1.4.3] - 2026-11-16

### Geändert
- Wegzug Portugal: IRS-Sätze 2026 der ersten sechs Stufen nach Decreto-Lei 212/2026 vom 4.11.2026 (Diário da República 1.ª série n.º 214, in Kraft 5.11.2026, gilt für Einkommen ab 1.1.2026): 12,5 → 12,2 %, 15,7 → 15,2 %, 21,2 → 20,7 %, 24,1 → 23,6 %, 31,1 → 30,6 %, 34,9 → 34,6 %. Stufengrenzen und die Sätze 43,1 / 44,6 / 48 % unverändert. Quelle: https://files.diariodarepublica.pt/1s/2026/11/21400/0000500006.pdf.

### Golden Master
- «zh-wegzug-pt»: `steuernVollesJahr` 18'941 → 18'780 (Regeljahr 2026) und 19'081 → 18'919 (2027), also rund −161 CHF pro Jahr ab 2032 (Summe 2032–2061 je −4'837 CHF). Vermögen und übrige Kennzahlen unverändert, weil die gestaffelte Entnahme einen Satz des Vermögens entnimmt; die Lebenshaltung steigt um denselben Betrag (Regeljahr 2026, 2032: 61'274 statt 61'113).

### Tests
- `src/core/zielland.test.ts`: Tarif Portugal exakt nach DL 212/2026, Grenzsätze ergeben die amtlichen Durchschnittssätze (Spalte B).

## [1.4.2] - 2026-11-16

### Geändert
- Nur Doku für die Arbeit mit Agents: AGENTS.md (Arbeitsregeln, lokale Tools, Sicherheits- und Prüfregel), ARCHITECTURE.md und STATUS.md nachgeführt. Die App rechnet unverändert.

## [1.4.1] - 2026-11-16

### Tests
- Erklärtest `src/golden/wegzugSteuer.test.ts` zum Golden-Master-Haushalt «zh-wegzug-pt»: Ab dem Wegzug nach Portugal 2032 steigen die Steuern um rund CHF 10'300 (Regeljahr 2026) bzw. 10'500 (2027) pro Jahr, das Vermögen bleibt gleich. Das ist kein Rechenfehler: Portugal besteuert AHV- und PK-Renten progressiv (IRS Art. 68, Grenzsatz 44,6 %) und Kapitalerträge mit 28 %, die Schweizer Vermögenssteuer fällt weg. Die Standardstrategie «gestaffelt» entnimmt einen festen Satz des Vermögens, deshalb sinkt die Lebenshaltung um die Mehrsteuer (2032: 61'113 statt 71'456). Rechnung und Golden Master unverändert.

## [1.4.0] - 2026-11-15

### Neu
- Homescreen-App: Der Rechner lässt sich auf iPhone (Safari: Teilen → «Zum Home-Bildschirm») und Android (Chrome: «App installieren») wie eine App installieren. Neu `manifest.webmanifest` (Start und Bereich `/Swiss-Retirement-Calculator/`, Anzeige `standalone`), App-Icons 180/192/512 und 512 maskable, Favicons 32/16, Apple-Meta-Tags.
- Service Worker (`sw.js`, beim Build erzeugt aus `scripts/pwa-lib.mjs`, ohne neue Abhängigkeit): Cache pro Version (`ruhestandsrechner-pwa-<version>`), die Startseite, Manifest und Icons kommen zuerst aus dem Netz (`no-cache`), nur offline aus dem Cache. Neue Versionen und Regeljahre erscheinen deshalb beim nächsten Laden. Gehashte Dateien unter `static/` kommen aus dem Cache. Alte Caches mit eigenem Präfix werden beim Aktivieren gelöscht, fremde Caches auf demselben Origin (z. B. PadelCounterV2) bleiben.
- Offline: Nach dem ersten Besuch funktioniert der Rechner ohne Netz.

### Geändert
- Neues Favicon (Icon der App statt `favicon.svg`).

### Hinweis
- iOS: Die installierte App hat einen eigenen Speicher. In Safari gespeicherte Eingaben erscheinen dort nicht; Teilen-Links öffnen in Safari.

## [1.3.10] - 2026-11-15

### Geändert
- BVG-Mindestzins 2027: 2,0 % (bisher «offen» mit der Empfehlung 1,75 %). Status verifiziert. Quelle: Bundesratsentscheid vom 04.11.2026, https://www.bsv.admin.ch/de/newnsb/8DF8zxcfvu7l. Der Regeljahr-Banner 2027 nennt den Mindestzins neu bei den berücksichtigten Werten.
- Regelschlüssel ohne Jahreszahl: `bvg.mindestzins` (Satz des Regeljahres) und `bvg.mindestzinsVorjahr` ersetzen `bvg.mindestzins2026`/`bvg.mindestzins2027`. Der Default-PK-Zins und der Hinweis «BVG-Mindestzins <Jahr>» folgen dem Regeljahr: 2026 unverändert 1,25 %, ab dem Regeljahr 2027 2 %. Die Schätzung des heutigen PK-Guthabens verzinst weiter mit dem Satz des Vorjahres (2026 und 2027: 1,25 %), sie ändert sich also nicht.

### Tests
- Golden-Master pro Regelstand: 8 Referenzhaushalte (u. a. Ehepaar, Kapitalbezug, Vorbezug 63, Aufschub 70, ohne PK, Wegzug nach Portugal) mit Kennzahlen je Regeljahr in `src/golden/erwartet/<jahr>.json`. Bewusste Änderungen mit `npm run golden:update` neu schreiben und den Diff im PR begründen.
- Regel-Prüftests: jeder Regelwert hat Quelle, Stand und gültigen Status, verifizierte Werte eine https-Quelle (Ausnahmeliste für Gesetzeszitate), Schlüssel ohne Jahreszahl (Ausnahmeliste), beide Regeljahre mit denselben Schlüsseln.

### Werkzeuge
- `node scripts/regeljahr-diff.mjs [von nach] [--json]`: zeigt geänderte, neue, entfernte und offene Regelwerte zwischen zwei Regeldateien (ohne Argumente die zwei neusten). Hilft beim Jahreswechsel und im Review von Regel-PRs.
- Teilen-Link: Charakterisierungstests halten fest, dass ein künftiges Feld `r` (Regeljahr) ignoriert wird und Links mit neuerem Schema heute still geladen werden. Vorbereitung, das Verhalten ändert sich nicht.

## [1.3.9] - 2026-11-02

### Geändert
- Quellensteuer Bund auf Kapitalleistungen 2027, Stufe 125'000–150'000: 1,90 % alleinstehend (bisher 1,95 %) und 1,70 % verheiratet (bisher 1,75 %). Übrige Stufen unverändert. Status verifiziert. Quellen: AS 2026 485, ESTV-Rundschreiben 2-221 vom 20.10.2026. Stand 2026-11-02.
- Skala-44-Rententabelle, Referenzpunkte und Stufenabstand 1'536: Beträge unverändert, Status verifiziert. Quellen: Rententabellen 2027, AS 2026 542. Stand 2026-11-02.
- DBG-Tarife und Kinderermässigung 264: Werte unverändert. Quelle neu ESTV-Rundschreiben 2-220 vom 22.9.2026. Stand 2026-11-02.
- BVG-Mindestzins 2027 bleibt offen (Empfehlung 1,75 %).

## [1.3.8] - 2026-10-09

### Geändert
- Vergleich «Ohne Krise / Mit Ihren Krisen»: «Ohne Krise» rechnet mit denselben Reglern wie die Spalte mit Krisen (Rendite, Teuerung, Rücktritt, Ausgaben, Planungsalter). Nur die Krisen sind aus. Beide Spalten nennen «Entnahmen gesamt (heute)».
- Der Hinweis «mehr übrig» steht nur, wenn «Mit Krisen» bis zum Planungsalter reicht, real positiv endet und mindestens CHF 10’000 über «Ohne Krise» liegt (`endVermoegen`, auch bei «Nominal»). Liegen die Entnahmen tiefer und die Strategie ist «Dynamisch gestaffelt» oder «Dynamisch (fester Prozentsatz)», nennt der Satz die schwachen Jahre und die beiden Summen. Sonst erklärt der Ausgleich, dass das Vermögen je nach Krisenzeitpunkt stärker wächst. Ohne genannten Grund fehlt «dadurch».
- «Zum Vergleich … über einen ganzen Umlauf» nennt den Satz des Reglers, nicht die noch nicht übernommene Eingabe.

## [1.3.7] - 2026-10-09

### Geändert
- Krisenkasten: die genannte Rendite ist der Satz, mit dem die Auswertung rechnet. Steht der Regler «Rendite Börse (nominal)» auf einem anderen Wert als die Eingabe, zeigt der Kasten den Regler. Dasselbe gilt für «statt …» beim Ausgleich. Die Rechnung ändert sich nicht.

## [1.3.6] - 2026-10-09

### Geändert
- Krisenauswahl: die Zeile im Menü zeigt den maximalen Aktienrückgang, höchstens einen Zusatz und dann den Namen. Der Zusatz steht vor dem Namen, damit er bei 360 px Breite sichtbar bleibt. Reihenfolge: «extrem», dann «nicht erholt», dann «Häuser -x%». Katalogphase, Aktien-Tiefpunkt, historische Erholung, Aktien am Phasenende und die übrigen Hauspreise stehen im Kasten unter der Auswahl.
- Hauspreise erscheinen erst ab einem realen Rückgang von 1 % (`HAUSPREIS_ANZEIGE_AB` = −0.01). Ein kleinerer Rückgang, zum Beispiel Dotcom, heisst im Kasten «kein Rückgang über 1 %».
- Fehlen Hauspreisdaten (Zinsschock 2022), nennt der Kasten den eingesetzten Satz: ohne Ausgleich die Renditeannahme, mit Ausgleich die ausgeglichene Hauspreisrendite. Die Teuerung dieses Jahres bleibt historisch. Die Rechnung ändert sich nicht.

## [1.3.5] - 2026-10-09

### Geändert
- Krisenauswahl im Modus «Individuell»: die Liste ist nur nach dem maximalen realen Aktienrückgang sortiert (grösster zuerst). Ein Plus am Phasenende bildet keine eigene Gruppe. «Eigene Krise» bleibt am Schluss. Gespeichert wird die Id, nicht die Position.
- Pro Katalogkrise sichtbar: Name, Startjahr, Katalogphase (nur diese Jahre spielt die App ab, danach gilt die eigene Renditeannahme), historische Erholung («nicht erholt», wenn der Vorkrisenstand in der Reihe nie zurückkam), maximaler Aktienrückgang (Peak-to-Trough) und die Zeit bis zu diesem Tiefpunkt. Liegen Hauspreise für die ganze Phase vor, steht der reale Hauspreis-Rückgang dazu, zum Beispiel «Hauspreise real max. -31.8%». Ein Plus heisst «Aktien am Phasenende +181.7%». Alles aus den Jahresreihen gerechnet. Die Rechnung ändert sich nicht. Definition: `docs/krisen.md`, Abschnitt 2b.

## [1.3.4] - 2026-10-06

### Geändert
- Krisen nur noch in «Was wäre, wenn …?»: Der Umschalter Keine / Automatisch / Individuell sitzt dort. Bei Individuell folgen Liste, Krise, Beginn (Jahr und Monat), Hinzufügen, Entfernen, «Automatische Krisen übernehmen», Ausgleich und Hinweise direkt darunter. Bei Automatisch stehen dort Häufigkeit, erste Krise und Aktienanteil. Eine eigene Karte «Krisen» gibt es nicht mehr.
- Wechsel auf «Individuell» bei leerer Liste übernimmt sofort die automatischen Krisen (Ausgleich ein). Eine schon gefüllte Liste bleibt. Die Umkehrrechnung nutzt dieselbe Liste, ohne zweiten Editor. Monte Carlo bleibt eine eigene Karte und zeigt die Liste nicht noch einmal.
- Doppelte Bedienung: Der Aktienanteil hat ein Feld (Schritt «Annahmen»; im Modus Schnell bei den Krisen). Monte Carlo zeigt ihn nur an. Die Darstellung heutige Franken / nominal hat einen Umschalter (im Vergleich der Versionen nur oben). Zeitpunkt und Land des Wegzugs gibt es im Detail nur bei der Vorsorge, im Schnellmodus bei der Person. Die Entnahmestrategie im Ergebnis ist eine Anzeige. «Krisen pro 10 Jahre» (feste Abfolge) und «Zufällige Krisen pro 10 Jahre» (Monte Carlo) bleiben zwei Werte, weil sie verschiedene Rechnungen steuern.

## [1.3.3] - 2026-10-06

### Geändert
- Krisenkalender: Pläne, die im Januar beginnen, rechnen wieder jahrweise. Der Kalender entsteht pro Simulation einmal und nur für Jahre im Horizont. Die Ergebnisse bleiben gleich.
- Suche, Sensitivität, «Was wäre, wenn» und der Variantenvergleich laufen in einem Web-Worker. Die Seite bleibt bedienbar, zeigt «Rechnet …» und bricht eine überholte Rechnung ab. Der Laufzeittest misst diese ganze Neuberechnung, für Januar und für Juli.
- Überlappung: Beginnt eine kürzere Krise mitten in einer laufenden, nennt der Hinweis die Reihenfolge (z.B. «Covid bis März, danach Finanzkrise») und nicht dieselbe Krise als verdrängt.
- Der Hinweis, dass der Ausgleich entfällt oder auf −20 % bis 30 % begrenzt ist, steht auch beim frühesten Rücktrittsalter.
- «Vorbezug auf X Monate gekürzt» erscheint nur nach einer Änderung von Jahrgang oder Geschlecht, nicht nach dem Laden eines Haushalts.

## [1.3.2] - 2026-10-06

### Geändert
- Krisenbeginn mit Jahr und Monat. Januar rechnet das ganze Kalenderjahr wie bisher. Ein späterer Monat ist eine Annäherung: die Jahresrenditen werden geometrisch auf die betroffenen Kalenderjahre verteilt. Dasselbe Monatfeld gilt für Beginn im Kalenderjahr, im Alter und nach dem Rücktritt (Monat im aufgelösten Kalenderjahr, nicht Monate seit dem Geburtstag oder dem Rücktrittsdatum). Schema 15.
- Ausgleich der normalen Jahre: unter 3 normalen Jahren entfällt er, darüber wird die Normalrendite auf −20 % bis 30 % begrenzt. Die App sagt das dazu. Gilt für «Automatisch» und «Individuell» gleich.

## [1.3.1] - 2026-10-06

### Geändert
- Krisenmodus «Individuell»: «Automatische Krisen übernehmen» füllt die Liste mit denselben Krisenarten und Startjahren, die «Automatisch» für den aktuellen Haushalt und den Planungshorizont rechnen würde. Normale Jahre werden dabei ausgeglichen (Schalter, standardmässig nach der Übernahme ein). Ist die Liste schon gefüllt, fragt die App nach Ersetzen oder Anhängen. Der Wechsel von «Automatisch» auf eine leere Liste bietet die Übernahme an, statt eine Finanzkrise einzusetzen.
- Höchstens 120 geplante Krisen. Die automatische Folge erzeugt bei höchster Häufigkeit über 200 Jahre höchstens 101 Beginne; 8 Einträge hätten das Ergebnis dann verschoben. Schema 14: `krisen.ausgleich`. Fehlt das Feld, bleibt der bisherige Stresstest.
- Namen von Krisen, Entnahme-Töpfen und Personen: unsichtbare Zeichen (Formatzeichen, Privatnutzung, Nichtzeichen, Zeilentrenner) werden entfernt.
- AHV: Wird ein zu weiter Vorbezug gekürzt, steht «Vorbezug auf X Monate gekürzt».
- «Automatische Krisen übernehmen» bei Beginn «nach dem Rücktritt»: die Einträge bleiben ein Abstand zum Rücktritt und wandern mit, auch in der Suche nach dem frühesten Rücktrittsalter. Der Abstand darf −30 bis 260 Jahre betragen, damit die ganze Folge das Speichern übersteht.
- «Normale Jahre ausgleichen» rechnet eigene Krisen mit ihrer synthetischen Wertschriftenrendite ein. Hauspreise bleiben die Annahme.

## [1.3.0] - 2026-10-06

### Geändert
- Krisenmodus «Individuell»: geplante Krisen lassen sich hinzufügen, entfernen und bearbeiten. Pro Eintrag eine historische Krise aus dem Katalog (oder eine eigene Annahme mit Rückgang, Dauer und Erholung) und ein Startjahr im Planungshorizont. Das Alter am Jahresende wird als Hilfe angezeigt. Überschneidungen werden nicht doppelt gezählt (späterer Beginn gilt). Höchstens 8 Einträge. Die Bänder im Vermögensverlauf tragen den Namen der gewählten Krise.
- Kennzahlen der Katalogkrisen (realer Aktienrückgang, Dauer bis zum Tiefpunkt, Erholung, Teuerung) werden aus den bestehenden Reihen gerechnet (JST Macrohistory R6, Schweiz ab 2021 SNB und BFS). Eine eigene Krise ist eine Modellannahme, keine historische Zahl.
- Schema 13. Ein gespeicherter Stand ohne Krisenliste bleibt leer. Einträge ohne `eigen` sind Katalogkrisen.
- AHV-Vorbezug: Ein unzulässiger Vorbezug wird auf den höchsten zulässigen Wert gekürzt (Mann Jahrgang 1965: −36 Monate wird −24), statt auf den ordentlichen Bezug zurückzufallen. Gilt beim Laden, in der Simulation und beim Wechsel von Geschlecht oder Jahrgang. Frauen der Übergangsgeneration behalten einen zulässigen Vorbezug von −36 Monaten.
- AHV-Bezug: Der doppelte Hinweis am Zahlenfeld der Monate entfällt. Die Beschriftung der Entnahme-Töpfe ist auf 40 Zeichen begrenzt.

## [1.2.2] - 2026-10-06

### Geändert
- AHV-Vorbezug: Die Speichergrenze folgt der weitesten gesetzlichen Spanne (höchstes Referenzalter minus frühestes Übergangsalter, derzeit 36 Monate). Ein zulässiger Vorbezug bleibt beim Laden aus Link, Datei und lokalem Speicher erhalten.
- AHV-Bezug: Hinweis «Bei Geburt am 1. eines Monats beginnt die Rente einen Monat früher.» Liegt ein Rentenbeginn in der Vergangenheit, steht das bei der Variante. Der gewählte Satz erscheint nur noch in der Liste.

## [1.2.1] - 2026-10-05

### Geändert
- AHV-Bezug: Bei Referenzalter, Vorbezug und Aufschub stehen Rentenbeginn (1. des Folgemonats) und das Alter in diesem Monat, nicht nur die Monate früher oder später. Beim Referenzalter zusätzlich das gesetzliche Alter in Jahren und Monaten (Übergang AHV 21).
- Säule 3a: Die Rechnung und die Eingabegrenze bleiben beim geladenen Regeljahr (2026: mit PK 7'258, ohne PK 36'288). Der Hinweis nennt zusätzlich das gesetzliche Maximum ab 2027 (mit PK 7'373, ohne PK 36'864).

## [1.2.0] - 2026-10-05

### Geändert
- Standard-Entnahmestrategie ist «Dynamisch gestaffelt (nach Depotwachstum)». Der Satz für das nächste Jahr hängt vom realen Depotwachstum des Vorjahres ab (Rendite des freien Finanzvermögens, ohne Kapitalbezüge; Teiljahre auf ein Jahr hochgerechnet). Stufen, editierbar: ab 14 % → 6 %, ab 7 % → 5 %, ab 2 % → 4 %, unter 2 % → 3,5 %. Der Standard geht nicht unter 3,5 %, auch nicht bei Verlusten unter −4 %. Eine optionale tiefere Stufe (unter −4 % → 3 %, genau −4 % bleibt 3,5 %) lässt sich ergänzen. Im ersten Simulationsjahr gibt es kein Vorjahr; gerechnet wird mit 0 % (3,5 %).
- Weitere Strategien bleiben wählbar: Statisch (inflationsangepasst, über die erfassten Ausgaben oder über einen Anfangssatz), Dynamisch (fester Prozentsatz, Standard 4 %), Annuität / Vermögensrente, Mehr-Töpfe. Schwellen, Sätze und Topf-Angaben sind editierbar.
- Mehr-Töpfe: Der Puffer heisst «Cash / Geldmarkt» (Konto, Geldmarkt, sehr kurze Papiere; reale Rendite Standard 0,5 %). Mittel- bis langfristige Obligationen liegen im mittleren Topf, nicht im Puffer. Zu Beginn der Entnahmephase deckt der Puffer etwa ein Jahr des Nettobedarfs und wächst über vier Jahre auf etwa zwei Jahre. Ausgaben kommen zuerst aus dem Puffer. Einmal jährlich wird er aus den Risikotöpfen aufgefüllt, aber nicht aus einem Topf, dessen reale Jahresrendite unter −10 % liegt. Reicht der Puffer nicht, werden die Risikotöpfe für die Ausgaben trotzdem angetastet.
- Schema 12. Fehlt das Feld `entnahme` in einem gespeicherten Stand oder Link, gilt die gestaffelte Strategie. Das ändert die Rechnung gegenüber dem bisherigen Lückenmodell. «Statisch (Ausgaben)» stellt das bisherige Verhalten wieder her. Die Umkehrrechnung bleibt bei «Statisch (Ausgaben)».
- Bei den Satz-Strategien senken AHV, Pensionskasse und weitere Einnahmen den Entnahmesatz nicht; sie kommen zur Entnahme hinzu. Bei «Statisch (Ausgaben)» und «Mehr-Töpfe» senken sie die Lücke wie bisher.

## [1.1.1] - 2026-10-05

### Geändert
- Beschriftungen nennen das Jahr der geladenen Regeln (`regeln.meta.jahr`) statt fest «2026»: Maximum Säule 3a, «gesetzliche Werte», Disclaimer «Stand».
- Screenshot `screenshots/134-banner-regeljahr-teilweise-360.png` zeigt den Bannertext nach dem Bundesratsentscheid.
- Beispielperson B in zwei Tests: Jahrgang 1985.
- Vorbezugs- und Aufschubsätze 2027: Status offen. Die Sätze für die Rechnung bleiben 6,8 % / 13,6 % bzw. 5,2–31,5 %, solange der Widerspruch zwischen BSV AHV 21 und den Berechnungsvorschriften 2027 nicht geklärt ist.

## [1.1.0] - 2026-10-05

### Geändert
- Regeljahr 2027: AHV/IV/EO, BVG-Grenzbeträge und Säule 3a nach dem Bundesratsentscheid vom 2.10.2026 (Minimalrente 1'280, Maximalrente 2'560, Mindestbeitrag 541, freiwillige AHV/IV 1'030, BVG-Eintrittsschwelle 23'040, Säule 3a 7'373 / 36'864). Quellen in `docs/quellen.md`, Abschnitt 21.
- Vorbezugs- und Aufschubsätze 2027 unverändert gegenüber 2026; Einkommensgrenzen der Übergangsgeneration 61'440 und 76'800.
- Banner ab 1.1.2027: was berücksichtigt ist und was offen bleibt.

### Offen
- BVG-Mindestzins 2027 (Empfehlung 1,75 %, Entscheid im November).
- Quellensteuer des Bundes auf Kapitalleistungen 2027 bis zur Veröffentlichung in der Amtlichen Sammlung.
- Kantonale Tarife 2027 und die publizierte Rententabelle Skala 44 (im Rechner aus der Rentenformel abgeleitet).

## [1.0.0] - 2026-10-02

Erste stabile Version des Ruhestandsrechners Schweiz.

### Funktionen
- Simulation von AHV, Pensionskasse, Säule 3a, ausländischen Renten, freiem Vermögen, Ausgaben und Steuern; Suche des frühesten Rücktrittsalters.
- Standardannahmen 7 % Rendite nominal und 2 % Teuerung mit Einordnung nach Aktienanteil und Quellen (`docs/quellen.md`, Abschnitt 20).
- Monte Carlo im Web Worker mit Fortschritt, Abbruch und Rückfall im Hauptthread.
- Regeljahr 2027 in Vorbereitung: DBG-Tarife und Kinderermässigung amtlich, übrige Werte offen und fortgeschrieben.
- Barrierefreiheit: Tastaturzugang zu scrollbaren Tabellen, Kontrast, Landmarks, Mindestgrösse der Bedienelemente.
- Erklärung, wenn «reicht nicht» trotz positivem Endvermögen angezeigt wird.

### Sicherheit und Qualität
- Core-Eingänge sind gegen NaN und Infinity geschützt; die Simulation weist ungültige Zahlen mit klarer Meldung ab.
- E-Mail-Guard (Dateien und Commit-Metadaten), Datenschutz-Guard, Geheimnis-Scan und `npm audit` in der CI.
- Versionsregel in der CI: Die Version in `package.json` muss in jedem Pull Request erhöht werden (Dependabot ausgenommen).
