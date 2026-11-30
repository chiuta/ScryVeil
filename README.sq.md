# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësimi i fundit:** 22 nëntor 2026

**Statusi:** i qëndrueshëm. **Offline:** jo — kontrollet kanë nevojë për internet dhe kontaktojnë palë të treta nga shfletuesi juaj (shihni “Privatësia dhe rrjeti”); afati kohor, pikët dhe raportet funksionojnë lokalisht mbi rezultatet e ruajtura.

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Diagnostikim sigurie për çdo faqe interneti, i ekzekutuar drejtpërdrejt nga shfletuesi: DNS, RDAP, certifikatë, tituj (headers), IP dhe reputacion.

**Aplikacioni live:** https://chiuta.github.io/ScryVeil/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

ScryVeil është një aplikacion me një skedar të vetëm (`index.html`) që “ngre velin teknik” rreth një domeni: ju futni një domen, dhe faqja ekzekuton nga shfletuesi juaj çdo kontroll që është i mundur pa një server të vetin. Çfarë nuk mund të lexohet nga një faqe statike (titujt e një domeni tjetër, bazat e të dhënave të reputacionit nga ana e serverit) shënohet “i bllokuar”, me shpjegimin teknik dhe lidhje drejt mjeteve të jashtme të përshtatshme, me domenin të plotësuar automatikisht.

## Veçoritë

Gjashtë panele:

- **DNS dhe domeni** — regjistrimet A, AAAA, MX, TXT, NS, CNAME, SOA, CAA dhe një sinjal DNSSEC.
- **Regjistrimi (RDAP)** — regjistruesi, data e regjistrimit/skadimit, serverët e emrave.
- **SSL dhe certifikata** — përgjigjja HTTPS dhe Certificate Transparency (crt.sh).
- **Titujt e sigurisë** — CSP, HSTS, X-Frame-Options etj., vetëm nëse domeni lejon leximin ndërburimor.
- **IP dhe strehimi** — adresa IP, organizata/ASN, vendndodhja e përafërt.
- **Reputacioni dhe lista e zezë** — kontrolli i Google Safe Browsing nëse futni opsionalisht çelësin tuaj API.

Gjithashtu një raport tekstual lokal (kopjim/shkarkim) dhe “Dërgesa të jashtme” (hapen në skedë të re, me domenin të plotësuar): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Një tregues i animuar tregon gjendjen e skanimit. Ndërfaqja është në rumanisht.
- **Afati kohor i sigurisë (2.0.0):** çdo skanim i përfunduar ruhet lokalisht (vetëm në shfletues, deri në 30 për domen) dhe çdo dy skanime mund të krahasohen: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, certifikata, RDAP dhe titujt. “I panjohur” (një panel i bllokuar) nuk raportohet kurrë si ndryshim.
- **Pikët e shpjeguara dhe plani i korrigjimit:** pikët fillojnë nga 100, çdo zbritje tregon arsyen e vet, dhe plani renditet sipas ndikimit; në hapje, një banderolë paralajmëron për certifikata ose domene që skadojnë brenda 30 ditëve (nga skanimi i fundit i ruajtur, pa rrjet). Pikët janë treguese, jo një auditim.
- **Autentikimi i emailit dhe DNSSEC (2.1.0):** në panelin DNS, një seksion “Autentikimi i emailit dhe DNSSEC”: **SPF** (regjistrimi, mekanizmi mbyllës `all`: `-all` / `~all` / `?all` / `+all`, dhe numri i mekanizmave që shkaktojnë kërkesa DNS në nivelin e sipërm krahasuar me kufirin 10; include-t e ngulitura nuk ndiqen), **DMARC** (regjistrimi, politika `p=`, prania e `rua`), **DKIM** (provon 9 selektorë të zakonshëm — `default, google, selector1, selector2, k1, s1, s2, mail, dkim` — vetëm kur domeni ka MX; një fushë ju lejon të kontrolloni çdo selektor që njihni; **mosgjetja e një çelësi nuk provon që mungon DKIM**, sepse selektori i vërtetë është në titullin `DKIM-Signature` të një emaili të marrë) dhe **DNSSEC** (flamuri AD i zgjidhësit plus regjistrimi `DS` në zonën prind; një DS pa AD shënohet si konfigurim i mundshëm i gabuar). Kontrolle informuese nga DNS publik, jo një provë dërgimi dhe marrjeje.
- **Pikët (2.1.0):** dy zbritje të reja, të vogla, vetëm kur domeni ka MX: −5 për një SPF lejues (`?all` ose `+all`) dhe −3 për DMARC me `p=none`; secila shfaqet me arsyen dhe hapin e korrigjimit. Pikët e skanimeve të ruajtura para 2.1.0 nuk rillogariten, prandaj një diferencë pikësh përtej kufirit 2.0.0/2.1.0 mund të vijë nga rregullat e reja.
- **Eksporti JSON (2.1.0):** “Shkarko raportin .json” ruan skanimin aktual në formë të lexueshme nga makina (`format: scryveil-report`): gjendjet e paneleve, DNS, autentikimi i emailit, DNSSEC, RDAP, certifikata, titujt, reputacioni, dhe pikët me çdo zbritje (pikë, arsye, hap korrigjimi) dhe listën e zonave të pavlerësuara. Nuk përfshin kurrë çelësin API të Safe Browsing. Afati kohor kishte tashmë eksportin e vet JSON.

