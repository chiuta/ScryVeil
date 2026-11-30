# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna. **Izvan mreže:** ne — provjere trebaju internet i iz vašeg preglednika kontaktiraju treće strane (vidi „Privatnost i mreža“); vremenska crta, ocjena i izvješća rade lokalno na spremljenim rezultatima.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Sigurnosna dijagnostika za bilo koje web-mjesto, pokrenuta izravno iz preglednika: DNS, RDAP, certifikat, zaglavlja, IP i reputacija.

**Aplikacija uživo:** https://chiuta.github.io/ScryVeil/

![Snimka zaslona](screenshot.en.png)

## Što je to

ScryVeil je aplikacija u jednoj datoteci (`index.html`) koja „podiže tehnički veo“ oko domene: unesete domenu, a stranica iz vašeg preglednika pokreće svaku provjeru koja je moguća bez vlastitog poslužitelja. Sve što se ne može pročitati sa statične stranice (zaglavlja druge domene, poslužiteljske baze reputacije) označeno je kao „blokirano“, uz tehničko objašnjenje i poveznice na prikladne vanjske alate, s automatski popunjenom domenom.

## Značajke

Šest ploča:

- **DNS i domena** — zapisi A, AAAA, MX, TXT, NS, CNAME, SOA, CAA i signal DNSSEC.
- **Registracija (RDAP)** — registrar, datum registracije/isteka, poslužitelji imena.
- **SSL i certifikat** — HTTPS odgovor i Certificate Transparency (crt.sh).
- **Sigurnosna zaglavlja** — CSP, HSTS, X-Frame-Options itd., samo ako domena dopušta čitanje između izvora (cross-origin).
- **IP i hosting** — IP adresa, organizacija/ASN, približna lokacija.
- **Reputacija i crna lista** — provjera putem Google Safe Browsinga ako po želji unesete vlastiti API ključ.

Uz to lokalno tekstualno izvješće (kopiranje/preuzimanje) i „Vanjska slanja“ (otvaraju se u novoj kartici, s popunjenom domenom): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Animirani pokazatelj prikazuje stanje skeniranja. Sučelje je na rumunjskom.
- **Sigurnosna vremenska crta (2.0.0):** svako dovršeno skeniranje čuva se lokalno (samo u pregledniku, do 30 po domeni) i mogu se usporediti bilo koja dva skeniranja: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, certifikat, RDAP i zaglavlja. „Nepoznato“ (blokirana ploča) nikada se ne prijavljuje kao promjena.
- **Objašnjena ocjena i plan otklanjanja:** ocjena počinje sa 100, svaki odbitak navodi svoj razlog, a plan je poredan prema utjecaju; pri otvaranju baner upozorava na certifikate ili domene koji istječu u roku od 30 dana (prema zadnjem spremljenom skeniranju, bez mreže). Ocjena je okvirna, nije revizija.
- **Autentifikacija e-pošte i DNSSEC (2.1.0):** u DNS ploči odjeljak „Autentifikacija e-pošte i DNSSEC“: **SPF** (zapis, završni mehanizam `all`: `-all` / `~all` / `?all` / `+all` te broj mehanizama koji na najvišoj razini pokreću DNS upite u odnosu na ograničenje od 10; ugniježđeni include se ne prate), **DMARC** (zapis, pravilo `p=`, prisutnost `rua`), **DKIM** (ispituje 9 uobičajenih selektora — `default, google, selector1, selector2, k1, s1, s2, mail, dkim` — samo kada domena ima MX; polje omogućuje provjeru bilo kojeg selektora koji znate; **neuspjeh u pronalasku ključa ne dokazuje da DKIM ne postoji**, jer se pravi selektor nalazi u zaglavlju `DKIM-Signature` primljene poruke) i **DNSSEC** (oznaka AD resolvera plus zapis `DS` u nadređenoj zoni; DS bez AD označava se kao moguća pogrešna konfiguracija). Informativne provjere iz javnog DNS-a, a ne test slanja i primanja.
- **Ocjena (2.1.0):** dva nova, mala odbitka, samo kada domena ima MX: −5 za popustljiv SPF (`?all` ili `+all`) i −3 za DMARC s `p=none`; svaki se prikazuje sa svojim razlogom i korakom otklanjanja. Ocjene skeniranja spremljenih prije 2.1.0 ne preračunavaju se, pa razlika u ocjeni preko granice 2.0.0/2.1.0 može potjecati od novih pravila.
- **JSON izvoz (2.1.0):** „Preuzmi izvješće .json“ sprema trenutačno skeniranje u strojno čitljivom obliku (`format: scryveil-report`): stanja ploča, DNS, autentifikaciju e-pošte, DNSSEC, RDAP, certifikat, zaglavlja, reputaciju i ocjenu sa svakim odbitkom (bodovi, razlog, otklanjanje) te popis područja koja nisu procijenjena. Nikada ne uključuje API ključ za Safe Browsing. Vremenska crta već je imala vlastiti JSON izvoz.

