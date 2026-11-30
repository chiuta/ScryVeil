# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ultimo nevipen:** 2026-11-22

**Statusi:** stabilo. **Offline:** na — o controli kamen internet thaj dikhen pe trećença andar tyo browser (dikh „Privatnimos thaj rețea”); i linia vaktosqi, o puntaj thaj o raporturi kerdyon ando than pe o rezultatura phandle.

Limbi e interfațakeri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Diagnostika sigurancako vaś sa o sajt, kerdi direkt andar o browser: DNS, RDAP, certificato, headers, IP thaj reputația.

**Aplikația djili:** https://chiuta.github.io/ScryVeil/

![Poza e ekranosqi](screenshot.en.png)

## So si

ScryVeil si jekh aplikația andi jekh file (`index.html`) kaj „ushtyaren o tekniko velo” rig jekh domeniu: tu ustaves o domeniu, thaj i pagina kerel andar o browser sa o controli save šaj te keren pe bi peskro server. Sa so našti te citol pe andar jekh statikano pagina (o headers jekhe aver domeniosqe, e bazi e reputațiakere andar o server) si sikavdo sar „blokato”, e tekniko isplikația thaj e linkurença ke e avrutne instrumenturi, kaj o domeniu si ustavdo korkoro.

## Sar kerel

Šov paneluri:

- **DNS thaj domeniu** — e recordurya A, AAAA, MX, TXT, NS, CNAME, SOA, CAA thaj jekh semnalo DNSSEC.
- **Înregistrarea (RDAP)** — registratori, data e înregistrarisqi/e anglimasqi, e nameserveri.
- **SSL thaj certificato** — o răspuns HTTPS thaj Certificate Transparency (crt.sh).
- **Headers sigurancake** — CSP, HSTS, X-Frame-Options thj., numa te o domeniu muklel e cititura cross-origin.
- **IP thaj hosting** — i adresa IP, e organizația/ASN, o than aproximativo.
- **Reputația thaj lista kali** — controli Google Safe Browsing, te ustaves, pe voja, tyo key API.

Thaj pe lende: jekh raportu textosko kerdo ando than (kopiyin/žuvyar) thaj „Trimiteri avrutne” (phravde ande nevo tab, e domeniosa ustavdo): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Jekh indicatori animato sikavel o statusi e scanosqo. I interfața si ani limba romani.
- **Linia vaktosqi e sigurancakiri (2.0.0):** sa o scan agorisardo ačhol ando than (numa ando browser, dži ke 30 vaš sa o domeniu) thaj sa dyi scanuri šaj te pe keren paruvdo: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, certificato, RDAP thaj headers. „Na džanel pe” (jekh panel blokato) ni kana na si phendo sar paruvipen.
- **Puntaj isplikisardo thaj plano e ispravlimasqo:** o puntaj lel pe katar 100, sa o skădere phenel peskri kauza, thaj o plano si rânduime pala o efekto; kana phravel pe, jekh banner dičharel vaś certificatura vaj domenii save agoriyon andar 30 źile (pala o ultimo scan pharuvdo, bi rețeaćako). O puntaj si orientativo, na si audito.
- **Autentificarea e emailosqi thaj DNSSEC (2.1.0):** ando panel DNS, jekh sekția „Autentificarea e emailosqi thaj DNSSEC”: **SPF** (o record, o mecanismo agorutno `all`: `-all` / `~all` / `?all` / `+all`, thaj jekh numrado e mecanismongo save phagen DNS lookupuri ando nivelo opral, pala o limit e 10; o include-uri ande jekh avereste na džan pala lende), **DMARC** (o record, i politika `p=`, o `rua` si ya na), **DKIM** (probil 9 selectori maj dikhle — `default, google, selector1, selector2, k1, s1, s2, mail, dkim` — numa kana o domeniu si MX; jekh than dela te controlis sa selectori save džanes; **te na arakhes o key na sikavel kaj o DKIM našti**, bi o selectori čačo si ando header `DKIM-Signature` e emailosqo primime) thaj **DNSSEC** (o flag AD e resolverosqo thaj o record `DS` ando zona dadutni; jekh DS bi AD si markato sar posibilo sbagliato konfigurlimos). Controli informativa andar o DNS publico, na probă e bičhaldimasqi thaj e lilimasqi.
- **Puntaj (2.1.0):** dyi neve cikne skădere, numa kana o domeniu si MX: −5 vaš jekh SPF permisivo (`?all` vaj `+all`) thaj −3 vaš DMARC e `p=none`; sakone ašel e peskri kauza thaj e pasoski e ispravlimasqo. O puntaj e scanongo phandle angla 2.1.0 na pe kerel nevo, vaś godi i diferența e puntajosqi maškar 2.0.0/2.1.0 šaj avel andar e neve regule.
- **Eksporto JSON (2.1.0):** „Žuvyar o raportu .json” phandel o scan djilo ande jekh forma save šaj te citon e mašini (`format: scryveil-report`): o statusi e panelongo, DNS, autentificarea e emailosqi, DNSSEC, RDAP, certificato, headers, reputația, thaj o puntaj e sakone skăderesa (puncte, kauza, ispravlimos) thaj i lista e zonengi na evaluime. Ni kana na ašel ando lo o key API Safe Browsing. I linia vaktosqi sas dej peskro eksporto JSON.