## Udhëzues përdorimi

1. Shkruani domenin në fushën “exemplu.ro” (nuk nevojiten cilësime të tjera).
2. Shtypni “Scanează” (Skano). Përmbledhja nën kokë tregon gjendjen e përgjithshme, dhe çdo panel merr një gjendje (në rregull / paralajmërim / problem / i bllokuar).
3. Lexoni çdo panel; kur shfaqet “i bllokuar”, përdorni lidhjen drejt mjetit të jashtëm te “Dërgesa të jashtme”.
4. Opsionale: për panelin e reputacionit, ngjitni një çelës API të Google Safe Browsing në fushën e dedikuar; çelësi qëndron vetëm në memorien e skedës dhe nuk ruhet.
5. Për një domen tjetër, ndryshoni tekstin dhe shtypni përsëri “Scanează”.

## Privatësia dhe rrjeti

Aplikacioni **nuk është offline**: kontrollet kanë nevojë për lidhje dhe kontaktojnë palë të treta drejtpërdrejt nga shfletuesi juaj. Vetë faqja deklaron se nuk dërgon të dhëna te një server i vetin dhe tregon, nën fushën e skanimit, cilat të dhëna dalin dhe te kush (asgjë nuk dërgohet derisa të shtypni “Scanează”). Hostet e kontaktuar kur shtypni “Scanează”:

- `dns.google` dhe `cloudflare-dns.com` (kërkesa DNS-over-HTTPS me domenin e futur);
- `rdap.org` (të dhëna regjistrimi);
- `crt.sh` (transparenca e certifikatave);
- vetë domeni i kontrolluar, përmes HTTPS (kontroll arritshmërie dhe, ku e lejon shfletuesi, titujt);
- `ipapi.co` (organizata/vendndodhja për IP-në e zgjidhur);
- `safebrowsing.googleapis.com`, vetëm nëse futni një çelës API.

Këto palë të treta marrin domenin e futur dhe adresën tuaj IP. Nuk gjeta `localStorage`, `IndexedDB` apo cookies në kod; çelësi i Safe Browsing nuk ruhet përgjithmonë.

- Versioni 2.1.0 shton kërkesa DNS te të njëjtat shërbime (Google/Cloudflare DoH): `_dmarc.<domain>` (tashmë në 2.0.0), `DS` për domenin dhe, nëse ka MX, `<selector>._domainkey.<domain>` për 19 selektorët e zakonshëm (2.2.0: u shtuan `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill`; emra të raportuar nga udhëzues publikë konfigurimi, jo nga dokumentacioni zyrtar i ofruesve dhe të pakontrolluar në domene reale). Ato mbartin emrin e domenit; nuk ka hoste të rinj.

## Kufizimet dhe përdorimi përgjegjës

Kontrollet përdorin vetëm burime publike dhe kërkesa të zakonshme të shfletuesit, por rezultatet janë informuese dhe nuk përbëjnë një auditim të plotë sigurie; “i bllokuar” do të thotë se shfletuesi (CORS) nuk lejon leximin, jo se problemi nuk ekziston. Përdoreni mjetin vetëm për domenet tuaja ose domene për të cilat keni pëlqimin e pronarit.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues. Ndërfaqja ngarkohet pa internet, por skanimet kërkojnë internet.

