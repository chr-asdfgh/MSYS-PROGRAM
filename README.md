<p align="center"><img src="app/img/logo.png" alt="MSYS Trainer" width="160"></p>

# MSYS Trainer til Windows

Et offline øveprogram til eksamen i **MSYS**: AVR assembly og C på **ATmega2560**. Programmet samler noter, quizzer, opgaver med nye tal hver gang, prøveeksamener, lommeregnere og simulatorer, der viser, hvad der sker i registrene trin for trin.

**Alt kører helt offline i programmets eget vindue.** Der er ingen installation, ingen login og ingen internetforbindelse. Programmet spærrer selv for al netadgang.

[**⬇ Hent programmet**](https://github.com/chr-asdfgh/MSYS-PROGRAM/releases/latest) · Vil du hellere bruge en browser? Se [MSYS TRAINER](https://github.com/chr-asdfgh/MSYS-TRAINER).

> ⚠ **Der kan være fejl.** Programmet er lavet af en studerende som et hjælpemiddel og er ikke officielt kursusmateriale. Noter, svar, formler og simulatorer kan indeholde fejl. Tjek altid med slides, hvis noget ser forkert ud, og **giv besked om fejl** (se [Fundet en fejl?](#fundet-en-fejl)).

## Må jeg bruge det til eksamen?

> [!IMPORTANT]
> Programmet bruger hverken internet eller AI, mens det er åbent. Det betyder **ikke**, at det automatisk er tilladt til eksamen. Det indeholder noter, formler og beregnere, og reglerne kan ændre sig.
>
> **Tjek kursuskataloget, og kontakt din vejleder eller den kursusansvarlige, før du bruger det til eksamen.**

## Kom i gang

1. Gå til [**Releases**](https://github.com/chr-asdfgh/MSYS-PROGRAM/releases/latest), og hent zip-filen under **Assets**.
2. Pak hele zip-filen ud (højreklik → **Udpak alle**).
3. Dobbeltklik på **MSYS Trainer.exe**.

Programmet er ikke signeret, så Windows viser måske en blå boks. Tryk **Flere oplysninger** → **Kør alligevel**. Alle filerne i mappen skal blive sammen, så lav en genvej, hvis du vil have et ikon på skrivebordet.

Det kræver 64-bit Windows 10 eller 11 og fylder cirka 360 MB, når det er pakket ud.

Dit fremskridt gemmes kun på din egen computer. Brug **Eksportér** og **Importér** i topmenuen for at flytte det, fx fra browserudgaven.

## Hvad er der i?

### Lektioner
- **Noter** til L02–L19 og to opslagsnoter (timere og ekstra noter).
- **249 quizspørgsmål** med forklaring til hvert svar.
- Forkerte svar kommer på **fejllisten**, så du kan øve dem igen.

### Træning
Nye, tilfældige opgaver hver gang. Bagefter vises hele mellemregningen.

- Assembly: cyklusser, løkker og delay-tid
- AVR C: læs timerkode, løkker, typer og overløb
- Timere: Normal, CTC, prescaler og PWM
- Stack: PUSH, POP, CALL og RET
- Talsystemer: binær, hex, 2-komplement, flag, BCD og bitoperationer

### Prøveeksamen
Hvert sæt har 22 multiple choice-spørgsmål med nye tal hver gang.

| Sæt | Indhold |
|---|---|
| Som eksamen F23 | Samme emner og point som sættet fra F23 |
| Som testeksamen 2026 | Samme emner og point som testeksamen 2026 |
| Genererede spørgsmål 1, 2 og 3 | Emner, de to andre sæt ikke dækker. Lavet af AI ud fra noterne |
| Blandet | Et udvalg på tværs af sættene |

Spørgsmålene er skrevet til programmet og er ikke kopier af de rigtige eksamenssæt. Knappen **Se svar på tidligere forsøg** viser, hvad du svarede, hvad det rigtige svar var, og hvorfor.

### Simulering
Gå koden igennem trin for trin, og se registrene ændre sig: stack, timere (Normal og CTC), PWM, UART, ADC og interrupts.

### Lommeregnere
- **Formler:** skriv tal direkte ind i formlen, og find den variabel, du mangler.
- **Cyklustæller** til assembly-delays.
- **Register-hjælper:** vælg timer, mode og prescaler, og få bittene.
- **Aflæs register:** indtast bittene i et kontrolregister (timer, ADC, UART eller eksterne interrupts), og se, hvad de betyder.
- **Læs timerkode:** indtast registerværdierne, og få mode, tid, frekvens og duty.
- **Programmør-lommeregner:** bin, hex, dec, oct, BCD og Gray, med flag.

### Opslag og manual
Opslag har registertabeller, prescalere og formler. Manualen i sidemenuen forklarer kort, hvordan hver del bruges.

## Godt at vide

- Noterne er en studerendes egne noter ud fra forelæsningerne. De er **ikke officielt kursusmateriale**.
- Formlerne følger **slides**. Hvor databogen eller lærebogen siger noget andet, står det ved formlen og under **Forbehold** i topmenuen.
- Programmet er en selvstændig udgave af [MSYS TRAINER](https://github.com/chr-asdfgh/MSYS-TRAINER). De to opdateres hver for sig.

## Fundet en fejl?

1. Gå til fanen **Issues** her på GitHub, og klik **New issue**.
2. Skriv **hvor** fejlen er (fx "L14 noter §2" eller "Simulering → PWM").
3. Skriv **hvad** der er forkert, og hvad der burde stå. Henvis gerne til slide-nummeret.

## For udviklere

Programmet er ren HTML, CSS og JavaScript, pakket med [Electron](https://www.electronjs.org). Det kræver [Node.js](https://nodejs.org) at bygge det.

```bash
npm install
npm run offentlig    # bygger programmet i offentlig/
npm test             # starter det byggede program og tester det
```

| Fil eller mappe | Indhold |
|---|---|
| `main.js` | Vinduet, menuen og spærringen for internet |
| `app/` | Selve MSYS Trainer |
| `byg.mjs` | Pakker det hele til en exe |
| `test.mjs` | Tester den færdige exe |

Licenserne for Electron og Chromium følger med i programmappen.
