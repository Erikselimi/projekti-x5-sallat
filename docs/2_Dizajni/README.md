# Moduli 2 - Dizajnimi

## Palët e interesit
Nxënësit, mësuesit, administrata dhe klubet e shkollës.

## Kërkesat funksionale
1. Sistemi duhet të shfaqë sallat dhe statusin e tyre.
2. Përdoruesi i autorizuar duhet të krijojë rezervim.
3. Përdoruesi duhet të ndryshojë rezervimin.
5. Sistemi duhet të kërkojë rezervime sipas sallës ose personit.
6. Sistemi duhet të filtrojë rezervimet sipas statusit.
7. Përdoruesi duhet të anulojë rezervimin duke përdorur veprimin “Anulo”.
8. Rezervimi i ri duhet të marrë automatikisht statusin “Në pritje”; vetëm një rezervim aktiv mund të anulohet.

## Kërkesat jofunksionale
1. Aplikacioni duhet të jetë i përdorshëm në telefon dhe kompjuter.
2. Të dhënat duhet të ruhen pas rifreskimit.
3. Formulari duhet të shfaqë mesazhe të qarta gabimi në 2 sekonda.

## User stories
1. Si mësues, dua të kërkoj një sallë të lirë, që të organizoj orën.
2. Si administrator, dua të miratoj rezervime, që të shmangem konfliktet.
3. Si klubist, dua të anuloj rezervimin tim, që të lirësoj sallën.
4. Si administrator, dua të filtroj sipas statusit, që të shoh rezervimet aktive.
5. Si nxënës, dua të shoh orarin e sallave, që të marr pjesë në aktivitet.

## Skica e ekranit kryesor
Skica vektoriale e redaktueshme është [skica-ekranit.svg](skica-ekranit.svg).

## Entitetet
| Tabela | Atributet dhe rregullat |
|---|---|
| Salla | `id INT` PK; `emri VARCHAR(50)` NOT NULL, UNIQUE; `kapaciteti INT` NOT NULL, CHECK > 0 |
| Perdorues | `id INT` PK; `emri VARCHAR(60)` NOT NULL; `roli VARCHAR(20)` NOT NULL, DEFAULT 'Mesues'; `email VARCHAR(100)` UNIQUE, NULL lejohet |
| Rezervim | `id INT` PK; `salla_id INT` NOT NULL FK; `perdorues_id INT` NOT NULL FK; `data DATE` NOT NULL; `ora_fillimi TIME` NOT NULL; `ora_mbarimi TIME` NOT NULL, CHECK pas orës së fillimit; `statusi VARCHAR(20)` NOT NULL, DEFAULT 'Ne pritje' |
| Pajisje | `id INT` PK; `emri VARCHAR(60)` NOT NULL, UNIQUE |
| Salla_Pajisje | `salla_id INT` PK/FK, NOT NULL; `pajisje_id INT` PK/FK, NOT NULL; PK e përbërë parandalon lidhje të dyfishta |

## Matrica CRUD
| Roli | Salla | Rezervim | Përdorues | Pajisje |
|---|---|---|---|---|
| Administrator | CRU | CRUD | CRUD | CRUD |
| Mësues | R | CRUD për rezervimin e vet | R | R |
| Klubist | R | CR për rezervimin e vet | R | R |

## Normalizimi
Tabela e keqe `RezervimeKeq(id, salla, kapaciteti, perdoruesi, email, data, ora_fillimi, ora_mbarimi, pajisjet)` ruan pajisje me presje në një qelizë dhe përsërit të dhënat e sallës e përdoruesit në çdo rezervim.

| id | salla | kapaciteti | perdoruesi | email | pajisjet |
|---:|---|---:|---|---|---|
| 1 | Laboratori TIK | 30 | Mësuesi 1 | mesues1@example.com | Projektor, Laptop |
| 2 | Laboratori TIK | 30 | Mësuesi 2 | mesues2@example.com | Projektor, Laptop |

Anomalitë: **përditësim** i kapacitetit kërkon ndryshimin e shumë rreshtave; **futje** e një pajisjeje të re kërkon rezervim të rremë; **fshirje** e rezervimit të fundit mund të heqë edhe të vetmin shënim për pajisjen e sallës.

- 1NF: pajisjet ndahen në vlera atomike; çdo rresht identifikohet me PK.
- 2NF: në tabelën lidhëse me PK të përbërë, atributet varen nga e gjithë çifti `salla_id, pajisje_id`; atributet e sallës/pajisjes zhvendosen te entitetet e tyre.
- 3NF: emri/kapaciteti i sallës, të dhënat e përdoruesit dhe emri i pajisjes ruhen në tabelat përkatëse; `Rezervim` mban vetëm FK-të dhe atributet e rezervimit. `Salla_Pajisje` zgjidh marrëdhënien N:M.

## Testet e integritetit në bazë
Këto provohen pas `schema.sql` dhe `seed.sql` në phpMyAdmin. Nëse provohen, shënohet mesazhi real i gabimit; rezultatet më poshtë janë të pritshme dhe nuk pretendojnë ekzekutim.
1. Futje me çelës të huaj që nuk ekziston:
   `INSERT INTO Rezervim(id,salla_id,perdorues_id,data,ora_fillimi,ora_mbarimi) VALUES (99,999,1,'2026-12-20','10:00','11:00');`
   Rezultati i pritur: MySQL refuzon rreshtin për shkak të FK-së.
2. Futje jashtë CHECK:
   `INSERT INTO Salla(id,emri,kapaciteti) VALUES (99,'Salla Test',0);`
   Rezultati i pritur: MySQL refuzon rreshtin sepse kapaciteti nuk është më i madh se 0.

## Vendimi për anulim në vend të fshirjes
Në ndërfaqe ofrohet anulimi, jo fshirja fizike. Kështu ruhet historiku dhe mund të dallohet një rezervim që është anuluar nga një rezervim që nuk ka ekzistuar; statusi “Anuluar” e përjashton nga rezervimet aktive. Në demonstrim nuk ka identifikim përdoruesi apo kërkesa auditimi, prandaj kjo është zgjedhje e thjeshtë për gjurmueshmëri dhe jo kontroll sigurie.