## Historiku / Regjistri i ndryshimeve

### 2.1.0 — 2026-10-27
- Autentikimi i emailit (SPF/DKIM/DMARC) dhe DS në panelin DNS, dy zbritje të reja në pikë, eksport raporti JSON, `CHANGELOG.md`, rreshta statusi/offline. Më parë: v2.0.0.

### 1.3.5 — 2026-10-23

- Aksesueshmëria: në ekranet me prekje (`pointer:coarse`) përzgjedhësi i gjuhës, butonat Skano dhe raporti dhe fushat e domenit / çelësit API janë të paktën 44 px të larta. Pa ndryshim në desktop.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.3.1 — 2026-10-22
- Raporti i eksportuar tani fillon me një rresht që emërton çdo test që nuk u krye dhe pse (bllokuar nga CORS, kërkohet çelës, i padisponueshëm), ose thotë se të gjitha testet u kryen.
- U korrigjua etiketa e transparencës: përzgjedhësi i gjuhës është deklaruar në faqe, kështu që etiketa tani rendit 8 gjuhët e ndërfaqes në vend të një liste bosh.
- Celular: asnjë tekst nën 12 px dhe objektiva prekjeje të paktën 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` plotëson paraprakisht fushën (si `?d=`, por fragmenti nuk arrin kurrë te serveri); asgjë nuk skanohet automatikisht. Përdoret nga lidhja nga SEOptimum.
- 1.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 1.0.4 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Gabimi i vlerësimit të domenit tani është i dukshëm dhe i aksesueshëm: fusha merr fokusin dhe `aria-invalid`, një kornizë të kuqe, mesazhi lidhet përmes `aria-describedby` dhe pastrohet me shtypjen e radhës; teksti me hapësira ose karaktere të veçanta merr mesazhin për karaktere të palejuara (forma e koduar `a%20b` nuk shfaqet më).
- Pas çdo skanimi shfaqen “Kopjo raportin” dhe “Shkarko raportin .txt” (një raport tekstual i gjeneruar lokalisht nga panelet); pa lidhje, “Skano” shfaq një mesazh të qartë në vend që të nisë kërkesa që do të dështonin.
- Tema e errët automatike (`prefers-color-scheme`), stil shtypjeje për rezultatet, plotësim paraprak i domenit nga `?d=exemplu.ro` (pa skanim automatik).
- CSP: `script-src` me hash SHA-256, pa `'unsafe-inline'` për skriptet.
- Fusha e domenit tani vlerëson hyrjen: teksti bosh, “localhost”, adresat IP, emrat pa pikë ose me karaktere të palejuara marrin një mesazh të qartë te `#formError`.
- U shtua një Content-Security-Policy (meta): pa burime të jashtme skripti/stili/imazhi; `connect-src https:` nevojitet sepse aplikacioni kërkon edhe domenin e futur nga përdoruesi.
- Përmbajtja kryesore është e mbështjellë në `<main>`; axe-core: 0 shkelje në 1280 dhe 360 px.
- E pazgjidhur (kufizim i deklaruar): aplikacioni funksionon vetëm online.

## Licenca

MIT për kodin dhe strukturën e aplikacionit — shihni skedarin `LICENSE`. Çdo bibliotekë e palëve të treta e përfshirë në skedar ruan licencat e veta.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Përmbledhje në anglisht

ScryVeil është një kontrollues sigurie faqesh interneti me një skedar të vetëm në shfletues: regjistrime DNS, të dhëna regjistrimi RDAP, transparencë certifikatash, tituj HTTPS/sigurie (kur lexohen), informacione IP/strehimi dhe kërkime opsionale në Google Safe Browsing, plus lidhje drejt skanerëve të jashtëm. Kërkesat shkojnë drejtpërdrejt nga shfletuesi juaj te DNS publik (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, domeni i skanuar dhe opsionalisht Safe Browsing; asgjë nuk ruhet. Licenca: MIT (shihni LICENSE).

Auditimi: 2026-10-10 — kodi u verifikua (hostet e kontaktuar përputhen me seksionin e mësipërm; të dhënat nga përgjigjet escape-ohen ose futen përmes textContent), aksesueshmëria (axe) dhe funksionaliteti u kontrolluan; u shtua një paralajmërim përdorimi.
