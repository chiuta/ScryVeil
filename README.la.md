# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Novissime renovatum:** 22 novembris 2026

**Status:** stabilis. **Sine retiario:** minime — probationes interrete egent et tertias partes ex navigatro tuo contingunt (vide “Secretum et rete”); temporis linea, aestimatio et relationes localiter in eventis servatis operantur.

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Diagnosis securitatis pro quolibet situ interretiali, directe ex navigatro peracta: DNS, RDAP, testimonium, capita, IP et fama.

**Applicatio viva:** https://chiuta.github.io/ScryVeil/

![Imago tabulae](screenshot.en.png)

## Quid sit

ScryVeil est applicatio in uno fasciculo (`index.html`), quae “velum technicum levat” circa dominium: dominium inseris, et pagina ex navigatro tuo omnes probationes peragit, quae sine servo proprio fieri possunt. Quod ex pagina statica legi non potest (capita alterius dominii, bases datorum famae in servo positae) “impeditum” notatur, cum explicatione technica et nexibus ad instrumenta externa apta, dominio sponte inserto.

## Facultates

Sex tabulae:

- **DNS et dominium** — tabulae A, AAAA, MX, TXT, NS, CNAME, SOA, CAA et signum DNSSEC.
- **Registratio (RDAP)** — registrator, dies registrationis/exitus, servi nominum.
- **SSL et testimonium** — responsum HTTPS et Certificate Transparency (crt.sh).
- **Capita securitatis** — CSP, HSTS, X-Frame-Options et cetera, solum si dominium lectionem inter origines diversas permittit.
- **IP et hospitium** — locus IP, organizatio/ASN, situs approximatus.
- **Fama et index niger** — probatio Google Safe Browsing, si clavem API tuam sponte inseris.

Praeterea relatio localis in textu (exscribenda/deponenda) et “Missiones externae” (in nova tabella apertae, dominio inserto): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Index animatus statum perscrutationis ostendit. Interfacies est Romanice.
- **Temporis linea securitatis (2.0.0):** omnis perscrutatio perfecta localiter servatur (in navigatro tantum, usque ad 30 pro dominio) et quaelibet duae perscrutationes comparari possunt: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, testimonium, RDAP et capita. “Ignotum” (tabula impedita) numquam ut mutatio refertur.
- **Aestimatio explicata et consilium remedii:** aestimatio a 100 incipit, quaevis deductio causam suam indicat, et consilium secundum momentum ordinatur; in apertura vexillum monet de testimoniis vel dominiis intra 30 dies exituris (ex ultima perscrutatione servata, sine rete). Aestimatio est indicativa, non auditio.
- **Authentificatio epistularum electronicarum et DNSSEC (2.1.0):** in tabula DNS sectio “Authentificatio epistularum electronicarum et DNSSEC”: **SPF** (tabula, mechanismus finalis `all`: `-all` / `~all` / `?all` / `+all`, et numerus mechanismorum quae inquisitiones DNS in summo gradu excitant comparatus cum limite 10; include insita non sequuntur), **DMARC** (tabula, norma `p=`, praesentia `rua`), **DKIM** (9 selectores communes temptat — `default, google, selector1, selector2, k1, s1, s2, mail, dkim` — solum cum dominium MX habet; campus permittit ut quemlibet selectorem notum probes; **clavem non invenire non probat DKIM deesse**, quia verus selector in capite `DKIM-Signature` epistulae acceptae est) et **DNSSEC** (vexillum AD resolutoris et tabula `DS` in zona parentali; DS sine AD ut possibilis configuratio perversa notatur). Probationes informativae ex DNS publico, non experimentum mittendi et accipiendi.
- **Aestimatio (2.1.0):** duae novae deductiones parvae, solum cum dominium MX habet: −5 pro SPF permissivo (`?all` vel `+all`) et −3 pro DMARC cum `p=none`; utraque cum causa et gradu remedii apparet. Aestimationes perscrutationum ante 2.1.0 servatarum non recalculantur, itaque differentia aestimationis trans terminum 2.0.0/2.1.0 ex novis regulis oriri potest.
- **Exportatio JSON (2.1.0):** “Depone relationem .json” perscrutationem praesentem forma a machina legibili servat (`format: scryveil-report`): status tabularum, DNS, authentificationem epistularum electronicarum, DNSSEC, RDAP, testimonium, capita, famam, et aestimationem cum qualibet deductione (puncta, causa, gradus remedii) et indicem regionum non aestimatarum. Numquam clavem API Safe Browsing continet. Temporis linea iam suam exportationem JSON habebat.

## Ductus usoris

1. Dominium in campo “exemplu.ro” scribe (aliae optiones non requiruntur).
2. Preme “Scanează” (Perscrutare). Summarium sub capite statum generalem ostendit, et quaeque tabula statum accipit (bene / monitum / quaestio / impeditum).
3. Quamque tabulam lege; ubi “impeditum” apparet, nexu ad instrumentum externum in “Missiones externae” utere.
4. Ad libitum: pro tabula famae clavem API Google Safe Browsing in campum dedicatum insere; clavis in memoria tabellae tantum manet et non servatur.
5. Pro alio dominio textum muta et iterum preme “Scanează”.

## Secretum et rete

Applicatio **non est sine retiario**: probationes nexum requirunt et tertias partes directe ex navigatro tuo contingunt. Ipsa pagina declarat se nulla data ad servum proprium mittere et sub campo perscrutationis ostendit quae data exeant et ad quem (nihil mittitur donec “Scanează” premis). Hospites contacti cum “Scanează” premis:

