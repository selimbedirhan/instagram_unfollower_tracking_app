(() => {
  'use strict';

  const STORAGE_KEY_CHECKED = 'ig_unfollow_checked_v1';
  const STORAGE_KEY_WHITELIST = 'ig_unfollow_whitelist_v1';
  const STORAGE_KEY_LIKES_CHECKED = 'ig_unfollow_likes_checked_v1';
  const STORAGE_KEY_SNAPSHOTS = 'ig_unfollow_snapshots_v1';
  const STORAGE_KEY_THEME = 'ig_unfollow_theme_v1';
  const STORAGE_KEY_LANG = 'ig_unfollow_lang_v1';
  const PAGE_SIZE = 100;

  const I18N = {
    tr: {
      navGuide: 'Nasıl indirilir?',
      eyebrow: 'Şifresiz • Tamamen tarayıcında çalışır',
      heroTitle: 'Instagram hesabını sessizce ve güvenle analiz et.',
      heroSub:
        "Instagram'dan indirdiğin ZIP, JSON veya HTML dosyasını aşağıya bırak. Seni takip etmeyenleri, bekleyen istekleri, beğeni istatistiklerini ve son taramadan beri değişimleri anında gör.",
      heroSubAlt:
        'Drop your Instagram export (ZIP, JSON or HTML) below. Analyze unfollowers, pending requests, likes & follower changes privately in your browser.',
      guideTitle: 'Instagram verilerini nasıl indirirsin?',
      close: 'Kapat',
      guideStep1:
        "Instagram'da <strong>Ayarlar → Hesaplar Merkezi → Bilgilerin ve izinlerin → Bilgilerini indir</strong> yolunu aç.",
      guideStep2:
        '<strong>Bilgilerinin bir kısmı</strong> seçeneğinden <strong>Bağlantılar → Takipçiler ve takip edilenler</strong> kutusunu işaretle. Beğeni/yorum raporu için <strong>Beğenmeler</strong> ve <strong>Yorumlar</strong> kutularını da seçebilirsin.',
      guideStep3:
        'Tarih aralığını <strong>Tüm zamanlar</strong>, formatı <strong>JSON</strong> (veya HTML) seçip indir.',
      guideStep4:
        'Gelen <code>.zip</code> dosyasını açmadan aşağıya sürükle. Tüm veriler otomatik algılanır.',
      dropTitle: 'Dosya veya klasörü buraya sürükle',
      dropHint:
        'Instagram <code>.zip</code> arşivi, zipten çıkarılmış <strong>klasör</strong> veya <code>followers</code> / <code>following</code> / <code>liked_posts</code> (<code>.json</code>, <code>.html</code>) desteklenir.',
      chooseFiles: 'Dosya Seç',
      chooseFolder: 'Klasör Seç',
      tryDemo: 'Örnek veriyle incele',
      clear: 'Temizle',
      unclassifiedTitle: 'Bu dosyaların türünü adından anlayamadık, hangisi olduğunu seç:',
      viewReport: 'Analiz Raporu',
      viewConnections: 'Bağlantılar',
      viewActivity: 'Beğeniler & Yorumlar',
      viewHistory: 'Geçmiş Karşılaştırma',
      statNotFollowingBack: 'Seni takip etmeyen',
      statFollowers: 'Takipçi',
      statFollowing: 'Takip edilen',
      statMutuals: 'Karşılıklı',
      statFans: 'Takip etmediklerin',
      chartReciprocityTitle: 'Takip dengesi',
      legendMutual: 'Karşılıklı takip',
      legendUnfollow: 'Geri takip etmeyen',
      legendFans: 'Senin takip etmediklerin',
      chartYearlyTitle: 'Yıllara göre takip ettiklerin',
      oldestUnfollowersTitle: 'En uzun süredir geri takip etmeyenler',
      seeAll: 'Tümünü gör →',
      extraSignalsTitle: 'Ek hesap özeti',
      printReport: 'PDF / Yazdır',
      progressTitle: 'Kontrol durumu',
      resetMarks: 'İşaretleri sıfırla',
      progressHint:
        '"Takipten çık" dediğinde Instagram profili yeni sekmede açılır ve kişi listede otomatik işaretlenir. Ünlü/arkadaş hesapları "Koru" ile beyaz listeye alabilirsin.',
      tabNotFollowingBack: 'Seni takip etmeyenler',
      tabFans: 'Takip etmediklerin',
      tabMutuals: 'Karşılıklı',
      tabFollowing: 'Takip ettiklerin',
      tabFollowers: 'Takipçilerin',
      tabPending: 'Bekleyen istekler',
      tabRecentlyUnfollowed: 'Son çıktıkların',
      tabCloseFriends: 'Yakın arkadaşlar',
      tabBlocked: 'Engellenenler',
      tabWhitelist: 'Korunanlar',
      searchPlaceholder: 'Kullanıcı adı ara...',
      sortUnchecked: 'İşaretlenmemişler üstte',
      sortAZ: 'A → Z',
      sortZA: 'Z → A',
      sortNewest: 'En yeni',
      sortOldest: 'En eski',
      hideChecked: 'İşaretlileri gizle',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      activityEmptyTitle: 'Beğeni veya yorum dosyası bulunamadı',
      activityEmptyDesc:
        'Instagram\'dan veri indirirken "Beğenmeler" (liked_posts.json) ve "Yorumlar" (post_comments_1.json) kutularını da seçip ZIP\'i bırakırsan, en çok beğendiğin hesapları ve beğeni grafiğini burada görebilirsin.',
      statTotalLikes: 'Toplam beğeni',
      statUniqueLiked: 'Beğenilen farklı hesap',
      statTotalComments: 'Toplam yorum',
      topLikedTitle: 'En çok beğendiğin hesaplar',
      clickToFilter: 'Filtrelemek için tıkla',
      likesByYearTitle: 'Yıllara göre beğeniler',
      likedPostsListTitle: 'Beğendiğin gönderiler',
      likesCleanHint:
        'Eski beğenilerini temizlemek için gönderiyi yeni sekmede açıp beğeniyi kaldırabilirsin; bastığın gönderi listede otomatik işaretlenir. (Toplu kaldırma için Instagram uygulaması → Hareketlerin → Beğenmeler.)',
      likesSearchPlaceholder: 'Hesap adına göre filtrele...',
      allYears: 'Tüm yıllar',
      clearFilter: 'Filtreyi temizle',
      historyTitle: 'Zaman içinde değişim (Snapshot)',
      saveSnapshot: 'Bu taramayı kaydet',
      savedSnapshot: 'Kaydedildi',
      clearHistory: 'Geçmişi sil',
      historyDesc:
        'Taramalarını tarayıcında küçük özetler halinde saklayabilirsin. Bir sonraki ZIP yüklediğinde son kayıttan beri kimlerin seni takipten çıktığını ve yeni takipçilerini otomatik hesaplar.',
      diffLostFollowers: 'Son taramadan beri takipten çıkanlar',
      diffNewFollowers: 'Yeni takipçilerin',
      diffLostTitle: 'Seni takipten çıkanlar',
      diffNewTitle: 'Yeni takipçiler',
      savedSnapshotsTitle: 'Kayıtlı taramalar',
      noSnapshotsYet: 'Henüz kayıtlı tarama yok. İlk karşılaştırma noktasını oluşturmak için "Bu taramayı kaydet" butonuna bas.',
      noDiffPeople: 'Değişiklik yok.',
      footerPrivacy: 'Tüm işlemler cihazında gerçekleşir, hiçbir veri sunucuya gönderilmez.',
      roleFollowers: 'Takipçi',
      roleFollowing: 'Takip edilen',
      rolePending: 'Bekleyen istek',
      roleRecentlyUnfollowed: 'Son çıkılan',
      roleCloseFriends: 'Yakın arkadaş',
      roleBlocked: 'Engellenen',
      roleLikes: 'Beğeni',
      roleComments: 'Yorum',
      btnFollowers: 'Takipçilerim',
      btnFollowing: 'Takip ettiklerim',
      openProfile: 'Profile git ↗',
      unfollowLink: 'Takipten çık ↗',
      openPost: 'Gönderiye git ↗',
      protect: 'Koru',
      protected: 'Korunuyor',
      peopleShown: (n) => `${n.toLocaleString('tr-TR')} hesap`,
      postsShown: (n) => `${n.toLocaleString('tr-TR')} gönderi`,
      progressFmt: (done, total, pct) => `${done} / ${total} (%${pct})`,
      loadMoreFmt: (n) => `Daha fazla göster (${n} kaldı)`,
      emptySearch: (q) => `"${q}" ile eşleşen hesap bulunamadı.`,
      emptyAllChecked: 'Listedeki herkesi kontrol ettin.',
      emptyNoUnfollowers: 'Takip ettiğin herkes seni geri takip ediyor.',
      emptyWhitelist: 'Henüz korunan (beyaz liste) hesap yok. Listeden istediğin kişiyi "Koru" ile ekleyebilirsin.',
      emptyDefault: 'Bu listede gösterilecek kimse yok.',
      needFollowing: 'Takipçilerin yüklendi. Karşılaştırma için "following.json" (veya HTML) dosyasını da bırak.',
      needFollowers: 'Takip ettiklerin yüklendi. Karşılaştırma için "followers_1.json" (veya HTML) dosyasını da bırak.',
      dateRangeWarning: (fCount, fYear, fgCount, fgYear) =>
        `Dikkat: Takipçi listen eksik görünüyor! Takip ettiklerin ${fgYear} yılından beri (${fgCount} kişi) gelirken, takipçi dosyan sadece ${fYear} ve sonrası (${fCount} kişi) içeriyor. Instagram varsayılan olarak "Son 1 yıl" seçili indirir; bu yüzden eski takipçilerin yanlışlıkla "geri takip etmeyen" görünebilir. Lütfen Instagram'dan indirirken Tarih aralığını "Tüm zamanlar" seç.`,
      zipReading: (name) => `"${name}" arşivi okunuyor...`,
      zipUnavailable: 'ZIP okuyucu yüklenemedi. ZIP içindeki JSON/HTML dosyalarını çıkarıp bırakabilirsin.',
      zipEmpty: (name) => `"${name}" içinde desteklenen Instagram dosyası bulunamadı.`,
      zipErr: (name) => `"${name}" okunamadı. Geçerli bir ZIP dosyası olduğundan emin ol.`,
      readErr: (name) => `"${name}" dosyası okunamadı.`,
      parseErr: (name) => `"${name}" ayrıştırılamadı.`,
      unsupportedErr: (name) => `Desteklenmeyen dosya: "${name}". Lütfen .zip, .json veya .html yükle.`,
      copyErr: 'Panoya kopyalanamadı. TXT olarak indirebilirsin.',
      usersCount: (n) => `${n} hesap`,
      noTimeData: 'Tarih verisi için JSON formatında dışa aktarım gerekir.',
      noOldestUnfollowers: 'Geri takip etmeyen hesap yok.',
      sigPending: 'Bekleyen takip isteklerin',
      sigRecentUnfollow: 'Son takipten çıktıkların',
      sigCloseFriends: 'Yakın arkadaşların',
      sigBlocked: 'Engellediğin hesaplar',
      sigWhitelisted: 'Korunan (beyaz liste) hesaplar',
      sigLikes: 'Toplam beğeni kaydı',
      sigComments: 'Toplam yorum kaydı',
      donutCenter: 'karşılıklı',
      baselinePrefix: 'Baz:',
      dateLocale: 'tr-TR',
    },
    en: {
      navGuide: 'How to export?',
      eyebrow: 'No password • Runs locally in your browser',
      heroTitle: 'Analyze your Instagram account quietly & privately.',
      heroSub:
        'Drop your Instagram export (ZIP, JSON or HTML) below. Instantly view unfollowers, pending requests, likes analytics, and follower changes since your last check.',
      heroSubAlt:
        "Instagram'dan indirdiğin ZIP, JSON veya HTML dosyasını bırak. Verilerin cihazından çıkmaz.",
      guideTitle: 'How to download your Instagram data',
      close: 'Close',
      guideStep1:
        'In Instagram, go to <strong>Settings → Accounts Center → Your information and permissions → Download your information</strong>.',
      guideStep2:
        'Choose <strong>Some of your information</strong> and select <strong>Connections → Followers and following</strong>. For activity charts, also check <strong>Likes</strong> and <strong>Comments</strong>.',
      guideStep3:
        'Set Date range to <strong>All time</strong> and Format to <strong>JSON</strong> (or HTML), then create files.',
      guideStep4:
        'Drop the downloaded <code>.zip</code> directly below — everything is detected automatically.',
      dropTitle: 'Drop files or folder here',
      dropHint:
        'Supports Instagram <code>.zip</code> archives, an unzipped <strong>folder</strong>, or <code>followers</code> / <code>following</code> / <code>liked_posts</code> (<code>.json</code>, <code>.html</code>).',
      chooseFiles: 'Choose files',
      chooseFolder: 'Choose folder',
      tryDemo: 'Explore sample data',
      clear: 'Clear',
      unclassifiedTitle: "Couldn't tell the type from the filename — pick which list it belongs to:",
      viewReport: 'Analytics Report',
      viewConnections: 'Connections',
      viewActivity: 'Likes & Comments',
      viewHistory: 'History Diff',
      statNotFollowingBack: 'Not following back',
      statFollowers: 'Followers',
      statFollowing: 'Following',
      statMutuals: 'Mutuals',
      statFans: "You don't follow",
      chartReciprocityTitle: 'Follow balance',
      legendMutual: 'Mutual follows',
      legendUnfollow: 'Not following back',
      legendFans: "You don't follow back",
      chartYearlyTitle: 'Follows by year',
      oldestUnfollowersTitle: 'Longest not following back',
      seeAll: 'See all →',
      extraSignalsTitle: 'Account overview',
      printReport: 'PDF / Print',
      progressTitle: 'Review progress',
      resetMarks: 'Reset marks',
      progressHint:
        'Clicking "Unfollow" opens their Instagram profile in a new tab and marks them reviewed. Use "Protect" to whitelist friends or favorite accounts.',
      tabNotFollowingBack: 'Not following back',
      tabFans: "You don't follow",
      tabMutuals: 'Mutuals',
      tabFollowing: 'Following',
      tabFollowers: 'Followers',
      tabPending: 'Pending requests',
      tabRecentlyUnfollowed: 'Recently unfollowed',
      tabCloseFriends: 'Close friends',
      tabBlocked: 'Blocked',
      tabWhitelist: 'Protected',
      searchPlaceholder: 'Search username...',
      sortUnchecked: 'Unchecked first',
      sortAZ: 'A → Z',
      sortZA: 'Z → A',
      sortNewest: 'Newest first',
      sortOldest: 'Oldest first',
      hideChecked: 'Hide reviewed',
      copy: 'Copy',
      copied: 'Copied',
      activityEmptyTitle: 'No likes or comments files found',
      activityEmptyDesc:
        'Include "Likes" (liked_posts.json) and "Comments" (post_comments_1.json) in your Instagram export ZIP to see your top liked accounts, yearly charts, and a cleanup list here.',
      statTotalLikes: 'Total likes',
      statUniqueLiked: 'Unique accounts liked',
      statTotalComments: 'Total comments',
      topLikedTitle: 'Most liked accounts',
      clickToFilter: 'Click to filter',
      likesByYearTitle: 'Likes by year',
      likedPostsListTitle: 'Liked posts',
      likesCleanHint:
        'Click a post to open it on Instagram and unlike it; clicked posts are automatically marked reviewed. (For bulk unliking, use Instagram App → Your activity → Likes.)',
      likesSearchPlaceholder: 'Filter by account...',
      allYears: 'All years',
      clearFilter: 'Clear filter',
      historyTitle: 'Changes over time (Snapshots)',
      saveSnapshot: 'Save this snapshot',
      savedSnapshot: 'Saved',
      clearHistory: 'Clear history',
      historyDesc:
        'Save lightweight snapshots in your browser. Next time you drop an export, you will automatically see who unfollowed you and who newly followed you.',
      diffLostFollowers: 'Unfollowed you since last check',
      diffNewFollowers: 'New followers',
      diffLostTitle: 'Unfollowed you',
      diffNewTitle: 'New followers',
      savedSnapshotsTitle: 'Saved snapshots',
      noSnapshotsYet: 'No snapshots saved yet. Click "Save this snapshot" to start tracking changes over time.',
      noDiffPeople: 'No changes.',
      footerPrivacy: 'Everything runs on your device. No data is sent to any server.',
      roleFollowers: 'Followers',
      roleFollowing: 'Following',
      rolePending: 'Pending',
      roleRecentlyUnfollowed: 'Unfollowed',
      roleCloseFriends: 'Close friends',
      roleBlocked: 'Blocked',
      roleLikes: 'Likes',
      roleComments: 'Comments',
      btnFollowers: 'Followers',
      btnFollowing: 'Following',
      openProfile: 'Open profile ↗',
      unfollowLink: 'Unfollow ↗',
      openPost: 'Open post ↗',
      protect: 'Protect',
      protected: 'Protected',
      peopleShown: (n) => `${n.toLocaleString('en-US')} accounts`,
      postsShown: (n) => `${n.toLocaleString('en-US')} posts`,
      progressFmt: (done, total, pct) => `${done} / ${total} (${pct}%)`,
      loadMoreFmt: (n) => `Show more (${n} left)`,
      emptySearch: (q) => `No accounts matching "${q}".`,
      emptyAllChecked: "You've reviewed everyone on this list.",
      emptyNoUnfollowers: 'Everyone you follow follows you back.',
      emptyWhitelist: 'No protected accounts yet. Click "Protect" on any row to keep them out of your unfollow list.',
      emptyDefault: 'No accounts to show here.',
      needFollowing: 'Followers loaded. Now drop your "following.json" (or HTML) file to compare.',
      needFollowers: 'Following loaded. Now drop your "followers_1.json" (or HTML) file to compare.',
      dateRangeWarning: (fCount, fYear, fgCount, fgYear) =>
        `Warning: Your followers list looks incomplete! Your following list goes back to ${fgYear} (${fgCount} accounts), while your followers file only starts in ${fYear} (${fCount} accounts). Instagram defaults to "Last year" when exporting — older followers will falsely appear as unfollowers. Please re-export with Date range set to "All time".`,
      zipReading: (name) => `Reading "${name}"...`,
      zipUnavailable: 'ZIP reader unavailable. Unzip and drop the JSON/HTML files directly.',
      zipEmpty: (name) => `No supported Instagram files found inside "${name}".`,
      zipErr: (name) => `Could not read "${name}". Make sure it is a valid ZIP archive.`,
      readErr: (name) => `Could not read "${name}".`,
      parseErr: (name) => `Could not parse "${name}".`,
      unsupportedErr: (name) => `Unsupported file: "${name}". Please drop .zip, .json or .html.`,
      copyErr: 'Could not copy to clipboard. Try downloading TXT instead.',
      usersCount: (n) => `${n} accounts`,
      noTimeData: 'Export in JSON format to see yearly timelines.',
      noOldestUnfollowers: 'No unfollowers found.',
      sigPending: 'Pending follow requests',
      sigRecentUnfollow: 'Recently unfollowed',
      sigCloseFriends: 'Close friends',
      sigBlocked: 'Blocked accounts',
      sigWhitelisted: 'Protected (whitelisted)',
      sigLikes: 'Total liked posts',
      sigComments: 'Total comments',
      donutCenter: 'mutual',
      baselinePrefix: 'Since:',
      dateLocale: 'en-US',
    },
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEY_LANG) || 'tr',
    activeView: 'report',
    activeTab: 'notFollowingBack',
    followersMap: new Map(),
    followingMap: new Map(),
    pendingMap: new Map(),
    recentlyUnfollowedMap: new Map(),
    closeFriendsMap: new Map(),
    blockedMap: new Map(),
    likedPosts: [], // { id, username, href, timestamp }
    commentsCount: 0,
    loadedFiles: [],
    unclassifiedFiles: [],
    searchQuery: '',
    sortBy: 'unchecked-first',
    hideChecked: false,
    visibleLimit: PAGE_SIZE,
    likesSearch: '',
    likesYear: 'all',
    likesLimit: PAGE_SIZE,
    checkedSet: loadSet(STORAGE_KEY_CHECKED),
    whitelistSet: loadSet(STORAGE_KEY_WHITELIST),
    likesCheckedSet: loadSet(STORAGE_KEY_LIKES_CHECKED),
    snapshots: loadSnapshots(),
    demoBaselineSnapshot: null,
    lists: {
      notFollowingBack: [],
      fans: [],
      mutuals: [],
      following: [],
      followers: [],
      pending: [],
      recentlyUnfollowed: [],
      closeFriends: [],
      blocked: [],
      whitelist: [],
    },
  };

  const el = {
    dropzone: document.getElementById('dropzone'),
    fileInput: document.getElementById('fileInput'),
    folderInput: document.getElementById('folderInput'),
    selectFilesBtn: document.getElementById('selectFilesBtn'),
    selectFolderBtn: document.getElementById('selectFolderBtn'),
    demoBtn: document.getElementById('demoBtn'),
    loadedFilesBar: document.getElementById('loadedFilesBar'),
    fileBadges: document.getElementById('fileBadges'),
    clearAllBtn: document.getElementById('clearAllBtn'),
    unclassifiedBox: document.getElementById('unclassifiedBox'),
    unclassifiedList: document.getElementById('unclassifiedList'),
    statusBanner: document.getElementById('statusBanner'),
    dashboard: document.getElementById('dashboard'),
    guideSection: document.getElementById('guideSection'),
    guideToggleBtn: document.getElementById('guideToggleBtn'),
    closeGuideBtn: document.getElementById('closeGuideBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    iconSun: document.getElementById('iconSun'),
    iconMoon: document.getElementById('iconMoon'),
    langTrBtn: document.getElementById('langTrBtn'),
    langEnBtn: document.getElementById('langEnBtn'),

    navUnfollowCount: document.getElementById('navUnfollowCount'),
    navLikesCount: document.getElementById('navLikesCount'),
    navHistoryCount: document.getElementById('navHistoryCount'),

    viewReport: document.getElementById('viewReport'),
    viewConnections: document.getElementById('viewConnections'),
    viewActivity: document.getElementById('viewActivity'),
    viewHistory: document.getElementById('viewHistory'),

    statNotFollowingBack: document.getElementById('statNotFollowingBack'),
    statFollowers: document.getElementById('statFollowers'),
    statFollowing: document.getElementById('statFollowing'),
    statMutuals: document.getElementById('statMutuals'),
    statFans: document.getElementById('statFans'),

    ratioBadge: document.getElementById('ratioBadge'),
    reciprocityChart: document.getElementById('reciprocityChart'),
    legendMutualVal: document.getElementById('legendMutualVal'),
    legendUnfollowVal: document.getElementById('legendUnfollowVal'),
    legendFansVal: document.getElementById('legendFansVal'),
    yearlyFollowsChart: document.getElementById('yearlyFollowsChart'),
    yearlyRangeText: document.getElementById('yearlyRangeText'),
    oldestUnfollowersList: document.getElementById('oldestUnfollowersList'),
    seeAllUnfollowersBtn: document.getElementById('seeAllUnfollowersBtn'),
    extraSignalsGrid: document.getElementById('extraSignalsGrid'),
    printReportBtn: document.getElementById('printReportBtn'),

    tabCountNotFollowingBack: document.getElementById('tabCountNotFollowingBack'),
    tabCountFans: document.getElementById('tabCountFans'),
    tabCountMutuals: document.getElementById('tabCountMutuals'),
    tabCountFollowing: document.getElementById('tabCountFollowing'),
    tabCountFollowers: document.getElementById('tabCountFollowers'),
    tabBtnPending: document.getElementById('tabBtnPending'),
    tabCountPending: document.getElementById('tabCountPending'),
    tabBtnRecentlyUnfollowed: document.getElementById('tabBtnRecentlyUnfollowed'),
    tabCountRecentlyUnfollowed: document.getElementById('tabCountRecentlyUnfollowed'),
    tabBtnCloseFriends: document.getElementById('tabBtnCloseFriends'),
    tabCountCloseFriends: document.getElementById('tabCountCloseFriends'),
    tabBtnBlocked: document.getElementById('tabBtnBlocked'),
    tabCountBlocked: document.getElementById('tabCountBlocked'),
    tabCountWhitelist: document.getElementById('tabCountWhitelist'),

    progressCard: document.getElementById('progressCard'),
    progressText: document.getElementById('progressText'),
    progressFill: document.getElementById('progressFill'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),

    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    hideCheckedToggle: document.getElementById('hideCheckedToggle'),
    visibleCountText: document.getElementById('visibleCountText'),
    copyListBtn: document.getElementById('copyListBtn'),
    exportTxtBtn: document.getElementById('exportTxtBtn'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),
    userList: document.getElementById('userList'),
    emptyState: document.getElementById('emptyState'),
    emptyStateText: document.getElementById('emptyStateText'),
    loadMoreWrap: document.getElementById('loadMoreWrap'),
    loadMoreBtn: document.getElementById('loadMoreBtn'),

    activityEmptyNotice: document.getElementById('activityEmptyNotice'),
    activityContent: document.getElementById('activityContent'),
    statTotalLikes: document.getElementById('statTotalLikes'),
    statUniqueLiked: document.getElementById('statUniqueLiked'),
    statTotalComments: document.getElementById('statTotalComments'),
    topLikedChart: document.getElementById('topLikedChart'),
    likesByYearChart: document.getElementById('likesByYearChart'),
    likesYearRange: document.getElementById('likesYearRange'),
    likesFilteredCount: document.getElementById('likesFilteredCount'),
    likesSearchInput: document.getElementById('likesSearchInput'),
    likesYearFilter: document.getElementById('likesYearFilter'),
    clearLikesFilterBtn: document.getElementById('clearLikesFilterBtn'),
    likesList: document.getElementById('likesList'),
    likesLoadMoreWrap: document.getElementById('likesLoadMoreWrap'),
    likesLoadMoreBtn: document.getElementById('likesLoadMoreBtn'),

    saveSnapshotBtn: document.getElementById('saveSnapshotBtn'),
    clearSnapshotsBtn: document.getElementById('clearSnapshotsBtn'),
    snapshotDiffBox: document.getElementById('snapshotDiffBox'),
    diffLostCount: document.getElementById('diffLostCount'),
    diffNewCount: document.getElementById('diffNewCount'),
    diffBaselineLabel: document.getElementById('diffBaselineLabel'),
    diffLostList: document.getElementById('diffLostList'),
    diffNewList: document.getElementById('diffNewList'),
    savedSnapshotsList: document.getElementById('savedSnapshotsList'),
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.tr[key] || key;
  }

  // --- Storage ---
  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify([...set]));
    } catch {
      // ignore quota errors
    }
  }

  function loadSnapshots() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SNAPSHOTS);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveSnapshots() {
    try {
      // Keep last 12 snapshots to stay well within localStorage limits
      localStorage.setItem(STORAGE_KEY_SNAPSHOTS, JSON.stringify(state.snapshots.slice(0, 12)));
    } catch {
      // ignore
    }
  }

  // --- Language & Theme ---
  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'tr';
    localStorage.setItem(STORAGE_KEY_LANG, state.lang);
    document.documentElement.lang = state.lang;

    el.langTrBtn.classList.toggle('active', state.lang === 'tr');
    el.langEnBtn.classList.toggle('active', state.lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key) node.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((node) => {
      const key = node.getAttribute('data-i18n-html');
      if (key) node.innerHTML = t(key);
    });

    el.searchInput.placeholder = t('searchPlaceholder');
    el.likesSearchInput.placeholder = t('likesSearchPlaceholder');

    renderLoadedFiles();
    renderUnclassified();
    if (!el.dashboard.classList.contains('hidden')) {
      renderReportView();
      updateProgressBar();
      renderList();
      renderActivityView();
      renderHistoryView();
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    applyTheme(saved || 'light');
  }

  function applyTheme(theme) {
    const dark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    el.iconSun.classList.toggle('hidden', !dark);
    el.iconMoon.classList.toggle('hidden', dark);
    localStorage.setItem(STORAGE_KEY_THEME, dark ? 'dark' : 'light');
  }

  // --- Parsing Helpers ---
  function extractUsernameFromHref(href) {
    if (!href || typeof href !== 'string') return '';
    try {
      const url = new URL(href);
      if (!url.hostname.includes('instagram.com')) return '';
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length === 0) return '';
      if (parts[0] === '_u' && parts[1]) return normalizeUsername(parts[1]);
      const ignored = new Set(['p', 'reel', 'reels', 'stories', 'explore', 'accounts', 'direct', 'legal', 'about']);
      if (ignored.has(parts[0].toLowerCase())) return '';
      return normalizeUsername(parts[0]);
    } catch {
      return '';
    }
  }

  function normalizeUsername(raw) {
    if (!raw || typeof raw !== 'string') return '';
    const u = raw.trim().replace(/^@+/, '').replace(/\/+$/, '');
    if (!u || /\s/.test(u) || u.length > 64) return '';
    return u.toLowerCase();
  }

  function findLabelValue(node, targetLabel) {
    if (!node) return null;
    if (Array.isArray(node)) {
      for (const item of node) {
        const res = findLabelValue(item, targetLabel);
        if (res) return res;
      }
      return null;
    }
    if (typeof node === 'object') {
      if (node.label === targetLabel && (node.href || node.value)) {
        return node.href || node.value;
      }
      if (Array.isArray(node.dict)) {
        const res = findLabelValue(node.dict, targetLabel);
        if (res) return res;
      }
      if (Array.isArray(node.label_values)) {
        const res = findLabelValue(node.label_values, targetLabel);
        if (res) return res;
      }
    }
    return null;
  }

  function parseInstagramJson(text, roleHint = null) {
    const data = JSON.parse(text);
    let detectedRole = roleHint;
    let entries = [];

    if (Array.isArray(data)) {
      if (roleHint === 'likes') {
        return { likes: parseLikedEntries(data), detectedRole: 'likes' };
      }
      if (roleHint === 'comments') {
        return { commentsCount: data.length, detectedRole: 'comments' };
      }
      entries = data;
    } else if (data && typeof data === 'object') {
      if (Array.isArray(data.likes_media_likes)) {
        return { likes: parseLikedEntries(data.likes_media_likes), detectedRole: 'likes' };
      }
      if (Array.isArray(data.comments_media_comments) || Array.isArray(data.comments_reels_comments)) {
        const arr = data.comments_media_comments || data.comments_reels_comments;
        return { commentsCount: arr.length, detectedRole: 'comments' };
      }

      const roleMap = {
        relationships_following: 'following',
        relationships_followers: 'followers',
        relationships_follow_requests_sent: 'pending',
        relationships_unfollowed_users: 'recentlyUnfollowed',
        relationships_close_friends: 'closeFriends',
        relationships_blocked_users: 'blocked',
      };

      for (const [key, role] of Object.entries(roleMap)) {
        if (Array.isArray(data[key])) {
          detectedRole = role;
          entries = data[key];
          break;
        }
      }

      if (entries.length === 0) {
        for (const [key, val] of Object.entries(data)) {
          if (Array.isArray(val)) {
            entries = val;
            const k = key.toLowerCase();
            if (k.includes('following')) detectedRole = 'following';
            else if (k.includes('follower')) detectedRole = 'followers';
            break;
          }
        }
      }
    }

    const users = [];
    for (const item of entries) {
      if (!item || typeof item !== 'object') continue;

      let username = '';
      let timestamp = typeof item.timestamp === 'number' ? item.timestamp : null;

      // 2026 Meta label_values format
      if (Array.isArray(item.label_values)) {
        const lvUser = findLabelValue(item.label_values, 'Username');
        if (lvUser) username = normalizeUsername(lvUser);
        if (!username) {
          const lvUrl = findLabelValue(item.label_values, 'URL');
          if (lvUrl) username = extractUsernameFromHref(lvUrl);
        }
      }

      // Classic string_list_data format
      const sld = Array.isArray(item.string_list_data) && item.string_list_data.length > 0
        ? item.string_list_data[0]
        : null;

      if (!username && sld && sld.value) username = normalizeUsername(sld.value);
      if (!username && item.title) username = normalizeUsername(item.title);
      if (!username && sld && sld.href) username = extractUsernameFromHref(sld.href);
      if (!username && item.username) username = normalizeUsername(item.username);
      if (!username) continue;

      if (!timestamp && sld && typeof sld.timestamp === 'number') {
        timestamp = sld.timestamp;
      }

      users.push({
        username,
        href: `https://www.instagram.com/${username}/`,
        timestamp,
      });
    }

    return { users, detectedRole };
  }

  function parseLikedEntries(entries) {
    const out = [];
    for (let i = 0; i < entries.length; i++) {
      const item = entries[i];
      if (!item || typeof item !== 'object') continue;

      // 2026 Meta label_values format
      if (Array.isArray(item.label_values)) {
        const postUrl = findLabelValue(item.label_values, 'URL') || '';
        const ownerUsername = findLabelValue(item.label_values, 'Username');
        const username = normalizeUsername(ownerUsername || '') || 'instagram_user';
        const href = postUrl.includes('instagram.com') ? postUrl : `https://www.instagram.com/${username}/`;
        const timestamp = typeof item.timestamp === 'number' ? item.timestamp : null;
        out.push({ id: `${href}|${timestamp || i}`, username, href, timestamp });
        continue;
      }

      // Classic likes_media_likes format
      const sld = Array.isArray(item.string_list_data) && item.string_list_data.length > 0
        ? item.string_list_data[0]
        : null;
      const username = normalizeUsername(item.title || '') || 'instagram_user';
      const href = (sld && sld.href) || `https://www.instagram.com/${username}/`;
      const timestamp = sld && typeof sld.timestamp === 'number' ? sld.timestamp : null;
      const id = `${href}|${timestamp || i}`;
      out.push({ id, username, href, timestamp });
    }
    return out;
  }

  function parseInstagramHtml(text) {
    const doc = new DOMParser().parseFromString(text, 'text/html');
    const links = doc.querySelectorAll('a[href*="instagram.com"]');
    const seen = new Set();
    const users = [];

    let detectedRole = null;
    const headerText = ((doc.title || '') + ' ' + (doc.querySelector('h1')?.textContent || '')).toLowerCase();
    if (headerText.includes('following') || headerText.includes('takip edilen') || headerText.includes('takip ettik')) {
      detectedRole = 'following';
    } else if (headerText.includes('follower') || headerText.includes('takipçi')) {
      detectedRole = 'followers';
    }

    for (const a of links) {
      const href = a.getAttribute('href') || '';
      let username = extractUsernameFromHref(href);
      if (!username) username = normalizeUsername(a.textContent || '');
      if (!username || seen.has(username)) continue;
      seen.add(username);
      users.push({
        username,
        href: `https://www.instagram.com/${username}/`,
        timestamp: null,
      });
    }

    return { users, detectedRole };
  }

  function classifyFileName(fileName) {
    const base = fileName.split(/[\/\\]/).pop().toLowerCase();

    if (/^liked_posts(_\d+)?\.json$/.test(base)) return 'likes';
    if (/^(post_comments|reels_comments)(_\d+)?\.json$/.test(base)) return 'comments';
    if (/^pending_follow_requests(_\d+)?\.(json|html?)$/.test(base)) return 'pending';
    if (/^recently_unfollowed_profiles(_\d+)?\.(json|html?)$/.test(base)) return 'recentlyUnfollowed';
    if (/^close_friends(_\d+)?\.(json|html?)$/.test(base)) return 'closeFriends';
    if (/^blocked_profiles(_\d+)?\.(json|html?)$/.test(base)) return 'blocked';

    const irrelevantKeywords = [
      'recent_follow_requests',
      'removed_suggestions',
      'restricted',
      'hide_story',
      'follow_requests_you',
      'hashtags',
      'liked_comments',
    ];
    if (irrelevantKeywords.some((kw) => base.includes(kw))) return 'ignore';

    if (/^following(_\d+)?\.(json|html?)$/.test(base) || (base.includes('following') && !base.includes('follower'))) {
      return 'following';
    }
    if (/^followers(_\d+)?\.(json|html?)$/.test(base) || base.includes('follower')) {
      return 'followers';
    }
    return null;
  }

  // --- Folder Traversal Helpers ---
  const SKIP_DIRS = new Set(['media', 'messages', 'ads_information', 'logged_information', 'preferences', 'apps_and_websites_off_of_instagram']);

  function handleFolderFiles(fileList) {
    const matched = Array.from(fileList || []).filter((f) => {
      const lower = f.name.toLowerCase();
      if (!lower.endsWith('.json') && !lower.endsWith('.html') && !lower.endsWith('.htm')) return false;
      const role = classifyFileName(f.name);
      return role && role !== 'ignore';
    });
    if (matched.length === 0) {
      showStatus(t('zipEmpty')('folder'), 'warning');
      return;
    }
    handleFiles(matched);
  }

  async function collectSupportedFilesFromEntries(entries) {
    const files = [];

    async function walk(entry) {
      if (entry.isFile) {
        const lower = entry.name.toLowerCase();
        if (lower.endsWith('.zip')) {
          const f = await new Promise((res) => entry.file(res, () => res(null)));
          if (f) files.push(f);
          return;
        }
        if (!lower.endsWith('.json') && !lower.endsWith('.html') && !lower.endsWith('.htm')) return;
        const role = classifyFileName(entry.name);
        if (!role || role === 'ignore') return;
        const f = await new Promise((res) => entry.file(res, () => res(null)));
        if (f) files.push(f);
      } else if (entry.isDirectory) {
        if (SKIP_DIRS.has(entry.name.toLowerCase())) return;
        const reader = entry.createReader();
        // readEntries returns batches (max 100 per call), loop until empty
        while (true) {
          const batch = await new Promise((res) => reader.readEntries(res, () => res([])));
          if (!batch || batch.length === 0) break;
          for (const child of batch) {
            await walk(child);
          }
        }
      }
    }

    for (const entry of entries) {
      await walk(entry);
    }
    return files;
  }

  // --- File Ingestion ---
  async function handleFiles(fileList) {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    state.demoBaselineSnapshot = null;
    hideStatus();
    let processedAny = false;

    for (const file of files) {
      const lowerName = file.name.toLowerCase();

      if (lowerName.endsWith('.zip')) {
        if (typeof JSZip === 'undefined') {
          showStatus(t('zipUnavailable'), 'error');
          continue;
        }
        showStatus(t('zipReading')(file.name), 'info');
        try {
          const zip = await JSZip.loadAsync(file);
          const entries = Object.values(zip.files).filter((f) => !f.dir);
          let foundInZip = 0;

          for (const entry of entries) {
            const entryLower = entry.name.toLowerCase();
            if (!entryLower.endsWith('.json') && !entryLower.endsWith('.html') && !entryLower.endsWith('.htm')) {
              continue;
            }
            const roleByName = classifyFileName(entry.name);
            if (!roleByName || roleByName === 'ignore') continue;

            const content = await entry.async('string');
            const shortName = entry.name.split('/').pop();
            ingestTextContent(shortName, content, roleByName);
            foundInZip++;
            processedAny = true;
          }

          if (foundInZip === 0) showStatus(t('zipEmpty')(file.name), 'warning');
        } catch (err) {
          console.error(err);
          showStatus(t('zipErr')(file.name), 'error');
        }
      } else if (lowerName.endsWith('.json') || lowerName.endsWith('.html') || lowerName.endsWith('.htm')) {
        try {
          const content = await file.text();
          const roleByName = classifyFileName(file.name);
          ingestTextContent(file.name, content, roleByName === 'ignore' ? null : roleByName);
          processedAny = true;
        } catch (err) {
          console.error(err);
          showStatus(t('readErr')(file.name), 'error');
        }
      } else {
        showStatus(t('unsupportedErr')(file.name), 'warning');
      }
    }

    if (processedAny) {
      recomputeAndRender();
    }
  }

  function ingestTextContent(fileName, content, roleByName) {
    const isJson = fileName.toLowerCase().endsWith('.json');
    let parsed;
    try {
      parsed = isJson ? parseInstagramJson(content, roleByName) : parseInstagramHtml(content);
    } catch (err) {
      console.error('Parse error:', fileName, err);
      showStatus(t('parseErr')(fileName), 'error');
      return;
    }

    if (parsed.likes) {
      state.likedPosts.push(...parsed.likes);
      state.loadedFiles.push({ name: fileName, role: 'likes', count: parsed.likes.length });
      return;
    }
    if (typeof parsed.commentsCount === 'number') {
      state.commentsCount += parsed.commentsCount;
      state.loadedFiles.push({ name: fileName, role: 'comments', count: parsed.commentsCount });
      return;
    }

    if (!parsed.users || parsed.users.length === 0) return;

    const role = roleByName || parsed.detectedRole;
    if (['followers', 'following', 'pending', 'recentlyUnfollowed', 'closeFriends', 'blocked'].includes(role)) {
      addUsersToRole(fileName, parsed.users, role);
    } else {
      state.unclassifiedFiles.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: fileName,
        users: parsed.users,
      });
    }
  }

  function getMapForRole(role) {
    switch (role) {
      case 'followers': return state.followersMap;
      case 'following': return state.followingMap;
      case 'pending': return state.pendingMap;
      case 'recentlyUnfollowed': return state.recentlyUnfollowedMap;
      case 'closeFriends': return state.closeFriendsMap;
      case 'blocked': return state.blockedMap;
      default: return null;
    }
  }

  function addUsersToRole(fileName, users, role) {
    const targetMap = getMapForRole(role);
    if (!targetMap) return;
    for (const u of users) {
      const existing = targetMap.get(u.username);
      if (!existing || (!existing.timestamp && u.timestamp)) {
        targetMap.set(u.username, u);
      }
    }
    state.loadedFiles.push({ name: fileName, role, count: users.length });
  }

  // --- Compute & Render All Views ---
  function recomputeAndRender() {
    renderLoadedFiles();
    renderUnclassified();

    const hasAnyData =
      state.followersMap.size > 0 ||
      state.followingMap.size > 0 ||
      state.likedPosts.length > 0 ||
      state.pendingMap.size > 0;

    if (!hasAnyData) {
      el.dashboard.classList.add('hidden');
      return;
    }

    if (state.followersMap.size > 0 && state.followingMap.size === 0) {
      showStatus(t('needFollowing'), 'warning');
    } else if (state.followersMap.size === 0 && state.followingMap.size > 0) {
      showStatus(t('needFollowers'), 'warning');
    } else {
      const fTimes = Array.from(state.followersMap.values()).map((u) => u.timestamp).filter(Boolean);
      const fgTimes = Array.from(state.followingMap.values()).map((u) => u.timestamp).filter(Boolean);
      if (fTimes.length > 0 && fgTimes.length > 0) {
        const minF = Math.min(...fTimes);
        const minFg = Math.min(...fgTimes);
        // If followers starts > 18 months later than following, Instagram likely exported "Last year" only
        if (minF - minFg > 86400 * 540) {
          const fYear = new Date(minF * 1000).getFullYear();
          const fgYear = new Date(minFg * 1000).getFullYear();
          showStatus(t('dateRangeWarning')(state.followersMap.size, fYear, state.followingMap.size, fgYear), 'warning');
        } else {
          hideStatus();
        }
      } else {
        hideStatus();
      }
    }

    const followers = Array.from(state.followersMap.values());
    const following = Array.from(state.followingMap.values());
    const notFollowingBackRaw = following.filter((u) => !state.followersMap.has(u.username));
    const notFollowingBack = notFollowingBackRaw.filter((u) => !state.whitelistSet.has(u.username));
    const mutuals = following.filter((u) => state.followersMap.has(u.username));
    const fans = followers.filter((u) => !state.followingMap.has(u.username));
    const pending = Array.from(state.pendingMap.values());
    const recentlyUnfollowed = Array.from(state.recentlyUnfollowedMap.values());
    const closeFriends = Array.from(state.closeFriendsMap.values());
    const blocked = Array.from(state.blockedMap.values());

    // Build whitelist array with metadata if available
    const whitelist = [...state.whitelistSet].map((username) => {
      const fromFollowing = state.followingMap.get(username);
      const fromFollowers = state.followersMap.get(username);
      return fromFollowing || fromFollowers || {
        username,
        href: `https://www.instagram.com/${username}/`,
        timestamp: null,
      };
    });

    state.lists = {
      notFollowingBack,
      fans,
      mutuals,
      following,
      followers,
      pending,
      recentlyUnfollowed,
      closeFriends,
      blocked,
      whitelist,
    };

    // Update counts
    const loc = t('dateLocale');
    el.statNotFollowingBack.textContent = notFollowingBack.length.toLocaleString(loc);
    el.statFollowers.textContent = followers.length.toLocaleString(loc);
    el.statFollowing.textContent = following.length.toLocaleString(loc);
    el.statMutuals.textContent = mutuals.length.toLocaleString(loc);
    el.statFans.textContent = fans.length.toLocaleString(loc);

    el.navUnfollowCount.textContent = notFollowingBack.length;
    el.navLikesCount.textContent = state.likedPosts.length;
    el.navLikesCount.classList.toggle('hidden', state.likedPosts.length === 0);

    el.tabCountNotFollowingBack.textContent = notFollowingBack.length;
    el.tabCountFans.textContent = fans.length;
    el.tabCountMutuals.textContent = mutuals.length;
    el.tabCountFollowing.textContent = following.length;
    el.tabCountFollowers.textContent = followers.length;
    el.tabCountWhitelist.textContent = whitelist.length;

    el.tabBtnPending.classList.toggle('hidden', pending.length === 0);
    el.tabCountPending.textContent = pending.length;

    el.tabBtnRecentlyUnfollowed.classList.toggle('hidden', recentlyUnfollowed.length === 0);
    el.tabCountRecentlyUnfollowed.textContent = recentlyUnfollowed.length;

    el.tabBtnCloseFriends.classList.toggle('hidden', closeFriends.length === 0);
    el.tabCountCloseFriends.textContent = closeFriends.length;

    el.tabBtnBlocked.classList.toggle('hidden', blocked.length === 0);
    el.tabCountBlocked.textContent = blocked.length;

    el.dashboard.classList.remove('hidden');
    state.visibleLimit = PAGE_SIZE;

    renderReportView();
    updateProgressBar();
    renderList();
    renderActivityView();
    renderHistoryView();
  }

  // --- VIEW 1: REPORT & SVG CHARTS ---
  function renderReportView() {
    const followersCount = state.lists.followers.length;
    const followingCount = state.lists.following.length;
    const mutualsCount = state.lists.mutuals.length;
    const unfollowCount = state.lists.notFollowingBack.length;
    const fansCount = state.lists.fans.length;

    const ratio = followingCount > 0 ? (followersCount / followingCount).toFixed(2) : '0.00';
    el.ratioBadge.textContent = `${ratio}x`;

    const mutualPct = followingCount > 0 ? Math.round((mutualsCount / followingCount) * 100) : 0;
    const unfollowPct = followingCount > 0 ? Math.round((unfollowCount / followingCount) * 100) : 0;

    el.legendMutualVal.textContent = `${mutualsCount} (${mutualPct}%)`;
    el.legendUnfollowVal.textContent = `${unfollowCount} (${unfollowPct}%)`;
    el.legendFansVal.textContent = `${fansCount}`;

    renderDonutChart(el.reciprocityChart, mutualPct, unfollowPct);
    renderYearlyBarChart(el.yearlyFollowsChart, el.yearlyRangeText, state.lists.following, 'var(--lavender-bar)');
    renderOldestUnfollowers();
    renderExtraSignals();
  }

  function renderDonutChart(container, mutualPct, unfollowPct) {
    const r = 48;
    const c = 2 * Math.PI * r;
    const mutualLen = (mutualPct / 100) * c;
    const unfollowLen = (unfollowPct / 100) * c;

    container.innerHTML = `
      <svg viewBox="0 0 120 120" width="132" height="132" aria-hidden="true">
        <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="14" />
        <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--sage-bar)" stroke-width="14"
          stroke-dasharray="${mutualLen} ${c}" stroke-dashoffset="0" transform="rotate(-90 60 60)" />
        <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--blush-bar)" stroke-width="14"
          stroke-dasharray="${unfollowLen} ${c}" stroke-dashoffset="${-mutualLen}" transform="rotate(-90 60 60)" />
        <text x="60" y="57" text-anchor="middle" fill="var(--ink)" font-family="Fraunces, Georgia, serif" font-size="20" font-weight="600">${mutualPct}%</text>
        <text x="60" y="72" text-anchor="middle" fill="var(--ink-muted)" font-family="DM Sans, sans-serif" font-size="9.5">${t('donutCenter')}</text>
      </svg>
    `;
  }

  function renderYearlyBarChart(container, rangeEl, items, barColor) {
    const countsByYear = new Map();
    for (const item of items) {
      if (!item.timestamp) continue;
      const year = new Date(item.timestamp * 1000).getFullYear();
      if (year >= 2010 && year <= 2035) {
        countsByYear.set(year, (countsByYear.get(year) || 0) + 1);
      }
    }

    const years = [...countsByYear.keys()].sort((a, b) => a - b);
    if (years.length === 0) {
      rangeEl.textContent = '—';
      container.innerHTML = `<div class="bar-chart-empty">${t('noTimeData')}</div>`;
      return;
    }

    rangeEl.textContent = years.length === 1 ? `${years[0]}` : `${years[0]}–${years[years.length - 1]}`;
    const maxVal = Math.max(...countsByYear.values(), 1);
    const svgW = 360;
    const svgH = 152;
    const padX = 16;
    const chartH = 104;
    const topY = 20;
    const slotW = (svgW - padX * 2) / years.length;
    const barW = Math.min(34, Math.max(14, slotW * 0.56));

    const bars = years
      .map((yr, idx) => {
        const val = countsByYear.get(yr);
        const h = Math.max(4, Math.round((val / maxVal) * chartH));
        const x = padX + idx * slotW + (slotW - barW) / 2;
        const y = topY + (chartH - h);
        const cx = x + barW / 2;
        return `
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h}" rx="5" fill="${barColor}" />
          <text x="${cx.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="var(--ink-muted)" font-family="DM Mono, monospace" font-size="9.5">${val}</text>
          <text x="${cx.toFixed(1)}" y="${svgH - 6}" text-anchor="middle" fill="var(--ink-faint)" font-family="DM Mono, monospace" font-size="10">${yr}</text>
        `;
      })
      .join('');

    container.innerHTML = `<svg viewBox="0 0 ${svgW} ${svgH}" width="100%" height="152" preserveAspectRatio="xMidYMid meet">${bars}</svg>`;
  }

  function renderOldestUnfollowers() {
    el.oldestUnfollowersList.innerHTML = '';
    const list = state.lists.notFollowingBack
      .filter((u) => u.timestamp)
      .slice()
      .sort((a, b) => a.timestamp - b.timestamp)
      .slice(0, 5);

    if (list.length === 0) {
      const fallback = state.lists.notFollowingBack.slice(0, 5);
      if (fallback.length === 0) {
        el.oldestUnfollowersList.innerHTML = `<li class="compact-item muted">${t('noOldestUnfollowers')}</li>`;
        return;
      }
      renderCompactUsers(el.oldestUnfollowersList, fallback);
      return;
    }
    renderCompactUsers(el.oldestUnfollowersList, list);
  }

  function renderCompactUsers(ul, users) {
    ul.innerHTML = '';
    for (const u of users) {
      const li = document.createElement('li');
      li.className = 'compact-item';

      const left = document.createElement('div');
      left.className = 'compact-left';
      const handle = document.createElement('span');
      handle.className = 'mono';
      handle.textContent = `@${u.username}`;
      left.appendChild(handle);
      if (u.timestamp) {
        const dt = document.createElement('span');
        dt.className = 'user-date';
        dt.textContent = formatDate(u.timestamp);
        left.appendChild(dt);
      }

      const a = document.createElement('a');
      a.className = 'profile-link';
      a.href = u.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = t('openProfile');

      li.append(left, a);
      ul.appendChild(li);
    }
  }

  function renderExtraSignals() {
    const signals = [
      { label: t('sigPending'), val: state.lists.pending.length },
      { label: t('sigRecentUnfollow'), val: state.lists.recentlyUnfollowed.length },
      { label: t('sigCloseFriends'), val: state.lists.closeFriends.length },
      { label: t('sigBlocked'), val: state.lists.blocked.length },
      { label: t('sigWhitelisted'), val: state.lists.whitelist.length },
      { label: t('sigLikes'), val: state.likedPosts.length },
      { label: t('sigComments'), val: state.commentsCount },
    ];

    el.extraSignalsGrid.innerHTML = signals
      .map(
        (s) => `
      <div class="signal-row">
        <span class="muted">${s.label}</span>
        <span class="signal-val">${s.val.toLocaleString(t('dateLocale'))}</span>
      </div>`
      )
      .join('');
  }

  // --- VIEW 2: CONNECTIONS LIST ---
  function renderLoadedFiles() {
    if (state.loadedFiles.length === 0) {
      el.loadedFilesBar.classList.add('hidden');
      return;
    }
    el.loadedFilesBar.classList.remove('hidden');
    el.fileBadges.innerHTML = '';
    const roleLabelMap = {
      followers: 'roleFollowers',
      following: 'roleFollowing',
      pending: 'rolePending',
      recentlyUnfollowed: 'roleRecentlyUnfollowed',
      closeFriends: 'roleCloseFriends',
      blocked: 'roleBlocked',
      likes: 'roleLikes',
      comments: 'roleComments',
    };

    for (const f of state.loadedFiles) {
      const span = document.createElement('span');
      const cls = f.role === 'followers' || f.role === 'following' || f.role === 'likes' ? f.role : 'extra';
      span.className = `file-pill ${cls}`;
      const label = t(roleLabelMap[f.role] || 'roleFollowers');
      span.textContent = `${label} · ${f.name} (${f.count})`;
      el.fileBadges.appendChild(span);
    }
  }

  function renderUnclassified() {
    if (state.unclassifiedFiles.length === 0) {
      el.unclassifiedBox.classList.add('hidden');
      return;
    }
    el.unclassifiedBox.classList.remove('hidden');
    el.unclassifiedList.innerHTML = '';

    for (const item of state.unclassifiedFiles) {
      const row = document.createElement('div');
      row.className = 'unclassified-row';

      const info = document.createElement('span');
      info.className = 'mono';
      info.textContent = `${item.name} (${t('usersCount')(item.users.length)})`;

      const actions = document.createElement('div');
      actions.className = 'unclassified-actions';

      const btnFollowers = document.createElement('button');
      btnFollowers.className = 'btn btn-soft btn-sm';
      btnFollowers.type = 'button';
      btnFollowers.textContent = t('btnFollowers');
      btnFollowers.addEventListener('click', () => assignUnclassified(item.id, 'followers'));

      const btnFollowing = document.createElement('button');
      btnFollowing.className = 'btn btn-ink btn-sm';
      btnFollowing.type = 'button';
      btnFollowing.textContent = t('btnFollowing');
      btnFollowing.addEventListener('click', () => assignUnclassified(item.id, 'following'));

      actions.append(btnFollowers, btnFollowing);
      row.append(info, actions);
      el.unclassifiedList.appendChild(row);
    }
  }

  function assignUnclassified(id, role) {
    const idx = state.unclassifiedFiles.findIndex((x) => x.id === id);
    if (idx === -1) return;
    const [item] = state.unclassifiedFiles.splice(idx, 1);
    addUsersToRole(item.name, item.users, role);
    recomputeAndRender();
  }

  function updateProgressBar() {
    const list = state.lists.notFollowingBack;
    if (list.length === 0) {
      el.progressCard.classList.add('hidden');
      return;
    }
    el.progressCard.classList.remove('hidden');
    const checkedCount = list.filter((u) => state.checkedSet.has(u.username)).length;
    const pct = Math.round((checkedCount / list.length) * 100);
    el.progressText.textContent = t('progressFmt')(checkedCount, list.length, pct);
    el.progressFill.style.width = `${pct}%`;
  }

  function getFilteredSortedList() {
    const raw = state.lists[state.activeTab] || [];
    const q = state.searchQuery.trim().toLowerCase().replace(/^@/, '');

    let filtered = raw.filter((u) => {
      if (q && !u.username.includes(q)) return false;
      if (state.hideChecked && state.checkedSet.has(u.username)) return false;
      return true;
    });

    filtered = filtered.slice().sort((a, b) => {
      switch (state.sortBy) {
        case 'unchecked-first': {
          const ac = state.checkedSet.has(a.username) ? 1 : 0;
          const bc = state.checkedSet.has(b.username) ? 1 : 0;
          if (ac !== bc) return ac - bc;
          return a.username.localeCompare(b.username);
        }
        case 'az': return a.username.localeCompare(b.username);
        case 'za': return b.username.localeCompare(a.username);
        case 'newest': return (b.timestamp || 0) - (a.timestamp || 0);
        case 'oldest': return (a.timestamp || Number.MAX_SAFE_INTEGER) - (b.timestamp || Number.MAX_SAFE_INTEGER);
        default: return 0;
      }
    });

    return filtered;
  }

  function formatDate(ts) {
    if (!ts) return '';
    try {
      return new Date(ts * 1000).toLocaleDateString(t('dateLocale'), { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return '';
    }
  }

  function avatarVariant(username) {
    let sum = 0;
    for (let i = 0; i < username.length; i++) sum += username.charCodeAt(i);
    return sum % 4;
  }

  function renderList() {
    const items = getFilteredSortedList();
    el.visibleCountText.textContent = t('peopleShown')(items.length);
    el.userList.innerHTML = '';

    if (items.length === 0) {
      el.emptyState.classList.remove('hidden');
      el.loadMoreWrap.classList.add('hidden');
      if (state.searchQuery) {
        el.emptyStateText.textContent = t('emptySearch')(state.searchQuery);
      } else if (state.activeTab === 'whitelist') {
        el.emptyStateText.textContent = t('emptyWhitelist');
      } else if (state.activeTab === 'notFollowingBack' && state.followersMap.size > 0 && state.followingMap.size > 0) {
        el.emptyStateText.textContent = state.hideChecked ? t('emptyAllChecked') : t('emptyNoUnfollowers');
      } else {
        el.emptyStateText.textContent = t('emptyDefault');
      }
      return;
    }

    el.emptyState.classList.add('hidden');
    const slice = items.slice(0, state.visibleLimit);
    const frag = document.createDocumentFragment();
    const showProtectBtn = state.activeTab === 'notFollowingBack' || state.activeTab === 'whitelist';

    for (const user of slice) {
      const isChecked = state.checkedSet.has(user.username);
      const isWhitelisted = state.whitelistSet.has(user.username);

      const li = document.createElement('li');
      li.className = `user-row${isChecked ? ' is-checked' : ''}`;

      const left = document.createElement('div');
      left.className = 'user-left';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'user-check';
      checkbox.checked = isChecked;
      checkbox.addEventListener('change', () => toggleChecked(user.username, checkbox.checked, li));

      const avatar = document.createElement('div');
      avatar.className = `avatar avatar-${avatarVariant(user.username)}`;
      avatar.textContent = user.username.slice(0, 1);

      const meta = document.createElement('div');
      meta.className = 'user-meta';

      const handle = document.createElement('span');
      handle.className = 'user-handle';
      handle.textContent = `@${user.username}`;
      meta.appendChild(handle);

      if (user.timestamp) {
        const dateEl = document.createElement('span');
        dateEl.className = 'user-date';
        dateEl.textContent = formatDate(user.timestamp);
        meta.appendChild(dateEl);
      }

      left.append(checkbox, avatar, meta);

      const actions = document.createElement('div');
      actions.className = 'row-actions';

      if (showProtectBtn) {
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = `protect-btn${isWhitelisted ? ' is-protected' : ''}`;
        pBtn.textContent = isWhitelisted ? t('protected') : t('protect');
        pBtn.addEventListener('click', () => toggleWhitelist(user.username));
        actions.appendChild(pBtn);
      }

      const link = document.createElement('a');
      link.className = 'profile-link';
      link.href = user.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = state.activeTab === 'notFollowingBack' ? t('unfollowLink') : t('openProfile');
      link.addEventListener('click', () => {
        if (!state.checkedSet.has(user.username)) {
          checkbox.checked = true;
          toggleChecked(user.username, true, li);
        }
      });

      actions.appendChild(link);
      li.append(left, actions);
      frag.appendChild(li);
    }

    el.userList.appendChild(frag);

    if (items.length > state.visibleLimit) {
      el.loadMoreWrap.classList.remove('hidden');
      el.loadMoreBtn.textContent = t('loadMoreFmt')(items.length - state.visibleLimit);
    } else {
      el.loadMoreWrap.classList.add('hidden');
    }
  }

  function toggleChecked(username, checked, rowEl) {
    if (checked) {
      state.checkedSet.add(username);
      rowEl?.classList.add('is-checked');
    } else {
      state.checkedSet.delete(username);
      rowEl?.classList.remove('is-checked');
    }
    saveSet(STORAGE_KEY_CHECKED, state.checkedSet);
    updateProgressBar();
    if (state.hideChecked && checked) renderList();
  }

  function toggleWhitelist(username) {
    if (state.whitelistSet.has(username)) {
      state.whitelistSet.delete(username);
    } else {
      state.whitelistSet.add(username);
    }
    saveSet(STORAGE_KEY_WHITELIST, state.whitelistSet);
    recomputeAndRender();
  }

  // --- VIEW 3: LIKES & COMMENTS ---
  function renderActivityView() {
    const hasActivity = state.likedPosts.length > 0 || state.commentsCount > 0;
    el.activityEmptyNotice.classList.toggle('hidden', hasActivity);
    el.activityContent.classList.toggle('hidden', !hasActivity);
    if (!hasActivity) return;

    const loc = t('dateLocale');
    const accountCounts = new Map();
    const yearsSet = new Set();

    for (const lp of state.likedPosts) {
      accountCounts.set(lp.username, (accountCounts.get(lp.username) || 0) + 1);
      if (lp.timestamp) {
        yearsSet.add(new Date(lp.timestamp * 1000).getFullYear());
      }
    }

    el.statTotalLikes.textContent = state.likedPosts.length.toLocaleString(loc);
    el.statUniqueLiked.textContent = accountCounts.size.toLocaleString(loc);
    el.statTotalComments.textContent = state.commentsCount.toLocaleString(loc);

    // Populate year dropdown
    const prevYear = state.likesYear;
    const sortedYears = [...yearsSet].sort((a, b) => b - a);
    el.likesYearFilter.innerHTML = `<option value="all">${t('allYears')}</option>` +
      sortedYears.map((y) => `<option value="${y}">${y}</option>`).join('');
    el.likesYearFilter.value = sortedYears.includes(Number(prevYear)) ? prevYear : 'all';
    state.likesYear = el.likesYearFilter.value;

    // Top 8 liked accounts horizontal bar chart
    const topAccounts = [...accountCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    const maxLikes = topAccounts.length > 0 ? topAccounts[0][1] : 1;

    el.topLikedChart.innerHTML = '';
    for (const [acc, cnt] of topAccounts) {
      const row = document.createElement('div');
      row.className = 'hbar-row';
      const pct = Math.max(4, Math.round((cnt / maxLikes) * 100));
      row.innerHTML = `
        <div class="hbar-top">
          <span class="mono">@${acc}</span>
          <span class="mono muted">${cnt}</span>
        </div>
        <div class="hbar-track"><div class="hbar-fill" style="width:${pct}%"></div></div>
      `;
      row.addEventListener('click', () => {
        state.likesSearch = acc;
        el.likesSearchInput.value = acc;
        state.likesLimit = PAGE_SIZE;
        renderLikesList();
      });
      el.topLikedChart.appendChild(row);
    }

    renderYearlyBarChart(el.likesByYearChart, el.likesYearRange, state.likedPosts, 'var(--blush-bar)');
    renderLikesList();
  }

  function renderLikesList() {
    const q = state.likesSearch.trim().toLowerCase().replace(/^@/, '');
    const yr = state.likesYear;
    const hasFilter = Boolean(q || yr !== 'all');
    el.clearLikesFilterBtn.classList.toggle('hidden', !hasFilter);

    const filtered = state.likedPosts
      .filter((lp) => {
        if (q && !lp.username.includes(q)) return false;
        if (yr !== 'all') {
          if (!lp.timestamp) return false;
          if (String(new Date(lp.timestamp * 1000).getFullYear()) !== yr) return false;
        }
        return true;
      })
      .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    el.likesFilteredCount.textContent = t('postsShown')(filtered.length);
    el.likesList.innerHTML = '';

    const slice = filtered.slice(0, state.likesLimit);
    const frag = document.createDocumentFragment();

    for (const lp of slice) {
      const isChecked = state.likesCheckedSet.has(lp.id);
      const li = document.createElement('li');
      li.className = `user-row${isChecked ? ' is-checked' : ''}`;

      const left = document.createElement('div');
      left.className = 'user-left';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'user-check';
      cb.checked = isChecked;
      cb.addEventListener('change', () => {
        if (cb.checked) state.likesCheckedSet.add(lp.id);
        else state.likesCheckedSet.delete(lp.id);
        li.classList.toggle('is-checked', cb.checked);
        saveSet(STORAGE_KEY_LIKES_CHECKED, state.likesCheckedSet);
      });

      const avatar = document.createElement('div');
      avatar.className = `avatar avatar-${avatarVariant(lp.username)}`;
      avatar.textContent = lp.username.slice(0, 1);

      const meta = document.createElement('div');
      meta.className = 'user-meta';

      const handle = document.createElement('span');
      handle.className = 'user-handle';
      handle.textContent = `@${lp.username}`;
      meta.appendChild(handle);

      if (lp.timestamp) {
        const dt = document.createElement('span');
        dt.className = 'user-date';
        dt.textContent = formatDate(lp.timestamp);
        meta.appendChild(dt);
      }

      left.append(cb, avatar, meta);

      const link = document.createElement('a');
      link.className = 'profile-link';
      link.href = lp.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = t('openPost');
      link.addEventListener('click', () => {
        if (!state.likesCheckedSet.has(lp.id)) {
          cb.checked = true;
          state.likesCheckedSet.add(lp.id);
          li.classList.add('is-checked');
          saveSet(STORAGE_KEY_LIKES_CHECKED, state.likesCheckedSet);
        }
      });

      li.append(left, link);
      frag.appendChild(li);
    }

    el.likesList.appendChild(frag);

    if (filtered.length > state.likesLimit) {
      el.likesLoadMoreWrap.classList.remove('hidden');
      el.likesLoadMoreBtn.textContent = t('loadMoreFmt')(filtered.length - state.likesLimit);
    } else {
      el.likesLoadMoreWrap.classList.add('hidden');
    }
  }

  // --- VIEW 4: SNAPSHOT HISTORY DIFF ---
  function renderHistoryView() {
    const baseline = state.demoBaselineSnapshot || (state.snapshots.length > 0 ? state.snapshots[0] : null);
    el.clearSnapshotsBtn.classList.toggle('hidden', state.snapshots.length === 0);

    if (baseline && state.followersMap.size > 0) {
      const prevSet = new Set(baseline.followers || []);
      const currSet = new Set(state.followersMap.keys());

      const lost = [...prevSet]
        .filter((u) => !currSet.has(u))
        .map((username) => ({ username, href: `https://www.instagram.com/${username}/`, timestamp: null }));
      const gained = [...currSet]
        .filter((u) => !prevSet.has(u))
        .map((username) => ({ username, href: `https://www.instagram.com/${username}/`, timestamp: null }));

      el.snapshotDiffBox.classList.remove('hidden');
      el.diffLostCount.textContent = lost.length;
      el.diffNewCount.textContent = gained.length;
      el.diffBaselineLabel.textContent = `${t('baselinePrefix')} ${formatDate(Math.floor(baseline.createdAt / 1000))}`;

      el.navHistoryCount.textContent = lost.length;
      el.navHistoryCount.classList.toggle('hidden', lost.length === 0);

      if (lost.length === 0) {
        el.diffLostList.innerHTML = `<li class="compact-item muted">${t('noDiffPeople')}</li>`;
      } else {
        renderCompactUsers(el.diffLostList, lost);
      }

      if (gained.length === 0) {
        el.diffNewList.innerHTML = `<li class="compact-item muted">${t('noDiffPeople')}</li>`;
      } else {
        renderCompactUsers(el.diffNewList, gained);
      }
    } else {
      el.snapshotDiffBox.classList.add('hidden');
      el.navHistoryCount.classList.add('hidden');
    }

    // Saved snapshots list
    el.savedSnapshotsList.innerHTML = '';
    if (state.snapshots.length === 0) {
      el.savedSnapshotsList.innerHTML = `<li class="compact-item muted">${t('noSnapshotsYet')}</li>`;
      return;
    }

    for (const snap of state.snapshots) {
      const li = document.createElement('li');
      li.className = 'compact-item';
      const dt = new Date(snap.createdAt).toLocaleString(t('dateLocale'), {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
      li.innerHTML = `
        <span class="mono">${dt}</span>
        <span class="muted mono">${t('statFollowers')}: ${snap.followers.length} · ${t('statFollowing')}: ${snap.followingCount}</span>
      `;
      el.savedSnapshotsList.appendChild(li);
    }
  }

  function saveCurrentSnapshot() {
    if (state.followersMap.size === 0) return;
    state.demoBaselineSnapshot = null;
    const snap = {
      id: Date.now(),
      createdAt: Date.now(),
      followers: [...state.followersMap.keys()],
      followingCount: state.followingMap.size,
    };
    state.snapshots.unshift(snap);
    saveSnapshots();
    renderHistoryView();

    el.saveSnapshotBtn.textContent = t('savedSnapshot');
    setTimeout(() => {
      el.saveSnapshotBtn.textContent = t('saveSnapshot');
    }, 1600);
  }

  // --- Export ---
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportTxt() {
    const items = getFilteredSortedList();
    if (items.length === 0) return;
    const lines = items.map((u, idx) => `${idx + 1}. @${u.username} - ${u.href}`);
    downloadFile(`instagram_${state.activeTab}.txt`, lines.join('\n'), 'text/plain;charset=utf-8');
  }

  function exportCsv() {
    const items = getFilteredSortedList();
    if (items.length === 0) return;
    const header = 'username,profile_url,date,reviewed,protected';
    const rows = items.map((u) => {
      const dateStr = u.timestamp ? new Date(u.timestamp * 1000).toISOString().slice(0, 10) : '';
      return `${u.username},${u.href},${dateStr},${state.checkedSet.has(u.username) ? 'yes' : 'no'},${state.whitelistSet.has(u.username) ? 'yes' : 'no'}`;
    });
    downloadFile(`instagram_${state.activeTab}.csv`, [header, ...rows].join('\n'), 'text/csv;charset=utf-8');
  }

  async function copyList() {
    const items = getFilteredSortedList();
    if (items.length === 0) return;
    const text = items.map((u) => `@${u.username}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      el.copyListBtn.textContent = t('copied');
      setTimeout(() => {
        el.copyListBtn.textContent = t('copy');
      }, 1600);
    } catch {
      showStatus(t('copyErr'), 'warning');
    }
  }

  // --- Rich Demo Data ---
  function loadDemoData() {
    clearAll();
    const ts = (y, m, d) => Math.floor(new Date(y, m - 1, d).getTime() / 1000);

    const demoFollowers = [
      { username: 'ahmet.yilmaz', href: 'https://www.instagram.com/ahmet.yilmaz/', timestamp: ts(2023, 5, 12) },
      { username: 'zeynep_kaya', href: 'https://www.instagram.com/zeynep_kaya/', timestamp: ts(2024, 2, 18) },
      { username: 'mert.demir', href: 'https://www.instagram.com/mert.demir/', timestamp: ts(2024, 9, 4) },
      { username: 'elif_sahin', href: 'https://www.instagram.com/elif_sahin/', timestamp: ts(2025, 3, 21) },
      { username: 'studio.ceramics', href: 'https://www.instagram.com/studio.ceramics/', timestamp: ts(2025, 11, 2) },
      { username: 'deniz.art', href: 'https://www.instagram.com/deniz.art/', timestamp: ts(2026, 8, 15) },
      { username: 'caner.oz', href: 'https://www.instagram.com/caner.oz/', timestamp: ts(2026, 11, 29) },
    ];

    const demoFollowing = [
      { username: 'ahmet.yilmaz', href: 'https://www.instagram.com/ahmet.yilmaz/', timestamp: ts(2023, 5, 10) },
      { username: 'zeynep_kaya', href: 'https://www.instagram.com/zeynep_kaya/', timestamp: ts(2024, 2, 18) },
      { username: 'mert.demir', href: 'https://www.instagram.com/mert.demir/', timestamp: ts(2024, 9, 4) },
      { username: 'elif_sahin', href: 'https://www.instagram.com/elif_sahin/', timestamp: ts(2025, 3, 22) },
      { username: 'minimal.journal', href: 'https://www.instagram.com/minimal.journal/', timestamp: ts(2023, 4, 3) },
      { username: 'eski_arkadas', href: 'https://www.instagram.com/eski_arkadas/', timestamp: ts(2024, 7, 19) },
      { username: 'kahve.dunyasi', href: 'https://www.instagram.com/kahve.dunyasi/', timestamp: ts(2025, 1, 14) },
      { username: 'design.notes', href: 'https://www.instagram.com/design.notes/', timestamp: ts(2025, 8, 30) },
      { username: 'geri_takip_yok', href: 'https://www.instagram.com/geri_takip_yok/', timestamp: ts(2026, 10, 5) },
    ];

    const demoPending = [
      { username: 'gizli_hesap_01', href: 'https://www.instagram.com/gizli_hesap_01/', timestamp: ts(2026, 6, 11) },
      { username: 'eski.okul.arkadasi', href: 'https://www.instagram.com/eski.okul.arkadasi/', timestamp: ts(2025, 12, 1) },
    ];

    const demoRecentUnfollowed = [
      { username: 'eski_marka', href: 'https://www.instagram.com/eski_marka/', timestamp: ts(2026, 11, 20) },
    ];

    const demoCloseFriends = [
      { username: 'ahmet.yilmaz', href: 'https://www.instagram.com/ahmet.yilmaz/', timestamp: ts(2024, 1, 5) },
      { username: 'zeynep_kaya', href: 'https://www.instagram.com/zeynep_kaya/', timestamp: ts(2024, 3, 12) },
    ];

    const demoLikes = [
      { id: 'd1', username: 'studio.ceramics', href: 'https://www.instagram.com/p/demo1/', timestamp: ts(2026, 11, 14) },
      { id: 'd2', username: 'studio.ceramics', href: 'https://www.instagram.com/p/demo2/', timestamp: ts(2026, 9, 8) },
      { id: 'd3', username: 'studio.ceramics', href: 'https://www.instagram.com/p/demo3/', timestamp: ts(2025, 10, 22) },
      { id: 'd4', username: 'studio.ceramics', href: 'https://www.instagram.com/p/demo4/', timestamp: ts(2025, 6, 1) },
      { id: 'd5', username: 'ahmet.yilmaz', href: 'https://www.instagram.com/p/demo5/', timestamp: ts(2026, 10, 3) },
      { id: 'd6', username: 'ahmet.yilmaz', href: 'https://www.instagram.com/p/demo6/', timestamp: ts(2025, 4, 19) },
      { id: 'd7', username: 'ahmet.yilmaz', href: 'https://www.instagram.com/p/demo7/', timestamp: ts(2024, 8, 12) },
      { id: 'd8', username: 'minimal.journal', href: 'https://www.instagram.com/p/demo8/', timestamp: ts(2025, 2, 11) },
      { id: 'd9', username: 'minimal.journal', href: 'https://www.instagram.com/p/demo9/', timestamp: ts(2024, 5, 27) },
      { id: 'd10', username: 'zeynep_kaya', href: 'https://www.instagram.com/p/demo10/', timestamp: ts(2026, 7, 4) },
      { id: 'd11', username: 'zeynep_kaya', href: 'https://www.instagram.com/p/demo11/', timestamp: ts(2023, 11, 16) },
      { id: 'd12', username: 'kahve.dunyasi', href: 'https://www.instagram.com/p/demo12/', timestamp: ts(2024, 12, 9) },
    ];

    addUsersToRole('followers_1.json', demoFollowers, 'followers');
    addUsersToRole('following.json', demoFollowing, 'following');
    addUsersToRole('pending_follow_requests.json', demoPending, 'pending');
    addUsersToRole('recently_unfollowed_profiles.json', demoRecentUnfollowed, 'recentlyUnfollowed');
    addUsersToRole('close_friends.json', demoCloseFriends, 'closeFriends');
    state.likedPosts = demoLikes;
    state.loadedFiles.push({ name: 'liked_posts.json', role: 'likes', count: demoLikes.length });
    state.commentsCount = 19;
    state.loadedFiles.push({ name: 'post_comments_1.json', role: 'comments', count: 19 });

    // Demo baseline snapshot from 14 days ago so History Diff can be previewed immediately
    state.demoBaselineSnapshot = {
      createdAt: Date.now() - 86400 * 1000 * 14,
      followers: ['ahmet.yilmaz', 'zeynep_kaya', 'mert.demir', 'elif_sahin', 'studio.ceramics', 'sessizce_cikan', 'eski_takipci'],
      followingCount: 9,
    };

    recomputeAndRender();
  }

  function clearAll() {
    state.followersMap.clear();
    state.followingMap.clear();
    state.pendingMap.clear();
    state.recentlyUnfollowedMap.clear();
    state.closeFriendsMap.clear();
    state.blockedMap.clear();
    state.likedPosts = [];
    state.commentsCount = 0;
    state.loadedFiles = [];
    state.unclassifiedFiles = [];
    state.demoBaselineSnapshot = null;
    state.searchQuery = '';
    state.likesSearch = '';
    state.likesYear = 'all';
    el.searchInput.value = '';
    el.likesSearchInput.value = '';
    el.fileInput.value = '';
    hideStatus();
    recomputeAndRender();
  }

  function showStatus(msg, type = 'info') {
    el.statusBanner.textContent = msg;
    el.statusBanner.className = `notice ${type}`;
  }

  function hideStatus() {
    el.statusBanner.classList.add('hidden');
  }

  // --- Navigation ---
  function setActiveView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll('.view-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    el.viewReport.classList.toggle('hidden', viewName !== 'report');
    el.viewConnections.classList.toggle('hidden', viewName !== 'connections');
    el.viewActivity.classList.toggle('hidden', viewName !== 'activity');
    el.viewHistory.classList.toggle('hidden', viewName !== 'history');
  }

  function setActiveTab(tabName) {
    state.activeTab = tabName;
    state.visibleLimit = PAGE_SIZE;
    document.querySelectorAll('#connectionTabs .tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    renderList();
  }

  function bindEvents() {
    el.langTrBtn.addEventListener('click', () => applyLang('tr'));
    el.langEnBtn.addEventListener('click', () => applyLang('en'));

    el.themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    el.guideToggleBtn.addEventListener('click', () => el.guideSection.classList.toggle('hidden'));
    el.closeGuideBtn.addEventListener('click', () => el.guideSection.classList.add('hidden'));

    // Primary views
    document.querySelectorAll('.view-pill').forEach((btn) => {
      btn.addEventListener('click', () => setActiveView(btn.dataset.view));
    });

    // Summary tiles jump directly to Connections tab
    document.querySelectorAll('[data-jump-tab]').forEach((tile) => {
      tile.addEventListener('click', () => {
        setActiveTab(tile.dataset.jumpTab);
        setActiveView('connections');
      });
    });

    el.seeAllUnfollowersBtn.addEventListener('click', () => {
      setActiveTab('notFollowingBack');
      setActiveView('connections');
    });

    el.printReportBtn.addEventListener('click', () => window.print());

    // Upload
    el.selectFilesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      el.fileInput.click();
    });
    el.selectFolderBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      el.folderInput.click();
    });
    el.demoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      loadDemoData();
    });
    el.dropzone.addEventListener('click', () => el.fileInput.click());
    el.dropzone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.fileInput.click();
      }
    });
    el.fileInput.addEventListener('change', (e) => {
      handleFiles(e.target.files);
      el.fileInput.value = '';
    });
    el.folderInput.addEventListener('change', (e) => {
      handleFolderFiles(e.target.files);
      el.folderInput.value = '';
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      el.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        el.dropzone.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      el.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        el.dropzone.classList.remove('dragover');
      });
    });
    el.dropzone.addEventListener('drop', async (e) => {
      const items = e.dataTransfer?.items;
      if (items && items.length > 0 && typeof items[0].webkitGetAsEntry === 'function') {
        const entries = Array.from(items)
          .map((it) => it.webkitGetAsEntry())
          .filter(Boolean);
        const hasDir = entries.some((en) => en.isDirectory);
        if (hasDir) {
          const matchedFiles = await collectSupportedFilesFromEntries(entries);
          if (matchedFiles.length > 0) {
            handleFiles(matchedFiles);
          } else {
            showStatus(t('zipEmpty')(entries[0].name), 'warning');
          }
          return;
        }
      }
      if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files);
    });

    el.clearAllBtn.addEventListener('click', clearAll);

    // Connections tabs & filters
    document.querySelectorAll('#connectionTabs .tab').forEach((btn) => {
      btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
    });

    el.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      state.visibleLimit = PAGE_SIZE;
      renderList();
    });
    el.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderList();
    });
    el.hideCheckedToggle.addEventListener('change', (e) => {
      state.hideChecked = e.target.checked;
      renderList();
    });

    el.resetProgressBtn.addEventListener('click', () => {
      state.checkedSet.clear();
      saveSet(STORAGE_KEY_CHECKED, state.checkedSet);
      updateProgressBar();
      renderList();
    });

    el.copyListBtn.addEventListener('click', copyList);
    el.exportTxtBtn.addEventListener('click', exportTxt);
    el.exportCsvBtn.addEventListener('click', exportCsv);
    el.loadMoreBtn.addEventListener('click', () => {
      state.visibleLimit += PAGE_SIZE;
      renderList();
    });

    // Likes filters
    el.likesSearchInput.addEventListener('input', (e) => {
      state.likesSearch = e.target.value;
      state.likesLimit = PAGE_SIZE;
      renderLikesList();
    });
    el.likesYearFilter.addEventListener('change', (e) => {
      state.likesYear = e.target.value;
      state.likesLimit = PAGE_SIZE;
      renderLikesList();
    });
    el.clearLikesFilterBtn.addEventListener('click', () => {
      state.likesSearch = '';
      state.likesYear = 'all';
      el.likesSearchInput.value = '';
      el.likesYearFilter.value = 'all';
      renderLikesList();
    });
    el.likesLoadMoreBtn.addEventListener('click', () => {
      state.likesLimit += PAGE_SIZE;
      renderLikesList();
    });

    // History snapshots
    el.saveSnapshotBtn.addEventListener('click', saveCurrentSnapshot);
    el.clearSnapshotsBtn.addEventListener('click', () => {
      state.snapshots = [];
      saveSnapshots();
      renderHistoryView();
    });
  }

  initTheme();
  bindEvents();
  applyLang(state.lang);
})();
