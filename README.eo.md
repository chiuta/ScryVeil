# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila. **Senrete:** ne — la kontroloj bezonas interreton kaj kontaktas triajn partiojn el via retumilo (vidu “Privateco kaj reto”); la templinio, la poentaro kaj la raportoj funkcias loke sur la konservitaj rezultoj.

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Sekureca diagnozo por ajna retejo, rulata rekte el la retumilo: DNS, RDAP, atestilo, kapoj, IP kaj reputacio.

**Viva aplikaĵo:** https://chiuta.github.io/ScryVeil/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

ScryVeil estas unudosiera aplikaĵo (`index.html`), kiu “levas la teknikan vualon” ĉirkaŭ domajno: vi enigas domajnon, kaj la paĝo rulas el via retumilo ĉiun kontrolon eblan sen propra servilo. Tio, kio ne legeblas el statika paĝo (kapoj de alia domajno, servilflankaj datumbazoj de reputacio), estas markita “blokita”, kun teknika klarigo kaj ligiloj al taŭgaj eksteraj iloj, kun la domajno aŭtomate enmetita.

## Funkcioj

Ses paneloj:

- **DNS kaj domajno** — rikordoj A, AAAA, MX, TXT, NS, CNAME, SOA, CAA kaj DNSSEC-signalo.
- **Registrado (RDAP)** — registristo, dato de registrado/eksvalidiĝo, nomservilo.
- **SSL kaj atestilo** — HTTPS-respondo kaj Certificate Transparency (crt.sh).
- **Sekurecaj kapoj** — CSP, HSTS, X-Frame-Options ktp., nur se la domajno permesas inter-originan legadon.
- **IP kaj gastigado** — IP-adreso, organizo/ASN, proksimuma loko.
- **Reputacio kaj nigra listo** — kontrolo de Google Safe Browsing, se vi libervole enigas vian propran API-ŝlosilon.

Plie, loka teksta raporto (kopio/elŝuto) kaj “Eksteraj sendoj” (malfermataj en nova langeto, kun la domajno enmetita): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Animita indikilo montras la staton de la skanado. La interfaco estas en la rumana.
- **Sekureca templinio (2.0.0):** ĉiu finita skanado estas konservata loke (nur en la retumilo, ĝis 30 por domajno) kaj ajnaj du skanadoj komparareblas: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, atestilo, RDAP kaj kapoj. “Nekonata” (blokita panelo) neniam estas raportata kiel ŝanĝo.
- **Klarigita poentaro kaj plano de riparo:** la poentaro komenciĝas ĉe 100, ĉiu malplioigo deklaras sian kialon, kaj la plano estas ordigita laŭ efiko; ĉe malfermo, rubando avertas pri atestiloj aŭ domajnoj eksvalidiĝontaj ene de 30 tagoj (el la lasta konservita skanado, sen reto). La poentaro estas indika, ne revizio.
- **Retpoŝta aŭtentigo kaj DNSSEC (2.1.0):** en la DNS-panelo, sekcio “Retpoŝta aŭtentigo kaj DNSSEC”: **SPF** (rikordo, la fina mekanismo `all`: `-all` / `~all` / `?all` / `+all`, kaj kalkulo de la mekanismoj, kiuj ekigas DNS-serĉojn en la supra nivelo kompare kun la limo de 10; ingitaj include ne estas sekvataj), **DMARC** (rikordo, politiko `p=`, ĉeesto de `rua`), **DKIM** (provas 9 oftajn selektilojn — `default, google, selector1, selector2, k1, s1, s2, mail, dkim` — nur kiam la domajno havas MX; kampo ebligas kontroli ajnan selektilon, kiun vi konas; **ne trovi ŝlosilon ne pruvas, ke DKIM mankas**, ĉar la vera selektilo troviĝas en la kapo `DKIM-Signature` de ricevita mesaĝo) kaj **DNSSEC** (la AD-flago de la rezolvilo plus la rikordo `DS` en la patra zono; DS sen AD estas markata kiel ebla misagordo). Informaj kontroloj el publika DNS, ne testo de sendado kaj ricevado.
- **Poentaro (2.1.0):** du novaj, malgrandaj malplioigoj, nur kiam la domajno havas MX: −5 por permesema SPF (`?all` aŭ `+all`) kaj −3 por DMARC kun `p=none`; ĉiu aperas kun sia kialo kaj riparpaŝo. Poentaroj de skanadoj konservitaj antaŭ 2.1.0 ne estas rekalkulataj, do poentardiferenco trans la limo 2.0.0/2.1.0 povas veni de la novaj reguloj.
- **JSON-eksporto (2.1.0):** “Elŝuti raporton .json” konservas la nunan skanadon en maŝinlegebla formo (`format: scryveil-report`): statojn de la paneloj, DNS, retpoŝtan aŭtentigon, DNSSEC, RDAP, atestilon, kapojn, reputacion, kaj la poentaron kun ĉiu malplioigo (poentoj, kialo, riparpaŝo) kaj la liston de netakstitaj areoj. Ĝi neniam enhavas la API-ŝlosilon de Safe Browsing. La templinio jam havis sian propran JSON-eksporton.