## Korisnički vodič

1. Upišite domenu u polje „exemplu.ro“ (nisu potrebne druge postavke).
2. Pritisnite „Scanează“ (Skeniraj). Sažetak ispod zaglavlja prikazuje ukupno stanje, a svaka ploča dobiva stanje (u redu / upozorenje / problem / blokirano).
3. Pročitajte svaku ploču; gdje se pojavi „blokirano“, upotrijebite poveznicu na vanjski alat u „Vanjska slanja“.
4. Neobavezno: za ploču reputacije zalijepite API ključ Google Safe Browsinga u za to predviđeno polje; ključ ostaje samo u memoriji kartice i ne sprema se.
5. Za drugu domenu promijenite tekst i ponovno pritisnite „Scanează“.

## Privatnost i mreža

Aplikacija **nije izvan mreže**: provjere trebaju vezu i izravno iz vašeg preglednika kontaktiraju treće strane. Sama stranica navodi da ne šalje podatke na vlastiti poslužitelj i ispod polja za skeniranje prikazuje koji podaci izlaze i kome (ništa se ne šalje dok ne pritisnete „Scanează“). Poslužitelji koji se kontaktiraju kada pritisnete „Scanează“:

- `dns.google` i `cloudflare-dns.com` (DNS-preko-HTTPS upiti s unesenom domenom);
- `rdap.org` (podaci o registraciji);
- `crt.sh` (transparentnost certifikata);
- sama provjeravana domena, preko HTTPS-a (provjera dostupnosti i, gdje preglednik dopušta, zaglavlja);
- `ipapi.co` (organizacija/lokacija za razriješenu IP adresu);
- `safebrowsing.googleapis.com`, samo ako unesete API ključ.

Te treće strane primaju unesenu domenu i vašu IP adresu. U kodu nisam pronašao `localStorage`, `IndexedDB` ni kolačiće; ključ za Safe Browsing ne pohranjuje se trajno.

- Verzija 2.1.0 dodaje DNS upite istim uslugama (Google/Cloudflare DoH): `_dmarc.<domain>` (već u 2.0.0), `DS` za domenu i, ako ima MX, `<selector>._domainkey.<domain>` za 19 uobičajenih selektora (2.2.0: dodani su `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill`; nazivi preuzeti iz javnih vodiča za postavljanje, a ne iz službene dokumentacije pružatelja, i nisu provjereni na stvarnim domenama). Nose naziv domene; nema novih poslužitelja.

## Ograničenja i odgovorna uporaba

Provjere koriste samo javne izvore i obične zahtjeve preglednika, ali su rezultati informativni i ne predstavljaju potpunu sigurnosnu reviziju; „blokirano“ znači da preglednik (CORS) ne dopušta čitanje, a ne da problem ne postoji. Alat koristite samo za vlastite domene ili domene za koje imate pristanak vlasnika.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Sučelje se učitava bez interneta, ali skeniranje zahtijeva internet.

## Povijest / Dnevnik promjena

