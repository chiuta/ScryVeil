# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna. **Offline:** nie — kontrole wymagają internetu i łączą się z podmiotami trzecimi z Twojej przeglądarki (zob. „Prywatność i sieć”); oś czasu, wynik i raporty działają lokalnie na zapisanych wynikach.

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Diagnostyka bezpieczeństwa dla dowolnej witryny, uruchamiana bezpośrednio z przeglądarki: DNS, RDAP, certyfikat, nagłówki, IP i reputacja.

**Aplikacja online:** https://chiuta.github.io/ScryVeil/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

ScryVeil to aplikacja w jednym pliku (`index.html`), która „unosi techniczną zasłonę” wokół domeny: wpisujesz domenę, a strona uruchamia z Twojej przeglądarki wszystkie kontrole możliwe bez własnego serwera. To, czego nie da się odczytać ze strony statycznej (nagłówki innej domeny, serwerowe bazy reputacji), jest oznaczone jako „zablokowane”, z wyjaśnieniem technicznym i odnośnikami do odpowiednich zewnętrznych narzędzi, z automatycznie wstawioną domeną.

## Funkcje

Sześć paneli:

- **DNS i domena** — rekordy A, AAAA, MX, TXT, NS, CNAME, SOA, CAA oraz sygnał DNSSEC.
- **Rejestracja (RDAP)** — rejestrator, data rejestracji/wygaśnięcia, serwery nazw.
- **SSL i certyfikat** — odpowiedź HTTPS i Certificate Transparency (crt.sh).
- **Nagłówki bezpieczeństwa** — CSP, HSTS, X-Frame-Options itd., tylko jeśli domena zezwala na odczyt między źródłami.
- **IP i hosting** — adres IP, organizacja/ASN, przybliżona lokalizacja.
- **Reputacja i czarna lista** — sprawdzenie w Google Safe Browsing, jeśli opcjonalnie wpiszesz własny klucz API.

Ponadto lokalny raport tekstowy (kopiowanie/pobieranie) oraz „Zgłoszenia zewnętrzne” (otwierane w nowej karcie, z wstawioną domeną): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Animowany wskaźnik pokazuje stan skanowania. Interfejs jest w języku rumuńskim.
- **Oś czasu bezpieczeństwa (2.0.0):** każde zakończone skanowanie jest zapisywane lokalnie (tylko w przeglądarce, do 30 na domenę), a dowolne dwa skanowania można porównać: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, certyfikat, RDAP i nagłówki. „Nieznane” (panel zablokowany) nigdy nie jest zgłaszane jako zmiana.
- **Wyjaśniony wynik i plan naprawczy:** wynik zaczyna się od 100, każde odjęcie punktów podaje swój powód, a plan jest uporządkowany według wpływu; po otwarciu baner ostrzega o certyfikatach lub domenach wygasających w ciągu 30 dni (na podstawie ostatniego zapisanego skanowania, bez użycia sieci). Wynik ma charakter orientacyjny, nie jest audytem.
- **Uwierzytelnianie poczty i DNSSEC (2.1.0):** w panelu DNS sekcja „Uwierzytelnianie poczty i DNSSEC”: **SPF** (rekord, kończący mechanizm `all`: `-all` / `~all` / `?all` / `+all`, oraz liczba mechanizmów wywołujących zapytania DNS na najwyższym poziomie w porównaniu z limitem 10; zagnieżdżone include nie są śledzone), **DMARC** (rekord, polityka `p=`, obecność `rua`), **DKIM** (sprawdza 9 popularnych selektorów — `default, google, selector1, selector2, k1, s1, s2, mail, dkim` — tylko gdy domena ma MX; pole pozwala sprawdzić dowolny znany selektor; **brak znalezionego klucza nie dowodzi, że DKIM nie istnieje**, ponieważ właściwy selektor znajduje się w nagłówku `DKIM-Signature` otrzymanej wiadomości) oraz **DNSSEC** (flaga AD resolvera oraz rekord `DS` w strefie nadrzędnej; DS bez AD jest oznaczany jako możliwy błąd konfiguracji). Kontrole informacyjne z publicznego DNS, nie test wysyłania i odbioru.
- **Wynik (2.1.0):** dwa nowe, niewielkie odjęcia, tylko gdy domena ma MX: −5 za zbyt liberalny SPF (`?all` lub `+all`) i −3 za DMARC z `p=none`; każde pojawia się ze swoim powodem i krokiem naprawczym. Wyniki skanowań zapisanych przed 2.1.0 nie są przeliczane, więc różnica wyniku na granicy 2.0.0/2.1.0 może wynikać z nowych reguł.
- **Eksport JSON (2.1.0):** „Pobierz raport .json” zapisuje bieżące skanowanie w formie nadającej się do przetwarzania maszynowego (`format: scryveil-report`): stany paneli, DNS, uwierzytelnianie poczty, DNSSEC, RDAP, certyfikat, nagłówki, reputację oraz wynik z każdym odjęciem (punkty, powód, krok naprawczy) i listę obszarów nieocenianych. Nigdy nie zawiera klucza API Safe Browsing. Oś czasu miała już własny eksport JSON.

