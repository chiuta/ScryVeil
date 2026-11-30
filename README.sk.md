# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná. **Offline:** nie — kontroly potrebujú internet a z vášho prehliadača kontaktujú tretie strany (pozri „Súkromie a sieť“); časová os, skóre a správy fungujú lokálne nad uloženými výsledkami.

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bezpečnostná diagnostika pre ľubovoľný web, spúšťaná priamo z prehliadača: DNS, RDAP, certifikát, hlavičky, IP a reputácia.

**Živá aplikácia:** https://chiuta.github.io/ScryVeil/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

ScryVeil je jednosúborová aplikácia (`index.html`), ktorá „dvíha technický závoj“ okolo domény: zadáte doménu a stránka z vášho prehliadača spustí každú kontrolu, ktorú je možné vykonať bez vlastného servera. Všetko, čo sa zo statickej stránky prečítať nedá (hlavičky inej domény, serverové databázy reputácie), je označené ako „zablokované“, s technickým vysvetlením a odkazmi na vhodné externé nástroje, s automaticky vyplnenou doménou.

## Funkcie

Šesť panelov:

- **DNS a doména** — záznamy A, AAAA, MX, TXT, NS, CNAME, SOA, CAA a signál DNSSEC.
- **Registrácia (RDAP)** — registrátor, dátum registrácie/expirácie, menné servery.
- **SSL a certifikát** — odpoveď HTTPS a Certificate Transparency (crt.sh).
- **Bezpečnostné hlavičky** — CSP, HSTS, X-Frame-Options atď., iba ak doména povoľuje čítanie medzi pôvodmi (cross-origin).
- **IP a hosting** — IP adresa, organizácia/ASN, približná poloha.
- **Reputácia a čierna listina** — kontrola cez Google Safe Browsing, ak voliteľne zadáte vlastný API kľúč.

K tomu lokálna textová správa (kopírovanie/stiahnutie) a „Externé odoslania“ (otvárajú sa v novej karte, s vyplnenou doménou): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Animovaný indikátor zobrazuje stav skenovania. Rozhranie je v rumunčine.
- **Bezpečnostná časová os (2.0.0):** každé dokončené skenovanie sa uchováva lokálne (iba v prehliadači, až 30 na doménu) a ľubovoľné dve skenovania možno porovnať: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, certifikát, RDAP a hlavičky. „Neznáme“ (zablokovaný panel) sa nikdy nehlási ako zmena.
- **Vysvetlené skóre a plán nápravy:** skóre začína na 100, každá zrážka uvádza svoj dôvod a plán je zoradený podľa dopadu; pri otvorení banner upozorní na certifikáty alebo domény, ktorým do 30 dní vyprší platnosť (z posledného uloženého skenovania, bez siete). Skóre je orientačné, nie audit.
- **Autentifikácia e-mailu a DNSSEC (2.1.0):** v paneli DNS sekcia „Autentifikácia e-mailu a DNSSEC“: **SPF** (záznam, záverečný mechanizmus `all`: `-all` / `~all` / `?all` / `+all` a počet mechanizmov, ktoré na najvyššej úrovni spúšťajú DNS dopyty, oproti limitu 10; vnorené include sa nesledujú), **DMARC** (záznam, politika `p=`, prítomnosť `rua`), **DKIM** (preverí 9 bežných selektorov — `default, google, selector1, selector2, k1, s1, s2, mail, dkim` — iba ak má doména MX; pole umožňuje skontrolovať ľubovoľný selektor, ktorý poznáte; **nenájdenie kľúča nedokazuje, že DKIM chýba**, pretože skutočný selektor je v hlavičke `DKIM-Signature` prijatého e-mailu) a **DNSSEC** (príznak AD resolvera plus záznam `DS` v nadradenej zóne; DS bez AD sa označí ako možná chybná konfigurácia). Informatívne kontroly z verejného DNS, nie test odoslania a prijatia.
- **Skóre (2.1.0):** dve nové, malé zrážky, iba ak má doména MX: −5 za povoľujúci SPF (`?all` alebo `+all`) a −3 za DMARC s `p=none`; každá sa zobrazí so svojím dôvodom a krokom nápravy. Skóre skenovaní uložených pred verziou 2.1.0 sa neprepočítava, takže rozdiel skóre naprieč hranicou 2.0.0/2.1.0 môže pochádzať z nových pravidiel.
- **Export JSON (2.1.0):** „Stiahnuť správu .json“ uloží aktuálne skenovanie v strojovo čitateľnej podobe (`format: scryveil-report`): stavy panelov, DNS, autentifikáciu e-mailu, DNSSEC, RDAP, certifikát, hlavičky, reputáciu a skóre s každou zrážkou (body, dôvod, náprava) a zoznam oblastí, ktoré neboli posudzované. Nikdy neobsahuje API kľúč Safe Browsing. Časová os už mala vlastný export JSON.

