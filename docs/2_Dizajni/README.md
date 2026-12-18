# Moduli 2 - Dizajnimi

## Palët e interesit
Nxënësit, mësuesit, administrata, personeli i bibliotekës dhe klubet e shkollës.

## Kërkesat funksionale
1. Sistemi duhet të shfaqë sallat dhe statusin e tyre.
2. Përdoruesi i autorizuar duhet të krijojë rezervim.
3. Përdoruesi duhet të ndryshojë rezervimin.
4. Përdoruesi duhet të fshijë rezervimin.
5. Sistemi duhet të kërkojë rezervime sipas sallës ose personit.
6. Sistemi duhet të filtrojë rezervimet sipas statusit.

## Kërkesat jofunksionale
1. Aplikacioni duhet të jetë i përdorshëm në telefon dhe kompjuter.
2. Të dhënat duhet të ruhen pas rifreskimit.
3. Formulari duhet të shfaqë mesazhe të qarta gabimi në 2 sekonda.

## User stories
1. Si mësues, dua të kërkoj një sallë të lirë, që të organizoj orën.
2. Si administrator, dua të miratoj rezervime, që të shmangem konfliktet.
3. Si klubist, dua të anuloj rezervimin tim, që të lirësoj sallën.
4. Si bibliotekar, dua të filtroj sipas statusit, që të shoh rezervimet aktive.
5. Si nxënës, dua të shoh orarin e sallave, që të marr pjesë në aktivitet.

## Entitetet
| Tabela | Atributet dhe rregullat |
|---|---|
| Salla | id PK; emri VARCHAR(50) NOT NULL UNIQUE; kapaciteti INT NOT NULL CHECK > 0 |
| Perdorues | id PK; emri VARCHAR(60) NOT NULL; roli ENUM NOT NULL; email VARCHAR(100) UNIQUE |
| Rezervim | id PK; salla_id FK; perdorues_id FK; data DATE NOT NULL; ora_fillimi TIME NOT NULL; ora_mbarimi TIME NOT NULL |
| Pajisje | id PK; emri VARCHAR(60) NOT NULL UNIQUE |
| SallaPajisje | salla_id PK/FK; pajisje_id PK/FK |

## Matrica CRUD
| Roli | Salla | Rezervim | Përdorues | Pajisje |
|---|---|---|---|---|
| Administrator | CRU | CRUD | CRUD | CRUD |
| Mësues | R | CRUD për rezervimin e vet | R | R |
| Klubist | R | CR për rezervimin e vet | R | R |

## Normalizimi
Tabela e paharmonizuar mund të ruajë një rezervim me listë pajisjesh në një kolonë dhe emrin e përdoruesit në të njëjtin rresht.
Anomali: shtimi i pajisjeve mund të kopjojë përdoruesin; ndryshimi i emrit të sallas mund të shkaktojë inconsistency; fshirja e rezervimit mund të humbë informacionin e pajisjes.

- 1NF: çdo qelizë ka një vlerë dhe çelësi primar përcaktohet.
- 2NF: atribute të pavarura hiqen nga çelësi i përbërë.
- 3NF: emrat e përdoruesve, sallave dhe pajisjeve vendosen në tabela më vete dhe rezervimi ruan vetëm çelësat e huaj.

## Testet e integritetit në bazë
1. Futje me çelës të huaj që nuk ekziston:
   `INSERT INTO Rezervim(id,salla_id,perdorues_id,data,ora_fillimi,ora_mbarimi) VALUES (99,999,1,'2026-12-20','10:00','11:00');`
   Rezultati i pritur: MySQL refuzon rreshtin për shkak të FK-së.
2. Futje jashtë CHECK:
   `INSERT INTO Salla(id,emri,kapaciteti) VALUES (99,'Salla Test',0);`
   Rezultati i pritur: MySQL refuzon rreshtin sepse kapaciteti nuk është më i madh se 0.
