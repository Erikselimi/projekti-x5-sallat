# Moduli 1 - Bazat e zhvillimit

## Përshkrimi i aplikacionit
Aplikacioni është një web aplikacion për rezervimin e sallave të shkollës. Zgjidh problemin e përputhjeve të kohës dhe përdoret nga mësuesit, administratorët dhe klubet e shkollës për të kërkuar dhe rezervuar sallat.

## Arkitektura
- Frontend: HTML, CSS dhe JavaScript.
- Backend: nuk përdoret për këtë version statik; gjendja menaxhohet nga JavaScript.
- Baza e të dhënave: në aplikacion localStorage ruan rezervimet; në modelimin SQL ekziston MySQL.

```text
[Përdoruesi] -> [HTML/CSS/JavaScript] -> [localStorage]
                                      -> [MySQL në dokumentimin SQL]
```

## Faza e SDLC
Analizë: u identifikuan përdoruesit, sallat dhe rregullat e rezervimit.  
Projektim: u hartuan ekranet, entitetet, ERD dhe rregullat e të dhënave.  
Zhvillim: u krijua aplikacioni HTML/CSS/JavaScript.  
Testim: u krijuan test cases pozitive, negative dhe kufitare.  
Publikim: projekti publikohet në GitHub dhe GitHub Pages.  
Mirëmbajtje: aplikacioni përmirësohet me bazë të ankesave dhe gabimeve.

## Flowchart dhe pseudokodi
Funksioni kontrollon rezervimin e sallës: nëse plotësohen të gjitha fushat, për çdo rezervim ekzistues kontrollon nëse data, salla dhe intervali kohor përputhen.

```text
START
LEXO sallen, daten, oren_fillimit, oren_mbarimit
Nese fushat jane bosh
  SHFAQ gabim
PERNDryshe
  PER cdo rezervim
    Nese e njejta sallë, e njejta data dhe intervalet mbivendosen
      SHFAQ “Salla është e zënë”
      STOP
  SHFAQ “Rezervimi u ruajt”
STOP
```

## Teknologjitë
- HTML: strukturon formularin, tabelën dhe navigimin.
- CSS: krijon dizajnin responsiv dhe stilet e statusit.
- JavaScript: krijon shtimin, ndryshimin, fshirjen, filtrimin, validimin dhe localStorage.
- SQL: përkufizon tabelat, lidhjet dhe të dhënat e fillestare.

## Tabelat
- `salla`: sallat dhe kapaciteti.
- `perdorues`: përdoruesit dhe rolet.
- `rezervim`: rezervimet me datën dhe oraret.
- `pajisje`: pajisjet e sallave.
- `salla_pajisje`: lidhja N:M midis sallave dhe pajisjeve.

## Licenca
Projketi përdor licencën MIT. Fontet dhe ikonat përdoren nga sistemet e integruara të pamjes/AI; nuk ka burime të jashtme me atribucion të kërkuar.

## Çmimi i projektit
Formula: orët × vlera e orës + shpenzimet + fitimi.

Shembull: 30 orë × 4 EUR = 120 EUR; shpenzimet 20 EUR; fitimi 40 EUR; çmimi përfundimtar = 180 EUR.