- `dns.google` et `cloudflare-dns.com` (rogationes DNS-over-HTTPS cum dominio inserto);
- `rdap.org` (data registrationis);
- `crt.sh` (perspicuitas testimoniorum);
- ipsum dominium probatum, per HTTPS (probatio accessus et, ubi navigator sinit, capita);
- `ipapi.co` (organizatio/situs pro IP resoluto);
- `safebrowsing.googleapis.com`, solum si clavem API inseris.

Hae tertiae partes dominium insertum et locum IP tuum accipiunt. In codice `localStorage`, `IndexedDB` aut crustula (cookies) non inveni; clavis Safe Browsing non perpetuo servatur.

- Versio 2.1.0 rogationes DNS ad eadem servitia addit (Google/Cloudflare DoH): `_dmarc.<domain>` (iam in 2.0.0), `DS` pro dominio et, si MX habet, `<selector>._domainkey.<domain>` pro 19 selectoribus communibus (2.2.0: additi sunt `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill`; nomina ex ductibus configurationis publicis relata, non ex documentis officialibus praebitorum et in dominiis veris non probata). Nomen dominii portant; nulli novi hospites.

## Limites et usus responsabilis

Probationes fontibus publicis tantum et rogationibus navigatri communibus utuntur, sed eventus sunt informativi nec plenam auditionem securitatis constituunt; “impeditum” significat navigatrum (CORS) lectionem non permittere, non quaestionem non esse. Instrumento utere solum pro dominiis tuis vel dominiis pro quibus consensum domini habes.

## Currere localiter / sine retiario

Depone `index.html` et in navigatro aperi. Interfacies sine interrete oneratur, sed perscrutationes interrete egent.

## Historia / Index mutationum

### 2.1.0 — 2026-10-27
- Authentificatio epistularum electronicarum (SPF/DKIM/DMARC) et DS in tabula DNS, duae novae deductiones aestimationis, exportatio relationis JSON, `CHANGELOG.md`, lineae status/sine retiario. Antea: v2.0.0.

### 1.3.5 — 2026-10-23

- Accessibilitas: in tabulis tactilibus (`pointer:coarse`) selector linguae, bullae Perscrutare et relationis et campi dominii / clavis API altitudinem saltem 44 px habent. Nulla mutatio in mensa.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: scopi tactus et magnitudo textus minima.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking

### 1.3.1 — 2026-10-22
- Relatio exportata nunc a linea incipit, quae omnem probationem non peractam et cur (a CORS impedita, clavis requiritur, non praesto) nominat, aut declarat omnes probationes peractas esse.
- Titulus perspicuitatis correctus: selector linguae in pagina declaratur, itaque titulus nunc 8 linguas interfaciei enumerat pro indice vacuo.
- Mobile: nullus textus infra 12 px et scopi tactus saltem 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` campum praeimplet (ut `?d=`, sed fragmentum numquam ad servum pervenit); nihil sponte perscrutatur. Ab nexu ex SEOptimum adhibetur.
- 1.1.0 — 2026-10-14: Exemplar subsidiarium et notatio datorum (fff-kit).

- 1.0.4 — 2026-10-12: versio et dies novissimae renovationis in applicatione ostenduntur
- Error validationis dominii nunc visibilis et accessibilis est: campus focum et `aria-invalid` accipit, marginem rubrum, nuntius per `aria-describedby` coniungitur et proximo pulsu clavis delebitur; textus cum spatiis vel signis specialibus nuntium de signis non permissis accipit (forma codificata `a%20b` non iam apparet).
- Post quamque perscrutationem “Exscribe relationem” et “Depone relationem .txt” apparent (relatio textualis localiter ex tabulis generata); sine nexu “Perscrutare” nuntium clarum ostendit pro eo quod rogationes inciperet, quae deficerent.
- Thema obscurum automaticum (`prefers-color-scheme`), stilus impressionis pro eventis, praeimpletio dominii ex `?d=exemplu.ro` (sine perscrutatione automatica).
- CSP: `script-src` per SHA-256 hash, sine `'unsafe-inline'` pro scriptis.
- Campus dominii nunc inserta validat: textus vacuus, “localhost”, loca IP, nomina sine puncto vel cum signis non permissis nuntium clarum in `#formError` accipiunt.
- Content-Security-Policy (meta) addita: nullae fontes externae scripti/stili/imaginis; `connect-src https:` necessarium est, quia applicatio etiam dominium ab usore insertum interrogat.
- Contentum principale in `<main>` involvitur; axe-core: 0 violationes ad 1280 et 360 px.
- Non solutum (limitatio declarata): applicatio solum in rete operatur.

## Licentia

MIT pro codice et structura applicationis — vide fasciculum `LICENSE`. Quaecumque bibliothecae tertiarum partium in fasciculo inclusae suas licentias servant.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf.

## Summarium Anglice

ScryVeil est probator securitatis situum in uno fasciculo, in navigatro operans: tabulae DNS, data registrationis RDAP, perspicuitas testimoniorum, capita HTTPS/securitatis (cum legi possunt), notitiae IP/hospitii et inquisitiones Google Safe Browsing ad libitum, praeterea nexus ad scrutatores externos. Rogationes directe ex navigatro tuo ad DNS publicum (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, dominium perscrutatum et sponte Safe Browsing eunt; nihil servatur. Licentia: MIT (vide LICENSE).

Auditio: 2026-10-10 — codex verificatus (hospites contacti sectioni supra congruunt; data ex responsis eximuntur vel per textContent inseruntur), accessibilitas (axe) et functionalitas probatae; monitum de usu additum.
