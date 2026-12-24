# Singlish

Aplikacja do nauki angielskiego (i innych języków) przez piosenki i kurs prowadzony przez AI.
Cała aplikacja to **jeden samodzielny plik** `index.html` (HTML + CSS + JS, baza Firebase Firestore, AI przez Gemini).

## Struktura repozytorium

```
index.html          # działająca strona (aktualnie v22) – publikowana na GitHub Pages
public/audio/       # paczka dźwięków (WAV) + INSTRUKCJA.txt
tests/smoke.mjs     # test dymny uruchamiający kod prosto z index.html (atrapa DOM)
```

## Zasady, żeby nie wracał bałagan

- Edytujemy bezpośrednio `index.html` – nie trzymamy w repo kopii `base_vXX.html`, `plik (1).js` itp.
- Starsze wersje zawsze można odzyskać z historii Git (`git log`, `git checkout <commit> -- <plik>`).
- Jeśli potrzebny jest jeden aktualny test, nadpisujemy `tests/` zamiast dodawać kolejne numerowane kopie.

## Testy

```
npm test
```

Test uruchamia się też automatycznie na GitHubie przy każdym pushu i pull requeście.
