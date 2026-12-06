# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní. **Offline:** ne — kontroly potřebují internet a z vašeho prohlížeče kontaktují třetí strany (viz „Soukromí a síť“); časová osa, skóre a zprávy fungují lokálně nad uloženými výsledky.

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bezpečnostní diagnostika pro libovolný web, spouštěná přímo z prohlížeče: DNS, RDAP, certifikát, hlavičky, IP a reputace.

**Živá aplikace:** https://chiuta.github.io/ScryVeil/

![Snímek obrazovky](screenshot.en.png)

## Co to je

ScryVeil je jednosouborová aplikace (`index.html`), která „odhaluje technický závoj“ kolem domény: zadáte doménu a stránka z vašeho prohlížeče spustí každou kontrolu, kterou lze provést bez vlastního serveru. Vše, co ze statické stránky přečíst nelze (hlavičky jiné domény, serverové databáze reputace), je označeno jako „zablokováno“, s technickým vysvětlením a odkazy na vhodné externí nástroje, s automaticky vyplněnou doménou.

## Funkce

Šest panelů:

- **DNS a doména** — záznamy A, AAAA, MX, TXT, NS, CNAME, SOA, CAA a signál DNSSEC.
- **Registrace (RDAP)** — registrátor, datum registrace/expirace, jmenné servery.
- **SSL a certifikát** — odpověď HTTPS a Certificate Transparency (crt.sh).
- **Bezpečnostní hlavičky** — CSP, HSTS, X-Frame-Options atd., pouze pokud doména umožňuje čtení napříč původy (cross-origin).
- **IP a hosting** — IP adresa, organizace/ASN, přibližná poloha.
- **Reputace a černá listina** — kontrola přes Google Safe Browsing, pokud volitelně zadáte vlastní API klíč.

K tomu lokální textová zpráva (kopírování/stažení) a „Externí odeslání“ (otevírají se v nové kartě, s vyplněnou doménou): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Animovaný indikátor ukazuje stav skenování. Rozhraní je v rumunštině.
- **Bezpečnostní časová osa (2.0.0):** každé dokončené skenování se uchovává lokálně (pouze v prohlížeči, až 30 na doménu) a lze porovnat libovolná dvě skenování: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, certifikát, RDAP a hlavičky. „Neznámé“ (zablokovaný panel) se nikdy nehlásí jako změna.
- **Vysvětlené skóre a plán nápravy:** skóre začíná na 100, každá srážka uvádí svůj důvod a plán je seřazen podle dopadu; při otevření banner upozorní na certifikáty nebo domény, kterým do 30 dnů vyprší platnost (z posledního uloženého skenování, bez sítě). Skóre je orientační, nikoli audit.
- **Autentizace e-mailu a DNSSEC (2.1.0):** v panelu DNS sekce „Autentizace e-mailu a DNSSEC“: **SPF** (záznam, závěrečný mechanismus `all`: `-all` / `~all` / `?all` / `+all` a počet mechanismů, které na nejvyšší úrovni spouštějí DNS dotazy, oproti limitu 10; vnořené include se nesledují), **DMARC** (záznam, politika `p=`, přítomnost `rua`), **DKIM** (vyzkouší 9 běžných selektorů — `default, google, selector1, selector2, k1, s1, s2, mail, dkim` — pouze pokud má doména MX; pole umožňuje zkontrolovat libovolný selektor, který znáte; **nenalezení klíče neprokazuje, že DKIM chybí**, protože skutečný selektor je v hlavičce `DKIM-Signature` přijatého e-mailu) a **DNSSEC** (příznak AD resolveru plus záznam `DS` v nadřazené zóně; DS bez AD se označí jako možná chybná konfigurace). Informativní kontroly z veřejného DNS, nikoli test odeslání a přijetí.
- **Skóre (2.1.0):** dvě nové, malé srážky, pouze pokud má doména MX: −5 za povolující SPF (`?all` nebo `+all`) a −3 za DMARC s `p=none`; každá se zobrazí se svým důvodem a krokem nápravy. Skóre skenování uložených před verzí 2.1.0 se nepřepočítává, takže rozdíl skóre přes hranici 2.0.0/2.1.0 může pocházet z nových pravidel.
- **Export JSON (2.1.0):** „Stáhnout zprávu .json“ uloží aktuální skenování ve strojově čitelné podobě (`format: scryveil-report`): stavy panelů, DNS, autentizaci e-mailu, DNSSEC, RDAP, certifikát, hlavičky, reputaci a skóre s každou srážkou (body, důvod, náprava) a seznam oblastí, které nebyly posuzovány. Nikdy neobsahuje API klíč Safe Browsing. Časová osa již měla vlastní export JSON.

## Uživatelská příručka

1. Zadejte doménu do pole „exemplu.ro“ (žádná další nastavení nejsou potřeba).
2. Stiskněte „Scanează“ (Skenovat). Souhrn pod hlavičkou ukazuje celkový stav a každý panel dostane stav (v pořádku / varování / problém / zablokováno).
3. Přečtěte si každý panel; kde se objeví „zablokováno“, použijte odkaz na externí nástroj v „Externí odeslání“.
4. Volitelně: pro panel reputace vložte API klíč Google Safe Browsing do vyhrazeného pole; klíč zůstává pouze v paměti karty a neukládá se.
5. Pro jinou doménu změňte text a znovu stiskněte „Scanează“.

## Soukromí a síť

Aplikace **není offline**: kontroly potřebují připojení a kontaktují třetí strany přímo z vašeho prohlížeče. Samotná stránka uvádí, že neposílá žádná data na vlastní server, a pod polem skenování zobrazuje, jaká data odcházejí a komu (nic se neodešle, dokud nestisknete „Scanează“). Hostitelé kontaktovaní po stisknutí „Scanează“:

