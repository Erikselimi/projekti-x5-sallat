# Projekti X-5: Rezervimi i Sallave të Shkollës

Aplikacion demonstrues web për shikimin dhe menaxhimin e rezervimeve të sallave të shkollës.

## Funksionet
- Shfaqja dhe filtrimi i rezervimeve sipas sallës, personit dhe statusit.
- Shtimi i rezervimeve me validim dhe kontroll të mbivendosjes së orareve.
- Ndryshimi, anulimi dhe fshirja e rezervimeve.
- Zgjedhje nga 10 salla të ndara në grupe.
- Statistika për numrin e rezervimeve.
- Ruajtja në `localStorage` pas rifreskimit.
- Ndërfaqe që përshtatet me ekranet e telefonit dhe kompjuterit.

## Teknologjitë
HTML5, CSS3, JavaScript, `localStorage` dhe SQL (modeli i databazës).

Kjo është faqe statike: nuk ka PHP, backend, hyrje me llogari, apo databazë të lidhur. Ndryshimet ruhen vetëm në shfletuesin dhe pajisjen ku bëhen; vizitorët e tjerë nuk i ndajnë ato të dhëna. Skedarët SQL janë modelim për detyrën dhe nuk përdoren nga aplikacioni.

Një rezervim i ri fillon si **Në pritje**. Veprimi **Anulo** e kalon rezervimin në **Anuluar**, që do të thotë se nuk është më aktiv dhe nuk e bllokon orarin.

## Si hapet
1. Hap `index.html` në shfletues ose përdor Live Server.
2. Zgjidh “+ Rezervim i ri” për të hapur formularin.
3. Për të parë modelin e databazës, ekzekuto fillimisht `database/schema.sql`, pastaj `database/seed.sql` në një instalim lokal MySQL/phpMyAdmin.

## Hapat dhe mjetet e programimit
U krijua struktura semantike HTML, pastaj pamja responsive në CSS. Më pas u shtua vargu i rezervimeve në JavaScript, CRUD, kërkimi, filtrimi, validimi dhe ruajtja lokale. Faqja u kontrollua në Chrome. Mjetet e përdorura për kodin janë Visual Studio Code, Chrome dhe Git/GitHub.

## Pamja e aplikacionit
![Paneli kryesor i aplikacionit](docs/assets/screenshot.jpg)

## GitHub Pages
[Hap aplikacionin online](https://erikselimi.github.io/projekti-x5-sallat/)

## IA dhe autorësia
IA u përdor për ndihmë në strukturimin e dokumentacionit dhe implementimin e aplikacionit. Autori e rishikon dhe e shpjegon vetë punën. Autori: X-5 · 2026/2027 · SHME “Gjin Gazulli”, Prishtinë.

## Materialet dhe licenca
Shih [listën e materialeve të huaja](docs/MATERIALET_E_HUAJA.md). Projekti është nën licencën MIT; shih [LICENSE](LICENSE).