## Uzogvidilo

1. Tajpu la domajnon en la kampo “exemplu.ro” (neniuj aliaj agordoj necesas).
2. Premu “Scanează” (Skani). La resumo sub la kapo montras la ĝeneralan staton, kaj ĉiu panelo ricevas staton (en ordo / averto / problemo / blokita).
3. Legu ĉiun panelon; kie aperas “blokita”, uzu la ligilon al la ekstera ilo en “Eksteraj sendoj”.
4. Libervole: por la reputacia panelo, algluu API-ŝlosilon de Google Safe Browsing en la dediĉitan kampon; la ŝlosilo restas nur en la memoro de la langeto kaj ne estas konservata.
5. Por alia domajno, ŝanĝu la tekston kaj premu “Scanează” denove.

## Privateco kaj reto

La aplikaĵo **ne estas senreta**: la kontroloj bezonas konekton kaj kontaktas triajn partiojn rekte el via retumilo. La paĝo mem deklaras, ke ĝi sendas neniujn datumojn al propra servilo, kaj sub la skankampo montras, kiuj datumoj foriras kaj al kiu (nenio estas sendata ĝis vi premas “Scanează”). Gastigoj kontaktataj kiam vi premas “Scanează”:

- `dns.google` kaj `cloudflare-dns.com` (DNS-over-HTTPS-petoj kun la enigita domajno);
- `rdap.org` (registraj datumoj);
- `crt.sh` (travidebleco de atestiloj);
- la kontrolata domajno mem, per HTTPS (atingeblo-kontrolo kaj, kie la retumilo permesas, kapoj);
- `ipapi.co` (organizo/loko por la solvita IP);
- `safebrowsing.googleapis.com`, nur se vi enigas API-ŝlosilon.

Tiuj triaj partioj ricevas la enigitan domajnon kaj vian IP-adreson. Mi ne trovis `localStorage`, `IndexedDB` aŭ kuketojn en la kodo; la ŝlosilo de Safe Browsing ne estas konservata daŭre.

- 2.1.0 aldonas DNS-petojn al la samaj servoj (Google/Cloudflare DoH): `_dmarc.<domain>` (jam en 2.0.0), `DS` por la domajno kaj, se ĝi havas MX, `<selector>._domainkey.<domain>` por la 19 oftaj selektiloj (2.2.0: aldonitaj `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill`; nomoj raportitaj de publikaj agordgvidiloj, ne de oficiala dokumentaro de la provizantoj kaj ne kontrolitaj ĉe realaj domajnoj). Ili portas la domajnan nomon; neniuj novaj gastigoj.

## Limigoj kaj respondeca uzo

La kontroloj uzas nur publikajn fontojn kaj ordinarajn petojn de la retumilo, sed la rezultoj estas informaj kaj ne konsistigas plenan sekurecan revizion; “blokita” signifas, ke la retumilo (CORS) ne permesas legadon, ne ke la problemo ne ekzistas. Uzu la ilon nur por viaj propraj domajnoj aŭ domajnoj, por kiuj vi havas la konsenton de la posedanto.

## Loka rulado / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo. La interfaco ŝargiĝas sen interreto, sed skanadoj postulas interreton.

## Historio / Ŝanĝolisto

