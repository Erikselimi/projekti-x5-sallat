# ERD - Burimi

Burimi është paraqitur në [erd.png](erd.png).

Entitetet: Salla, Perdorues, Pajisje, Rezervim dhe Salla_Pajisje.

Lidhjet:
- Një përdorues mund të ketë shumë rezervime: 1:N.
- Një sallë mund të ketë shumë rezervime: 1:N.
- Një sallë mund të ketë shumë pajisje dhe një pajisje mund të jetë në shumë salla: N:M, realizuar me Salla_Pajisje.