## Instrukcja użytkownika

1. Wpisz domenę w polu „exemplu.ro” (żadne inne ustawienia nie są potrzebne).
2. Naciśnij „Scanează” (Skanuj). Podsumowanie pod nagłówkiem pokazuje stan ogólny, a każdy panel otrzymuje stan (ok / ostrzeżenie / problem / zablokowane).
3. Przeczytaj każdy panel; tam, gdzie pojawia się „zablokowane”, użyj odnośnika do zewnętrznego narzędzia w „Zgłoszenia zewnętrzne”.
4. Opcjonalnie: dla panelu reputacji wklej klucz API Google Safe Browsing do dedykowanego pola; klucz pozostaje tylko w pamięci karty i nie jest zapisywany.
5. Aby sprawdzić inną domenę, zmień tekst i ponownie naciśnij „Scanează”.

## Prywatność i sieć

Aplikacja **nie działa offline**: kontrole wymagają połączenia i łączą się z podmiotami trzecimi bezpośrednio z Twojej przeglądarki. Sama strona informuje, że nie wysyła danych na własny serwer, i pokazuje pod polem skanowania, jakie dane wychodzą i do kogo (nic nie jest wysyłane, dopóki nie naciśniesz „Scanează”). Hosty, z którymi następuje połączenie po naciśnięciu „Scanează”:

- `dns.google` i `cloudflare-dns.com` (zapytania DNS-over-HTTPS z wpisaną domeną);
- `rdap.org` (dane rejestracyjne);
- `crt.sh` (przejrzystość certyfikatów);
- sama sprawdzana domena, przez HTTPS (sprawdzenie dostępności oraz, tam gdzie przeglądarka pozwala, nagłówki);
- `ipapi.co` (organizacja/lokalizacja dla rozwiązanego IP);
- `safebrowsing.googleapis.com`, tylko jeśli wpiszesz klucz API.

Te podmioty trzecie otrzymują wpisaną domenę i Twój adres IP. Nie znalazłem w kodzie `localStorage`, `IndexedDB` ani plików cookie; klucz Safe Browsing nie jest utrwalany.

- Wersja 2.1.0 dodaje zapytania DNS do tych samych usług (Google/Cloudflare DoH): `_dmarc.<domain>` (już w 2.0.0), `DS` dla domeny oraz, jeśli ma MX, `<selector>._domainkey.<domain>` dla 19 popularnych selektorów (2.2.0: dodano `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill`; nazwy podane przez publiczne poradniki konfiguracji, nie przez oficjalną dokumentację dostawców i niesprawdzone na rzeczywistych domenach). Zawierają nazwę domeny; bez nowych hostów.

## Ograniczenia i odpowiedzialne użycie

Kontrole korzystają wyłącznie z publicznych źródeł i zwykłych żądań przeglądarki, ale wyniki mają charakter informacyjny i nie stanowią pełnego audytu bezpieczeństwa; „zablokowane” oznacza, że przeglądarka (CORS) nie zezwala na odczyt, a nie że problem nie istnieje. Używaj narzędzia tylko do własnych domen lub domen, dla których masz zgodę właściciela.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Interfejs ładuje się bez internetu, ale skanowanie wymaga internetu.

## Historia / Dziennik zmian