### 2.1.0 — 2026-10-27
- Autentifikacija e-pošte (SPF/DKIM/DMARC) i DS u DNS ploči, dva nova odbitka u ocjeni, izvoz JSON izvješća, `CHANGELOG.md`, retci o statusu/radu izvan mreže. Prethodno: v2.0.0.

### 1.3.5 — 2026-10-23

- Pristupačnost: na zaslonima osjetljivima na dodir (`pointer:coarse`) birač jezika, gumbi Skeniraj i izvješće te polja domene / API ključa visoki su najmanje 44 px. Bez promjene na računalu.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga

### 1.3.1 — 2026-10-22
- Izvezeno izvješće sada počinje retkom koji navodi svaki test koji nije izvršen i zašto (blokiran zbog CORS-a, potreban ključ, nedostupan), ili navodi da su svi testovi izvršeni.
- Ispravljena oznaka transparentnosti: birač jezika deklariran je na stranici, pa oznaka sada navodi 8 jezika sučelja umjesto praznog popisa.
- Mobilni: bez teksta manjeg od 12 px i s ciljevima dodira od najmanje 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` unaprijed popunjava polje (kao `?d=`, ali fragment nikada ne stiže do poslužitelja); ništa se ne skenira automatski. Koristi ga poveznica sa SEOptimum.
- 1.1.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.4 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji
- Pogreška provjere domene sada je vidljiva i pristupačna: polje dobiva fokus i `aria-invalid`, crveni obrub, poruka je povezana putem `aria-describedby` i briše se pri sljedećem pritisku tipke; tekst s razmacima ili posebnim znakovima dobiva poruku o nedopuštenim znakovima (kodirani oblik `a%20b` više se ne pojavljuje).
- Nakon svakog skeniranja pojavljuju se „Kopiraj izvješće“ i „Preuzmi izvješće .txt“ (tekstualno izvješće generirano lokalno iz ploča); bez veze „Skeniraj“ prikazuje jasnu poruku umjesto pokretanja zahtjeva koji bi propali.
- Automatska tamna tema (`prefers-color-scheme`), stil ispisa za rezultate, unaprijed popunjavanje domene iz `?d=exemplu.ro` (bez automatskog skeniranja).
- CSP: `script-src` na SHA-256 hashu, bez `'unsafe-inline'` za skripte.
- Polje domene sada provjerava unos: prazan tekst, „localhost“, IP adrese, nazivi bez točke ili s nedopuštenim znakovima dobivaju jasnu poruku u `#formError`.
- Dodana Content-Security-Policy (meta): bez vanjskih izvora skripti/stilova/slika; `connect-src https:` potreban je jer aplikacija ispituje i domenu koju unese korisnik.
- Glavni sadržaj omotan je u `<main>`; axe-core: 0 prekršaja na 1280 i 360 px.
- Neriješeno (deklarirano ograničenje): aplikacija radi samo na mreži.

## Licenca

MIT za kod i strukturu aplikacije — vidi datoteku `LICENSE`. Sve biblioteke trećih strana uključene u datoteku zadržavaju vlastite licence.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Sažetak na engleskom

ScryVeil je provjera sigurnosti web-mjesta u jednoj datoteci, u pregledniku: DNS zapisi, RDAP podaci o registraciji, transparentnost certifikata, HTTPS/sigurnosna zaglavlja (kada su čitljiva), informacije o IP-u/hostingu i neobavezni upiti Google Safe Browsinga, uz poveznice na vanjske skenere. Zahtjevi idu izravno iz vašeg preglednika na javni DNS (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, skeniranu domenu i po želji Safe Browsing; ništa se ne pohranjuje. Licenca: MIT (vidi LICENSE).

Revizija: 2026-10-10 — kod provjeren (kontaktirani poslužitelji odgovaraju gornjem odjeljku; podaci iz odgovora escapeaju se ili umeću putem textContent), pristupačnost (axe) i funkcionalnost provjereni; dodano je upozorenje o uporabi.
