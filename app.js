(() => {
  'use strict';

  const STORAGE_KEY_CHECKED = 'ig_unfollow_checked_v1';
  const STORAGE_KEY_THEME = 'ig_unfollow_theme_v1';
  const STORAGE_KEY_LANG = 'ig_unfollow_lang_v1';
  const PAGE_SIZE = 100;

  const I18N = {
    tr: {
      navGuide: 'Nasıl indirilir?',
      eyebrow: 'Şifresiz • Tamamen tarayıcında çalışır',
      heroTitle: 'Seni geri takip etmeyenleri sessizce bul.',
      heroSub:
        "Instagram'dan indirdiğin ZIP, JSON veya HTML dosyasını aşağıya bırak. Verilerin hiçbir sunucuya gitmez; liste anında karşılaştırılır ve tek tıkla profillere gidebilirsin.",
      heroSubAlt:
        'Drop your Instagram export (ZIP, JSON or HTML) below. Everything stays in your browser — no login, no server.',
      guideTitle: 'Instagram verilerini nasıl indirirsin?',
      close: 'Kapat',
      guideStep1:
        "Instagram'da <strong>Ayarlar → Hesaplar Merkezi → Bilgilerin ve izinlerin → Bilgilerini indir</strong> yolunu aç.",
      guideStep2:
        '<strong>Bilgilerinin bir kısmı</strong> seçeneğinden yalnızca <strong>Bağlantılar → Takipçiler ve takip edilenler</strong> kutusunu işaretle.',
      guideStep3:
        'Tarih aralığını <strong>Tüm zamanlar</strong>, formatı <strong>JSON</strong> (veya HTML) seçip indir.',
      guideStep4:
        'Gelen <code>.zip</code> dosyasını açmadan aşağıya sürükle. İstersen içindeki <code>followers_1.json</code> ve <code>following.json</code> dosyalarını da bırakabilirsin.',
      dropTitle: 'Dosyalarını buraya sürükle',
      dropHint:
        '<code>.zip</code> arşivi veya <code>followers</code> / <code>following</code> (<code>.json</code>, <code>.html</code>) dosyaları desteklenir.',
      chooseFiles: 'Dosya Seç',
      tryDemo: 'Örnek veriyle bak',
      clear: 'Temizle',
      unclassifiedTitle: 'Bu dosyaların türünü adından anlayamadık, hangisi olduğunu seç:',
      statNotFollowingBack: 'Seni takip etmeyen',
      statFollowers: 'Takipçi',
      statFollowing: 'Takip edilen',
      statMutuals: 'Karşılıklı',
      statFans: 'Takip etmediklerin',
      progressTitle: 'Kontrol durumu',
      resetMarks: 'İşaretleri sıfırla',
      progressHint:
        '"Profile git" dediğinde Instagram sayfası yeni sekmede açılır ve kişi listede otomatik işaretlenir. Instagram kuralları gereği dışarıdan otomatik takipten çıkarma yapılmaz.',
      tabNotFollowingBack: 'Seni takip etmeyenler',
      tabFans: 'Takip etmediklerin',
      tabMutuals: 'Karşılıklı',
      tabFollowing: 'Takip ettiklerin',
      tabFollowers: 'Takipçilerin',
      searchPlaceholder: 'Kullanıcı adı ara...',
      sortUnchecked: 'İşaretlenmemişler üstte',
      sortAZ: 'A → Z',
      sortZA: 'Z → A',
      sortNewest: 'En yeni',
      sortOldest: 'En eski',
      hideChecked: 'İşaretlileri gizle',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      footerPrivacy: 'Tüm işlemler cihazında gerçekleşir, hiçbir veri kaydedilmez.',
      roleFollowers: 'Takipçi',
      roleFollowing: 'Takip edilen',
      btnFollowers: 'Takipçilerim',
      btnFollowing: 'Takip ettiklerim',
      openProfile: 'Profile git ↗',
      unfollowLink: 'Takipten çık ↗',
      peopleShown: (n) => `${n.toLocaleString('tr-TR')} kişi`,
      progressFmt: (done, total, pct) => `${done} / ${total} (%${pct})`,
      loadMoreFmt: (n) => `Daha fazla göster (${n} kaldı)`,
      emptySearch: (q) => `"${q}" ile eşleşen hesap bulunamadı.`,
      emptyAllChecked: 'Listedeki herkesi kontrol ettin.',
      emptyNoUnfollowers: 'Takip ettiğin herkes seni geri takip ediyor.',
      emptyDefault: 'Bu listede gösterilecek kimse yok.',
      needFollowing: 'Takipçilerin yüklendi. Karşılaştırma için "following.json" (veya HTML) dosyasını da bırak.',
      needFollowers: 'Takip ettiklerin yüklendi. Karşılaştırma için "followers_1.json" (veya HTML) dosyasını da bırak.',
      zipReading: (name) => `"${name}" arşivi okunuyor...`,
      zipUnavailable: 'ZIP okuyucu yüklenemedi. ZIP içindeki JSON/HTML dosyalarını çıkarıp bırakabilirsin.',
      zipEmpty: (name) => `"${name}" içinde takipçi/takip edilen dosyası bulunamadı.`,
      zipErr: (name) => `"${name}" okunamadı. Geçerli bir ZIP dosyası olduğundan emin ol.`,
      readErr: (name) => `"${name}" dosyası okunamadı.`,
      parseErr: (name) => `"${name}" ayrıştırılamadı.`,
      unsupportedErr: (name) => `Desteklenmeyen dosya: "${name}". Lütfen .zip, .json veya .html yükle.`,
      copyErr: 'Panoya kopyalanamadı. TXT olarak indirebilirsin.',
      usersCount: (n) => `${n} kişi`,
      dateLocale: 'tr-TR',
    },
    en: {
      navGuide: 'How to export?',
      eyebrow: 'No password • Runs locally in your browser',
      heroTitle: 'Quietly find who stopped following back.',
      heroSub:
        'Drop your Instagram data export (ZIP, JSON or HTML) below. Nothing is uploaded to any server — compare instantly and jump to profiles in one click.',
      heroSubAlt:
        "Instagram'dan indirdiğin ZIP, JSON veya HTML dosyasını bırak. Verilerin cihazından çıkmaz.",
      guideTitle: 'How to download your Instagram data',
      close: 'Close',
      guideStep1:
        'In Instagram, go to <strong>Settings → Accounts Center → Your information and permissions → Download your information</strong>.',
      guideStep2:
        'Choose <strong>Some of your information</strong> and select only <strong>Connections → Followers and following</strong>.',
      guideStep3:
        'Set Date range to <strong>All time</strong> and Format to <strong>JSON</strong> (or HTML), then create files.',
      guideStep4:
        'Drop the downloaded <code>.zip</code> directly below — no need to unzip. Or drop <code>followers_1.json</code> and <code>following.json</code>.',
      dropTitle: 'Drop your files here',
      dropHint:
        'Supports <code>.zip</code> archives or <code>followers</code> / <code>following</code> (<code>.json</code>, <code>.html</code>) files.',
      chooseFiles: 'Choose files',
      tryDemo: 'Try sample data',
      clear: 'Clear',
      unclassifiedTitle: "Couldn't tell the type from the filename — pick which list it belongs to:",
      statNotFollowingBack: 'Not following back',
      statFollowers: 'Followers',
      statFollowing: 'Following',
      statMutuals: 'Mutuals',
      statFans: "You don't follow",
      progressTitle: 'Review progress',
      resetMarks: 'Reset marks',
      progressHint:
        'Clicking "Unfollow" opens their Instagram profile in a new tab and marks them as reviewed. Instagram does not allow external sites to unfollow automatically.',
      tabNotFollowingBack: 'Not following back',
      tabFans: "You don't follow",
      tabMutuals: 'Mutuals',
      tabFollowing: 'Following',
      tabFollowers: 'Followers',
      searchPlaceholder: 'Search username...',
      sortUnchecked: 'Unchecked first',
      sortAZ: 'A → Z',
      sortZA: 'Z → A',
      sortNewest: 'Newest first',
      sortOldest: 'Oldest first',
      hideChecked: 'Hide reviewed',
      copy: 'Copy',
      copied: 'Copied',
      footerPrivacy: 'Everything runs on your device. No data is stored or sent anywhere.',
      roleFollowers: 'Followers',
      roleFollowing: 'Following',
      btnFollowers: 'Followers',
      btnFollowing: 'Following',
      openProfile: 'Open profile ↗',
      unfollowLink: 'Unfollow ↗',
      peopleShown: (n) => `${n.toLocaleString('en-US')} accounts`,
      progressFmt: (done, total, pct) => `${done} / ${total} (${pct}%)`,
      loadMoreFmt: (n) => `Show more (${n} left)`,
      emptySearch: (q) => `No accounts matching "${q}".`,
      emptyAllChecked: "You've reviewed everyone on this list.",
      emptyNoUnfollowers: 'Everyone you follow follows you back.',
      emptyDefault: 'No accounts to show here.',
      needFollowing: 'Followers loaded. Now drop your "following.json" (or HTML) file to compare.',
      needFollowers: 'Following loaded. Now drop your "followers_1.json" (or HTML) file to compare.',
      zipReading: (name) => `Reading "${name}"...`,
      zipUnavailable: 'ZIP reader unavailable. Unzip and drop the JSON/HTML files directly.',
      zipEmpty: (name) => `No followers/following files found inside "${name}".`,
      zipErr: (name) => `Could not read "${name}". Make sure it is a valid ZIP archive.`,
      readErr: (name) => `Could not read "${name}".`,
      parseErr: (name) => `Could not parse "${name}".`,
      unsupportedErr: (name) => `Unsupported file: "${name}". Please drop .zip, .json or .html.`,
      copyErr: 'Could not copy to clipboard. Try downloading TXT instead.',
      usersCount: (n) => `${n} accounts`,
      dateLocale: 'en-US',
    },
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEY_LANG) || 'tr',
    followersMap: new Map(),
    followingMap: new Map(),
    loadedFiles: [],
    unclassifiedFiles: [],
    activeTab: 'notFollowingBack',
    searchQuery: '',
    sortBy: 'unchecked-first',
    hideChecked: false,
    visibleLimit: PAGE_SIZE,
    checkedSet: loadCheckedSet(),
    lists: {
      notFollowingBack: [],
      fans: [],
      mutuals: [],
      following: [],
      followers: [],
    },
  };

  const el = {
    dropzone: document.getElementById('dropzone'),
    fileInput: document.getElementById('fileInput'),
    selectFilesBtn: document.getElementById('selectFilesBtn'),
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

    statNotFollowingBack: document.getElementById('statNotFollowingBack'),
    statFollowers: document.getElementById('statFollowers'),
    statFollowing: document.getElementById('statFollowing'),
    statMutuals: document.getElementById('statMutuals'),
    statFans: document.getElementById('statFans'),

    tabCountNotFollowingBack: document.getElementById('tabCountNotFollowingBack'),
    tabCountFans: document.getElementById('tabCountFans'),
    tabCountMutuals: document.getElementById('tabCountMutuals'),
    tabCountFollowing: document.getElementById('tabCountFollowing'),
    tabCountFollowers: document.getElementById('tabCountFollowers'),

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
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.tr[key] || key;
  }

  // --- Language ---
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

    renderLoadedFiles();
    renderUnclassified();
    if (!el.dashboard.classList.contains('hidden')) {
      updateProgressBar();
      renderList();
    }
  }

  // --- Theme ---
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

  // --- Checked Persistence ---
  function loadCheckedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_CHECKED);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveCheckedSet() {
    try {
      localStorage.setItem(STORAGE_KEY_CHECKED, JSON.stringify([...state.checkedSet]));
    } catch {
      // ignore
    }
  }

  // --- Parsing Helpers ---
  function extractUsernameFromHref(href) {
    if (!href || typeof href !== 'string') return '';
    try {
      const url = new URL(href);
      if (!url.hostname.includes('instagram.com')) return '';
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length === 0) return '';
      if (parts[0] === '_u' && parts[1]) {
        return normalizeUsername(parts[1]);
      }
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

  function parseInstagramJson(text) {
    const data = JSON.parse(text);
    let detectedRole = null;
    let entries = [];

    if (Array.isArray(data)) {
      entries = data;
    } else if (data && typeof data === 'object') {
      if (Array.isArray(data.relationships_following)) {
        detectedRole = 'following';
        entries = data.relationships_following;
      } else if (Array.isArray(data.relationships_followers)) {
        detectedRole = 'followers';
        entries = data.relationships_followers;
      } else {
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
      const sld = Array.isArray(item.string_list_data) && item.string_list_data.length > 0
        ? item.string_list_data[0]
        : null;

      let username = '';
      if (sld && sld.value) username = normalizeUsername(sld.value);
      if (!username && item.title) username = normalizeUsername(item.title);
      if (!username && sld && sld.href) username = extractUsernameFromHref(sld.href);
      if (!username && item.username) username = normalizeUsername(item.username);
      if (!username) continue;

      const timestamp = sld && typeof sld.timestamp === 'number' ? sld.timestamp : null;
      users.push({
        username,
        href: `https://www.instagram.com/${username}/`,
        timestamp,
      });
    }

    return { users, detectedRole };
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
    const irrelevantKeywords = [
      'pending_follow',
      'recent_follow_requests',
      'recently_unfollowed',
      'removed_suggestions',
      'blocked',
      'restricted',
      'close_friends',
      'hide_story',
      'follow_requests_you',
      'hashtags',
    ];
    if (irrelevantKeywords.some((kw) => base.includes(kw))) {
      return 'ignore';
    }

    if (/^following(_\d+)?\.(json|html?)$/.test(base) || (base.includes('following') && !base.includes('follower'))) {
      return 'following';
    }
    if (/^followers(_\d+)?\.(json|html?)$/.test(base) || base.includes('follower')) {
      return 'followers';
    }
    return null;
  }

  // --- File Ingestion ---
  async function handleFiles(fileList) {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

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
            if (roleByName === 'ignore' || !roleByName) continue;

            const content = await entry.async('string');
            const shortName = entry.name.split('/').pop();
            ingestTextContent(shortName, content, roleByName);
            foundInZip++;
            processedAny = true;
          }

          if (foundInZip === 0) {
            showStatus(t('zipEmpty')(file.name), 'warning');
          }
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
      parsed = isJson ? parseInstagramJson(content) : parseInstagramHtml(content);
    } catch (err) {
      console.error('Parse error:', fileName, err);
      showStatus(t('parseErr')(fileName), 'error');
      return;
    }

    if (!parsed.users || parsed.users.length === 0) return;

    const role = roleByName || parsed.detectedRole;
    if (role === 'followers' || role === 'following') {
      addUsersToRole(fileName, parsed.users, role);
    } else {
      state.unclassifiedFiles.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: fileName,
        users: parsed.users,
      });
    }
  }

  function addUsersToRole(fileName, users, role) {
    const targetMap = role === 'followers' ? state.followersMap : state.followingMap;
    for (const u of users) {
      const existing = targetMap.get(u.username);
      if (!existing || (!existing.timestamp && u.timestamp)) {
        targetMap.set(u.username, u);
      }
    }
    state.loadedFiles.push({ name: fileName, role, count: users.length });
  }

  // --- Compute & Render ---
  function recomputeAndRender() {
    renderLoadedFiles();
    renderUnclassified();

    const hasFollowers = state.followersMap.size > 0;
    const hasFollowing = state.followingMap.size > 0;

    if (!hasFollowers && !hasFollowing) {
      el.dashboard.classList.add('hidden');
      return;
    }

    if (hasFollowers && !hasFollowing) {
      showStatus(t('needFollowing'), 'warning');
    } else if (!hasFollowers && hasFollowing) {
      showStatus(t('needFollowers'), 'warning');
    } else {
      hideStatus();
    }

    const followers = Array.from(state.followersMap.values());
    const following = Array.from(state.followingMap.values());

    const notFollowingBack = following.filter((u) => !state.followersMap.has(u.username));
    const mutuals = following.filter((u) => state.followersMap.has(u.username));
    const fans = followers.filter((u) => !state.followingMap.has(u.username));

    state.lists = { notFollowingBack, fans, mutuals, following, followers };

    const loc = t('dateLocale');
    el.statNotFollowingBack.textContent = notFollowingBack.length.toLocaleString(loc);
    el.statFollowers.textContent = followers.length.toLocaleString(loc);
    el.statFollowing.textContent = following.length.toLocaleString(loc);
    el.statMutuals.textContent = mutuals.length.toLocaleString(loc);
    el.statFans.textContent = fans.length.toLocaleString(loc);

    el.tabCountNotFollowingBack.textContent = notFollowingBack.length;
    el.tabCountFans.textContent = fans.length;
    el.tabCountMutuals.textContent = mutuals.length;
    el.tabCountFollowing.textContent = following.length;
    el.tabCountFollowers.textContent = followers.length;

    el.dashboard.classList.remove('hidden');
    state.visibleLimit = PAGE_SIZE;
    updateProgressBar();
    renderList();
  }

  function renderLoadedFiles() {
    if (state.loadedFiles.length === 0) {
      el.loadedFilesBar.classList.add('hidden');
      return;
    }
    el.loadedFilesBar.classList.remove('hidden');
    el.fileBadges.innerHTML = '';
    for (const f of state.loadedFiles) {
      const span = document.createElement('span');
      span.className = `file-pill ${f.role}`;
      const label = f.role === 'followers' ? t('roleFollowers') : t('roleFollowing');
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
        case 'az':
          return a.username.localeCompare(b.username);
        case 'za':
          return b.username.localeCompare(a.username);
        case 'newest':
          return (b.timestamp || 0) - (a.timestamp || 0);
        case 'oldest':
          return (a.timestamp || Number.MAX_SAFE_INTEGER) - (b.timestamp || Number.MAX_SAFE_INTEGER);
        default:
          return 0;
      }
    });

    return filtered;
  }

  function formatDate(ts) {
    if (!ts) return '';
    try {
      const d = new Date(ts * 1000);
      return d.toLocaleDateString(t('dateLocale'), { year: 'numeric', month: 'short', day: 'numeric' });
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

    for (const user of slice) {
      const isChecked = state.checkedSet.has(user.username);

      const li = document.createElement('li');
      li.className = `user-row${isChecked ? ' is-checked' : ''}`;

      const left = document.createElement('div');
      left.className = 'user-left';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'user-check';
      checkbox.checked = isChecked;
      checkbox.addEventListener('change', () => {
        toggleChecked(user.username, checkbox.checked, li);
      });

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

      li.append(left, link);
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
    saveCheckedSet();
    updateProgressBar();
    if (state.hideChecked && checked) renderList();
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
    const header = 'username,profile_url,date,reviewed';
    const rows = items.map((u) => {
      const dateStr = u.timestamp ? new Date(u.timestamp * 1000).toISOString().slice(0, 10) : '';
      const checkedStr = state.checkedSet.has(u.username) ? 'yes' : 'no';
      return `${u.username},${u.href},${dateStr},${checkedStr}`;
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

  // --- Demo Data ---
  function loadDemoData() {
    clearAll();
    const now = Math.floor(Date.now() / 1000);
    const demoFollowers = [
      { username: 'ahmet.yilmaz', href: 'https://www.instagram.com/ahmet.yilmaz/', timestamp: now - 86400 * 120 },
      { username: 'zeynep_kaya', href: 'https://www.instagram.com/zeynep_kaya/', timestamp: now - 86400 * 90 },
      { username: 'mert.demir', href: 'https://www.instagram.com/mert.demir/', timestamp: now - 86400 * 60 },
      { username: 'elif_sahin', href: 'https://www.instagram.com/elif_sahin/', timestamp: now - 86400 * 15 },
      { username: 'studio.ceramics', href: 'https://www.instagram.com/studio.ceramics/', timestamp: now - 86400 * 5 },
    ];
    const demoFollowing = [
      { username: 'ahmet.yilmaz', href: 'https://www.instagram.com/ahmet.yilmaz/', timestamp: now - 86400 * 130 },
      { username: 'zeynep_kaya', href: 'https://www.instagram.com/zeynep_kaya/', timestamp: now - 86400 * 95 },
      { username: 'mert.demir', href: 'https://www.instagram.com/mert.demir/', timestamp: now - 86400 * 61 },
      { username: 'eski_arkadas', href: 'https://www.instagram.com/eski_arkadas/', timestamp: now - 86400 * 45 },
      { username: 'minimal.journal', href: 'https://www.instagram.com/minimal.journal/', timestamp: now - 86400 * 200 },
      { username: 'kahve.dunyasi', href: 'https://www.instagram.com/kahve.dunyasi/', timestamp: now - 86400 * 10 },
      { username: 'geri_takip_yok', href: 'https://www.instagram.com/geri_takip_yok/', timestamp: now - 86400 * 2 },
    ];

    addUsersToRole('demo_followers_1.json', demoFollowers, 'followers');
    addUsersToRole('demo_following.json', demoFollowing, 'following');
    recomputeAndRender();
  }

  function clearAll() {
    state.followersMap.clear();
    state.followingMap.clear();
    state.loadedFiles = [];
    state.unclassifiedFiles = [];
    state.searchQuery = '';
    el.searchInput.value = '';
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

  function setActiveTab(tabName) {
    state.activeTab = tabName;
    state.visibleLimit = PAGE_SIZE;
    document.querySelectorAll('.tab').forEach((btn) => {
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

    el.selectFilesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      el.fileInput.click();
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
    el.dropzone.addEventListener('drop', (e) => {
      if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files);
    });

    el.clearAllBtn.addEventListener('click', clearAll);

    document.querySelectorAll('.tab').forEach((btn) => {
      btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
    });
    document.querySelectorAll('.summary-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        if (tile.dataset.tab) setActiveTab(tile.dataset.tab);
      });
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
      saveCheckedSet();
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
  }

  initTheme();
  bindEvents();
  applyLang(state.lang);
})();