### 2.1.0 — 2026-10-27
- Uwierzytelnianie poczty (SPF/DKIM/DMARC) i DS w panelu DNS, dwa nowe odjęcia punktów, eksport raportu JSON, `CHANGELOG.md`, wiersze statusu/offline. Wcześniej: v2.0.0.

### 1.3.5 — 2026-10-23

- Dostępność: na ekranach dotykowych (`pointer:coarse`) selektor języka, przyciski Skanuj i raportu oraz pola domeny / klucza API mają co najmniej 44 px wysokości. Bez zmian na komputerze.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.3.1 — 2026-10-22
- Eksportowany raport zaczyna się teraz od wiersza wymieniającego każdy test, który nie został wykonany, wraz z powodem (zablokowany przez CORS, wymagany klucz, niedostępny), albo informuje, że wykonano wszystkie testy.
- Poprawiono etykietę przejrzystości: selektor języka jest zadeklarowany na stronie, więc etykieta wymienia teraz 8 języków interfejsu zamiast pustej listy.
- Urządzenia mobilne: brak tekstu poniżej 12 px i obszary dotyku co najmniej 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` wstępnie wypełnia pole (jak `?d=`, ale fragment nigdy nie trafia na serwer); nic nie jest skanowane automatycznie. Używane przez odnośnik z SEOptimum.
- 1.1.0 — 2026-10-14: Kopia zapasowa i etykietowanie danych (fff-kit).

- 1.0.4 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- Błąd walidacji domeny jest teraz widoczny i dostępny: pole otrzymuje fokus i `aria-invalid`, czerwoną ramkę, komunikat jest powiązany przez `aria-describedby` i znika po następnym naciśnięciu klawisza; tekst ze spacjami lub znakami specjalnymi otrzymuje komunikat o niedozwolonych znakach (zakodowana postać `a%20b` już się nie pojawia).
- Po każdym skanowaniu pojawiają się „Kopiuj raport” i „Pobierz raport .txt” (raport tekstowy generowany lokalnie z paneli); bez połączenia „Skanuj” pokazuje czytelny komunikat zamiast rozpoczynać żądania, które by się nie powiodły.
- Automatyczny ciemny motyw (`prefers-color-scheme`), styl wydruku wyników, wstępne wypełnienie domeny z `?d=exemplu.ro` (bez automatycznego skanowania).
- CSP: `script-src` na skrócie SHA-256, bez `'unsafe-inline'` dla skryptów.
- Pole domeny teraz waliduje dane: pusty tekst, „localhost”, adresy IP, nazwy bez kropki lub z niedozwolonymi znakami otrzymują czytelny komunikat w `#formError`.
- Dodano Content-Security-Policy (meta): brak zewnętrznych źródeł skryptów/stylów/obrazów; `connect-src https:` jest potrzebne, ponieważ aplikacja odpytuje także domenę wpisaną przez użytkownika.
- Główna treść jest zawarta w `<main>`; axe-core: 0 naruszeń przy 1280 i 360 px.
- Nierozwiązane (zadeklarowane ograniczenie): aplikacja działa tylko online.

## Licencja

MIT dla kodu i struktury aplikacji — zob. plik `LICENSE`. Wszelkie biblioteki zewnętrzne dołączone do pliku zachowują własne licencje.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Podsumowanie po angielsku

ScryVeil to działający w przeglądarce, jednoplikowy sprawdzacz bezpieczeństwa witryn: rekordy DNS, dane rejestracyjne RDAP, przejrzystość certyfikatów, nagłówki HTTPS/bezpieczeństwa (gdy da się je odczytać), informacje o IP/hostingu i opcjonalne zapytania do Google Safe Browsing, a także odnośniki do zewnętrznych skanerów. Żądania idą prosto z Twojej przeglądarki do publicznego DNS (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, skanowanej domeny i opcjonalnie Safe Browsing; nic nie jest przechowywane. Licencja: MIT (zob. LICENSE).

Audyt: 2026-10-10 — kod zweryfikowany (kontaktowane hosty odpowiadają powyższej sekcji; dane z odpowiedzi są escapowane lub wstawiane przez textContent), dostępność (axe) i funkcjonalność sprawdzone; dodano ostrzeżenie o użyciu.
