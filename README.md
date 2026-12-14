# unfollowtrack — Instagram Analytics & Unfollower Tracker

> **TR:** Instagram'da seni geri takip etmeyenleri, bekleyen isteklerini, beğeni/yorum istatistiklerini ve son taramadan beri takipten çıkanları şifre vermeden, %100 tarayıcında analiz eden sade web uygulaması.
> **EN:** A calm, privacy-first Instagram export analyzer — track unfollowers, pending requests, likes/comments charts, whitelist protection, and follower changes over time, 100% locally in your browser.

---

## Türkçe

### Özellikler
- **Tamamen gizli:** Şifre istemez, sunucu kullanmaz. Yüklediğin `.zip`, `.json` veya `.html` dosyaları yalnızca kendi tarayıcında işlenir.
- **Analiz Raporu & Sade Grafikler:**
  - Takip dengesi ve karşılıklılık oranı grafiği (Donut)
  - Yıllara göre takip ettiklerin grafiği
  - En uzun süredir geri takip etmeyenler özeti
  - Tek tıkla **PDF / Yazdır** raporu
- **Bağlantılar & Beyaz Liste (Koru):**
  - Seni takip etmeyenler, takip etmediklerin, karşılıklı takipler, bekleyen takip isteklerin (`pending_follow_requests.json`), son takipten çıktıkların, yakın arkadaşların ve engellenenler.
  - Ünlü veya arkadaş hesapları **Koru** ile beyaz listeye alma (`localStorage`).
  - Tek tıkla Instagram profilini açma, otomatik ilerleme takibi, TXT/CSV indirme ve panoya kopyalama.
- **Beğeniler & Yorumlar (`liked_posts.json`, `post_comments_1.json`):**
  - En çok beğendiğin hesaplar grafiği (tıklayıp filtreleme) ve yıllara göre beğeni dağılımı.
  - Beğendiğin gönderilere tek tıkla gidip temizleme listesi.
- **Geçmiş Karşılaştırma (Snapshot):**
  - Taramalarını tarayıcında özet olarak kaydedip bir sonraki ZIP yüklediğinde **"Son taramadan beri seni kim takipten çıktı & yeni kim takip etti?"** farkını otomatik görme.
- **TR / EN dil desteği** ve açık/koyu pastel tema.

### Instagram verilerini nasıl indirirsin?
1. Instagram'da **Ayarlar → Hesaplar Merkezi → Bilgilerin ve izinlerin → Bilgilerini indir** yolunu aç.
2. **Bilgilerinin bir kısmı** → **Bağlantılar → Takipçiler ve takip edilenler** (ve istersen **Beğenmeler**, **Yorumlar**) kutularını işaretle.
3. Tarih aralığını **Tüm zamanlar**, formatı **JSON** (veya HTML) seçip indir.
4. İndirdiğin `.zip` dosyasını açmadan uygulamaya sürükle.

---

## English

### Features
- **100% private:** No login, no backend. All `.zip`, `.json`, and `.html` files are parsed locally in your browser.
- **Analytics Report & Clean Charts:**
  - Follow balance & reciprocity donut chart
  - Follows-by-year bar chart
  - Longest non-reciprocal follows spotlight & 1-click **PDF / Print** report
- **Connections & Whitelist Protection:**
  - Not following back, fans, mutuals, pending follow requests, recently unfollowed, close friends, and blocked accounts.
  - **Protect** button to whitelist friends/favorites, 1-click profile links, review progress tracking, and TXT/CSV export.
- **Likes & Comments (`liked_posts.json`, `post_comments_1.json`):**
  - Most-liked accounts bar chart (click to filter), likes-by-year chart, and a post-by-post review list.
- **History Diff (Snapshots):**
  - Save lightweight snapshots locally and automatically see **who unfollowed you** and **new followers** next time you drop an export.
- **TR / EN language toggle** and light/dark pastel themes.

### GitHub Pages
Live URL: https://selimbedirhan.github.io/instagram_unfollower_tracking_app/

---

made by **sbö**
