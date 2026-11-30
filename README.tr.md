# ScryVeil

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı. **Çevrimdışı:** hayır — kontroller internet gerektirir ve tarayıcınızdan üçüncü taraflarla iletişim kurar (bkz. “Gizlilik ve ağ”); zaman çizelgesi, puan ve raporlar kaydedilmiş sonuçlar üzerinde yerel olarak çalışır.

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Herhangi bir web sitesi için doğrudan tarayıcıdan çalışan güvenlik tanılaması: DNS, RDAP, sertifika, başlıklar, IP ve itibar.

**Canlı uygulama:** https://chiuta.github.io/ScryVeil/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

ScryVeil, bir alan adının çevresindeki "teknik peçeyi kaldıran" tek dosyalı bir uygulamadır (`index.html`): bir alan adı girersiniz ve sayfa, kendi sunucusu olmadan mümkün olan tüm kontrolleri tarayıcınızdan çalıştırır. Statik bir sayfadan okunamayan her şey (başka bir alan adının başlıkları, sunucu tarafı itibar veritabanları) teknik açıklamayla ve alan adı otomatik olarak doldurulmuş uygun harici araçlara bağlantılarla birlikte "engellendi" olarak işaretlenir.

## Özellikler

Altı panel:

- **DNS ve alan adı** — A, AAAA, MX, TXT, NS, CNAME, SOA, CAA kayıtları ve bir DNSSEC sinyali.
- **Kayıt (RDAP)** — kayıt kuruluşu, kayıt/bitiş tarihi, ad sunucuları.
- **SSL ve sertifika** — HTTPS yanıtı ve Certificate Transparency (crt.sh).
- **Güvenlik başlıkları** — CSP, HSTS, X-Frame-Options vb.; yalnızca alan adı çapraz kaynaklı okumaya izin veriyorsa.
- **IP ve barındırma** — IP adresi, kuruluş/ASN, yaklaşık konum.
- **İtibar ve kara liste** — isteğe bağlı olarak kendi API anahtarınızı girerseniz Google Safe Browsing kontrolü.

