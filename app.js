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

  const SURAH_API = 'https://api.alquran.cloud/v1/surah';
  const STORE_KEY = 'quranpwa:state:v1';
  const CACHE_SURAHS = 'quranpwa:surahs:v1';

  const $ = (id) => document.getElementById(id);
  const audio = $('audio');
  const list = $('surah-list');
  const statusEl = $('status');
  const reciterSel = $('reciter');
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

  const REPEAT_CYCLE = [null, 'inf', 2, 3, 5, 7, 10];

  const state = {
    surahs: [],
    filtered: [],
    current: null,
    reciter: 'alafasy',
    loading: false,
    repeatMode: null,   // null | 'inf' | number
    playCount: 0,       // how many times current surah has finished
  };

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

  function renderReciters() {
    reciterSel.innerHTML = RECITERS.map(r =>
      `<option value="${r.id}"${r.id === state.reciter ? ' selected' : ''}>${r.name}</option>`
    ).join('');
  }

  function renderList(items) {
    if (!items.length) {
      list.innerHTML = '';
      setStatus('Aucune sourate trouvée');
      return;
    }
    setStatus(null);
    list.innerHTML = items.map(s => `
      <li class="surah-item${state.current?.number === s.number ? ' active' : ''}" data-num="${s.number}" role="button" tabindex="0" aria-label="Sourate ${s.number} : ${s.name}, ${s.translation}, ${s.ayahs} versets">
        <div class="surah-num" aria-hidden="true"><span>${s.number}</span></div>
        <div class="surah-meta">
          <p class="surah-name">${s.name}</p>
          <div class="surah-info">${s.translation} · ${s.ayahs} versets · ${s.type === 'Meccan' ? 'Mecquoise' : 'Médinoise'}</div>
        </div>
        <div class="surah-name-ar" lang="ar" dir="rtl">${s.nameAr}</div>
      </li>
    `).join('');
  }

  function applyFilter() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      state.filtered = state.surahs;
    } else {
      state.filtered = state.surahs.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.translation.toLowerCase().includes(q) ||
        s.nameAr.includes(q) ||
        String(s.number) === q
      );
    }
    renderList(state.filtered);
  }

  // ---------- playback ----------
  function audioUrl(surahNumber) {
    const reciter = RECITERS.find(r => r.id === state.reciter) || RECITERS[0];
    const padded = String(surahNumber).padStart(3, '0');
    return `${reciter.base}/${padded}.mp3`;
  }

  function setPlayingIcon(mode) {
    btnPlay.dataset.state = mode;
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
      artist: RECITERS.find(r => r.id === state.reciter)?.name || '',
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
    if (changingSurah && !opts.keepCount) {
      state.playCount = 0;
      updateRepeatUI();
    }
    player.hidden = false;
    playerNumber.textContent = surah.number;
    playerName.textContent = surah.name;
    playerNameAr.textContent = surah.nameAr;
    renderList(state.filtered);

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
      if (state.filtered[0]) playSurah(state.filtered[0]);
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
    const item = e.target.closest('.surah-item');
    if (!item) return;
    const num = parseInt(item.dataset.num, 10);
    const surah = state.surahs.find(s => s.number === num);
    if (surah) playSurah(surah);
  }
  list.addEventListener('click', activateSurahFromEvent);
  list.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.surah-item')) {
      e.preventDefault();
      activateSurahFromEvent(e);
    }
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
    updateRepeatUI();
    renderList(state.filtered);
    saveState();
  });

  reciterSel.addEventListener('change', () => {
    state.reciter = reciterSel.value;
    saveState();
    if (state.current) {
      const t = audio.currentTime;
      const wasPlaying = !audio.paused;
      playSurah(state.current, { startTime: t });
      if (!wasPlaying) audio.pause();
    }
  });

  searchInput.addEventListener('input', applyFilter);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select, textarea')) return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    else if (e.code === 'ArrowLeft') seekRelative(-5);
    else if (e.code === 'ArrowRight') seekRelative(5);
    else if (e.code === 'KeyN') playNext();
    else if (e.code === 'KeyP') playPrev();
    else if (e.code === 'KeyR') cycleRepeat();
  });

  // ---------- init ----------
  async function init() {
    const saved = loadState();
    renderReciters();
    updateRepeatUI();

    try {
      setStatus('Chargement des sourates…');
      state.surahs = await fetchSurahs();
      state.filtered = state.surahs;
      renderList(state.surahs);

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
          renderList(state.filtered);
        }
      }
    } catch (err) {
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
