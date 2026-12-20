# Flowchart dhe pseudokod

## Flowchart: kontrollimi i një rezervimi

```mermaid
flowchart TD
    A([Fillo]) --> B[Lexo sallën, datën dhe orët]
    B --> C{A ka fushë bosh?}
    C -- Po --> D[Shfaq mesazhin për plotësimin]
    D --> Z([Mbaro])
    C -- Jo --> E[Vendos i = 0]
    E --> F{i < numri i rezervimeve?}
    F -- Jo --> G[Ruaj rezervimin]
    G --> Z
    F -- Po --> H{E njëjta sallë dhe datë, me orë që mbivendosen?}
    H -- Po --> I[Shfaq se salla është e zënë]
    I --> Z
    H -- Jo --> J[Rrit i me 1]
    J --> F
```

## Pseudokodi

```text
LEXO sallen, daten, oren_fillimit, oren_mbarimit
NËSE ka fushë bosh
    SHFAQ "Plotëso të gjitha fushat"
PËRNDRYSHE
    PËR çdo rezervim ekzistues
        NËSE salla dhe data janë të njëjta DHE oraret mbivendosen
            SHFAQ "Salla është e zënë"
            NDALO
    RUAJ rezervimin
    SHFAQ "Rezervimi u ruajt"
```

Kushti është kontrolli i fushave dhe i mbivendosjes; cikli kalon nëpër rezervimet ekzistuese.