## Používateľská príručka

1. Zadajte doménu do poľa „exemplu.ro“ (žiadne ďalšie nastavenia nie sú potrebné).
2. Stlačte „Scanează“ (Skenovať). Súhrn pod hlavičkou ukazuje celkový stav a každý panel dostane stav (v poriadku / upozornenie / problém / zablokované).
3. Prečítajte si každý panel; kde sa objaví „zablokované“, použite odkaz na externý nástroj v „Externé odoslania“.
4. Voliteľne: pre panel reputácie vložte API kľúč Google Safe Browsing do určeného poľa; kľúč zostáva iba v pamäti karty a neukladá sa.
5. Pre inú doménu zmeňte text a znova stlačte „Scanează“.

## Súkromie a sieť

Aplikácia **nie je offline**: kontroly potrebujú pripojenie a kontaktujú tretie strany priamo z vášho prehliadača. Samotná stránka uvádza, že neposiela žiadne údaje na vlastný server, a pod poľom skenovania zobrazuje, aké údaje odchádzajú a komu (nič sa neodošle, kým nestlačíte „Scanează“). Hostitelia kontaktovaní po stlačení „Scanează“:

- `dns.google` a `cloudflare-dns.com` (dopyty DNS-over-HTTPS so zadanou doménou);
- `rdap.org` (registračné údaje);
- `crt.sh` (transparentnosť certifikátov);
- samotná kontrolovaná doména cez HTTPS (kontrola dostupnosti a, kde to prehliadač dovolí, hlavičky);
- `ipapi.co` (organizácia/poloha pre preloženú IP);
- `safebrowsing.googleapis.com`, iba ak zadáte API kľúč.

Tieto tretie strany dostanú zadanú doménu a vašu IP adresu. V kóde som nenašiel `localStorage`, `IndexedDB` ani cookies; kľúč Safe Browsing sa trvalo neukladá.

- Verzia 2.1.0 pridáva DNS dopyty na tie isté služby (Google/Cloudflare DoH): `_dmarc.<domain>` (už v 2.0.0), `DS` pre doménu a, ak má MX, `<selector>._domainkey.<domain>` pre 19 bežných selektorov (2.2.0: pribudli `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill`; mená uvádzané vo verejných inštalačných návodoch, nie v oficiálnej dokumentácii poskytovateľov a neoverené na reálnych doménach). Nesú názov domény; žiadni noví hostitelia.

## Obmedzenia a zodpovedné používanie

Kontroly používajú iba verejné zdroje a bežné požiadavky prehliadača, no výsledky sú informatívne a nepredstavujú úplný bezpečnostný audit; „zablokované“ znamená, že prehliadač (CORS) nepovoľuje čítanie, nie že problém neexistuje. Nástroj používajte iba na vlastné domény alebo domény, na ktoré máte súhlas vlastníka.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači. Rozhranie sa načíta bez internetu, ale skenovanie vyžaduje internet.

## História / Zoznam zmien

