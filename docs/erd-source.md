# Burimi i ERD-së

Ky është skedari burimor Mermaid për diagramin. Mund të redaktohet në Mermaid Live Editor ose në një editor që mbështet Mermaid. `erd.png` është pamja e eksportuar.

```mermaid
erDiagram
    SALLA ||--o{ REZERVIM : ka
    PERDORUES ||--o{ REZERVIM : ben
    SALLA ||--o{ SALLA_PAJISJE : perfshin
    PAJISJE ||--o{ SALLA_PAJISJE : instalohet_ne

    SALLA {
        int id PK
        varchar emri UK
        int kapaciteti
    }
    PERDORUES {
        int id PK
        varchar emri
        varchar roli
        varchar email UK
    }
    REZERVIM {
        int id PK
        int salla_id FK
        int perdorues_id FK
        date data
        time ora_fillimi
        time ora_mbarimi
        varchar statusi
    }
    PAJISJE {
        int id PK
        varchar emri UK
    }
    SALLA_PAJISJE {
        int salla_id PK,FK
        int pajisje_id PK,FK
    }
```

`SALLA` dhe `PAJISJE` kanë marrëdhënie N:M, të zbatuar me tabelën lidhëse `SALLA_PAJISJE`.
