# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 22 Qasım 2026

**Vaziyet:** muvazenelı. **Oflayn:** yoq — teşkerüvler internet talap etedir ve brauzeriñizden üçünci taraflar ile alâqa quralar (bak. “Mahfiylik ve ağ”); zaman çizgisi, baha ve raporlar saqlanğan neticeler üzerinde yerli çalışa.

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Er bir veb-sayt içün doğrudan brauzerden yapılğan emniyet tanılaması: DNS, RDAP, sertifikat, başlıqlar, IP ve itibar.

**Canlı ilâve:** https://chiuta.github.io/ScryVeil/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

ScryVeil — domen etrafındaki "teknik perdeni köterip alğan" bir dosyalı ilâvedir (`index.html`): domen yazasıñız, sayfa ise öz serveri olmadan mümkün olğan bütün teşkerüvlerni brauzeriñizden çalıştıra. Statik sayfadan oqulmağan er şey (başqa domenniñ başlıqları, server tarafındaki itibar bazaları) teknik izah ve domen özünden-özü toldurılğan muvafıq haricî alet bağlantıları ile "kesilgen" dep alâmetlene.

## İmkânlar

Altı panel:

- **DNS ve domen** — A, AAAA, MX, TXT, NS, CNAME, SOA, CAA yazuvları ve DNSSEC işareti.
- **Kayd (RDAP)** — registrator, kayd/bitiş tarihi, ad serverleri.
- **SSL ve sertifikat** — HTTPS cevabı ve Certificate Transparency (crt.sh).
- **Emniyet başlıqları** — CSP, HSTS, X-Frame-Options ve ilh., yalñız domen çapraz-menşeli oqumağa izin berse.
- **IP ve hosting** — IP adresi, teşkilât/ASN, taxminiy yer.
- **İtibar ve qara cedvel** — isteseñiz, öz API açqıçıñıznı kirsetseñiz, Google Safe Browsing teşkerüvi.

