# Instagram Unfollower Tracking App (UnfollowTrack)

Instagram'da **seni geri takip etmeyenleri** şifreni vermeden, hesap kısıtlanma riski olmadan ve **%100 tarayıcı içinde** bulan sade ve hızlı web uygulaması.

## Özellikler

- **🔒 %100 Gizlilik & Güvenlik:** Şifre istemez, sunucu kullanmaz. Yüklediğin dosyalar yalnızca kendi tarayıcında işlenir ve cihazından dışarı çıkmaz.
- **📂 Sürükle & Bırak Desteği:**
  - Instagram'dan indirilen **`.zip`** arşivini doğrudan açmadan yükleyebilirsin.
  - Ayrı ayrı **`.json`** (`followers_1.json`, `followers_2.json`, `following.json`) veya **`.html`** (`followers_1.html`, `following.html`) dosyalarını destekler.
  - Güncel Instagram formatlarını (`/_u/username`, `relationships_following`, birden fazla `followers_*.json`) otomatik tanır.
- **📊 Detaylı Analiz Sekmeleri:**
  - **Seni Takip Etmeyenler** (sen takip ediyorsun, o etmiyor)
  - **Senin Takip Etmediklerin** (seni takip ediyor, sen etmiyorsun)
  - **Karşılıklı Takipler**
  - **Tüm Takipçilerin** ve **Tüm Takip Ettiklerin**
- **⚡ Tek Tıkla Profile Git & İlerleme Takibi:**
  - Her kişinin yanındaki **Takipten Çık ↗** butonu doğrudan Instagram profilini yeni sekmede açar ve o kişiyi otomatik olarak *kontrol edildi* şeklinde işaretler.
  - İşaretlerin tarayıcıda (`localStorage`) saklanır; sayfayı yenilesen bile kaldığın yerden devam edebilirsin.
- **🔎 Arama, Sıralama & Dışa Aktarma:**
  - Kullanıcı adına göre anlık arama, A-Z / Z-A / takip tarihine göre sıralama.
  - Listeyi **TXT**, **CSV** olarak indirme veya tek tıkla panoya kopyalama.
- **🌙 Açık / Koyu Tema** ve **Demo Verisi** ile tek tıkla deneme.

---

## Instagram Verilerimi Nasıl İndiririm?

1. Instagram uygulamasında veya web'de şu yolu izle:
   **Ayarlar ve hareketler → Hesaplar Merkezi → Bilgilerin ve izinlerin → Bilgilerini dışa aktar / indir**
2. **Bilgilerinin bir kısmı** seçeneğini seç ve yalnızca **Bağlantılar → Takipçiler ve takip edilenler** kutucuğunu işaretle (böylece dosya dakikalar içinde hazır olur).
3. Tarih aralığını **Tüm zamanlar**, formatı **JSON** (veya **HTML**) olarak seçip indir.
4. İndirdiğin `.zip` dosyasını (veya içindeki `.json` / `.html` dosyalarını) uygulamaya sürükleyip bırak.

---

## Tek Tuşla Otomatik Takipten Çıkarma Neden Yok?

Instagram'ın güvenlik kuralları gereği başka bir web sitesinin arka planda senin adına otomatik "Takipten Çık" isteği göndermesine izin verilmez; bunu zorlayan üçüncü parti araçlar hesabın kısıtlanmasına veya kapanmasına yol açabilir.

Bunun yerine **UnfollowTrack**, her kişi için tek tıkla Instagram profilini açar ve kimi kontrol ettiğini otomatik takip eder — böylece hesabın için **%100 güvenli** şekilde hızlıca temizlik yapabilirsin.

---

## GitHub Pages ile Canlıya Alma

Bu proje tamamen statik (`index.html`, `style.css`, `app.js`) dosyalardan oluşur; herhangi bir build adımı gerekmez:

1. GitHub reponda **Settings → Pages** bölümüne git.
2. **Source** olarak `Deploy from a branch` seç.
3. Branch olarak **`main`**, klasör olarak **`/ (root)`** seçip **Save**'e tıkla.
4. 1–2 dakika içinde siten şu adreste yayında olur:
   `https://selimbedirhan.github.io/instagram_unfollower_tracking_app/`

## Yerel Olarak Çalıştırma

Sadece `index.html` dosyasını tarayıcıda açabilir veya yerel bir sunucu başlatabilirsin:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresine git.
