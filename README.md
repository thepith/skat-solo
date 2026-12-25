# Skat Solo

Skat allein gegen zwei Computergegner, direkt im Browser. Ohne Anmeldung, ohne Server, nach dem ersten Laden auch offline.

**Spielen:** https://thepith.github.io/skat-solo/

## Installation

1. Öffne die Adresse oben einmal mit Internetverbindung.
2. Wähle im Menü des Browsers „Zum Startbildschirm“ oder „App installieren“.

Du kannst auch einfach im Browser spielen. Entscheide dich am besten für einen der beiden Wege, denn App und Browser können getrennte Spielstände haben.

**Updates** kommen von selbst, wenn du die App mit Internetverbindung öffnest. Punkteliste und laufendes Spiel bleiben erhalten.

**Dein Spielstand** liegt nur auf deinem Gerät. Er geht verloren, wenn du im Browser die Website-Daten löschst.

## Bedienung

- **Reizen:** Tippe auf den Reizwert, „Ja“ oder „Passe“.
- **Skat aufnehmen:** Tippe zwei Karten zum Drücken an, wähle dein Spiel und sage es an.
- **Handspiel:** Tippe auf „Hand spielen“. Bei Farbspiel und Grand kannst du Schneider oder Schwarz ansagen.
- **Karte spielen:** Tippe sie an. Spielbare Karten sind gelb umrandet, die anderen abgedunkelt.
- **Letzter Stich:** Du kannst ihn ansehen, solange du im laufenden Stich noch keine Karte gespielt hast.
- **Tipp:** Schlägt dir einen Zug vor, auch beim Reizen und Drücken. Der Tipp kennt nur, was du auch weißt, und kann falsch liegen.
- **Wer spielt:** Der Alleinspieler ist gelb hinterlegt, mit dem angesagten Spiel. Spielst du selbst, ist deine Zeile gelb.
- **Punkte:** Zeigt die Liste aller Spiele, das neueste oben.
- **Optionen, Schwierigkeit:** Leicht, Mittel oder Schwer. Gilt ab dem nächsten Zug der Gegner.
- **Optionen, Partie neu starten:** Löscht nach einer Rückfrage die Punkteliste und das laufende Spiel. Die Schwierigkeit bleibt.

Du kannst die App jederzeit schließen. Das Spiel geht an derselben Stelle weiter.

## Regeln

Grundlage ist die [Internationale Skatordnung](https://dskv.de/app/uploads/sites/18/2020/08/ISKO.pdf).

### Ablauf

32 Karten: Jeder bekommt zehn, zwei liegen im Skat. Mittelhand reizt Vorhand, danach reizt Hinterhand (hier der Geber) den Übriggebliebenen. Wer das Reizen gewinnt, spielt allein gegen die beiden anderen. Passen alle, wird neu gegeben.

Vorhand spielt zum ersten Stich aus, danach immer, wer den Stich gemacht hat. Farbe muss bedient werden. Wer nicht bedienen kann, darf jede Karte spielen.

### Spiele

| Spiel | Trumpf | Grundwert |
|---|---|---|
| Karo, Herz, Pik, Kreuz | Buben und die Farbe | 9, 10, 11, 12 |
| Grand | nur die Buben | 24 |
| Null | keiner, du darfst keinen Stich bekommen | 23, Hand 35, ouvert 46, ouvert Hand 59 |

- **Buben:** Kreuz schlägt Pik, Pik schlägt Herz, Herz schlägt Karo.
- **Reihenfolge der übrigen Karten:** Ass, 10, König, Dame, 9, 8, 7.
- **Reihenfolge bei Null:** Ass, König, Dame, Bube, 10, 9, 8, 7.
- **Augen:** Ass 11, Zehn 10, König 4, Dame 3, Bube 2, der Rest 0. Zusammen sind es 120.

Farbspiel und Grand gewinnt der Alleinspieler mit 61 Augen. Der Skat zählt für ihn mit.

### Spielwert

Der Grundwert wird mit der Summe dieser Stufen malgenommen:

- **Spitzen:** Wie viele der höchsten Trümpfe lückenlos vorhanden sind („mit“) oder fehlen („ohne“). Der Skat zählt dazu.
- **Spiel:** 1
- **Hand:** 1
- **Schneider:** 1, wenn eine Seite höchstens 30 Augen hat
- **Schneider angesagt:** 1, nur bei Handspiel, nötig sind 90 Augen
- **Schwarz:** 1, wenn eine Seite keinen Stich hat
- **Schwarz angesagt:** 1, nur bei Handspiel, nötig sind alle Stiche

Beispiel: Kreuz mit 2, einfach gewonnen, ist (2 + 1) × 12 = 36.

Gewonnene Spiele zählen den Spielwert, verlorene das Doppelte als Minus.

**Überreizt:** Ist das Spiel am Ende weniger wert als gereizt, ist es verloren. Gerechnet wird dann das nächste Vielfache des Grundwerts, das den Reizwert erreicht, und das doppelt. Beispiel: Herz bei gereizten 48 ergibt 50, also −100.

### Was die App anders macht oder weglässt

- Offene Farbspiele und offener Grand fehlen.
- Null ist nur wählbar, wenn sein Wert für den Reizwert reicht.
- Aufgeben und Abkürzen gibt es nicht, jedes Spiel wird zu Ende gespielt. Null endet mit dem ersten Stich des Alleinspielers.
- Gezählt werden die reinen Spielpunkte, ohne Turnierzuschläge.

## Computergegner

Anna und Ben kennen nur ihre eigenen Karten und das, was am Tisch offen zu sehen ist. Daraus stellen sie sich viele mögliche Kartenverteilungen vor, spielen sie durch und wählen den Zug, der im Schnitt am besten abschneidet. Als Gegenspieler rechnen sie als Team.

Die Schwierigkeit bestimmt, wie viele Verteilungen sie durchdenken: je weniger, desto mehr Fehler. Schummeln tun sie auf keiner Stufe, und der Tipp rechnet immer mit voller Stärke.