## Ghid vaś o užardo

1. Ustav o domeniu ando than „exemplu.ro” (na trubun aver setări).
2. Mek „Scanează” (Scan). O rezumato tel o header sikavel o statusi generalo, thaj sakone paneli ladžol pesko statusi (ok / dikhipen / problema / blokato).
3. Genyar sakone panel; kaj si „blokato”, ker xasnav o linkosa e avrutne instrumentosqo ande „Trimiteri avrutne”.
4. Pe voja: vaš o panel e reputațiakoro, ustav jekh key API Google Safe Browsing ando than anglo late; o key ačhol numa ando memoria e tabosqi thaj na phandel pe.
5. Vaš aver domeniu, parav o textu thaj mek nevo „Scanează”.

## Privatnimos thaj rețea

I aplikația **na si offline**: o controli kamen jekh konekția thaj dikhen pe trećença direkt andar o browser. I pagina korkori phenel kaj na bičhalel datumuri ke jekh peskro server thaj sikavel, tel o than e scanosqo, save datumuri džan avri thaj ke kon (ni so na bičhalel pe dži kana na mekes „Scanează”). O hosturi save pe dikhen kana mekes „Scanează”:

- `dns.google` thaj `cloudflare-dns.com` (cerere DNS-over-HTTPS e domeniosa ustavdo);
- `rdap.org` (datumuri e înregistrarisqe);
- `crt.sh` (certificate transparency);
- o domeniu controlimo korkoro, pe HTTPS (controli e arakhimasqo thaj, kaj muklel o browser, o headers);
- `ipapi.co` (organizația/o than vaš o IP rezolvime);
- `safebrowsing.googleapis.com`, numa te ustaves jekh key API.

Kala trećea lel o domeniu ustavdo thaj i tyri adresa IP. Ando kodo me na arakhlem `localStorage`, `IndexedDB` vaj cookie; o key Safe Browsing na phandel pe.

- 2.1.0 delas cerere DNS ke o ISTE servicii (Google/Cloudflare DoH): `_dmarc.<domain>` (dej ando 2.0.0), `DS` vaš o domeniu thaj, te si les MX, `<selector>._domainkey.<domain>` vaš e 19 selectori maj dikhle (2.2.0: sas ustavde `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill`; e nava phende ande ghiduri publice e setarimasqe, na ande dokumentația oficiala e providerongi, thaj na controlime pe čače domenii). Len lel o nav e domeniosko; naj neve hosturi.

## Limiturya thaj responsabilo užardo

O controli užaren numa e publice surse thaj e cerere obișnuite e browsersqe, ama o rezultatura si informative thaj na si jekh kompleto audito e sigurancako; „blokato” sikavel kaj o browser (CORS) na muklel e cititura, na kaj i problema naj. Užar o instrumento numa pe tire domenii vaj pe domenii vaš save si ti la e permisia e proprietarosqi.

## Phirdi ando than / offline

Žuvyar `index.html` thaj phrav les ando browser. I interfața phravel pe bi internetosqo, ama e scanuri kamen internet.

## Istoria / Changelog

