# Moduli 4 - Publikimi

## Plani i publikimit

### Mjediset dhe kalimi mes tyre
1. **Zhvillimi lokal:** skedar?t redaktohen n? VS Code dhe hapen n? Chrome (drejtp?rdrejt me `index.html` ose me Live Server). K?tu kontrollohen nd?rfaqja, funksionet dhe ruajtja lokale. T? dh?nat e testimit ruhen vet?m n? profilin lokal t? shfletuesit.
2. **Repository n? GitHub (`main`):** versioni i shqyrtuar ruhet me commit dhe d?rgohet me push. Ky mjedis ruan kodin dhe historikun e versioneve; nuk ekzekuton API ose databaz?.
3. **Publikimi GitHub Pages:** Pages sh?rben skedar?t HTML, CSS, JavaScript dhe asetet statike nga burimi i konfiguruar p?r deg?n `main`. Ky ?sht? mjedisi publik p?r vizitor?t. P?rdit?simi publikohet pas push-it dhe p?rfundimit t? nd?rtimit t? Pages.

### Hapat e publikimit
1. Kontrollo ndryshimet n? Git dhe hape projektin lokalisht.
2. Kontrollo navigimin, formularin, k?rkimin, filtrin, anulimin dhe rifreskimin e faqes.
3. Krijo commit p?r ndryshimet e verifikuara dhe b?j push n? `main`.
4. N? GitHub, kontrollo te **Settings ? Pages** se burimi ?sht? dega `main` dhe folderi i duhur (root ose `/docs`, sipas konfigurimit t? repository-t).
5. Prit p?rfundimin e publikimit te **Actions** dhe hape URL-n? publike n? dritare private ose rifreskoje pa cache.
6. Kryej smoke test-in publik dhe sh?no n?se URL-ja shfaq commit-in e ri.

### Komponent?t dhe siguria
GitHub Pages sh?rben vet?m skedar?t statik?; nuk ka server aplikacioni, endpoint API ose MySQL t? lidhur. SQL ?sht? model dokumentues dhe ekzekutohet ve?mas n? MySQL/phpMyAdmin lokal. `localStorage` ruhet n? shfletuesin e secilit vizitor dhe nuk d?rgohet n? GitHub Pages. P?rdoren t? dh?na fiktive; nuk vendosen fjal?kalime apo ?el?sa n? repository. Teksti i rezervimeve paraqitet me `textContent`.

### Rikthimi (rollback)
N?se versioni publik ka problem, identifiko commit-in e fundit t? q?ndruesh?m, rikthe ndryshimet problematike me nj? commit t? ri (p.sh. `git revert <hash>`), b?j push n? `main`, prit ribotimin e Pages dhe p?rs?rit smoke test-in. Kjo ruan historikun. T? dh?nat e ruajtura lokalisht te p?rdoruesit nuk kthehen mbrapsht nga rollback-u i kodit.

## Smoke test
| Nr. | Kontrolli | Rezultati i verifikimit |
|---|---|---|
| 1 | Faqja publike shërben commit-in aktual | Nuk kalon ende: URL-ja kthen HTTP 200, por shfaq versionin e vjetër; aktivizimi/publikimi i Pages duhet kontrolluar te Settings → Pages |
| 2 | Pa gabime JavaScript ose kërkesa të dështuara | Kalon në kontrollin lokal në Chrome |
| 3 | Statistikat shfaqen | Kalon: kartat shfaqin numrat e të dhënave fillestare |
| 4 | Shto, ndrysho dhe anulo | Kalon në kontrollin lokal në Chrome |
| 5 | Kërkimi dhe filtrimi | Kalon në kontrollin lokal në Chrome |
| 6 | Të dhënat mbeten pas rifreskimit | Kalon në kontrollin lokal në Chrome |