Ayrıca yerel bir metin raporu (kopyala/indir) ve "Harici gönderimler" (alan adı doldurulmuş olarak yeni sekmede açılır): Sucuri SiteCheck, VirusTotal, Google Transparency, Qualys SSL Labs, securityheaders.com, Mozilla HTTP Observatory, Web-Check. Animasyonlu bir gösterge tarama durumunu gösterir. Arayüz Rumencedir.
- **Güvenlik zaman çizelgesi (2.0.0):** tamamlanan her tarama yerel olarak saklanır (yalnızca tarayıcıda, alan adı başına en fazla 30) ve herhangi iki tarama karşılaştırılabilir: NS, MX, A/AAAA, SPF, DMARC, DNSSEC, sertifika, RDAP ve başlıklar. "Bilinmiyor" (engellenmiş bir panel) hiçbir zaman değişiklik olarak bildirilmez.
- **Açıklamalı puan ve iyileştirme planı:** puan 100'den başlar, her puan kesintisi gerekçesini belirtir ve plan etkiye göre sıralanır; açılışta bir başlık, 30 gün içinde süresi dolacak sertifikalar veya alan adları hakkında uyarır (son kaydedilen taramadan, ağ kullanılmadan). Puan gösterge niteliğindedir, bir denetim değildir.
- **E-posta kimlik doğrulaması ve DNSSEC (2.1.0):** DNS panelinde bir "E-posta kimlik doğrulaması ve DNSSEC" bölümü: **SPF** (kayıt, kapanış `all` mekanizması: `-all` / `~all` / `?all` / `+all` ve üst düzeyde DNS sorgularını tetikleyen mekanizmaların 10 sınırına karşı sayısı; iç içe include'lar izlenmez), **DMARC** (kayıt, `p=` politikası, `rua` varlığı), **DKIM** (yalnızca alan adının MX'i olduğunda 9 yaygın seçiciyi yoklar — `default, google, selector1, selector2, k1, s1, s2, mail, dkim`; bir alan, bildiğiniz herhangi bir seçiciyi denetlemenizi sağlar; **anahtarın bulunamaması DKIM'in olmadığını kanıtlamaz**, çünkü gerçek seçici alınan bir e-postanın `DKIM-Signature` başlığındadır) ve **DNSSEC** (çözümleyicinin AD bayrağı artı üst bölgedeki `DS` kaydı; AD olmayan bir DS olası bir yanlış yapılandırma olarak işaretlenir). Genel DNS'ten bilgilendirici kontroller; gönder-al testi değildir.
- **Puan (2.1.0):** yalnızca alan adının MX'i olduğunda iki yeni, küçük puan kesintisi: izin verici bir SPF için −5 (`?all` veya `+all`) ve `p=none` içeren DMARC için −3; her biri gerekçesi ve iyileştirme adımıyla görünür. 2.1.0'dan önce kaydedilen taramaların puanları yeniden hesaplanmaz; bu nedenle 2.0.0/2.1.0 sınırındaki bir puan farkı yeni kurallardan kaynaklanabilir.
- **JSON dışa aktarma (2.1.0):** "Raporu .json olarak indir", geçerli taramayı makine tarafından okunabilir biçimde kaydeder (`format: scryveil-report`): panel durumları, DNS, e-posta kimlik doğrulaması, DNSSEC, RDAP, sertifika, başlıklar, itibar ve her puan kesintisiyle (puan, gerekçe, iyileştirme) birlikte puan ile değerlendirilmeyen alanların listesi. Safe Browsing API anahtarını asla içermez. Zaman çizelgesinin zaten kendi JSON dışa aktarması vardı.

## Kullanım kılavuzu

1. Alan adını "exemplu.ro" alanına yazın (başka ayar gerekmez).
2. "Scanează" (Tara) düğmesine basın. Başlığın altındaki özet genel durumu gösterir ve her panel bir durum alır (tamam / uyarı / sorun / engellendi).
3. Her paneli okuyun; "engellendi" göründüğünde "Harici gönderimler" içindeki harici araç bağlantısını kullanın.
4. İsteğe bağlı: itibar paneli için, ayrılmış alana bir Google Safe Browsing API anahtarı yapıştırın; anahtar yalnızca sekmenin belleğinde kalır ve kaydedilmez.
5. Başka bir alan adı için metni değiştirin ve yeniden "Scanează" düğmesine basın.

## Gizlilik ve ağ

Uygulama **çevrimdışı değildir**: kontroller bir bağlantı gerektirir ve üçüncü taraflarla doğrudan tarayıcınızdan iletişim kurar. Sayfanın kendisi, kendi sunucusuna veri göndermediğini belirtir ve tarama alanının altında hangi verilerin kime gittiğini gösterir ("Scanează" düğmesine basana kadar hiçbir şey gönderilmez). "Scanează" düğmesine bastığınızda iletişim kurulan sunucular:

- `dns.google` ve `cloudflare-dns.com` (girilen alan adıyla DNS-over-HTTPS sorguları);
- `rdap.org` (kayıt verileri);
- `crt.sh` (sertifika şeffaflığı);
- kontrol edilen alan adının kendisi, HTTPS üzerinden (erişilebilirlik kontrolü ve tarayıcının izin verdiği durumlarda başlıklar);
- `ipapi.co` (çözümlenen IP için kuruluş/konum);
- `safebrowsing.googleapis.com`, yalnızca bir API anahtarı girerseniz.

Bu üçüncü taraflar girilen alan adını ve IP adresinizi alır. Kodda `localStorage`, `IndexedDB` veya çerez bulamadım; Safe Browsing anahtarı kalıcı olarak saklanmaz.

- 2.1.0, aynı hizmetlere (Google/Cloudflare DoH) DNS sorguları ekler: `_dmarc.<domain>` (2.0.0'da zaten vardı), alan adı için `DS` ve MX varsa 19 yaygın seçici için `<selector>._domainkey.<domain>` (2.2.0: `k2`, `k3`, `protonmail`, `protonmail2`, `protonmail3`, `fm1`, `fm2`, `fm3`, `zoho`, `mandrill` eklendi; adlar kamuya açık kurulum kılavuzlarında bildirilenlerdir, resmî sağlayıcı belgeleri değildir ve gerçek alan adlarında denetlenmemiştir). Alan adını taşırlar; yeni sunucu yoktur.

## Sınırlamalar ve sorumlu kullanım

Kontroller yalnızca kamuya açık kaynakları ve sıradan tarayıcı isteklerini kullanır, ancak sonuçlar bilgilendirme amaçlıdır ve tam bir güvenlik denetimi oluşturmaz; "engellendi", tarayıcının (CORS) okumaya izin vermediği anlamına gelir, sorunun var olmadığı anlamına gelmez. Aracı yalnızca kendi alan adlarınız veya sahibinin onayına sahip olduğunuz alan adları için kullanın.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın. Arayüz internet olmadan yüklenir, ancak taramalar internet gerektirir.

## Geçmiş / Değişiklik günlüğü

### 2.1.0 — 2026-10-27
- DNS panelinde e-posta kimlik doğrulaması (SPF/DKIM/DMARC) ve DS, iki yeni puan kesintisi, JSON rapor dışa aktarma, `CHANGELOG.md`, durum/çevrimdışı satırları. Önceki: v2.0.0.

### 1.3.5 — 2026-10-23

- Erişilebilirlik: dokunmatik ekranlarda (`pointer:coarse`) dil seçici, Tara ve rapor düğmeleri ile alan adı / API anahtarı alanları en az 44 px yüksekliktedir. Masaüstünde değişiklik yok.

### 1.3.3 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu.

### 1.3.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking koruması

### 1.3.1 — 2026-10-22
- Dışa aktarılan rapor artık yapılmayan her testi ve nedenini (CORS tarafından engellendi, anahtar gerekli, kullanılamıyor) belirten bir satırla başlar veya tüm testlerin çalıştığını belirtir.
- Şeffaflık etiketi düzeltildi: dil seçici sayfada bildirilmiştir, bu nedenle etiket artık boş bir liste yerine 8 arayüz dilini listeler.
- Mobil: 12 px'in altında metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

- 1.2.0 — 2026-10-18: `#d=<domain>` alanı önceden doldurur (`?d=` gibi, ancak parça asla sunucuya ulaşmaz); hiçbir şey otomatik olarak taranmaz. SEOptimum'dan gelen bağlantı tarafından kullanılır.
- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.4 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- Alan adı doğrulama hatası artık görünür ve erişilebilirdir: alan odak ve `aria-invalid` alır, kırmızı bir kenarlık görünür, ileti `aria-describedby` ile bağlanır ve bir sonraki tuş vuruşunda temizlenir; boşluk veya özel karakter içeren metin, izin verilmeyen karakterler iletisini alır (kodlanmış biçim `a%20b` artık görünmez).
- Her taramadan sonra "Raporu kopyala" ve ".txt raporunu indir" görünür (panellerden yerel olarak üretilen bir metin raporu); bağlantı yokken "Tara", başarısız olacak istekleri başlatmak yerine net bir ileti gösterir.
- Otomatik koyu tema (`prefers-color-scheme`), sonuçlar için yazdırma stili, `?d=exemplu.ro` ile alan adı önceden doldurma (otomatik tarama yok).
- CSP: SHA-256 karmasına dayalı `script-src`, betikler için `'unsafe-inline'` yok.
- Alan adı alanı artık girdiyi doğrular: boş metin, "localhost", IP adresleri, noktasız veya izin verilmeyen karakterler içeren adlar `#formError` içinde net bir ileti alır.
- Bir Content-Security-Policy (meta) eklendi: harici betik/stil/görsel kaynağı yok; `connect-src https:` gereklidir çünkü uygulama kullanıcının girdiği alan adını da sorgular.
- Ana içerik `<main>` içine alındı; axe-core: 1280 ve 360 px'te 0 ihlal.
- Çözülmedi (beyan edilen sınırlama): uygulama yalnızca çevrimiçi çalışır.

## Lisans

Uygulamanın kodu ve yapısı için MIT — `LICENSE` dosyasına bakın. Dosyaya dahil edilen üçüncü taraf kütüphaneler kendi lisanslarını korur.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf.

## İngilizce özet

ScryVeil, tarayıcı tabanlı, tek dosyalı bir site güvenlik denetleyicisidir: DNS kayıtları, RDAP kayıt verileri, sertifika şeffaflığı, HTTPS/güvenlik başlıkları (okunabildiğinde), IP/barındırma bilgisi ve isteğe bağlı Google Safe Browsing sorguları ile harici tarayıcılara bağlantılar. İstekler doğrudan tarayıcınızdan genel DNS'e (Google/Cloudflare), rdap.org, crt.sh, ipapi.co, taranan alan adına ve isteğe bağlı olarak Safe Browsing'e gider; hiçbir şey saklanmaz. Lisans: MIT (bkz. LICENSE).

Denetim: 2026-10-10 — kod doğrulandı (iletişim kurulan sunucular yukarıdaki bölümle örtüşür; yanıtlardaki veriler kaçırılır veya textContent ile eklenir), erişilebilirlik (axe) ve işlevsellik denetlendi; bir kullanım uyarısı eklendi.