### 2.1.0 — 2026-10-27
- Autentifikácia e-mailu (SPF/DKIM/DMARC) a DS v paneli DNS, dve nové zrážky skóre, export správy JSON, `CHANGELOG.md`, riadky o stave/offline. Predtým: v2.0.0.

### 1.3.5 — 2026-10-23

- Prístupnosť: na dotykových obrazovkách (`pointer:coarse`) majú výber jazyka, tlačidlá Skenovať a správa a polia domény / API kľúča výšku aspoň 44 px. Na stolnom počítači bez zmeny.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu

### 1.3.1 — 2026-10-22
- Exportovaná správa teraz začína riadkom, ktorý uvádza každý test, ktorý sa nevykonal, a prečo (zablokovaný CORS, vyžaduje sa kľúč, nedostupný), alebo uvádza, že všetky testy prebehli.
- Opravený štítok transparentnosti: výber jazyka je deklarovaný na stránke, takže štítok teraz uvádza 8 jazykov rozhrania namiesto prázdneho zoznamu.
- Mobil: žiadny text pod 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` vopred vyplní pole (ako `?d=`, ale fragment sa nikdy nedostane na server); nič sa neskenuje automaticky. Používa ho odkaz zo SEOptimum.
- 1.1.0 — 2026-10-14: Záloha a označovanie údajov (fff-kit).

- 1.0.4 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Chyba overenia domény je teraz viditeľná a prístupná: pole dostane fokus a `aria-invalid`, červené orámovanie, správa je prepojená cez `aria-describedby` a pri ďalšom stlačení klávesu sa vymaže; text s medzerami alebo špeciálnymi znakmi dostane správu o nepovolených znakoch (zakódovaný tvar `a%20b` sa už nezobrazuje).
- Po každom skenovaní sa objavia „Kopírovať správu“ a „Stiahnuť správu .txt“ (textová správa generovaná lokálne z panelov); bez pripojenia „Skenovať“ zobrazí jasnú správu namiesto spustenia požiadaviek, ktoré by zlyhali.
- Automatický tmavý motív (`prefers-color-scheme`), štýl tlače pre výsledky, predvyplnenie domény z `?d=exemplu.ro` (bez automatického skenovania).
- CSP: `script-src` na hash SHA-256, bez `'unsafe-inline'` pre skripty.
- Pole domény teraz overuje vstup: prázdny text, „localhost“, adresy IP, názvy bez bodky alebo s nepovolenými znakmi dostanú jasnú správu v `#formError`.
- Pridaná Content-Security-Policy (meta): žiadne externé zdroje skriptov/štýlov/obrázkov; `connect-src https:` je potrebné, pretože aplikácia dotazuje aj doménu zadanú používateľom.
- Hlavný obsah je zabalený v `<main>`; axe-core: 0 porušení pri 1280 a 360 px.
- Nevyriešené (deklarované obmedzenie): aplikácia funguje iba online.

## Licencia

MIT pre kód a štruktúru aplikácie — pozri súbor `LICENSE`. Akékoľvek knižnice tretích strán zahrnuté v súbore si ponechávajú vlastné licencie.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Zhrnutie v angličtine

ScryVeil je jednosúborový prehliadačový kontrolór bezpečnosti webov: záznamy DNS, registračné údaje RDAP, transparentnosť certifikátov, HTTPS/bezpečnostné hlavičky (ak sú čitateľné), informácie o IP/hostingu a voliteľné dopyty Google Safe Browsing, plus odkazy na externé skenery. Požiadavky idú priamo z vášho prehliadača na verejné DNS (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, skenovanú doménu a voliteľne Safe Browsing; nič sa neukladá. Licencia: MIT (pozri LICENSE).

Audit: 2026-10-10 — kód overený (kontaktovaní hostitelia zodpovedajú vyššie uvedenej sekcii; údaje z odpovedí sú escapované alebo vkladané cez textContent), prístupnosť (axe) a funkčnosť skontrolované; pridané upozornenie na používanie.
