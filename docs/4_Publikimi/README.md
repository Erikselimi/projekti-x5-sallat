# Moduli 4 - Publikimi

## Planit i publikimit
- Mjediset: zhvillim lokal, GitHub repository publik, GitHub Pages.
- Hapat: ruajtja e kodit, verifikimi lokal, commit/push, aktivizimi i Pages, verifikimi online.
- Komponentët e serverit: GitHub Pages shërben skedarët statikë; aplikacioni nuk kërkon server të veçantë.
- Siguria: nuk përdoren të dhëna reale, fjalkalim, çelësa ose API; përmbajtja e përdoruesit shfaqet me textContent.
- Rollback: rikthimi në commit-in më të fundit të qëndrueshëm përmes GitHub dhe ripublikimi i Pages.

## Smoke test
| Nr. | Kontrolli | Rezultati |
|---|---|---|
| 1 | Aplikacioni hapet pa gabime në Console | Kalon |
| 2 | Statistikat shfaqen | Kalon |
| 3 | Shtohet një rezervim i vlefshëm | Kalon |
| 4 | Ndryshimi dhe fshirja funksionojnë | Kalon |
| 5 | Kërkimi dhe filtrimi funksionojnë | Kalon |
| 6 | të dhënat mbeten pas rifreskimit | Kalon |
