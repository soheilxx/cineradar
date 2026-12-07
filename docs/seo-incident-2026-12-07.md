# Cineradar: Sitemap- und Indexierungsprüfung vom 7. Dezember 2026

**Aktueller Stand: vollständiger Sitemap-Neuaufbau um 11:27 MEZ veröffentlicht; alle 1.435 Teildateien öffentlich geprüft. Google erkennt in einer direkt eingereichten Film-Teildatei 685 Seiten. Die Verarbeitung des gesamten Masterindex ist noch nicht bestätigt.** Dieser Bericht trennt öffentliche HTTP-Messungen, Beobachtungen aus der angemeldeten Search Console und daraus abgeleitete Einschätzungen. Die folgenden Abschnitte dokumentieren zunächst den früheren Prüfstand; der aktuelle Nachtrag steht am Ende. Uhrzeiten ohne anderen Zusatz beziehen sich auf Europe/Berlin, am Prüftag MEZ/UTC+1.

## Ergebnis

Der starke Einbruch der Google-Suchsichtbarkeit ist in der Search Console bestätigt. Der entscheidende Rückgang liegt am **3. Oktober 2026**. Eine vollständige Ursachenzuordnung zu einem einzelnen Fehler ist mit den vorliegenden Daten nicht möglich.

Die aktuelle `robots.txt` sperrt die Website nicht. Google konnte sowohl den Sitemap-Index als auch eine Film-Teildatei am Prüftag erfolgreich abrufen. Die Search Console zeigt für den Index trotzdem **0 gelesene Teildateien und 0 erkannte Seiten**, bei gleichzeitigem Status **„Erfolgreich“**. Dieser Widerspruch ist dokumentiert; ein XML-Syntaxfehler oder eine aktuelle pauschale Crawlsperre wurde nicht nachgewiesen.

Zwei konkrete technische Probleme sind dagegen belegt:

1. **Unzuverlässige Position der SEO-Metadaten:** Bei normalen Browser- und Googlebot-Abrufen landen Canonical und weitere Metadaten abhängig vom Antwortverlauf im HTML-Body. Das Google-InspectionTool erhält sie im Head. Die gespeicherte Google-Prüfung der Startseite meldet kein vom Nutzer angegebenes Canonical, der aktuelle Inspection-Livetest erkennt hingegen das Self-Canonical. Die Abweichung ist relevant, beweist aber noch nicht die alleinige Ursache des Sichtbarkeitsverlusts.
2. **Stillstand der Sitemap-Aktualisierung:** Der öffentliche Index stammt vom **17. Oktober 2026**. Eine vollständige Registry-Aggregation vor Beginn der wiederaufnehmbaren Verarbeitung wurde als Engpass identifiziert und durch begrenzte Indexzugriffe ersetzt. Dieser spätere Stillstand erklärt zeitlich nicht den Beginn des Einbruchs am 3. Oktober.

Es gibt in den geprüften GSC-Berichten keine manuellen Maßnahmen, Sicherheitsprobleme oder Entfernungsanträge. Das ist kein Nachweis dafür, dass sämtliche algorithmischen Ranking- oder Inhaltsfaktoren unauffällig wären.

## Suchleistung und zeitliche Einordnung

Quelle: angemeldete **Domain-Property `cineradar.tv`**, Leistungsbericht für den Zeitraum 06.09.–05.12.2026. Abgelesene Tageswerte:

| Datum 2026 | Klicks | Impressionen |
| --- | ---: | ---: |
| 27.09. | 121 | 4.177 |
| 28.09. | 87 | 2.632 |
| 29.09. | 64 | 2.728 |
| 30.09. | 42 | 1.597 |
| 01.10. | 38 | 1.214 |
| 02.10. | 44 | 1.255 |
| **03.10.** | **0** | **67** |
| 04.10. | 2 | 44 |
| 05.10. | 0 | 13 |
| 06.10. | 1 | 9 |
| 07.10. | 0 | 6 |
| 08.10. | 0 | 5 |
| 09.10. | 0 | 11 |
| 01.–05.12., zusammen | 0 | 8 |

Die Impressionen fielen vom 2. auf den 3. Oktober um rund 94,7 Prozent. Bereits davor war ein Rückgang sichtbar. Dies belegt einen massiven Verlust an Suchsichtbarkeit und Besuchern aus Google; eine vollständige Prüfung jeder einzelnen Keywordposition wurde nicht durchgeführt.

Der letzte veröffentlichte Sitemap-Index ist vom 17. Oktober und damit zwei Wochen jünger als der entscheidende Einbruch. „Sitemap steht seit 17.10.“ darf deshalb nicht als alleinige Erklärung für „Rankings brechen am 03.10. ein“ ausgegeben werden. Für die weitere Ursachenbewertung sind verlorene Suchanfragen, Zielseiten und Indexierungsentscheidungen zusammen zu betrachten. [Google: Rückgänge des Suchtraffics untersuchen](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)

## robots.txt und tatsächlicher Google-Zugriff

Öffentlicher Abruf von `https://cineradar.tv/robots.txt`: HTTP 200, `text/plain; charset=utf-8`, 65 Bytes:

```text
User-agent: *
Allow: /
Sitemap: https://cineradar.tv/sitemap.xml
```

Der GSC-robots-Bericht zeigt erfolgreiche Abrufe für alle vier Kombinationen aus HTTP/HTTPS und www/non-www, jeweils mit 65 Bytes und ohne gemeldetes Abrufproblem. Der angezeigte Abruf für HTTPS ohne www stammt vom 14.11.; die anderen drei liegen zwischen dem 03. und 06.12.2026. Der Bericht bildet damit unterschiedliche historische Abrufzeitpunkte ab, keinen gleichzeitigen Test aller Varianten.

Die echten Google-Livetests in der Search Console ergaben am 07.12.2026:

| Ziel | Uhrzeit MEZ | Google-Livetest |
| --- | --- | --- |
| `https://cineradar.tv/sitemap.xml` | 08:39 | Seitenabruf erfolgreich; Crawling und Indexierung erlaubt; XML-Body enthält Teildateiverweise |
| `https://cineradar.tv/sitemap-movies-de-de-0001-a93bb3ab7fd788fea9ba.xml` | 08:41 | Seitenabruf erfolgreich; Crawling und Indexierung erlaubt |
| `https://cineradar.tv/de/de/` | 08:42 | Self-Canonical im aktuellen Inspection-Ergebnis erkannt |