Ve yañı yerli metin raporu (kopiyala/indir) ve "Haricî yollamalar" (domen toldurılğan alda yañı sekmede açıla): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Animatsiyalı köstergiç taramanıñ vaziyetini kösterir. Arayüz romen tilindedir.
- **Emniyet zaman çizgisi (2.0.0):** er bir tamamlanğan tarama yerli saqlana (yalñız brauzerde, domen başına 30 ekiz) ve er eki taramanı mukayese etmek mümkün: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, sertifikat, RDAP ve başlıqlar. "Belgisiz" (kesilgen panel) asla deñişiklik dep haber berilmey.
- **İzah etilgen baha ve düzeltüv planı:** baha 100den başlana, er bir kesinti sebebini köstere, plan ise tesirge köre tizile; açılğanda baner 30 kün içinde müddeti tügeycek sertifikatlar yaki domenler aqqında haber bere (soñki saqlanğan taramadan, ağsız). Baha taxminiydir, denetleme degil.
- **E-poçta tasdiqlevi ve DNSSEC (2.1.0):** DNS panelinde "E-poçta tasdiqlevi ve DNSSEC" bölüği: **SPF** (yazuv, ahır `all` mekanizması: `-all` / `~all` / `?all` / `+all`, ve üst seviyede DNS sorğularını başlatqan mekanizmalarnıñ 10 çegine qarşı sayısı; iç-içe include'lar taqip etilmey), **DMARC** (yazuv, `p=` siyaseti, `rua` bar olması), **DKIM** (domende MX olğanda yalñız 9 yaygın selektorğa baqa — `default, google, selector1, selector2, k1, s1, s2, mail, dkim`; saha bilgen er bir selektorñı teşkermege imkân bere; **açqıçnıñ tapılmaması DKIMniñ yoq olğanını isbatlamay**, çünki aqiqiy selektor alınğan e-poçtanıñ `DKIM-Signature` başlığında buluna) ve **DNSSEC** (resolvernıñ AD bayrağı ile ata zonadaki `DS` yazuvı; ADsız DS mümkün yañlış sazlama dep alâmetlene). Umumiy DNSten malümat teşkerüvleri; yollama-alma sınavı degil.
- **Baha (2.1.0):** yalñız domende MX olğanda eki yañı, kiçik kesinti: izin berici SPF içün −5 (`?all` yaki `+all`) ve `p=none` ile DMARC içün −3; er biri sebebi ve düzeltüv adımı ile köstere. 2.1.0den evel saqlanğan taramalarnıñ bahaları qayta esaplanmay, onıñ içün 2.0.0/2.1.0 sıñırındaki baha farqı yañı qaidelerden ola bilir.
- **JSON eksport (2.1.0):** "Raportnı .json olaraq indir" cari taramanı maşina oquy bilgen şekilde saqlay (`format: scryveil-report`): panel vaziyetleri, DNS, e-poçta tasdiqlevi, DNSSEC, RDAP, sertifikat, başlıqlar, itibar, ve er bir kesinti (baller, sebep, düzeltüv) ile baha ve baalanmağan sahalarnıñ cedveli. Safe Browsing API açqıçını asla ihtiva etmey. Zaman çizgisiniñ evelden öz JSON eksporti bar edi.

## Qullanuv rehberi

1. Domennı "exemplu.ro" sahasına yazıñız (başqa sazlama kerek degil).
2. "Scanează" (Tara) düymesine basıñız. Başlıq altındaki hulâsa umumiy vaziyetni kösterir, er panel ise öz vaziyetini ala (ok / duyurma / mesele / kesilgen).
3. Er paneldi oquñız; "kesilgen" çıqqan yerde "Haricî yollamalar"daki haricî alet bağlantısından faydalanıñız.
4. İhtiyariy: itibar paneli içün Google Safe Browsing API açqıçını ayrılğan sahağa yapıştırıñız; açqıç yalñız sekmeniñ ğafızasında qala ve saqlanmay.
5. Başqa domen içün metinni deñiştiriñiz ve yañıdan "Scanează" düymesine basıñız.

## Mahfiylik ve ağ

İlâve **oflayn degil**: teşkerüvler bağlantı talap etedir ve üçünci taraflar ile doğrudan brauzeriñizden alâqa quralar. Sayfanıñ özü öz serverine malümat yollamağanını bildire ve tarama sahası altında qaysı malümatnıñ kimge ketkenini kösterir ("Scanează" düymesine basqanğa qadar hiçbir şey yollanmay). "Scanează" düymesine basqanda alâqa qurulğan hostlar:

- `dns.google` ve `cloudflare-dns.com` (kirsetilgen domen ile DNS-over-HTTPS sorğuları);
- `rdap.org` (kayd malümatı);
- `crt.sh` (sertifikat şeffaflığı);
- teşkerilgen domenniñ özü, HTTPS üzerinden (irişilebilirlik teşkerüvi ve brauzer izin bergen yerde başlıqlar);
- `ipapi.co` (çözülgen IP içün teşkilât/yer);
- `safebrowsing.googleapis.com`, yalñız API açqıçı kirsetseñiz.

Bu üçünci taraflar kirsetilgen domennı ve IP adresiñizni alalar. Kodda `localStorage`, `IndexedDB` yaki cookie tapmadım; Safe Browsing açqıçı daimiy saqlanmay.

- 2.1.0 aynı hizmetlerge (Google/Cloudflare DoH) DNS sorğuları qoşa: `_dmarc.<domain>` (2.0.0de evelden bar edi), domen içün `DS` ve MX olsa 19 yaygın selektor içün `<selector>._domainkey.<domain>` (2.2.0: `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill` qoşuldı; adlar âmme quruluv rehberlerinde bildirilgen olıp, resmiy provayder vesiqaları degil ve aqiqiy domenlerde teşkerilmegen). Olar domen adını alıp ketkenler; yañı host yoq.

## Çeklemeler ve mesul qullanuv

Teşkerüvler yalñız âmme menbalarnı ve adiy brauzer sorğularını qullana, amma neticeler malümat içündir ve tam emniyet denetlemesi degil; "kesilgen" brauzerniñ (CORS) oqumağa izin bermegenini añlata, meselenin yoqluğını degil. Aletni yalñız öz domenleriñiz yaki sahibiniñ razılığı olğan domenler içün qullanıñız.

## Yerli / oflayn çalıştıruv

`index.html` dosyasını indiriñiz ve brauzerde açıñız. Arayüz internetsiz yüklene, amma taramalar internet talap etedir.

## Tarih / Deñişiklikler jurnalı

### 2.1.0 — 2026-10-27
- DNS panelinde e-poçta tasdiqlevi (SPF/DKIM/DMARC) ve DS, eki yañı baha kesintisi, JSON rapor eksporti, `CHANGELOG.md`, vaziyet/oflayn satırları. Evelki: v2.0.0.

### 1.3.5 — 2026-10-23

- Irişilebilirlik: tuşlı ekranlarda (`pointer:coarse`) til saylayıcı, Tara ve rapor düymeleri ve domen / API açqıçı sahaları eñ az 44 px yüksekliktedir. Masaüstünde deñişiklik yoq.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: tuş maqsatları ve eñ kiçik metin ölçüsi.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking'ge qarşı qorçalav

### 1.3.1 — 2026-10-22
- Eksport etilgen rapor endi yapılmağan er bir sınavnı ve sebebini (CORS tarafından kesilgen, açqıç kerek, mevcut degil) kösterüvçi satır ile başlana yaki barlıq sınavlar yapılğanını bildire.
- Şeffaflıq etiketi düzeltildi: til saylayıcı sayfada bildirilgen, onıñ içün etiket endi boş cedvel yerine 8 arayüz tilini sayına.
- Mobil: 12 pxten kiçik metin yoq ve tuş maqsatları eñ az 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` sahanı aldan toldura (`?d=` kibi, amma parça asla serverge yetmey); hiçbir şey özünden-özü taralmay. SEOptimumdan bağlantı tarafından qullanıla.
- 1.1.0 — 2026-10-14: Ehtiyat nusha ve malümat etiketlevi (fff-kit).

- 1.0.4 — 2026-10-12: versiya ve soñki yañartma tarihi ilâvede kösterile
- Domen tasdiqlev hatası endi körünir ve irişilebilirdir: saha fokus ve `aria-invalid` ala, qızıl çerçeve peyda ola, haber `aria-describedby` ile bağlana ve soñraki tuş basuvında kete; boşluqlı yaki hususiy işaretli metin izin berilmegen işaretler aqqında haber ala (kodlanğan `a%20b` şekli endi çıqmay).
- Er taramadan soñ "Raportnı kopiyala" ve ".txt raportnı indir" peyda ola (panellerden yerli yaratılğan metin raporu); bağlantı olmasa "Tara" muvaffaqiyetsiz olacaq sorğularnı başlatmaq yerine añlaşıqlı haber kösterir.
- Özünden-özü qaranğı tema (`prefers-color-scheme`), neticeler içün basma üslübi, `?d=exemplu.ro` ile domennı aldan toldurmaq (özünden-özü tarama yoq).
- CSP: SHA-256 hashına dayanğan `script-src`, skriptler içün `'unsafe-inline'` yoq.
- Domen sahası endi kirsetilgenni teşkere: boş metin, "localhost", IP adresleri, noqtasız yaki izin berilmegen işaretli adlar `#formError`de añlaşıqlı haber alalar.
- Content-Security-Policy (meta) qoşuldı: haricî skript/üslüp/resim menbası yoq; `connect-src https:` kerek, çünki ilâve qullanıcı kirsetken domennı de soruy.
- Esas münderice `<main>` içine alındı; axe-core: 1280 ve 360 pxte 0 qaide ihlâli.
- Çözülmedi (bildirilgen çeklev): ilâve yalñız onlayn çalışa.

## Ruhsat

İlâvenıñ kodu ve strukturası içün MIT — `LICENSE` dosyasına baqıñız. Dosyağa kirsetilgen er bir üçünci taraf kitaphanesi öz ruhsatını saqlay.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, alâqa: alexio@trom.tf.

## İngliz tilinde hulâsa

ScryVeil — brauzer esaslı bir dosyalı sayt emniyet teşkerüv aletidir: DNS yazuvları, RDAP kayd malümatı, sertifikat şeffaflığı, HTTPS/emniyet başlıqları (oqumaq mümkün olğanda), IP/hosting malümatı ve ihtiyariy Google Safe Browsing sorğuları, ve haricî tarayıcılarğa bağlantılar. Sorğular doğrudan brauzeriñizden âmme DNSke (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, taralğan domenge ve ihtiyariy olaraq Safe Browsingge ketkenler; hiçbir şey saqlanmay. Ruhsat: MIT (bak. LICENSE).

Denetleme: 2026-10-10 — kod teşkerildi (alâqa qurulğan hostlar yuqarıdaki bölükke uyğun; cevaplardaki malümat qaçırıla yaki textContent ile qoşula), irişilebilirlik (axe) ve işlevsellik teşkerildi; qullanuv ihtarı qoşuldı.
