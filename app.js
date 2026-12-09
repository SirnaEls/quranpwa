(() => {
  'use strict';

  const RECITERS = [
    { id: 'alafasy',  name: 'Mishary Alafasy',           base: 'https://server8.mp3quran.net/afs',    photo: 'assets/reciters/alafasy.jpg' },
    { id: 'sudais',   name: 'Abdur-Rahmaan As-Sudais',   base: 'https://server11.mp3quran.net/sds',   photo: 'assets/reciters/sudais.jpg' },
    { id: 'husary',   name: 'Mahmoud Khalil Al-Husary',  base: 'https://server13.mp3quran.net/husr',  photo: 'assets/reciters/husary.jpg' },
    { id: 'minshawi', name: 'Mohamed Siddiq al-Minshawi',base: 'https://server10.mp3quran.net/minsh', photo: 'assets/reciters/minshawi.jpg' },
    { id: 'maher',    name: 'Maher Al Muaiqly',          base: 'https://server12.mp3quran.net/maher', photo: 'assets/reciters/maher.jpg' },
    { id: 'basit',    name: 'Abdul Basit (Murattal)',    base: 'https://server7.mp3quran.net/basit',  photo: 'assets/reciters/basit.jpg' },
    { id: 'ajamy',    name: 'Ahmed Al Ajamy',            base: 'https://server10.mp3quran.net/ajm',   photo: 'assets/reciters/ajamy.jpg' },
    { id: 'yasser',   name: 'Yasser Al-Dossari',         base: 'https://server11.mp3quran.net/yasser',photo: 'assets/reciters/yasser.jpg' },
  ];
  const DEFAULT_RECITER = RECITERS[0].id;

  const SURAH_API = 'https://api.alquran.cloud/v1/surah';
  const STORE_KEY = 'quranpwa:state:v1';
  const CACHE_SURAHS = 'quranpwa:surahs:v1';
  const FAVORITES_KEY = 'quranpwa:favorites:v1';
  const LAST_BY_RECITER_KEY = 'quranpwa:last-by-reciter:v1';

  const $ = (id) => document.getElementById(id);
  const audio = $('audio');
  const statusEl = $('status');
  const searchInput = $('search');
  const player = $('player');
  const playerNumber = $('player-number');
  const playerName = $('player-name');
  const playerNameAr = $('player-name-ar');
  const progress = $('progress');
  const progressFill = $('progress-fill');
  const progressThumb = $('progress-thumb');
  const timeCurrent = $('time-current');
  const timeTotal = $('time-total');
  const btnPlay = $('btn-play');
  const btnPrev = $('btn-prev');
  const btnNext = $('btn-next');
  const btnBack = $('btn-back');
  const btnForward = $('btn-forward');
  const btnClose = $('btn-close');
  const btnRepeat = $('btn-repeat');
  const repeatBadge = $('repeat-badge');

  const homeResume = $('home-resume');
  const pupitreReciterPhoto = $('pupitre-reciter-photo');
  const pupitreReciterName = $('pupitre-reciter-name');
  const pupitreSurahName = $('pupitre-surah-name');
  const pupitreSurahNameAr = $('pupitre-surah-name-ar');
  const pupitreSurahMeta = $('pupitre-surah-meta');
  const pupitreScrubberFill = $('pupitre-scrubber-fill');
  const pupitreTimeSignet = $('pupitre-time-signet');
  const pupitrePlay = $('pupitre-play');
  const pupitreSeekBack = $('pupitre-seek-back');
  const homeSearchEntry = $('home-search-entry');
  const reciterIndex = $('reciter-index');
  const homeRecitersCount = $('home-reciters-count');
  const btnReciterBack = $('btn-reciter-back');
  const reciterBannerPhoto = $('reciter-banner-photo');
  const reciterBannerName = $('reciter-banner-name');
  const reciterBannerCount = $('reciter-banner-count');
  const btnShuffle = $('btn-shuffle');
  const btnShareReciter = $('btn-share-reciter');
  const surahList = $('surah-list');
  const searchResults = $('search-results');
  const searchEmpty = $('search-empty');
  const favorisList = $('favoris-list');
  const favorisEmpty = $('favoris-empty');
  const bottomNav = $('bottom-nav');
  const playerExpandToggle = $('player-expand-toggle');

  const REPEAT_CYCLE = [null, 'inf', 2, 3, 5, 7, 10];

  const state = {
    surahs: [],
    current: null,
    reciter: DEFAULT_RECITER,
    screen: 'home',
    favorites: new Set(),
    lastByReciter: {}, // reciter id -> last played surah number, for the home index sub-lines
    loading: false,
    repeatMode: null,   // null | 'inf' | number
    playCount: 0,       // how many times current surah has finished
  };

  function getReciter(id) {
    return RECITERS.find(r => r.id === id) || RECITERS[0];
  }

  // ---------- persistence ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s.reciter) state.reciter = s.reciter;
        if (s.repeatMode === 'inf' || typeof s.repeatMode === 'number' || s.repeatMode === null) {
          state.repeatMode = s.repeatMode ?? null;
        }
        return s;
      }
    } catch {}
    return null;
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        reciter: state.reciter,
        currentNumber: state.current?.number ?? null,
        currentTime: audio.currentTime || 0,
        repeatMode: state.repeatMode,
      }));
    } catch {}
  }

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch {}
    return new Set();
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([...state.favorites]));
    } catch {}
  }

  function loadLastByReciter() {
    try {
      const raw = localStorage.getItem(LAST_BY_RECITER_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return {};
  }

  function saveLastByReciter() {
    try {
      localStorage.setItem(LAST_BY_RECITER_KEY, JSON.stringify(state.lastByReciter));
    } catch {}
  }

  // ---------- API ----------
  async function fetchSurahs() {
    const cached = localStorage.getItem(CACHE_SURAHS);
    if (cached) {
      try {
        const list = JSON.parse(cached);
        if (Array.isArray(list) && list.length === 114) return list;
      } catch {}
    }
    const res = await fetch(SURAH_API);
    if (!res.ok) throw new Error('Erreur réseau');
    const data = await res.json();
    const surahs = data.data.map(s => ({
      number: s.number,
      name: s.englishName,
      nameAr: s.name,
      translation: s.englishNameTranslation,
      type: s.revelationType,
      ayahs: s.numberOfAyahs,
    }));
    localStorage.setItem(CACHE_SURAHS, JSON.stringify(surahs));
    return surahs;
  }

  // ---------- render ----------
  function setStatus(msg, isError = false) {
    if (!msg) {
      statusEl.hidden = true;
      return;
    }
    statusEl.hidden = false;
    statusEl.textContent = msg;
    statusEl.classList.toggle('error', !!isError);
  }

  function reciterSubtitle(r) {
    if (r.id === state.reciter && state.current) {
      return `${state.current.name} · en cours`;
    }
    const lastNumber = state.lastByReciter[r.id];
    if (lastNumber) {
      const s = state.surahs.find(x => x.number === lastNumber);
      if (s) return `Dernière : ${s.name}`;
    }
    return `${state.surahs.length || 114} sourates`;
  }

  function renderReciterIndex() {
    homeRecitersCount.textContent = RECITERS.length;
    reciterIndex.innerHTML = RECITERS.map(r => `
      <li>
        <button class="reciter-index-row" data-reciter="${r.id}" aria-label="${r.name}">
          <img class="reciter-index-photo" src="${r.photo}" alt="" loading="lazy" />
          <span class="reciter-index-meta">
            <span class="reciter-index-name">${r.name}</span>
            <span class="reciter-index-sub">${reciterSubtitle(r)}</span>
          </span>
          <svg class="reciter-index-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 L16 12 L9 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </li>
    `).join('');
  }

  // The pupitre only appears once there is something to resume: a surah
  // that was actually played this session or restored from saved state.
  function hasResume() {
    return !!state.current;
  }

  function renderPupitre() {
    if (!hasResume()) {
      homeResume.hidden = true;
      return;
    }
    homeResume.hidden = false;
    const r = getReciter(state.reciter);
    pupitreReciterPhoto.src = r.photo;
    pupitreReciterPhoto.alt = r.name;
    pupitreReciterName.textContent = r.name;
    pupitreSurahName.textContent = state.current.name;
    pupitreSurahNameAr.textContent = state.current.nameAr;
    pupitreSurahMeta.textContent = `Sourate ${state.current.number} · ${state.current.ayahs} versets`;
    pupitrePlay.dataset.state = btnPlay.dataset.state;
    updatePupitreProgress();
  }

  function updatePupitreProgress() {
    if (homeResume.hidden) return;
    const d = audio.duration;
    const c = audio.currentTime;
    if (isFinite(d) && d > 0) {
      const pct = (c / d) * 100;
      pupitreScrubberFill.style.width = pct + '%';
      // Keep the signet clear of the card's edges even at the very
      // start/end of a surah, instead of letting it clip or overflow.
      pupitreTimeSignet.style.left = Math.min(Math.max(pct, 6), 94) + '%';
    }
    pupitreTimeSignet.textContent = fmtTime(c);
  }

  function renderHome() {
    renderPupitre();
    renderReciterIndex();
  }

  function renderTrackList(container, items, opts = {}) {
    if (!items.length) {
      container.innerHTML = '';
      if (opts.emptyEl) opts.emptyEl.hidden = false;
      return;
    }
    if (opts.emptyEl) opts.emptyEl.hidden = true;
    else setStatus(null);
    const thumb = getReciter(state.reciter).photo;
    container.innerHTML = items.map(s => `
      <li class="surah-item${state.current?.number === s.number ? ' active' : ''}" data-num="${s.number}" role="button" tabindex="0" aria-label="Sourate ${s.number} : ${s.name}, ${s.translation}, ${s.ayahs} versets">
        <div class="surah-num" aria-hidden="true"><span>${s.number}</span></div>
        <img class="track-thumb" src="${thumb}" alt="" loading="lazy" />
        <div class="surah-meta">
          <p class="surah-name">${s.name}</p>
          <div class="surah-info">${s.translation} · ${s.ayahs} versets · ${s.type === 'Meccan' ? 'Mecquoise' : 'Médinoise'}</div>
        </div>
        <div class="surah-name-ar" lang="ar" dir="rtl">${s.nameAr}</div>
        <button class="fav-btn${state.favorites.has(s.number) ? ' active' : ''}" data-fav="${s.number}" aria-label="Favori">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20 C12 20 4 15 4 9.5 A4.5 4.5 0 0 1 12 6.5 A4.5 4.5 0 0 1 20 9.5 C20 15 12 20 12 20 Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        </button>
      </li>
    `).join('');
  }

  function activeListContainer() {
    if (state.screen === 'reciter') return surahList;
    if (state.screen === 'search') return searchResults;
    if (state.screen === 'favoris') return favorisList;
    return null;
  }

  function reRenderActiveList() {
    if (state.screen === 'reciter') {
      renderTrackList(surahList, state.surahs);
    } else if (state.screen === 'search') {
      applySearch();
    } else if (state.screen === 'favoris') {
      renderFavorites();
    }
  }

  function applySearch() {
    const q = searchInput.value.trim().toLowerCase();
    const items = !q ? state.surahs : state.surahs.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.translation.toLowerCase().includes(q) ||
      s.nameAr.includes(q) ||
      String(s.number) === q
    );
    renderTrackList(searchResults, items, { emptyEl: searchEmpty });
  }

  function renderFavorites() {
    const items = state.surahs.filter(s => state.favorites.has(s.number));
    renderTrackList(favorisList, items, { emptyEl: favorisEmpty });
  }

  function toggleFavorite(number) {
    if (state.favorites.has(number)) state.favorites.delete(number);
    else state.favorites.add(number);
    saveFavorites();
    reRenderActiveList();
  }

  // ---------- screens ----------
  // Expanding the player is a visual overlay only: it never changes which
  // underlying screen (home/reciter/search/favoris) is active, so collapsing
  // it needs no screen restoration — the screen below was never touched.
  function setScreen(name) {
    if (name === 'player') {
      if (!state.current) return; // nothing to show full-screen
      expandPlayer();
      bottomNav.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.screen === 'player');
      });
      return;
    }
    state.screen = name;
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('screen--active'));
    $(`screen-${name}`).classList.add('screen--active');
    syncNavActive();
    if (name === 'home') renderHome();
    if (name === 'search') applySearch();
    if (name === 'favoris') renderFavorites();
  }

  function syncNavActive() {
    bottomNav.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.screen === state.screen);
    });
  }

  function openReciter(reciterId) {
    state.reciter = reciterId;
    const r = getReciter(reciterId);
    reciterBannerPhoto.src = r.photo;
    reciterBannerPhoto.alt = r.name;
    reciterBannerName.textContent = r.name;
    reciterBannerCount.textContent = `${state.surahs.length} sourates`;
    renderTrackList(surahList, state.surahs);
    setScreen('reciter');
    saveState();
  }

  // ---------- playback ----------
  function audioUrl(surahNumber) {
    const reciter = getReciter(state.reciter);
    const padded = String(surahNumber).padStart(3, '0');
    return `${reciter.base}/${padded}.mp3`;
  }

  function setPlayingIcon(mode) {
    btnPlay.dataset.state = mode;
    pupitrePlay.dataset.state = mode;
  }

  function updateRepeatUI() {
    if (state.repeatMode === null) {
      btnRepeat.dataset.mode = 'off';
      btnRepeat.setAttribute('aria-label', 'Activer la répétition');
      repeatBadge.textContent = '';
      return;
    }
    btnRepeat.dataset.mode = 'on';
    if (state.repeatMode === 'inf') {
      repeatBadge.textContent = '∞';
      btnRepeat.setAttribute('aria-label', 'Répétition en boucle infinie');
    } else {
      const total = state.repeatMode;
      const current = Math.min(state.playCount + 1, total);
      repeatBadge.textContent = `${current}/${total}`;
      btnRepeat.setAttribute('aria-label', `Répétition ${current} sur ${total}`);
    }
  }

  function cycleRepeat() {
    const idx = REPEAT_CYCLE.indexOf(state.repeatMode);
    state.repeatMode = REPEAT_CYCLE[(idx + 1) % REPEAT_CYCLE.length];
    state.playCount = 0;
    updateRepeatUI();
    saveState();
  }

  function updateMediaSession() {
    if (!('mediaSession' in navigator) || !state.current) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${state.current.number}. ${state.current.name}`,
      artist: getReciter(state.reciter).name,
      album: 'Le Saint Coran',
    });
    navigator.mediaSession.setActionHandler('play', () => audio.play());
    navigator.mediaSession.setActionHandler('pause', () => audio.pause());
    navigator.mediaSession.setActionHandler('previoustrack', playPrev);
    navigator.mediaSession.setActionHandler('nexttrack', playNext);
  }

  async function playSurah(surah, opts = {}) {
    if (!surah) return;
    const changingSurah = state.current?.number !== surah.number;
    state.current = surah;
    state.lastByReciter[state.reciter] = surah.number;
    saveLastByReciter();
    if (changingSurah && !opts.keepCount) {
      state.playCount = 0;
      updateRepeatUI();
    }
    player.hidden = false;
    playerNumber.textContent = surah.number;
    playerName.textContent = surah.name;
    playerNameAr.textContent = surah.nameAr;
    reRenderActiveList();
    if (state.screen === 'home') renderHome();

    setPlayingIcon('loading');
    audio.src = audioUrl(surah.number);
    audio.currentTime = opts.startTime || 0;

    try {
      await audio.play();
    } catch (err) {
      // user-initiated required or network issue
      setPlayingIcon('play');
    }
    updateMediaSession();
    saveState();
  }

  function togglePlay() {
    if (!state.current) {
      if (state.surahs[0]) playSurah(state.surahs[0]);
      return;
    }
    if (audio.paused) audio.play();
    else audio.pause();
  }

  function playPrev() {
    if (!state.current) return;
    const idx = state.surahs.findIndex(s => s.number === state.current.number);
    if (idx > 0) playSurah(state.surahs[idx - 1]);
  }

  function playNext() {
    if (!state.current) return;
    const idx = state.surahs.findIndex(s => s.number === state.current.number);
    if (idx >= 0 && idx < state.surahs.length - 1) playSurah(state.surahs[idx + 1]);
  }

  function shuffleReciter() {
    if (!state.surahs.length) return;
    let idx = Math.floor(Math.random() * state.surahs.length);
    if (state.surahs.length > 1 && state.current) {
      while (state.surahs[idx].number === state.current.number) {
        idx = Math.floor(Math.random() * state.surahs.length);
      }
    }
    playSurah(state.surahs[idx]);
  }

  async function shareReciter() {
    const r = getReciter(state.reciter);
    const shareData = {
      title: r.name,
      text: `Écoute le Coran récité par ${r.name}`,
      url: location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // user cancelled or share failed — fall through to clipboard
    }
    try {
      await navigator.clipboard.writeText(location.href);
      setStatus('Lien copié');
      setTimeout(() => setStatus(null), 2000);
    } catch {
      // clipboard unavailable — nothing more we can do silently
    }
  }

  function expandPlayer() {
    if (!player.hidden) player.classList.add('expanded');
  }

  function collapsePlayer() {
    player.classList.remove('expanded');
    syncNavActive();
  }

  function seekRelative(delta) {
    if (!isFinite(audio.duration)) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + delta));
  }

  function fmtTime(s) {
    if (!isFinite(s)) return '0:00';
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return `${m}:${r.toString().padStart(2, '0')}`;
  }

  // ---------- audio events ----------
  audio.addEventListener('play', () => setPlayingIcon('pause'));
  audio.addEventListener('pause', () => setPlayingIcon('play'));
  audio.addEventListener('waiting', () => setPlayingIcon('loading'));
  audio.addEventListener('playing', () => setPlayingIcon('pause'));
  audio.addEventListener('ended', () => {
    if (state.repeatMode !== null && state.current) {
      state.playCount += 1;
      const shouldRepeat =
        state.repeatMode === 'inf' ||
        state.playCount < state.repeatMode;
      if (shouldRepeat) {
        updateRepeatUI();
        audio.currentTime = 0;
        audio.play().catch(() => setPlayingIcon('play'));
        return;
      }
      state.playCount = 0;
      updateRepeatUI();
    }
    playNext();
  });
  audio.addEventListener('error', () => {
    setPlayingIcon('play');
    setStatus('Erreur de lecture. Vérifie ta connexion.', true);
  });
  audio.addEventListener('timeupdate', () => {
    const d = audio.duration;
    const c = audio.currentTime;
    if (isFinite(d) && d > 0) {
      const pct = (c / d) * 100;
      progressFill.style.width = pct + '%';
      progressThumb.style.left = pct + '%';
      progress.setAttribute('aria-valuenow', Math.round(pct));
    }
    timeCurrent.textContent = fmtTime(c);
    timeTotal.textContent = fmtTime(d);
    updatePupitreProgress();
  });
  audio.addEventListener('loadedmetadata', () => {
    timeTotal.textContent = fmtTime(audio.duration);
  });

  // throttled save
  let saveTimer = null;
  audio.addEventListener('timeupdate', () => {
    if (saveTimer) return;
    saveTimer = setTimeout(() => { saveState(); saveTimer = null; }, 3000);
  });

  // ---------- progress interaction ----------
  function seekFromEvent(e) {
    const rect = progress.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const pct = Math.max(0, Math.min(1, x / rect.width));
    if (isFinite(audio.duration)) {
      audio.currentTime = pct * audio.duration;
    }
  }
  progress.addEventListener('click', seekFromEvent);
  progress.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.stopPropagation(); seekRelative(-5); }
    if (e.key === 'ArrowRight') { e.stopPropagation(); seekRelative(5); }
  });

  // ---------- UI bindings ----------
  function activateSurahFromEvent(e) {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(parseInt(favBtn.dataset.fav, 10));
      return;
    }
    const item = e.target.closest('.surah-item');
    if (!item) return;
    const num = parseInt(item.dataset.num, 10);
    const surah = state.surahs.find(s => s.number === num);
    if (surah) {
      playSurah(surah);
      setScreen('player'); // selecting a track opens the full player, like a real app
    }
  }
  [surahList, searchResults, favorisList].forEach(container => {
    container.addEventListener('click', activateSurahFromEvent);
    container.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.surah-item')) {
        e.preventDefault();
        activateSurahFromEvent(e);
      }
    });
  });

  reciterIndex.addEventListener('click', (e) => {
    const row = e.target.closest('.reciter-index-row');
    if (row) openReciter(row.dataset.reciter);
  });

  homeSearchEntry.addEventListener('click', () => {
    setScreen('search');
    searchInput.focus();
  });

  pupitrePlay.addEventListener('click', togglePlay);
  pupitreSeekBack.addEventListener('click', () => seekRelative(-10));

  btnReciterBack.addEventListener('click', () => setScreen('home'));
  btnShuffle.addEventListener('click', shuffleReciter);
  btnShareReciter.addEventListener('click', shareReciter);

  bottomNav.addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-btn');
    if (btn) setScreen(btn.dataset.screen);
  });

  // One unambiguous action per state: tapping the mini-bar opens the full
  // player; the chevron inside the full player only ever collapses it back.
  playerExpandToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    collapsePlayer();
  });
  player.addEventListener('click', (e) => {
    if (player.classList.contains('expanded')) return;
    if (e.target.closest('#btn-close') || e.target.closest('.play-btn')) return;
    setScreen('player');
  });

  btnPlay.addEventListener('click', togglePlay);
  btnRepeat.addEventListener('click', cycleRepeat);
  btnPrev.addEventListener('click', playPrev);
  btnNext.addEventListener('click', playNext);
  btnBack.addEventListener('click', () => seekRelative(-10));
  btnForward.addEventListener('click', () => seekRelative(10));
  btnClose.addEventListener('click', () => {
    state.current = null;
    state.playCount = 0;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    player.hidden = true;
    player.classList.remove('expanded');
    updateRepeatUI();
    reRenderActiveList();
    saveState();
  });

  searchInput.addEventListener('input', applySearch);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select, textarea')) return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    else if (e.code === 'ArrowLeft') seekRelative(-5);
    else if (e.code === 'ArrowRight') seekRelative(5);
    else if (e.code === 'KeyN') playNext();
    else if (e.code === 'KeyP') playPrev();
    else if (e.code === 'KeyR') cycleRepeat();
    else if (e.code === 'Escape' && player.classList.contains('expanded')) collapsePlayer();
  });

  // ---------- init ----------
  async function init() {
    const saved = loadState();
    state.favorites = loadFavorites();
    state.lastByReciter = loadLastByReciter();
    renderReciterIndex();
    updateRepeatUI();

    try {
      setStatus('Chargement des sourates…');
      state.surahs = await fetchSurahs();

      // restore last played (paused, ready to resume)
      if (saved?.currentNumber) {
        const s = state.surahs.find(x => x.number === saved.currentNumber);
        if (s) {
          state.current = s;
          player.hidden = false;
          playerNumber.textContent = s.number;
          playerName.textContent = s.name;
          playerNameAr.textContent = s.nameAr;
          audio.src = audioUrl(s.number);
          audio.currentTime = saved.currentTime || 0;
          setPlayingIcon('play');
          openReciter(state.reciter);
          return;
        }
      }
      setScreen('home');
    } catch (err) {
      setScreen('home');
      setStatus('Impossible de charger les sourates. Vérifie ta connexion.', true);
    }
  }

  // ---------- PWA service worker ----------
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('service-worker.js').catch(() => {});
    });
  }

  init();
})();