- `dns.google` a `cloudflare-dns.com` (dotazy DNS-over-HTTPS se zadanou doménou);
- `rdap.org` (registrační údaje);
- `crt.sh` (transparentnost certifikátů);
- samotná kontrolovaná doména přes HTTPS (kontrola dostupnosti a, kde to prohlížeč dovolí, hlavičky);
- `ipapi.co` (organizace/poloha pro přeloženou IP);
- `safebrowsing.googleapis.com`, pouze pokud zadáte API klíč.

Tyto třetí strany obdrží zadanou doménu a vaši IP adresu. V kódu jsem nenašel `localStorage`, `IndexedDB` ani cookies; klíč Safe Browsing se trvale neukládá.

- Verze 2.1.0 přidává DNS dotazy na tytéž služby (Google/Cloudflare DoH): `_dmarc.<domain>` (již v 2.0.0), `DS` pro doménu a, pokud má MX, `<selector>._domainkey.<domain>` pro 19 běžných selektorů (2.2.0: přibyly `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill`; názvy uváděné ve veřejných instalačních návodech, nikoli v oficiální dokumentaci poskytovatelů, a neověřené na skutečných doménách). Nesou název domény; žádní noví hostitelé.

## Omezení a odpovědné používání

Kontroly používají pouze veřejné zdroje a běžné požadavky prohlížeče, ale výsledky jsou informativní a nepředstavují úplný bezpečnostní audit; „zablokováno“ znamená, že prohlížeč (CORS) čtení nepovoluje, nikoli že problém neexistuje. Nástroj používejte pouze pro vlastní domény nebo domény, k nimž máte souhlas vlastníka.

## Lokální spuštění / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Rozhraní se načte bez internetu, ale skenování vyžaduje internet.

## Historie / Seznam změn

### 2.1.0 — 2026-10-27
- Autentizace e-mailu (SPF/DKIM/DMARC) a DS v panelu DNS, dvě nové srážky skóre, export zprávy JSON, `CHANGELOG.md`, řádky o stavu/offline. Dříve: v2.0.0.

### 1.3.5 — 2026-10-23

- Přístupnost: na dotykových obrazovkách (`pointer:coarse`) mají výběr jazyka, tlačítka Skenovat a zpráva a pole domény / API klíče výšku alespoň 44 px. Na stolním počítači beze změny.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu

### 1.3.1 — 2026-10-22
- Exportovaná zpráva nyní začíná řádkem, který uvádí každý test, který nebyl proveden, a proč (zablokováno CORS, vyžadován klíč, nedostupné), nebo uvádí, že proběhly všechny testy.
- Opraven štítek transparentnosti: výběr jazyka je deklarován na stránce, takže štítek nyní uvádí 8 jazyků rozhraní místo prázdného seznamu.
- Mobil: žádný text pod 12 px a dotykové plochy alespoň 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` předvyplní pole (jako `?d=`, ale fragment se nikdy nedostane na server); nic se neskenuje automaticky. Používá ho odkaz ze SEOptimum.
- 1.1.0 — 2026-10-14: Záloha a označování dat (fff-kit).

- 1.0.4 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- Chyba ověření domény je nyní viditelná a přístupná: pole získá fokus a `aria-invalid`, červené orámování, zpráva je propojena přes `aria-describedby` a při dalším stisku klávesy se vymaže; text s mezerami nebo speciálními znaky dostane zprávu o nepovolených znacích (zakódovaný tvar `a%20b` se již nezobrazuje).
- Po každém skenování se objeví „Kopírovat zprávu“ a „Stáhnout zprávu .txt“ (textová zpráva generovaná lokálně z panelů); bez připojení „Skenovat“ zobrazí jasnou zprávu místo spuštění požadavků, které by selhaly.
- Automatický tmavý motiv (`prefers-color-scheme`), styl tisku pro výsledky, předvyplnění domény z `?d=exemplu.ro` (bez automatického skenování).
- CSP: `script-src` na hash SHA-256, bez `'unsafe-inline'` pro skripty.
- Pole domény nyní ověřuje vstup: prázdný text, „localhost“, adresy IP, názvy bez tečky nebo s nepovolenými znaky dostanou jasnou zprávu v `#formError`.
- Přidána Content-Security-Policy (meta): žádné externí zdroje skriptů/stylů/obrázků; `connect-src https:` je potřeba, protože aplikace dotazuje i doménu zadanou uživatelem.
- Hlavní obsah je zabalen v `<main>`; axe-core: 0 porušení při 1280 a 360 px.
- Nevyřešeno (deklarované omezení): aplikace funguje pouze online.

## Licence

MIT pro kód a strukturu aplikace — viz soubor `LICENSE`. Veškeré knihovny třetích stran zahrnuté v souboru si ponechávají vlastní licence.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Shrnutí v angličtině

ScryVeil je jednosouborový prohlížečový kontrolor bezpečnosti webů: záznamy DNS, registrační údaje RDAP, transparentnost certifikátů, HTTPS/bezpečnostní hlavičky (jsou-li čitelné), informace o IP/hostingu a volitelné dotazy Google Safe Browsing, plus odkazy na externí skenery. Požadavky jdou přímo z vašeho prohlížeče na veřejné DNS (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, skenovanou doménu a volitelně Safe Browsing; nic se neukládá. Licence: MIT (viz LICENSE).

Audit: 2026-10-10 — kód ověřen (kontaktovaní hostitelé odpovídají výše uvedené sekci; data z odpovědí jsou escapována nebo vkládána přes textContent), přístupnost (axe) a funkčnost zkontrolovány; přidáno upozornění k používání.