„Indexierung erlaubt“ im Livetest ist keine Bestätigung, dass Google eine Seite tatsächlich indexiert oder ein Sitemap-Index bereits vollständig verarbeitet wurde. Ein frei gewählter Googlebot-User-Agent bei eigenen HTTP-Tests wurde ergänzend eingesetzt; er ersetzt nicht den hier separat durchgeführten echten Google-Abruf. [Google: Sitemap-Bericht und Live-Abrufprüfung](https://support.google.com/webmasters/answer/7451001?hl=de)

## Sitemap: GSC-Anzeige und öffentlicher Inhalt

Die in der Domain-Property eingereichte Adresse lautet exakt `https://cineradar.tv/sitemap.xml`. Die Search Console zeigt Einreichung und letzten Lesevorgang am **03.12.2026**, den Status **„Erfolgreich“** beziehungsweise **„Sitemap-Index wurde ohne Fehler verarbeitet“**, zugleich aber **0 gelesene Teildateien und 0 erkannte Seiten**.

Der aktuelle öffentliche Inhalt widerspricht einer tatsächlich leeren Sitemap:

- Index: HTTP 200, `application/xml; charset=utf-8`, **1.235 direkte Teildateiverweise**.
- Root: `sitemapindex` im korrekten Namespace `http://www.sitemaps.org/schemas/sitemap/0.9`.
- Die referenzierten Dateien liegen direkt auf derselben Domain; keine verschachtelten Sitemap-Indizes.
- `Last-Modified` des Index: **17.10.2026, 04:45:29 UTC**.
- **60 Teildateien** wurden öffentlich geladen und mit einem XML-Parser geprüft: alle 50 ersten Film-/Serien-Dateien über die fünf Sprachen und fünf Länder sowie zehn weitere Seitentypen.
- Ergebnis dieser Stichprobe: **30.053 Seiten-URLs, 0 XML-Parserfehler, 0 falsche Root-Elemente oder Namespaces, 0 fremde Seiten-Origins**.
- Größte geprüfte Datei: 2.127.193 Zeichen. Die Stichproben blieben deutlich unter den zulässigen Größen- und URL-Grenzen.
- Fünf repräsentative Dateien lieferten auch mit Googlebot-User-Agent sowie `Accept-Encoding: identity` und `gzip` jeweils HTTP 200 und lesbares XML. Kein `X-Robots-Tag: noindex` auf diesen erfolgreichen Antworten.
- Legacy-Adressen `/sitemaps/pages.xml` und `/sitemaps/titles.xml` sind erreichbar und liefern 600 beziehungsweise 663 Seiten-URLs. Sie ersetzen nicht den vollständigen Masterindex.

Die 1.235 Teildateien überschreiten keine Google-Grenze: Ein Index darf bis zu 50.000 Sitemaps enthalten. Die Prüfung umfasst nicht sämtliche 1.235 öffentlichen Dateien. Aus dem gültigen Index und der großen fehlerfreien Stichprobe folgt deshalb keine Garantie für jede einzelne Datei oder Googles Verarbeitung. [Google: Sitemap-Indizes](https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps), [Google: Sitemap-Formate und Grenzen](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

Die maschinenlesbaren Ergebnisse der XML-Stichprobe liegen lokal unter `.local/sitemap-xml-audit-2026-12-07.json`. Es wurde kein belastbarer Beleg dafür gefunden, dass der aktuelle XML-Inhalt die GSC-Anzeige „0“ verursacht. Nach Aktualisierung und erneuter Einreichung muss diese Anzeige erneut geprüft werden; sie ist mit diesem Audit nicht als behoben erklärt.

## Indexierungsbericht: Fehler nach URL-Typ unterscheiden

GSC-Datenstand **04.12.2026**: **3.845 indexierte** und **31.234 nicht indexierte** URLs. Abgelesene größere Ausschlussgruppen:

| Grund | URLs |
| --- | ---: |
| Seite mit Weiterleitung | 7.412 |
| Durch `noindex` ausgeschlossen | 3.308 |
| Durch robots.txt blockiert | 509 |
| Nicht gefunden, HTTP 404 | 381 |
| Zugriff verboten, HTTP 403 | 221 |
| Serverfehler, HTTP 5xx | 158 |
| Andere 4xx-Probleme | 2 |
| Umleitungsfehler | 1 |
| Soft 404 | 1 |
| Duplikat ohne vom Nutzer festgelegtes Canonical | 1 |
| Alternative Seite mit richtigem Canonical | 1 |
| Gecrawlt, zurzeit nicht indexiert | 19.239 |

Diese Gruppen ergeben zusammen 31.234 URLs. Sie dürfen nicht pauschal als gleich viele defekte Film-/Serienseiten interpretiert werden.

Je zehn eingesehene Beispiele aus „robots.txt blockiert“ und „Serverfehler 5xx“ betrafen **ausschließlich `/api/out/`**, also ausgehende Weiterleitungsendpunkte. Die gezeigten letzten 5xx-Crawls lagen zwischen 27.09. und 03.10.2026. Diese historischen Beispiele sind relevant für die Weiterleitungskette, belegen aber weder eine aktuelle Sperre des gesamten Katalogs noch, dass alle 158 Serverfehler diesen Pfad betreffen.

Vier überprüfte `noindex`-Beispiele hatten fehlenden lokalisierten Inhalt; die entsprechende Schutzregel besteht seit September. Es wurde kein aktuelles pauschales `noindex` für sämtliche Katalogseiten nachgewiesen. Fehlende Übersetzungen oder Inhalte sollten gezielt ergänzt werden; das undifferenzierte Entfernen aller `noindex`-Entscheidungen ist durch diese Befunde nicht gerechtfertigt.

Die große Gruppe „Gecrawlt, zurzeit nicht indexiert“ benötigt eine getrennte Bewertung der Inhalte und Kanonisierung. Technische Erreichbarkeit allein beweist weder ausreichenden eigenständigen Inhalt noch Googles Auswahl einer URL für den Index.

## Bestätigtes Metadatenproblem

Die gespeicherte GSC-Prüfung der deutschen Startseite zeigt einen erfolgreichen Crawl vom **16.11.2026**, erlaubtes Crawling und erlaubte Indexierung, aber den Zustand **„Gecrawlt, zurzeit nicht indexiert“** sowie **kein vom Nutzer angegebenes Canonical**. Der Inspection-Livetest vom 07.12., 08:42 MEZ, erkennt dagegen das Self-Canonical.

Direkte HTTP- und Browserprüfungen bestätigen unterschiedliche Auslieferung vor der Korrektur:

- Normale Browser und Googlebot erhalten SEO-Metadaten teilweise erst nach `</head>` im Body. Das Verhalten hängt vom zeitlichen Ablauf der Serverantwort ab.
- Das Google-InspectionTool erhält blockierend erzeugte Metadaten im Head.
- Auch im gerenderten Browser-DOM mit Googlebot-User-Agent und aktivem JavaScript lagen Canonical und Titel nach `networkidle` plus zwei Sekunden noch direkt im Body. Script- oder CSP-Fehler wurden dabei nicht beobachtet.
- Die HTTP-Baseline über Home, Filmübersicht und Lucifer mit drei User-Agents ergab **9 Prüfungen mit 4 Fehlern**: alle drei normalen Browser-Abrufe sowie Lucifer mit Googlebot lieferten nicht sämtliche geprüften Metadaten im initialen Head.

Google akzeptiert das HTML-Canonical-Element laut Dokumentation nur im `<head>`. Die unterschiedliche Behandlung von regulärem Crawler und Inspection-Tool kann deshalb zu irreführend positiven Livetests führen. Dass dies den vollständigen Rankingverlust verursacht hat, ist nicht nachgewiesen; der beobachtete Fehler muss unabhängig davon behoben werden. [Google: Canonical-Element und Platzierung im Head](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

Vorbereitete Korrektur in `next.config.ts`: **`htmlLimitedBots: /.*/`**. Dadurch werden Metadaten vor der Ausgabe für sämtliche User-Agents aufgelöst. Die bestehenden Suspense-Grenzen für Seiteninhalte können anschließend weiter streamen. Der erste sichtbare Seitenaufbau wartet dadurch auf die Metadaten; diese Auswirkung auf die Antwortzeit gehört zur Abnahme. Next dokumentiert diese Einstellung ausdrücklich zum Abschalten von Streaming-Metadaten. [Next.js: htmlLimitedBots](https://nextjs.org/docs/app/api-reference/config/next-config-js/htmlLimitedBots)

Der neue Prüflauf `scripts/check-seo-head.ts` kontrolliert echte HTTP-Antworten auf genau ein Self-Canonical im Head, Titel, Description, indexierbare Robots-Metadaten und hreflang. Er prüft drei Seitentypen mit Browser-, Googlebot-Smartphone- und Inspection-User-Agent. Der gemeinsame Produktionsbuild mit dem Fix bestand. Gegen den lokal gestarteten Produktionsbuild mit Produktionskonfiguration bestanden **alle neun HTTP-Prüfungen**: Home, Filmübersicht und Lucifer lieferten für alle drei User-Agents sämtliche geprüften Metadaten im initialen Head.

Dabei benötigte der erste Home-Abruf 1.656 ms bis zu den Headern und 10.814 ms für den vollständigen HTML-Stream; der nachfolgende Googlebot-Abruf 103 beziehungsweise 326 ms. Diese Einzelmessungen erfolgten lokal mit der echten Datenbank. Sie sind keine Messungen der neuen Live-Version, keine Core Web Vitals und kein kontrollierter Kalt-/Warmbenchmark. Die öffentliche Abnahme nach Deployment bleibt offen.

## Korrektur des Sitemap-Initialisierungsengpasses

Die Initialisierung in `seo/sitemap-build.ts` ermittelte nächste Ordinals über `GROUP BY segment` und `max(ordinal)` auf der gesamten URL-Registry. Dieser Schritt lag vor dem ersten wiederaufnehmbaren Checkpoint und verarbeitete etwa **1,12 Millionen Registereinträge**.

Die vorbereitete Änderung springt rekursiv über die **135 Segmentgrenzen** des vorhandenen Index und liest je Segment den höchsten Ordinal per rückwärts gerichtetem begrenztem Zugriff. Die neue Abfrage wurde gegen den Produktionsbestand mit **333,5 ms** gemessen. Dieser Wert beschreibt die Diagnoseabfrage, nicht die Dauer eines vollständigen Sitemap-Exports oder den gesamten Website-Aufruf.

Der vorhandene Unique-Index auf `(segment, ordinal)` reicht aus; keine zusätzliche Migration ist für diesen Fix erforderlich. Die unabhängige Codeprüfung fand keine Änderung an der Vergabelogik: leere Registry, lückenhafte oder ausgemusterte Segmente und hohe Ordinals bleiben korrekt berücksichtigt. Die Lease-Sicherung für Abbruch, Anlage und Verknüpfung eines Builds bleibt erhalten.

Vorliegende Validierung: **26 Sitemap-Tests bestanden**, einschließlich neuer Fälle für leere/sparse/retired Segmente und Lease-Übernahme vor Initialisierung. Auch der abschließende gemeinsame Produktionsbuild inklusive Metadatenänderung und die neun lokalen HTTP-Prüfungen bestanden. Der bisherige veröffentlichte Index bleibt während eines neuen Exports bestehen und wird erst nach vollständiger Prüfung atomar gewechselt.

Ein kontrollierter Lauf der korrigierten Initialisierung gegen die Produktionsdatenbank war ebenfalls erfolgreich: **8,133 Sekunden einschließlich des ersten Batches mit 100 Titeln**. Der neue private Build `726e0c5b-cfa0-461f-9a3b-800d0249489f` steht in Phase `source`, mit Cursor `movie:1006462` und 1.580 bisher qualifizierten URLs; `last_error` ist leer. Die bisherige öffentliche Generation blieb unverändert. Damit sind Initialisierung und erster gespeicherter Fortschritt real nachgewiesen, **nicht** der Abschluss oder die Veröffentlichung des vollständigen Exports.

## Prioritäten und überprüfbare Abschlusskriterien

1. **Abgenommene Metadatenauslieferung veröffentlichen.** Gemeinsamer Produktionsbuild und alle neun lokalen HTTP-Prüfungen sind bestanden. Danach dieselben Seitentypen öffentlich mit den drei User-Agents kontrollieren. Canonical, Titel, Description, Robots und hreflang müssen bereits im initialen Head stehen; echte 404- und gewollte `noindex`-Entscheidungen dürfen nicht verändert werden.
2. **Sitemap-Aktualisierung wiederherstellen.** Neue Initialisierung veröffentlichen, den normalen Export fortsetzen und `last_success`, Fehlerstatus sowie den vollständigen öffentlichen Index kontrollieren. Die erfolgreiche Veröffentlichung einer aktuellen Generation ist gesondert nachzuweisen. Das Überleben des alten Index allein genügt nicht als Abschluss.
3. **Google erneut mit dem geprüften Stand versorgen.** Nach erfolgreicher Veröffentlichung den Masterindex in GSC erneut einreichen; eine bekannte Film-Teildatei zusätzlich gezielt prüfen. Für Startseite, wichtige Kategorien und einige zuvor erfolgreiche Titel einen neuen Google-Abruf beziehungsweise Indexierungsantrag nutzen. Anschließend tatsächliche gelesene Child-Sitemaps, entdeckte URLs und Googles Canonical-Erkennung kontrollieren. Ein erfolgreicher Livetest allein ist kein Wiederaufnahme-Nachweis.
4. **Verlorene Zielseiten und Content getrennt bewerten.** Zuerst Seiten und Suchanfragen mit früheren Klicks/Impressionen mit „Gecrawlt, zurzeit nicht indexiert“ abgleichen. Je Stichprobe sichtbaren eigenständigen Mehrwert, lokalisierten Inhalt, Selbstkanonisierung, Länderunterschiede und interne Links bewerten. Fehlende Inhalte gezielt verbessern; API-Weiterleitungsfehler separat behandeln. Keine pauschale Freigabe sämtlicher bislang ausgeschlossener Varianten.
5. **Wirkung anhand neuer Google-Daten beurteilen.** Nach den Änderungen zunächst tatsächlichen Recrawl und Canonical-/Indexierungsstatus nachweisen. Suchleistung über vergleichbare Zeiträume und identische Filter verfolgen. Bleibt die Child-Erkennung trotz erfolgreichem echten Google-Abruf bei null, den Vorgang mit GSC-Daten und gültigen XML-Belegen weiter untersuchen, statt eine nicht belegte XML-Ursache zu behaupten.

Ein erneuter Crawl, eine Sitemap-Einreichung oder ein technischer Fix garantieren weder Indexierung noch frühere Rankings. Google verarbeitet Abrufe, Indexierung und Ranking getrennt; die Bewertung der Korrekturen muss diese Schritte auseinanderhalten. [Google: Erneuten Crawl anfordern](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

## Veröffentlichung und Live-Abnahme

Commit **`ba4eab5`** wurde auf `main` gepusht. Der GitHub-Deploymentstatus **Vercel: success** bestätigt die Veröffentlichung; [Deployment](https://vercel.com/modernice/cineradar/HdSeA9sSgoAjTZkFuYQSLQJNmz2p).

Die anschließende HTTP-Prüfung auf `https://cineradar.tv` besteht **9 von 9 Fällen**: Home, Filmübersicht und Lucifer jeweils mit Browser-, Googlebot-Smartphone- und Inspection-User-Agent. Sämtliche geprüften Canonicals, Titel, Beschreibungen, Robots- und hreflang-Angaben liegen im initialen Head. Bei dieser Stichprobe lagen die Antwortheader zwischen 130 und 1.092 ms, mit einem zusätzlichen Home-Browserabruf bei 238 ms; die vollständigen HTML-Antworten zwischen 133 und 1.324 ms. Das sind einzelne HTTP-Messungen, keine Core Web Vitals oder garantierte Ladezeiten.

Zusätzlich öffentlich bestätigt: ein erfundener Titel liefert HTTP 404; die Startseite mit `?page=2` bleibt bewusst `noindex`; robots.txt und sitemap.xml bleiben HTTP 200 mit gültigem Inhalt. 26 Sitemap-Tests, gemeinsamer Produktionsbuild und gezieltes Lint sind erfolgreich.

Der reguläre Produktionsjob hat den nach der Korrektur initialisierten Build übernommen. Beim letzten Zwischenstand sind **6.600 von 52.073 Titeln** durchlaufen, **101.886 qualifizierte URLs** vorbereitet und `last_error` ist leer. Die vollständige neue Generation ist **noch nicht veröffentlicht**. Deshalb gilt öffentlich weiterhin der alte Index vom Oktober; ein vollständiger Exportabschluss wird hier nicht behauptet.

Für **`https://cineradar.tv/de/de/`** wurde nach der Live-Abnahme ein Indexierungsantrag gestellt. Search Console bestätigte „Indexierung wurde beantragt“ und die Aufnahme in die bevorzugte Crawling-Warteschlange. Die Sitemap wurde noch nicht erneut eingereicht, weil der vollständige neue Export aussteht. Ein neuer tatsächlicher Googlebot-Crawl, die Verarbeitung der Child-Sitemaps und eine Ranking-Erholung sind zu diesem Zeitpunkt noch nicht bestätigt.

## Nachtrag: abgeschlossener Export und tatsächliche URL-Erkennung

Der zuvor offene Export ist am **07.12.2026 um 11:27:37 MEZ** vollständig veröffentlicht worden. Produktionsgeneration: `bc37efb2-5052-43d3-8aaa-03be458c3c05`; `building_generation` und `last_error` sind leer. Der öffentliche Index enthält **1.435 Teildateien mit 664.999 eindeutigen Seiten-URLs**. Dies sind Sprach- und Ländervarianten, keine 664.999 unterschiedlichen Filme/Serien.

| Familie | Dateien | Seiten-URLs |
| --- | ---: | ---: |
| Filme | 350 | 229.619 |
| Serien | 1.000 | 434.539 |
| Anbieter | 25 | 601 |
| Übersichtsseiten | 25 | 80 |
| Themen | 25 | 100 |
| Vergleiche | 5 | 55 |
| Kalender | 5 | 5 |

**Vollständiger öffentlicher Audit, abgeschlossen 11:36 MEZ:** Alle 1.435 im Index referenzierten URLs wurden mit höchstens vier gleichzeitigen Anfragen abgerufen. Jede Antwort war HTTP 200 ohne Weiterleitung und ohne `X-Robots-Tag: noindex`; jeder Body wurde mit einem XML-Parser eingelesen. Alle Dateien hatten den richtigen `urlset`-Namespace, gültige URL-Anzahlen und ausschließlich Seiten-URLs unter `https://cineradar.tv` ohne Query oder Fragment. Ergebnis: **0 Abruf-/XML-Fehler, 0 doppelte Seiten-URLs**, exakt 664.999 URLs entsprechend dem veröffentlichten Datenbankmanifest. Größte unkomprimierte Datei: 2.734.099 Bytes. Diese Vollprüfung bewertet die Sitemap-Dateien; sie ruft nicht sämtliche enthaltenen Seiten einzeln ab und bestätigt keine Indexierung dieser Seiten.

Maschinenlesbarer Vollnachweis: `.local/sitemap-complete-audit-2026-12-07.json`; Produktionszähler: `.local/sitemap-completed-status.json`. Zusätzliche HTTP-Prüfungen des Index und einer Film-Teildatei mit `identity`, `gzip`, `gzip, deflate, br` sowie leerem Encoding-Header lieferten vollständig dekodierbares XML.

**Search Console:** Bereits zu Beginn dieses Nachtrags zeigte der normale Masterindex Einreichung und letzten Lesevorgang am 07.12., aber weiterhin 0 erkannte Seiten und keine gelesenen Unter-Sitemaps. Die aktuelle deutsche Film-Teildatei `https://cineradar.tv/sitemap-movies-de-de-0001-d5af32134495b1a74c1b.xml` wurde gezielt separat eingereicht. Zunächst erschien „Konnte nicht abgerufen werden“. Wenige Minuten später wechselte der Bericht auf **„Erfolgreich“, Typ „Sitemap“, 685 erkannte Seiten**, exakt entsprechend dem XML-Inhalt. Dieser Status wurde in der angemeldeten GSC-Oberfläche abgelesen; er ist keine Ableitung aus einem eigenen HTTP-Test.

Der echte Google-Livetest der Teildatei um **11:32:47 MEZ** bestätigte erlaubtes Crawling und erfolgreichen Abruf. Danach wurde der nun vollständig aktualisierte Masterindex erneut eingereicht; Google bestätigte die Einreichung. Ein weiterer echter Google-Livetest des Masterindex um **11:35 MEZ** war erfolgreich. Im von Google bereitgestellten Quellcode wurden **sämtliche 1.435 `<sitemap>`-Elemente**, die aktuelle Film-Datei und das schließende `</sitemapindex>` nachgewiesen. Google erhielt damit tatsächlich den aktuellen vollständigen Index; dieser Befund bestätigt noch nicht die Weiterverarbeitung seiner Unter-Sitemaps.

Weil der normale GSC-Indexeintrag trotz dieser Befunde weiterhin 0 anzeigt, wurde derselbe Index einmal zusätzlich unter `https://cineradar.tv/sitemap.xml?version=20261207` eingereicht. Beide HTTP-Antworten waren bytegleich, SHA-256 `3c312218c95876842c95d93c25df5fa7644b3bc1c5d319eb4fc6fe56e8b64f81`; die zusätzliche Adresse liefert auch künftig denselben dynamisch veröffentlichten Index. Dies ist ein kontrollierter Vergleich mit einem neuen GSC-Eintrag, keine neue XML-Struktur und kein Beweis für einen festhängenden Google-Bericht. `robots.txt` verweist weiterhin auf die unveränderte Hauptadresse `/sitemap.xml`.

**Ergebnis des Vergleichs um 11:38 MEZ:** Auch die neue Einreichungsadresse wechselte von „Konnte nicht abgerufen werden“ auf „Erfolgreich“, Typ „Sitemap-Index“, blieb jedoch bei 0 erkannten Seiten und einer leeren Tabelle gelesener Sitemaps. Damit reicht die Hypothese eines ausschließlich veralteten ursprünglichen GSC-Eintrags nicht aus. Es wurde kein XML-Parserfehler gemeldet. Die Ursache der ausbleibenden Index-Traversierung ist weiterhin nicht eindeutig belegt.

**Noch fehlende Belegquelle:** Die Vercel-Firewall- und Abrufprotokolle konnten nicht eingesehen werden: Der Codex-Browser ist dort abgemeldet, die zuletzt verwendete GitHub-Anmeldung führt zum Loginformular. Nach Anmeldung sind tatsächliche Googlebot-/Sitemap-Abrufe mit Zeitpunkt, Pfad, Status und gegebenenfalls Firewall-Entscheidung zu prüfen. Erfolgreiche InspectionTool-Abrufe allein schließen eine abweichende Behandlung anderer Crawler-Anfragen nicht aus. Bis dahin wird weder eine Vercel-Sperre noch eine Google-interne Verzögerung als erwiesene Ursache behauptet.

**Verbleibendes Abschlusskriterium:** Der Masterindex muss tatsächlich gelesene Unter-Sitemaps und erkannte Seiten melden. Der bestätigte Teilerfolg mit 685 Seiten darf nicht als vollständige Verarbeitung von 664.999 URLs oder als Wiederherstellung der Rankings dargestellt werden.

## Nachtrag nach Vercel-Anmeldung: Abrufprotokolle und Teilindizes

Die Vercel-Anmeldung wurde vom Betreiber abgeschlossen. Die Firewall-Übersicht zeigt keine benutzerdefinierten Regeln und inaktiven Bot-Schutz. Im zunächst betrachteten Tageszeitraum wurden alle 30 Anfragen an `/sitemap.xml` erlaubt, ohne Deny, Challenge oder Rate-Limit. Das CDN-Protokoll zeigt 29 Antworten mit HTTP 200 und eine HTTP-304-Antwort.

Eine konkrete reguläre Googlebot-Anfrage an `/sitemap.xml?version=20261207` vom **07.12., 11:37:15 MEZ** wurde in Produktion mit **HTTP 200, Firewall Allowed, 251 ms, `application/xml; charset=utf-8` und 20,7 kB Antwortgröße** bedient. Der Cache-Key enthält die diagnostische Query, Cache-Status MISS. Die kompakte Größe entspricht der komprimierten Indexantwort; der vollständige XML-Inhalt wurde separat im Google-Livetest nachgewiesen.

Der anschließend verwendete Sieben-Tage-Filter kombiniert den Pfadpräfix `/sitemap`, das Netzwerk `Google LLC` und den regulären User-Agent `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)`. Er zeigt **7 erlaubte Anfragen, 0 gesperrte, 0 Challenges und 0 Rate-Limits**: sechs für den Masterindex und eine für die separat eingereichte Film-Teildatei. Google-InspectionTool-Aufrufe werden damit getrennt betrachtet. Die im breiteren Google-Netzwerkfilter sichtbaren Challenges betrafen andere User-Agents, unter anderem Zugriffe auf `/sitemaps/.env`, und sind kein Nachweis einer Googlebot-Sperre. Zeitraum dieser Ansicht: 30.11.–07.12.2026, ungefähr bis 12:15 MEZ; dies ist keine Aussage über jeden historischen Crawl seit Oktober.

Die vorhandenen Belege sprechen gegen eine aktuelle Vercel-Firewall-Sperre als Erklärung für den leeren Masterbericht. Sie zeigen vor allem fehlende Abrufe der übrigen Unter-Sitemaps, keinen nachgewiesenen Fehler bei deren Übertragung. Die Ursache der ausbleibenden Weiterverarbeitung bleibt damit weiterhin offen.

Zur gezielten Diagnose ergänzt `serveSitemap` **unabhängig einreichbare Teilindizes** unter `/sitemap.xml?section=movies-de-de`, entsprechend für weitere veröffentlichte Segmente. Sie filtern ausschließlich das atomar veröffentlichte Manifest. Der normale Masterindex, seine bestehenden Datei-URLs, Bilder und hreflang bleiben unverändert; die neuen Teilindizes werden nicht in den Master aufgenommen, weil Google verschachtelte Sitemap-Indizes nicht unterstützt. [Google: Sitemap-Indizes und separate Einreichungen](https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps)

Validierung vor Veröffentlichung: **29 Sitemap-Tests bestanden**, einschließlich echter SQL-Tests für Veröffentlichungsgrenzen, ungültige/leere Segmente sowie ETag-Wechsel. Produktionsbuild, gezieltes Lint und Diff-Prüfung bestanden. Gegen den echten veröffentlichten Datenbestand liefern die deutschen Film-, Serien- und Kalenderindizes **14, 40 und 1 Teildateien**, in 105/30/31 ms bei direkten Handler-Aufrufen. Der lokale Produktionsserver bestätigt HTTP 200, richtige Teilmengen, bedingte HTTP-304-Antworten und HTTP 404 für ungültige Segmente. Der normale Masterindex bleibt bytegleich (SHA-256 wie oben). Diese Erweiterung ist ausdrücklich eine Diagnosehilfe; ihre Veröffentlichung allein bestätigt keine erfolgreiche Google-Verarbeitung.

## Ergebnis: direkte Einreichung des deutschen Film- und Serienbestands

Die Teilindex-Erweiterung ist als Commit **`eac222f`** auf `main` veröffentlicht; Vercel bestätigt das erfolgreiche [Deployment](https://vercel.com/modernice/cineradar/3JiwFDpWzS1VL9mPwfAetpWp5fT4). Die öffentlichen HTTP-Antworten enthalten unverändert 1.435 Master-Verweise sowie 14 Film-, 40 Serien- und einen Kalender-Verweis in den geprüften deutschen Teilindizes. Die Antwortzeiten lagen in dieser Stichprobe zwischen 100 und 414 ms.

Der Film-Teilindex wurde in Search Console eingereicht und um etwa **12:13 MEZ** als „Sitemap-Index wurde ohne Fehler verarbeitet“ gemeldet, jedoch weiterhin mit **0 erkannten Seiten und einer leeren Unter-Sitemap-Tabelle**. Auch der kleinere Index löst die ausbleibende Traversierung damit im beobachteten Zeitraum nicht nachweislich. Es ist weiterhin kein konkreter XML- oder Firewallfehler als Ursache belegt.

Die danach separat eingereichte erste deutsche Serien-Datei wurde dagegen mit **786 erkannten Seiten** bestätigt. Daraufhin wurden als begrenzte Übergangslösung sämtliche **54 aktuellen Film- und Serien-Dateien für Deutsch/Deutschland** direkt eingereicht. Um **12:18 MEZ** zeigte die angemeldete GSC-Tabelle für **alle 54 Dateien „Erfolgreich“** und folgende tatsächliche Erkennungszahlen:

| Bereich | Direkt eingereichte Dateien | In GSC erkannte Seiten |
| --- | ---: | ---: |
| Filme, Deutsch/Deutschland | 14 | 8.835 |
| Serien, Deutsch/Deutschland | 40 | 12.438 |
| Gesamt | 54 | **21.273** |

Jede einzelne GSC-Zahl wurde mit dem bereits vollständig geprüften öffentlichen XML-Artefakt verglichen; **alle 54 stimmen exakt überein**. Nachweis: `.local/gsc-direct-sitemaps-2026-12-07.json`. Dies bestätigt die tatsächliche Verarbeitung dieser Sitemaps durch Google, nicht nur eigene HTTP-200-Abrufe. Es bestätigt noch keine Aufnahme der 21.273 Seiten in den Suchindex und keine Ranking-Erholung.

Die untersuchten Googlebot-Adressen `66.249.64.132` und `66.249.64.128` liegen im offiziell veröffentlichten Googlebot-Netz `66.249.64.128/27` (IP-Liste mit Stand 04.12.2026). Eine Reverse-DNS-Abfrage aus der lokalen Umgebung schlug fehl; die Zuordnung beruht auf dem dokumentierten alternativen CIDR-Abgleich, nicht auf behaupteter DNS-Verifizierung. [Google: Crawler verifizieren](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests)

**Offen bleibt die automatische Verarbeitung über den Masterindex**, der zum Abschluss weiterhin 0 meldet. Die direkte Einreichung deckt den aktuellen deutschen Film-/Serienbestand ab, nicht sämtliche Länder-/Sprachvarianten der 664.999 Sitemap-URLs. Da die direkt eingereichten Dateien inhaltsadressiert sind, ist dies eine Übergangslösung für die veröffentlichte Generation; künftige neue Dateiversionen benötigen die wieder funktionierende Index-Verarbeitung oder erneute direkte Einreichungen. Die Sicherheitskonfiguration wurde nicht abgeschwächt. Ein Serverwechsel wird durch die überprüften Abrufprotokolle nicht begründet.

## Wiederaufnahmepunkt: direkte Einreichung aller Varianten

Auf ausdrücklichen Auftrag wurden die direkten Einreichungen auf alle 1.435 veröffentlichten Sitemap-Dateien ausgeweitet. Der Betreiber musste den Rechner herunterfahren; die Bearbeitung wurde deshalb angehalten und der genaue Stand lokal gesichert:

- **1.192 Dateien eingereicht**, davon **1.094 erfolgreich verarbeitet mit 560.833 in GSC erkannten URLs**.
- **243 Dateien noch einzureichen**, weitere **98 eingereichte Dateien noch abschließend zu prüfen**.
- Die bestätigten URL-/Zählerpaare stimmen mit dem vollständigen XML-Audit überein (Anzahl, Summe und Fingerprint der sortierten Paare abgeglichen).
- Ein Einzelbericht meldete noch „Sitemap konnte nicht gelesen werden“: `sitemap-series-es-it-0013-97e6812e8ef2de40d2fb.xml`; gezielt nachprüfen und gegebenenfalls erneut einreichen.

Checkpoint: `.local/gsc-all-sitemaps-checkpoint-2026-12-07.json`. Exakte Arbeitslisten: `.local/gsc-sitemaps-remaining.txt` und `.local/gsc-sitemaps-pending.txt`. Bei Wiederaufnahme zuerst den aktuellen veröffentlichten Master mit dem Checkpoint vergleichen; bereits eingereichte Dateien nicht pauschal wiederholen. Die zusätzlichen temporären Browser-Tabs wurden geschlossen; es läuft keine lokale Einreichungsaufgabe weiter.

Die GSC-Tabelle zeigt laut Google maximal 1.000 Einreichungen; zusätzliche Einreichungen sind erlaubt. Die Einzelberichte unter `/search-console/sitemaps/info-drilldown` waren in dieser Sitzung auch für Dateien außerhalb dieser Tabellenanzeige zugänglich und bestätigten deren Verarbeitung. Für die vollständige Abnahme sind deshalb die gespeicherten Einzelbestätigungen maßgeblich, nicht allein die Anzahl sichtbarer Tabellenzeilen. [Google: Sitemaps-Bericht](https://support.google.com/webmasters/answer/7451001?hl=en)


## Wiederaufnahme: aktuelle Dateiversionen und Browserunterbrechung

Bei der Wiederaufnahme am 07.12.2026 enthielt der Master weiterhin 1.435 Dateien. Gegenüber dem gesicherten Stand waren zehn inhaltsadressierte Dateinamen ersetzt, darunter sieben bereits bestätigte Dateien. Für die aktuelle Dateiliste verblieben deshalb zunächst 1.087 unveränderte bestätigte Dateien mit 556.360 erkannten URLs, 98 zuvor eingereichte noch zu prüfende Dateien und 250 einzureichende aktuelle Dateien.

Die direkten Einreichungen wurden fortgesetzt. Der letzte tatsächlich in der angemeldeten Search Console abgelesene Gesamtstand beträgt **1.292 eingereichte aktuelle Dateien**, davon **1.217 erfolgreich verarbeitete Dateien mit 609.799 erkannten URLs**. 143 Dateien sind noch einzureichen oder nach einer nicht bestätigten Browseraktion abzugleichen. Die GSC-Daten bleiben serverseitig erhalten.

Danach antwortete der Codex-Browser weder auf DOM-Abfragen noch auf native Zustandsabfragen zuverlässig; auch das Öffnen eines neuen Tabs endete mit einem Verbindungsfehler. Beim Zurücksetzen der Browser-Laufzeit ging der noch nicht auf Datei exportierte Einzelzähler-Cache verloren. Deshalb wurden die nachgewiesenen Einreichungspositionen und der tatsächlich beobachtete Gesamtstand separat in `.local/gsc-resume-interrupted-2026-12-07.json` gesichert. Neu beobachtete Einzelzähler sind bei Fortsetzung erneut aus den GSC-Berichten zu lesen; sie werden nicht aus erwarteten XML-Zahlen als bestätigt rekonstruiert.

Der zuvor auffällige Bericht für `sitemap-series-es-it-0013-97e6812e8ef2de40d2fb.xml` zeigte weiterhin einen Lesefehler. Ein erneuter öffentlicher Abruf der exakten Datei lieferte HTTP 200, den korrekten XML-Namespace und 203 URL-Einträge. Dies belegt die öffentliche Abrufbarkeit, ersetzt jedoch keine erfolgreiche GSC-Verarbeitung. Ein zweiter noch nicht abschließend zugeordneter Bericht war ebenfalls auffällig. Beide sind über die vollständige verbleibende Einzelbericht-Prüfung erneut zu ermitteln und gezielt nachzubearbeiten.

Der vollständige Abschluss aller 1.435 Dateien, die automatische Masterindex-Traversierung, die Indexierung der enthaltenen Seiten und die Wiederherstellung der Rankings bleiben zu diesem Zwischenstand unbestätigt.


## Weitere Einreichungen und bestätigte Google-Drosselung

Nach Wiederherstellung der Browserverbindung wurde der öffentliche Master erneut abgeglichen: weiterhin dieselben 1.435 Dateiversionen, keine zusätzlichen oder entfernten Dateien. Weitere **39 Dateien** wurden mit sichtbarer Google-Einreichungsbestätigung übermittelt; damit sind **1.331 Dateien eingereicht und 104 noch offen**.

In der erneuten Einzelbericht-Prüfung wurden **71 Dateizähler** vollständig erfasst und gespeichert. Alle stimmen exakt mit den XML-Inhalten überein; sieben Dateiversionen ohne bisherigen Zähler wurden dafür frisch öffentlich abgerufen. Zusammen mit den unveränderten 1.087 zuvor belegten Dateien sind somit 1.158 Dateizähler mit 583.460 URLs einzeln im aktuellen Prüfcheckpoint gespeichert. Der höhere zuvor tatsächlich beobachtete Gesamtstand von 1.217 Dateien / 609.799 URLs bleibt als historischer Beleg erhalten; die noch nicht erneut erfassten Einzelwerte werden nicht erfunden oder aus Sollwerten ersetzt.

Während weiterer Einreichungen zeigte Search Console zunächst den Dialog „Ein Fehler ist aufgetreten – Bitte versuchen Sie es später noch einmal“. Die nachfolgende Berichtsabfrage lieferte eindeutig **HTTP 429** mit dem sichtbaren Text „Sie haben zu viele Anfragen innerhalb eines bestimmten Zeitraums gesendet. Bitte versuchen Sie es später erneut.“ Damit ist diese Unterbrechung als Begrenzung der Google-Oberfläche belegt, nicht als weiterer Sitemap- oder Vercel-Fehler. Nach einer ersten Wartephase bestand die Begrenzung bei einer einzelnen Kontrollanfrage fort; parallele Anfragen wurden eingestellt.

Aktueller vollständiger Arbeitscheckpoint: `.local/gsc-resume-rate-limit-2026-12-07.json`; `.local/gsc-sitemaps-remaining.txt` enthält die exakten 104 offenen Einreichungsadressen. Die Liste `.local/gsc-sitemaps-pending.txt` enthält 173 bereits eingereichte Dateien, deren Einzelberichte noch erneut zu erfassen beziehungsweise bei echtem Lesefehler zu korrigieren sind. Vor Fortsetzung den aktuellen Master abgleichen, die Google-Begrenzung mit einer einzelnen Anfrage prüfen und anschließend mit deutlich geringerer Anfragerate fortfahren. Der bekannte Lesefehler der spanisch/italienischen Serien-Datei bleibt separat offen.


## Fortsetzung mit reduzierter Anfragerate

Beim nächsten Abgleich waren 14 inhaltsadressierte Serien-Dateien durch aktuelle Versionen ersetzt. Diese wurden in die Arbeitsliste aufgenommen. Die unveränderten Einreichungen und tatsächlichen Einzelzähler wurden anhand der exakten Datei-URL übernommen; ersetzte Dateiversionen wurden neu eingereicht und separat geprüft.

Die Bearbeitung wurde anschließend mit einem Einreichungsfenster und einem nacheinander verwendeten Prüffenster fortgesetzt. Die GSC-Tabelle wurde zusätzlich mit 500 Zeilen pro Seite abgeglichen; sie lieferte für die außerhalb ihres 1.000-Zeilen-Ausschnitts liegenden offenen Dateien keine zusätzlichen Bestätigungen. Diese wurden über die bereits belegten Einzelberichte gelesen.

Aktueller Zwischenstand: **1.430 von 1.435 aktuellen Dateien eingereicht**, **1.361 Dateien mit 649.200 in GSC erkannten URLs einzeln bestätigt**. Offen sind fünf Themen-Sitemaps und 69 bereits eingereichte Einzelberichte. Der bekannte Lesefehler für `sitemap-series-es-it-0013-97e6812e8ef2de40d2fb.xml` wurde erneut geprüft und die Datei gezielt neu eingereicht; eine erfolgreiche Verarbeitung ist noch nicht bestätigt.

Bei der weiteren Einzelbericht-Prüfung antwortete Google erneut mit HTTP 429. Die Anfragen wurden für eine Wartephase eingestellt. Sämtliche bestätigten Einzelwerte sind in `.local/gsc-current-progress.json` gespeichert; `.local/gsc-sitemaps-remaining.txt` enthält die fünf noch einzureichenden Adressen. Browserunterbrechungen wurden gegen gespeicherte Checkpoints und tatsächliche Google-Berichte abgeglichen, ohne unbekannte Werte aus Sollzahlen als bestätigt zu übernehmen.

Der erneute öffentliche Master-Abgleich enthält weiterhin genau dieselben 1.435 Dateiversionen. 16 Dateien ohne bereits gespeicherten aktuellen XML-Zähler wurden frisch abgerufen und mit einem XML-Parser geprüft. Über alle aktuellen Dateien ergeben sich unverändert **664.999 erwartete URLs**. Sämtliche 1.361 bestätigten GSC-Dateizähler stimmen exakt mit den XML-Zahlen überein: **0 Abweichungen**. Diese Prüfung bestätigt die Sitemap-Daten und Googles Erkennungszahlen, keine Indexierung oder Ranking-Erholung.

Auch ein einzelner erneuter Einreichungsversuch nach der Wartephase wurde von Google mit „Ein Fehler ist aufgetreten – Bitte versuchen Sie es später noch einmal“ abgewiesen. Es wurde deshalb kein Abschluss behauptet. Die fünf offenen Themen-Dateien enthalten zusammen 20 URLs; alle aktuellen Film- und Serien-Dateien sind eingereicht. Der letzte gesicherte Stand bleibt 1.430 Einreichungen, 1.361 bestätigte Dateien / 649.200 erkannte URLs und 69 offene Berichtskontrollen. Die lokale Hilfsanwendung wurde beendet; es läuft keine Hintergrund-Einreichung weiter.


## Abschluss: sämtliche aktuellen Teildateien in Google verarbeitet

Die direkte Einreichung ist vollständig abgeschlossen. Der abschließende Abgleich mit dem veröffentlichten Master enthält **1.435 aktuelle Dateien**, alle direkt eingereicht und in der angemeldeten Search Console als erfolgreich verarbeitet bestätigt. Die tatsächlichen Google-Zähler ergeben zusammen **664.999 erkannte Seiten-URLs**. Jede einzelne Zahl stimmt exakt mit dem zugehörigen öffentlichen XML überein: **0 Abweichungen, 0 offene Einreichungen, 0 offene Einzelberichte**.

Bei dieser letzten Fortsetzung hatte der reguläre Export erneut 14 inhaltsadressierte Serien-Dateien ersetzt. Auch diese aktuellen Versionen wurden eingereicht, öffentlich abgerufen und geprüft. Der danach erneut geladene Master stimmt exakt mit den 1.435 bestätigten Dateinamen überein; keine zusätzliche oder entfernte Datei blieb offen. Der frühere spanisch/italienische Lesefehler ist mit 203 erkannten URLs behoben. Drei weitere vorübergehend fehlerhafte Einzelberichte wurden gezielt erneut eingereicht und danach mit ihren vollständigen 4, 939 beziehungsweise 408 URLs erfolgreich bestätigt.

Der vollständige überprüfbare Dateinachweis mit jeder Sitemap-Adresse, dem tatsächlichen GSC-Zähler und dem XML-Sollwert ist unter [docs/evidence/gsc-sitemaps-2026-12-07.json](evidence/gsc-sitemaps-2026-12-07.json) versioniert. Zusätzlicher lokaler Checkpoint: `.local/gsc-all-sitemaps-final-2026-12-07.json`. Beide Arbeitslisten für verbleibende Einreichungen und Berichtskontrollen sind leer.

**Weiterhin getrennt offen:** Der Bericht des normalen Masterindex `/sitemap.xml` zeigt trotz erfolgreicher Verarbeitung als Index weiterhin 0 erkannte Seiten. Der vollständige URL-Nachweis stammt aus den direkt eingereichten Teildateien. Die automatische Index-Traversierung ist deshalb weiterhin nicht als repariert belegt; künftige neue inhaltsadressierte Dateiversionen benötigen diese automatische Verarbeitung oder erneute direkte Einreichungen. Die 664.999 erkannten Sprach-/Länder-URLs sind keine 664.999 unterschiedlichen Titel und kein Beleg für die Aufnahme sämtlicher Seiten in den Suchindex oder eine Ranking-Erholung.
