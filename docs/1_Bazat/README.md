# Moduli 1 - Bazat e zhvillimit

## Përshkrimi i aplikacionit
Aplikacioni është një web aplikacion për rezervimin e sallave të shkollës. Zgjidh problemin e përputhjeve të kohës dhe përdoret nga mësuesit, administratorët dhe klubet e shkollës për të kërkuar dhe rezervuar sallat.

## Arkitektura në tri shtresa
- Ndërfaqja: HTML, CSS dhe JavaScript në shfletues.
- Shërbimet/backend-i: Supabase Auth dhe API-ja e databazës; rezervimet sinkronizohen për përdoruesit e identifikuar.
- Të dhënat: PostgreSQL i menaxhuar nga Supabase. Skedarët `database/schema.sql` dhe `database/seed.sql` janë modeli MySQL i detyrës.

```text
[Përdoruesi] -> [HTML/CSS/JavaScript]
             -> [Supabase Auth/API] -> [PostgreSQL]
```

## Faza e SDLC
Analizë: u identifikuan përdoruesit, sallat dhe rregullat e rezervimit.  
Projektim: u hartuan ekranet, entitetet, ERD dhe rregullat e të dhënave.  
Zhvillim: u krijua aplikacioni HTML/CSS/JavaScript.  
Testim: u krijuan test cases pozitive, negative dhe kufitare.  
Publikim: projekti publikohet në GitHub dhe GitHub Pages.  
Mirëmbajtje: aplikacioni përmirësohet me bazë të ankesave dhe gabimeve.

## Flowchart dhe pseudokodi
Flowchart-i dhe pseudokodi për kontrollimin e konfliktit të orareve janë në [flowchart.md](flowchart.md).

## Teknologjitë
- HTML: strukturon formularin, tabelën dhe navigimin.
- CSS: krijon dizajnin responsiv dhe stilet e statusit.
- JavaScript: krijon shtimin, ndryshimin, anulimin, filtrimin dhe validimin; dërgon kërkesa te Supabase.
- SQL: përkufizon tabelat, lidhjet dhe të dhënat e fillestare.

## Tabelat
- `salla`: sallat dhe kapaciteti.
- `perdorues`: përdoruesit dhe rolet.
- `rezervim`: rezervimet me datën dhe oraret.
- `pajisje`: pajisjet e sallave.
- `salla_pajisje`: lidhja N:M midis sallave dhe pajisjeve.

## Licencat e materialeve
Kodi i projektit përdor MIT (shih `LICENSE`). Fonti Arial është font sistemi i pajisjes së përdoruesit. Nuk përdoren fotografi ose ikona të jashtme. Shih [listën e materialeve](../MATERIALET_E_HUAJA.md).

## Privatësia dhe qasja
Pas konfigurimit, rezervimet ruhen në databazën e përbashkët Supabase dhe shfaqen vetëm pasi përdoruesi të identifikohet me email të ftuar. Politikat RLS bllokojnë leximin dhe ndryshimin nga vizitorët e paidentifikuar. Përdoruesit e ftuar mund t'i shohin dhe menaxhojnë të gjitha rezervimet, prandaj ftohen vetëm persona që kanë nevojë për këtë qasje. Formulari ruan emrin e rezervuesit; përdoren vetëm të dhëna të nevojshme për planifikimin, jo informacione të ndjeshme. Publishable key është publik, ndërsa çelësat sekretë dhe fjalëkalimi i databazës nuk vendosen në frontend.

## Çmimi i projektit
Formula: orët × vlera e orës + shpenzimet + fitimi.

Shembull: 30 orë × 4 EUR = 120 EUR; shpenzimet 20 EUR; fitimi 40 EUR; çmimi përfundimtar = 180 EUR.
