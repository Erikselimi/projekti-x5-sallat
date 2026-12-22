# Projekti X-5: Rezervimi i Sallave të Shkollës

Aplikacion demonstrues web për shikimin dhe menaxhimin e rezervimeve të sallave të shkollës.

## Funksionet
- Shfaqja dhe filtrimi i rezervimeve sipas sallës, personit dhe statusit.
- Shtimi i rezervimeve me validim dhe kontroll të mbivendosjes së orareve.
- Ndryshimi dhe anulimi i rezervimeve; anulimi ruan historikun dhe e heq rezervimin nga ato aktive.
- Zgjedhje nga 10 salla të ndara në grupe.
- Statistika për numrin e rezervimeve.
- Ruajtja e përbashkët në Supabase pas konfigurimit të projektit.
- Identifikimi me email për përdoruesit e ftuar; përditësimet live sinkronizohen mes shfletuesve.
- Ndërfaqe që përshtatet me ekranet e telefonit dhe kompjuterit.

## Teknologjitë
HTML5, CSS3, JavaScript, Supabase Auth, PostgreSQL/Supabase dhe SQL.

HTML/CSS/JS shërbehen si faqe statike. Supabase ofron autentikimin, API-n dhe databazën e përbashkët. Lidhja nuk funksionon derisa të krijohet projekti Supabase, të ekzekutohet `supabase/schema.sql` dhe të vendosen URL-ja e projektit dhe publishable key në `js/supabase-config.js`; hapat janë te [udhëzuesi](supabase/SETUP.md). Publishable key është për klientin publik dhe politikat RLS kufizojnë shkrimin te përdoruesit e autentikuar; mos vendos `service_role` key në frontend.

Një rezervim i ri fillon si **Në pritje**. Veprimi **Anulo** e kalon rezervimin në **Anuluar**, që do të thotë se nuk është më aktiv dhe nuk e bllokon orarin.

## Si hapet
1. Ndiq [udhëzuesin e konfigurimit Supabase](supabase/SETUP.md), pastaj hap `index.html` me Live Server.
2. Identifikohu me email të ftuar dhe përdor “+ Rezervim i ri”.
3. `database/schema.sql` dhe `database/seed.sql` mbeten modeli MySQL i detyrës; aplikacioni online përdor PostgreSQL në Supabase.

## Hapat dhe mjetet e programimit
U krijua struktura semantike HTML, pastaj pamja responsive në CSS. Më pas u shtua vargu i rezervimeve në JavaScript, CRUD, kërkimi, filtrimi, validimi dhe ruajtja lokale. Faqja u kontrollua në Chrome. Mjetet e përdorura për kodin janë Visual Studio Code, Chrome dhe Git/GitHub.

## Pamja e aplikacionit
![Paneli kryesor i aplikacionit](docs/assets/screenshot.jpg)

## GitHub Pages
[Hap faqen ekzistuese](https://erikselimi.github.io/projekti-x5-sallat/). Lidhja e databazës nuk është aktive derisa të shtohet konfigurimi Supabase sipas udhëzuesit.

## IA dhe autorësia
IA u përdor për ndihmë në strukturimin e dokumentacionit dhe implementimin e aplikacionit. Autori e rishikon dhe e shpjegon vetë punën. Autori: X-5 · 2026/2027 · SHME “Gjin Gazulli”, Prishtinë.

## Materialet dhe licenca
Shih [listën e materialeve të huaja](docs/MATERIALET_E_HUAJA.md). Projekti është nën licencën MIT; shih [LICENSE](LICENSE).
