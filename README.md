# MSYS Trainer til Windows

MSYS Trainer som et almindeligt Windows-program. Det træner AVR C og assembly på ATmega2560: noter, øvelser, prøveeksamener, simulatorer, formler og opslag. Programmet er på dansk.

**Programmet kører helt offline.** Det kræver ingen installation og ingen internetforbindelse, og det spærrer selv for al netadgang.

Findes også til browseren: [MSYS-TRAINER](https://github.com/chr-asdfgh/MSYS-TRAINER).

## Hent programmet
1. Gå til [**Releases**](https://github.com/chr-asdfgh/MSYS-PROGRAM/releases/latest), og hent zip-filen.
2. Pak hele zip-filen ud (højreklik → **Udpak alle**).
3. Dobbeltklik på **MSYS Trainer.exe**.

Programmet er ikke signeret, så Windows viser måske en blå boks. Tryk **Flere oplysninger** → **Kør alligevel**. Det kræver 64-bit Windows 10 eller 11 og fylder cirka 360 MB, når det er pakket ud.

## Må jeg bruge det til eksamen?
> [!IMPORTANT]
> Programmet bruger hverken internet eller AI, mens det er åbent. Det betyder **ikke**, at det automatisk er tilladt til eksamen. Det indeholder noter, formler og beregnere, og reglerne kan ændre sig.
>
> **Tjek kursuskataloget, og kontakt din vejleder eller den kursusansvarlige, før du bruger det til eksamen.**

## Godt at vide
- En del af spørgsmålene er lavet med hjælp fra AI ud fra kursets noter, så der kan være fejl. Siden **Forbehold** i programmet viser de kendte.
- Dine svar gemmes kun på din egen computer. Brug **Eksportér** og **Importér** til at flytte dem.

## Byg det selv
Kræver [Node.js](https://nodejs.org).

```
npm install
npm run offentlig
```

Programmet ligger derefter i `offentlig/MSYS Trainer-win32-x64`. Kør `npm test` for at teste det.

Programmet er bygget med [Electron](https://www.electronjs.org). Licenserne for Electron og Chromium følger med i mappen.