### 2.1.0 — 2026-10-27
- Retpoŝta aŭtentigo (SPF/DKIM/DMARC) kaj DS en la DNS-panelo, du novaj malplioigoj de poentaro, JSON-eksporto de raporto, `CHANGELOG.md`, linioj pri stato/senrete. Antaŭe: v2.0.0.

### 1.3.5 — 2026-10-23

- Alirebleco: sur tuŝekranoj (`pointer:coarse`) la lingvoelektilo, la butonoj Skani kaj raporto kaj la kampoj de domajno / API-ŝlosilo havas almenaŭ 44 px da alto. Neniu ŝanĝo sur labortablo.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.3.1 — 2026-10-22
- La eksportita raporto nun komenciĝas per linio, kiu nomas ĉiun teston ne efektivigitan kaj kial (blokita de CORS, necesas ŝlosilo, nedisponebla), aŭ deklaras, ke ĉiuj testoj ruliĝis.
- Korektita etikedo de travidebleco: la lingvoelektilo estas deklarita en la paĝo, tial la etikedo nun listigas la 8 interfacajn lingvojn anstataŭ malplena listo.
- Poŝtelefono: neniu teksto sub 12 px kaj tuŝceloj de almenaŭ 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` antaŭplenigas la kampon (kiel `?d=`, sed la fragmento neniam atingas la servilon); nenio estas skanata aŭtomate. Uzata de la ligilo el SEOptimum.
- 1.1.0 — 2026-10-14: Sekurkopio kaj markado de datumoj (fff-kit).

- 1.0.4 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- La eraro de domajna validigo nun estas videbla kaj alirebla: la kampo ricevas fokuson kaj `aria-invalid`, ruĝan randon, la mesaĝo estas ligita per `aria-describedby` kaj forviŝiĝas ĉe la sekva klavopremo; teksto kun spacoj aŭ specialaj signoj ricevas la mesaĝon pri nepermesataj signoj (la kodita formo `a%20b` ne plu aperas).
- Post ĉiu skanado aperas “Kopii raporton” kaj “Elŝuti raporton .txt” (teksta raporto generita loke el la paneloj); sen konekto, “Skani” montras klaran mesaĝon anstataŭ komenci petojn, kiuj malsukcesus.
- Aŭtomata malhela etoso (`prefers-color-scheme`), presa stilo por rezultoj, antaŭplenigo de domajno el `?d=exemplu.ro` (sen aŭtomata skanado).
- CSP: `script-src` per SHA-256-haketo, sen `'unsafe-inline'` por skriptoj.
- La domajna kampo nun validigas enigon: malplena teksto, “localhost”, IP-adresoj, nomoj sen punkto aŭ kun nepermesataj signoj ricevas klaran mesaĝon en `#formError`.
- Aldonita Content-Security-Policy (meta): neniuj eksteraj fontoj de skripto/stilo/bildo; `connect-src https:` necesas, ĉar la aplikaĵo ankaŭ pridemandas la domajnon enigitan de la uzanto.
- La ĉefa enhavo estas envolvita en `<main>`; axe-core: 0 malobservoj ĉe 1280 kaj 360 px.
- Nesolvita (deklarita limigo): la aplikaĵo funkcias nur enrete.

## Permesilo

MIT por la kodo kaj strukturo de la aplikaĵo — vidu la dosieron `LICENSE`. Ĉiuj triaj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn permesilojn.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf.

## Resumo en la angla

ScryVeil estas unudosiera retumila kontrolilo de retejsekureco: DNS-rikordoj, RDAP-registraj datumoj, travidebleco de atestiloj, HTTPS/sekurecaj kapoj (kiam legeblaj), informoj pri IP/gastigado kaj libervolaj serĉoj en Google Safe Browsing, plus ligiloj al eksteraj skaniloj. Petoj iras rekte el via retumilo al publika DNS (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, la skanata domajno kaj libervole Safe Browsing; nenio estas konservata. Permesilo: MIT (vidu LICENSE).

Revizio: 2026-10-10 — kodo kontrolita (la kontaktataj gastigoj kongruas kun la supra sekcio; datumoj el respondoj estas eskapitaj aŭ enmetitaj per textContent), alirebleco (axe) kaj funkcieco kontrolitaj; aldonita averto pri uzo.