### 2.1.0 — 2026-10-27
- Autentificarea e emailosqi (SPF/DKIM/DMARC) thaj DS ando panel DNS, dyi neve skădere e puntajosqe, eksporto raportu JSON, `CHANGELOG.md`, rândurya statuso/offline. Maj anglal: v2.0.0.

### 1.3.5 — 2026-10-23

- Accesibilitate: pe ekranuri tactile (`pointer:coarse`) o selectori e limbakoro, o butonuri Scan thaj e raportosqe thaj o thana domeniu / key API si, kamas, 44 px bare. Ni jekh paruvipen pe desktop.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: ţintele tactile thaj o minimo e mărimasqo e textosqo.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterații, apărare anti-clickjacking

### 1.3.1 — 2026-10-22
- O raportu eksportime akana lel pe e jekh rând save phenel sa o teste save na sas kerde thaj sostar (blokato katar CORS, trubul key, na si), vaj phenel kaj sa o teste sas kerde.
- Koriźimos e etiketakoro e transparențakoro: o selectori e limbakoro si phendo ando pagina, vaś godi i etiketa akana lel e 8 limbi e interfațakere, na jekh lista xoli.
- Mobil: ni jekh text tel 12 px thaj ţintele tactile kamas 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` ustavel o than (sar `?d=`, ama o fragmento ni kana na ašel ke o server); ni so na scanil pe korkoro. Užardo katar o link andar SEOptimum.
- 1.1.0 — 2026-10-14: Backup thaj etiketarimos e datumengo (fff-kit).

- 1.0.4 — 2026-10-12: i versia thaj i data e ultimone nevipnasqi si sikavdi ani aplikația
- O sbagliato e validării e domeniosqo akana dikhel pe thaj si arakhimo: o than lel fokus thaj `aria-invalid`, jekh kali marginea, o mesaj si phandlo prin `aria-describedby` thaj našel kana pe thodel i aver tasta; textu e spațiurenca vaj e semnurenca speciale lel o mesaj vaś e semnuri na muklye (i forma kodimi `a%20b` na maj ladžol).
- Pala sako scan, ladžon „Kopiyin o raportu” thaj „Žuvyar o raportu .txt” (jekh raportu textosko kerdo ando than andar o paneli); bi konekția, „Scan” sikavel jekh mesaj sasto, na phirel e cerere save našti.
- Tema kali automata (`prefers-color-scheme`), stilo vaš print e rezultatongo, ustavimos e domeniosqo andar `?d=exemplu.ro` (bi scan automato).
- CSP: `script-src` pe hash SHA-256, bi `'unsafe-inline'` vaš e skripturi.
- O than e domeniosqo akana validil o ustavdo: textu zuralo, „localhost”, adresi IP, nava bi punkto vaj e semnurenca na muklye lel jekh mesaj sasto ando `#formError`.
- Ustavdo jekh Content-Security-Policy (meta): ni jekh avrutni sursa vaš script/stilo/poza; `connect-src https:` trubul, vaś godi i aplikația dikhel pes thaj e domeniosa ustavdo katar o užardo.
- O mukhlo kontinutu si phandlo ando `<main>`; axe-core: 0 violări pe 1280 thaj 360 px.
- Na rezolvime (limita declarimi): i aplikația kerel numa online.

## Licența

MIT vaš o kodo thaj i struktura e aplikațiakiri — dikh o file `LICENSE`. Sa e biblioteki e trećenge, ustavde ando file, ašen e peskre licențe.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf.

## Rezumato ani engleza

ScryVeil si jekh instrumento e sigurancako vaś o saituri, ando jekh file, ando browser: recordurya DNS, datumuri e înregistrarisqe RDAP, certificate transparency, headers HTTPS/sigurancake (kana šaj te citon pe), informații vaś IP/hosting thaj cerere pe voja ke Google Safe Browsing, thaj linkuri ke avrutne scanere. O cerere džan direkt andar o browser ke o DNS publico (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, o domeniu scanimo thaj, pe voja, Safe Browsing; ni so na ačhol phandlo. Licența: MIT (dikh LICENSE).

Audito: 2026-10-10 — kodo verificimo (o hosturi save pe dikhen si sar ando sekția opral; o datumuri andar o răspunsuri si escape-ime vaj ustavde prin textContent), accesibilitate (axe) thaj funkționalitate verificime; sas ustavdo jekh avertisment vaš o užardo.
