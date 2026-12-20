# Moduli 3 - Testimi

## Plani i testimit
- Qëllimi: kontrollohet korrektësia e validimit, rezervimit, kërkimit, fshirjes dhe ruajtjes.
- Fushëveprimi: desktop dhe mobile, CRUD rezervimesh, filtrimi, statistika dhe localStorage.
- Mjedisi: Chrome në Windows; server lokal me Live Server ose hapje e drejtpërdrejtë.
- Të dhënat: emra dhe salla fiktive.
- Orari: testet kryhen para publikimit dhe pas çdo ndryshimi të madh.
- Kriteret e përfundimit: 10 test cases kalojnë, nuk ka gabime kritike dhe aplikacioni hapet në Pages.

## Rishkrimi i dy kërkesave të paqarta
- RF2: “Përdoruesi duhet të krijojë rezervim.” Rishkrim: Përdoruesi duhet të fusë sallën, datën, orët dhe emrin; rezervimi nuk ruhet nëse plotësimi është i pavlefshëm.
- RF6: “Sistemi duhet të filtrojë sipas statusit.” Rishkrim: Zgjedhja e statusit duhet të shfaqë vetëm rreshtat me vlerën e saktë ose “Të gjitha”.

## Vlerësimi i rrezikut
| Funksioni | Gjasë 1-5 | Dëm 1-5 | Prioritet |
|---|---:|---:|---|
| Ruajtja lokale | 3 | 4 | 12 |
| Mbivendosja e orëve | 4 | 5 | 20 |
| Validimi i formularit | 3 | 4 | 12 |
| Fshirja | 2 | 5 | 10 |

## Skenarët e testit
1. Shto rezervim.
2. Ndrysho rezervim.
3. Fshi rezervim.
4. Kërko dhe filtro rezervimet.

## Test cases
| ID | Parakushtet | Hapat | Të dhënat | Rezultati i pritur |
|---|---|---|---|---|
| TC01 | Faqja hapur | Plotëso fushat dhe Ruaj | Të dhëna të vlefshme | Rezervimi shtohet |
| TC02 | Fusha salla bosh | Provoko Ruaj | Salla e zbrazët | Shfaqet gabim |
| TC03 | Emër me 2 shkronja | Shkruaj dhe Ruaj | “Al” | Shfaqet gabim |
| TC04 | Ora fillimi 12:00 | Vendos mbarim 11:00 | Interval i gabuar | Shfaqet gabim |
| TC05 | Rezervim 10:00–12:00 | Rezervo të njëjtën sallë 11:00–11:30 | Interval i mbivendosur | Rezervimi bllokohet |
| TC06 | Ekziston rezervim | Kërko emrin | “muzikës” | Shfaqen vetëm rreshtat që përputhen |
| TC07 | Ekzistojnë statuset | Zgjidh “Në pritje” | Statusi Në pritje | Filtrimi shfaq vetëm pritjet |
| TC08 | Ekziston rezervim | Shto, rifresko faqen | Të dhëna të ruajtura | Rezervimi mbetet |
| TC09 | Ekziston rezervim | Kliko Ndrysho dhe ruaj | Orë e ndryshuar | Rreshti përditësohet |
| TC10 | Ekziston rezervim | Kliko Fshi dhe konfirmo | ID e rezervimit | Rreshti largohet |
| TC11 | Formulari i ri hapur | Vendos një datë para ditës së sotme dhe ruaj | Datë e kaluar | Rezervimi nuk ruhet dhe shfaqet mesazhi për datën |

## Ekuivalenca dhe vlerat kufitare
Fusha “emri i rezervuesit”: klasa e pavlefshme 0–2 shkronja; klasa e vlefshme 3–60 shkronja; jashtë limitit më shumë se 60 shkronja. Vlera kufitare 2, 3, 60 dhe 61.

## Matrica e gjurmueshmërisë
| Kërkesa | TC01 | TC02 | TC03 | TC04 | TC05 | TC06 | TC07 | TC08 | TC09 | TC10 | TC11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| RF1 Shfaq sallat | X | X | X | X | X | X | X | X | X | X | X |
| RF2 Krijo rezervim | X | X | X | X | X |  |  | X |  |  | X |
| RF3 Ndrysho rezervim |  |  |  |  |  |  |  |  | X |  |  |
| RF4 Fshi rezervim |  |  |  |  |  |  |  |  |  | X |  |
| RF5 Kërkim |  |  |  |  |  | X |  |  |  |  |  |
| RF6 Filtër statusi |  |  |  |  |  |  | X |  |  |  |  |
