# ScryVeil

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.3.4 · **Ultima actualizare:** 2026-11-30

**Stare:** stabil. **Offline:** nu — verificările cer internet și contactează terți din browserul tău (vezi „Confidențialitate și rețea”); cronologia, scorul și rapoartele funcționează local pe rezultatele salvate.

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Diagnostic de securitate pentru orice site, rulat direct din browser: DNS, RDAP, certificat, headere, IP și reputație.

**Live:** https://chiuta.github.io/ScryVeil/

![Captura de ecran](screenshot.ro.png)

## Ce este

ScryVeil este o aplicație single-file (`index.html`) care „ridică vălul tehnic” din jurul unui domeniu: introduci un domeniu, iar pagina rulează din browser verificările posibile fără server propriu. Ce nu poate fi citit dintr-o pagină statică (headerele altui domeniu, baze de reputație la nivel de server) este marcat „blocat”, cu explicația tehnică și linkuri către unelte externe potrivite, cu domeniul completat automat.

## Funcții

Șase panouri:

- **DNS & domeniu** — înregistrări A, AAAA, MX, TXT, NS, CNAME, SOA, CAA și semnal DNSSEC.
- **Înregistrare (RDAP)** — registrar, dată înregistrare/expirare, nameservere.
- **SSL & certificat** — răspuns HTTPS și Certificate Transparency (crt.sh).
- **Headere de securitate** — CSP, HSTS, X-Frame-Options ș.a., doar dacă domeniul permite citirea din alt origin.
- **IP & găzduire** — adresă IP, organizație/ASN, locație aproximativă.
- **Reputație & blacklist** — verificare Google Safe Browsing dacă introduci opțional o cheie API proprie.

Plus raport text local (copiere/descărcare) și „Trimiteri externe” (se deschid în filă nouă, cu domeniul completat): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Un indicator animat arată starea scanării. Interfața este în română.
- **Cronologie de securitate (2.0.0):** fiecare scanare încheiată se păstrează local (doar în browser, max. 30 pe domeniu) și poți compara două scanări: ce s-a schimbat la NS, MX, A/AAAA, SPF, DMARC, DNSSEC, certificat, RDAP și headere. „Necunoscut” (panou blocat) nu e tratat ca schimbare.
- **Scor explicat și plan de remediere:** scorul pornește de la 100, fiecare penalizare își arată motivul, iar planul de remediere e ordonat după impact; la deschidere apare un avertisment pentru certificate sau domenii care expiră în 30 de zile (din ultima scanare salvată, fără rețea). Scorul este orientativ, nu un audit.
- **Autentificare e-mail și DNSSEC (2.1.0):** în panoul DNS, o secțiune „Autentificare e-mail și DNSSEC”: **SPF** (înregistrarea, mecanismul final `all`: `-all` / `~all` / `?all` / `+all`, și numărul mecanismelor care cer căutări DNS la primul nivel față de limita de 10; include-urile imbricate nu se urmăresc), **DMARC** (înregistrarea, politica `p=`, prezența `rua`), **DKIM** (sondează 9 selectoare uzuale — `default, google, selector1, selector2, k1, s1, s2, mail, dkim` — doar dacă domeniul are MX; un câmp permite verificarea oricărui selector cunoscut; **lipsa unei chei găsite nu dovedește că DKIM lipsește**, fiindcă selectorul real e în antetul `DKIM-Signature` al unui e-mail primit) și **DNSSEC** (semnalul AD al rezolvatorului plus înregistrarea `DS` din zona părinte; un DS fără AD e marcat drept posibilă configurare greșită). Verificări informative din DNS public, nu un test de trimitere și primire.
- **Scor (2.1.0):** două penalizări noi, mici, doar când domeniul are MX: −5 pentru SPF permisiv (`?all` sau `+all`) și −3 pentru DMARC cu `p=none`; fiecare apare cu motiv și pas de remediere. Scorurile scanărilor salvate înainte de 2.1.0 nu se recalculează, deci o diferență de scor peste granița 2.0.0/2.1.0 poate veni din regulile noi.
- **Export JSON (2.1.0):** „Descarcă raport .json” salvează scanarea curentă într-o formă prelucrabilă (`format: scryveil-report`): starea panourilor, DNS, autentificarea e-mailului, DNSSEC, RDAP, certificat, headere, reputație și scorul cu fiecare penalizare (puncte, motiv, remediere) și lista zonelor neevaluate. Nu include niciodată cheia API Safe Browsing. Cronologia avea deja propriul export JSON.

## Manual de utilizare

1. Scrie domeniul în câmpul „exemplu.ro” (fără a fi nevoie de alte setări).
2. Apasă „Scanează”. Rezumatul de sub antet arată starea generală, iar fiecare panou primește o stare (ok / avertisment / problemă / blocat).
3. Citește fiecare panou; unde apare „blocat”, folosește linkul spre unealta externă din „Trimiteri externe”.
4. Opțional: pentru panoul de reputație, lipește o cheie API Google Safe Browsing în câmpul dedicat; cheia rămâne doar în memoria filei și nu este salvată.
5. Pentru alt domeniu, schimbă textul și apasă din nou „Scanează”.

## Confidențialitate și rețea

