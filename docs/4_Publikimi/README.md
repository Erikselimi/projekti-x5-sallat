# Moduli 4 - Publikimi

## Plani i publikimit
- Mjediset: zhvillim lokal, GitHub repository publik, GitHub Pages.
- Hapat: ruajtja e kodit, verifikimi lokal, commit/push, publikimi nga dega `main`, verifikimi online në GitHub Pages.
- Komponentët e serverit: GitHub Pages shërben skedarët statikë; aplikacioni nuk kërkon server të veçantë.
- Siguria: përdoren vetëm të dhëna fiktive; nuk ka fjalëkalime, çelësa, API ose hyrje me llogari. Të dhënat ruhen veçmas në localStorage të shfletuesit. Përmbajtja e përdoruesit shfaqet me `textContent`.
- Rollback: rikthimi në commit-in më të fundit të qëndrueshëm përmes GitHub dhe ripublikimi i Pages.

## Smoke test
| Nr. | Kontrolli | Rezultati i verifikimit |
|---|---|---|
| 1 | Faqja publike u përgjigj dhe dha titullin e aplikacionit | Kalon: HTTP 200, 20.12.2026 |
| 2 | Pa gabime JavaScript ose kërkesa të dështuara | Kalon në kontrollin lokal në Chrome |
| 3 | Statistikat shfaqen | Kalon: kartat shfaqin numrat e të dhënave fillestare |
| 4 | Shto, ndrysho dhe fshi | Kalon në kontrollin lokal në Chrome |
| 5 | Kërkimi dhe filtrimi | Kalon në kontrollin lokal në Chrome |
| 6 | Të dhënat mbeten pas rifreskimit | Kalon në kontrollin lokal në Chrome |
