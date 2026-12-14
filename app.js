(() => {
  'use strict';

  const STORAGE_KEY_CHECKED = 'ig_unfollow_checked_v1';
  const STORAGE_KEY_THEME = 'ig_unfollow_theme_v1';
  const PAGE_SIZE = 100;

  // App state
  const state = {
    followersMap: new Map(), // username -> { username, href, timestamp }
    followingMap: new Map(), // username -> { username, href, timestamp }
    loadedFiles: [],         // { name, role: 'followers' | 'following', count }
    unclassifiedFiles: [],   // { id, name, users: Array }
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

  // DOM elements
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
    themeIcon: document.getElementById('themeIcon'),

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

  // --- Theme ---
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    el.themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem(STORAGE_KEY_THEME, theme);
  }

  // --- Checked state persistence ---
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
      // Ignore storage quota errors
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
      // Handle https://www.instagram.com/_u/username
      if (parts[0] === '_u' && parts[1]) {
        return normalizeUsername(parts[1]);
      }
      // Ignore non-user paths
      const ignored = new Set(['p', 'reel', 'reels', 'stories', 'explore', 'accounts', 'direct', 'legal', 'about']);
      if (ignored.has(parts[0].toLowerCase())) return '';
      return normalizeUsername(parts[0]);
    } catch {
      return '';
    }
  }

  function normalizeUsername(raw) {
    if (!raw || typeof raw !== 'string') return '';
    let u = raw.trim().replace(/^@+/, '').replace(/\/+$/, '');
    // Basic sanity check: Instagram usernames contain letters, numbers, periods, underscores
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
        // Fallback: take the first array property in the object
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
      if (sld && sld.value) {
        username = normalizeUsername(sld.value);
      }
      if (!username && item.title) {
        username = normalizeUsername(item.title);
      }
      if (!username && sld && sld.href) {
        username = extractUsernameFromHref(sld.href);
      }
      if (!username && item.username) {
        username = normalizeUsername(item.username);
      }

      if (!username) continue;

      const timestamp = sld && typeof sld.timestamp === 'number' ? sld.timestamp : null;
      const href = `https://www.instagram.com/${username}/`;
      users.push({ username, href, timestamp });
    }

    return { users, detectedRole };
  }

  function parseInstagramHtml(text) {
    const doc = new DOMParser().parseFromString(text, 'text/html');
    const links = doc.querySelectorAll('a[href*="instagram.com"]');
    const seen = new Set();
    const users = [];

    // Try to detect role from document title or h1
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
      if (!username) {
        username = normalizeUsername(a.textContent || '');
      }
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
    // Ignore unrelated files inside Instagram ZIPs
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

    // Match following.json / following_1.json / following.html
    if (/^following(_\d+)?\.(json|html?)$/.test(base) || (base.includes('following') && !base.includes('follower'))) {
      return 'following';
    }

    // Match followers_1.json / followers.json / followers_1.html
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
          showStatus('ZIP okuyucu yüklenemedi. İnternet bağlantını kontrol et veya ZIP içindeki JSON/HTML dosyalarını çıkarıp sürükle.', 'error');
          continue;
        }
        showStatus(`"${file.name}" arşivi okunuyor...`, 'info');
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
            showStatus(
              `"${file.name}" içinde takipçi/takip edilen dosyası bulunamadı. Instagram'dan indirirken "Takipçiler ve takip edilenler" bölümünü seçtiğinden emin ol.`,
              'warning'
            );
          }
        } catch (err) {
          console.error(err);
          showStatus(`"${file.name}" okunurken hata oluştu. Geçerli bir ZIP dosyası olduğundan emin ol.`, 'error');
        }
      } else if (lowerName.endsWith('.json') || lowerName.endsWith('.html') || lowerName.endsWith('.htm')) {
        try {
          const content = await file.text();
          const roleByName = classifyFileName(file.name);
          ingestTextContent(file.name, content, roleByName === 'ignore' ? null : roleByName);
          processedAny = true;
        } catch (err) {
          console.error(err);
          showStatus(`"${file.name}" dosyası okunamadı.`, 'error');
        }
      } else {
        showStatus(`Desteklenmeyen dosya türü: "${file.name}". Lütfen .zip, .json veya .html yükle.`, 'warning');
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
      showStatus(`"${fileName}" ayrıştırılamadı (geçersiz ${isJson ? 'JSON' : 'HTML'} formatı).`, 'error');
      return;
    }

    if (!parsed.users || parsed.users.length === 0) {
      return;
    }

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

  // --- Compute Comparisons ---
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
      showStatus('Takipçilerin yüklendi! Şimdi karşılaştırma için "following.json" (veya following.html) dosyasını da sürükle.', 'warning');
    } else if (!hasFollowers && hasFollowing) {
      showStatus('Takip ettiklerin yüklendi! Şimdi karşılaştırma için "followers_1.json" (veya followers_1.html) dosyasını da sürükle.', 'warning');
    } else {
      hideStatus();
    }

    const followers = Array.from(state.followersMap.values());
    const following = Array.from(state.followingMap.values());

    const notFollowingBack = following.filter((u) => !state.followersMap.has(u.username));
    const mutuals = following.filter((u) => state.followersMap.has(u.username));
    const fans = followers.filter((u) => !state.followingMap.has(u.username));

    state.lists = {
      notFollowingBack,
      fans,
      mutuals,
      following,
      followers,
    };

    // Update stats
    el.statNotFollowingBack.textContent = notFollowingBack.length.toLocaleString('tr-TR');
    el.statFollowers.textContent = followers.length.toLocaleString('tr-TR');
    el.statFollowing.textContent = following.length.toLocaleString('tr-TR');
    el.statMutuals.textContent = mutuals.length.toLocaleString('tr-TR');
    el.statFans.textContent = fans.length.toLocaleString('tr-TR');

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
      span.className = `file-badge ${f.role}`;
      const label = f.role === 'followers' ? 'Takipçi' : 'Takip Edilen';
      span.textContent = `${label}: ${f.name} (${f.count})`;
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
      info.textContent = `${item.name} (${item.users.length} kişi)`;

      const actions = document.createElement('div');
      actions.className = 'unclassified-actions';

      const btnFollowers = document.createElement('button');
      btnFollowers.className = 'btn btn-secondary btn-sm';
      btnFollowers.type = 'button';
      btnFollowers.textContent = 'Takipçilerim';
      btnFollowers.addEventListener('click', () => assignUnclassified(item.id, 'followers'));

      const btnFollowing = document.createElement('button');
      btnFollowing.className = 'btn btn-primary btn-sm';
      btnFollowing.type = 'button';
      btnFollowing.textContent = 'Takip Ettiklerim';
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
    el.progressText.textContent = `${checkedCount} / ${list.length} kişi kontrol edildi (%${pct})`;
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
      return d.toLocaleDateString('tr-TR', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return '';
    }
  }

  function renderList() {
    const items = getFilteredSortedList();
    el.visibleCountText.textContent = `${items.length.toLocaleString('tr-TR')} kişi gösteriliyor`;
    el.userList.innerHTML = '';

    if (items.length === 0) {
      el.emptyState.classList.remove('hidden');
      el.loadMoreWrap.classList.add('hidden');
      if (state.searchQuery) {
        el.emptyStateText.textContent = `"${state.searchQuery}" ile eşleşen kullanıcı bulunamadı.`;
      } else if (state.activeTab === 'notFollowingBack' && state.followersMap.size > 0 && state.followingMap.size > 0) {
        el.emptyStateText.textContent = state.hideChecked
          ? 'Tüm kişileri kontrol ettin! Harika iş.'
          : 'Harika! Takip ettiğin herkes seni geri takip ediyor.';
      } else {
        el.emptyStateText.textContent = 'Bu listede gösterilecek kimse yok.';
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
      checkbox.title = 'Kontrol edildi olarak işaretle';
      checkbox.addEventListener('change', () => {
        toggleChecked(user.username, checkbox.checked, li);
      });

      const avatar = document.createElement('div');
      avatar.className = 'avatar';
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
        dateEl.textContent = `Tarih: ${formatDate(user.timestamp)}`;
        meta.appendChild(dateEl);
      }

      left.append(checkbox, avatar, meta);

      const actions = document.createElement('div');
      actions.className = 'user-actions';

      const link = document.createElement('a');
      link.className = 'profile-btn';
      link.href = user.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = state.activeTab === 'notFollowingBack' ? 'Takipten Çık ↗' : 'Profile Git ↗';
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
      const remaining = items.length - state.visibleLimit;
      el.loadMoreBtn.textContent = `Daha Fazla Göster (${remaining} kişi kaldı)`;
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
    if (state.hideChecked && checked) {
      renderList();
    }
  }

  // --- Export Helpers ---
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
    const header = 'username,profile_url,date,checked';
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
      const orig = el.copyListBtn.textContent;
      el.copyListBtn.textContent = '✅ Kopyalandı!';
      setTimeout(() => {
        el.copyListBtn.textContent = orig;
      }, 1800);
    } catch {
      showStatus('Panoya kopyalanamadı. TXT olarak indirebilirsin.', 'warning');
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
      { username: 'gizli_hayran99', href: 'https://www.instagram.com/gizli_hayran99/', timestamp: now - 86400 * 5 },
    ];
    const demoFollowing = [
      { username: 'ahmet.yilmaz', href: 'https://www.instagram.com/ahmet.yilmaz/', timestamp: now - 86400 * 130 },
      { username: 'zeynep_kaya', href: 'https://www.instagram.com/zeynep_kaya/', timestamp: now - 86400 * 95 },
      { username: 'mert.demir', href: 'https://www.instagram.com/mert.demir/', timestamp: now - 86400 * 61 },
      { username: 'unlu_fenomen', href: 'https://www.instagram.com/unlu_fenomen/', timestamp: now - 86400 * 200 },
      { username: 'eski_arkadas', href: 'https://www.instagram.com/eski_arkadas/', timestamp: now - 86400 * 45 },
      { username: 'marka_hesabi', href: 'https://www.instagram.com/marka_hesabi/', timestamp: now - 86400 * 10 },
      { username: 'geri_takip_etmeyen', href: 'https://www.instagram.com/geri_takip_etmeyen/', timestamp: now - 86400 * 2 },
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

  // --- Status Banner ---
  function showStatus(msg, type = 'info') {
    el.statusBanner.textContent = msg;
    el.statusBanner.className = `status-banner ${type}`;
  }

  function hideStatus() {
    el.statusBanner.classList.add('hidden');
  }

  // --- Tabs ---
  function setActiveTab(tabName) {
    state.activeTab = tabName;
    state.visibleLimit = PAGE_SIZE;
    document.querySelectorAll('.tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    renderList();
  }

  // --- Event Listeners ---
  function bindEvents() {
    // Theme toggle
    el.themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Guide toggle
    el.guideToggleBtn.addEventListener('click', () => {
      el.guideSection.classList.toggle('hidden');
    });
    el.closeGuideBtn.addEventListener('click', () => {
      el.guideSection.classList.add('hidden');
    });

    // Dropzone click & drag-drop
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
      if (e.dataTransfer?.files?.length) {
        handleFiles(e.dataTransfer.files);
      }
    });

    el.clearAllBtn.addEventListener('click', clearAll);

    // Tabs & Stat cards
    document.querySelectorAll('.tab').forEach((btn) => {
      btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
    });
    document.querySelectorAll('.stat-card').forEach((card) => {
      card.addEventListener('click', () => {
        if (card.dataset.tab) setActiveTab(card.dataset.tab);
      });
    });

    // Search, sort, filter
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

    // Progress reset
    el.resetProgressBtn.addEventListener('click', () => {
      state.checkedSet.clear();
      saveCheckedSet();
      updateProgressBar();
      renderList();
    });

    // Export
    el.copyListBtn.addEventListener('click', copyList);
    el.exportTxtBtn.addEventListener('click', exportTxt);
    el.exportCsvBtn.addEventListener('click', exportCsv);

    // Load more
    el.loadMoreBtn.addEventListener('click', () => {
      state.visibleLimit += PAGE_SIZE;
      renderList();
    });
  }

  initTheme();
  bindEvents();
})();