Aplicația **nu este offline**: verificările cer conexiune și contactează terți direct din browserul tău. Pagina însăși declară că nu trimite date către un server propriu și afișează, sub câmpul de scanare, ce date pleacă și către cine (nimic nu se trimite până nu apeși „Scanează”). Gazde contactate, la apăsarea „Scanează”:

- `dns.google` și `cloudflare-dns.com` (interogări DNS-over-HTTPS cu domeniul introdus);
- `rdap.org` (date de înregistrare);
- `crt.sh` (certificate transparency);
- domeniul verificat însuși, prin HTTPS (verificare de accesibilitate și, unde browserul permite, headere);
- `ipapi.co` (organizație/locație pentru IP-ul rezolvat);
- `safebrowsing.googleapis.com`, doar dacă introduci o cheie API.

Acești terți primesc domeniul introdus și adresa ta IP. Linkurile din „Trimiteri externe” se deschid doar la click. Nu am găsit în cod `localStorage`, `IndexedDB` sau cookie-uri; cheia Safe Browsing nu este persistată.

- 2.1.0 adaugă interogări DNS către aceleași servicii (Google/Cloudflare DoH): `_dmarc.<domeniu>` (deja din 2.0.0), `DS` pentru domeniu și, dacă are MX, `<selector>._domainkey.<domeniu>` pentru cele 19 selectoare uzuale (2.2.0: adăugate `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill`; nume raportate de ghiduri publice, nu documentație oficială a furnizorilor și neverificate pe domenii reale). Conțin numele domeniului; nu apar gazde noi.

## Limitări și utilizare responsabilă

Verificările folosesc doar surse publice și cereri obișnuite din browser, dar rezultatele sunt informative și nu constituie un audit de securitate complet; „blocat” înseamnă că browserul (CORS) nu permite citirea, nu că problema nu există. Folosește instrumentul doar pentru domenii proprii sau pentru care ai acordul titularului.

## Rulare locală / offline

Descarcă `index.html` și deschide-l în browser. Interfața se încarcă fără internet, dar scanările necesită internet.

## Istoric / Changelog

### 2.1.0 — 2026-10-27
- Autentificare e-mail (SPF/DKIM/DMARC) și DS în panoul DNS, două penalizări noi de scor, export raport JSON, `CHANGELOG.md`, linii Stare/Offline. Anterior: v2.0.0.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: ținte tactile și text minim.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking

### 1.3.1 — 2026-10-22
- Raportul exportat începe acum cu o linie care numește fiecare test neefectuat și motivul (blocat de CORS, necesită cheie, indisponibil) sau precizează că toate testele au rulat.
- Eticheta de transparență a fost corectată: selectorul de limbă este declarat în pagină, deci eticheta listează acum cele 8 limbi ale interfeței, nu o listă goală.
- Mobil: niciun text sub 12 px și ținte tactile de cel puțin 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domeniu>` precompletează câmpul (ca `?d=`, dar fragmentul nu ajunge la server); nimic nu se scanează automat. Folosit de linkul din SEOptimum.
- 1.1.0 — 2026-10-14: Copie de rezervă și etichetare date (fff-kit).

- 1.0.4 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație
- Eroarea de validare a domeniului este acum vizibilă și accesibilă: câmpul primește focus și `aria-invalid`, chenar roșu, mesajul este legat prin `aria-describedby` și se șterge la următoarea tastare; text cu spații sau caractere speciale primește mesajul despre caractere nepermise (nu mai apare forma codificată `a%20b`).
- După fiecare scanare apar „Copiază raportul” și „Descarcă raport .txt” (raport text generat local din panouri); fără conexiune, „Scanează” afișează un mesaj clar în loc să pornească cereri care ar eșua.
- Tema întunecată automată (`prefers-color-scheme`), stil de tipărire pentru rezultate, prefill al domeniului din `?d=exemplu.ro` (fără scanare automată).
- CSP: `script-src` pe hash SHA-256, fără `'unsafe-inline'` pentru scripturi.
- Câmpul de domeniu validează acum intrarea: text gol, „localhost”, adrese IP, nume fără punct sau cu caractere nepermise primesc un mesaj clar în `#formError`.
- Adăugat Content-Security-Policy (meta): fără surse externe de script/stil/imagini; `connect-src https:` este necesar pentru că aplicația interoghează și domeniul introdus de utilizator.
- Conținutul principal este încadrat în `<main>`; axe-core: 0 violări la 1280 și 360 px.
- Nerezolvat (limitare declarată): aplicația funcționează doar online.

## Licență

Apache-2.0 pentru codul și structura aplicației — vezi fișierul `LICENSE`. Eventualele biblioteci terțe incluse în fișier își păstrează licențele proprii.

## Autor

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf.

## Rezumat

ScryVeil este un verificator de securitate a site-urilor în browser, într-un singur fișier: înregistrări DNS, date de înregistrare RDAP, transparența certificatelor, anteturi HTTPS/de securitate (când pot fi citite), informații IP/găzduire și interogări opționale Google Safe Browsing, plus linkuri către scanere externe. Cererile pleacă direct din browser către DNS public (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, domeniul scanat și, opțional, Safe Browsing; nu se stochează nimic. Licență: Apache-2.0 (vezi LICENSE).

Audit: 2026-10-10 — verificat codul (gazdele contactate corespund secțiunii de mai sus; datele din răspunsuri sunt escapate sau inserate prin textContent), accesibilitatea (axe) și funcționarea; adăugat avertisment de utilizare.
