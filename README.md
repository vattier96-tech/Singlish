# Singlish

Aplikacja do nauki angielskiego (i innych języków) przez piosenki i kurs prowadzony przez AI.
Cała aplikacja to **jeden samodzielny plik** `index.html` (HTML + CSS + JS, baza Firebase Firestore, AI przez Gemini).

## Struktura repozytorium

```
index.html          # działająca strona (aktualnie v21) – publikowana na GitHub Pages
public/audio/       # paczka dźwięków (WAV) + INSTRUKCJA.txt
tests/t21.mjs       # test dymny (smoke test) wersji v21 na atrapie DOM
```

## Zasady, żeby nie wracał bałagan

- Edytujemy bezpośrednio `index.html` – nie trzymamy w repo kopii `base_vXX.html`, `plik (1).js` itp.
- Starsze wersje zawsze można odzyskać z historii Git (`git log`, `git checkout <commit> -- <plik>`).
- Jeśli potrzebny jest jeden aktualny test, nadpisujemy `tests/` zamiast dodawać kolejne numerowane kopie.


## Wielomodelowy system AI (Firebase)

Aplikacja korzysta z jednego punktu wejścia `aiRouter` w Firebase Cloud Functions (region `europe-west1`). Nowy router pobiera klucze dostawców z Firebase Secret Manager. W kodzie strony pozostawiono tymczasowy mechanizm zgodności ze starym Gemini (klucz zapisany wcześniej w ustawieniach Firestore/przeglądarce); po uruchomieniu backendu trzeba go usunąć w osobnym kroku migracji.

### Podział zadań

- **Gemini 3.5 Flash** – generowanie ćwiczeń, słownictwa, kursów i analiza nagrań wymowy.
- **OpenAI GPT-4.1 mini** – sprawdzanie odpowiedzi ucznia i ocena poprawności.
- **Claude Sonnet 5.5** – rozmowy z uczniem i asystentem w trakcie lekcji.
- Gdy klucz danego dostawcy nie jest dostępny, router korzysta z Gemini jako modelu zapasowego.

### Wdrożenie backendu

Wymagany jest plan Firebase **Blaze** (Cloud Functions i Secret Manager mogą generować opłaty), Node.js 20 oraz Firebase CLI.

1. W Firebase/Google Cloud włącz rozliczenia projektu `singlish-20941`.
2. W terminalu, w katalogu repozytorium, zaloguj Firebase CLI: `firebase login`.
3. Ustaw klucze jako sekrety (nie wklejaj ich do repozytorium ani do kodu strony):
   - `firebase functions:secrets:set GEMINI_API_KEY`
   - `firebase functions:secrets:set OPENAI_API_KEY`
   - `firebase functions:secrets:set ANTHROPIC_API_KEY`
4. Wdróż funkcję: `firebase deploy --only functions:aiRouter`.

Frontend najpierw próbuje użyć `aiRouter`. Do czasu wdrożenia funkcji zachowuje zgodność ze starym wywołaniem Gemini, aby nie wyłączyć obecnej nauki. Po wdrożeniu nowe wywołania przechodzą przez Firebase Functions; po potwierdzeniu działania usuniemy stary klucz z przeglądarki i Firestore.

### Ochrona kosztów

Funkcja ogranicza liczbę wywołań do 25 na minutę na adres IP/użytkownika, odrzuca zbyt duże żądania i zapisuje metadane wykorzystania do kolekcji `aiUsage` (bez treści rozmów). Wartość limitu można zmienić w `functions/index.js`.
