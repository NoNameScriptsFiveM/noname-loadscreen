(() => {
  'use strict';

  const C = window.LS_CONFIG || {};
  const T = C.text || {};
  const $ = (id) => document.getElementById(id);
  const inGame = typeof window.invokeNative === 'function';

  const store = {
    get(k, d) { try { const v = localStorage.getItem('nnls:' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('nnls:' + k, JSON.stringify(v)); } catch { /* ignore */ } },
  };

  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (s, vars) => String(s || '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));

  /* =====================================================================
     Thème + identité
     ===================================================================== */
  function hexToRgb(hex) {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || '');
    return m ? `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}` : null;
  }
  if (C.accent) {
    document.documentElement.style.setProperty('--accent', C.accent);
    const rgb = hexToRgb(C.accent);
    if (rgb) document.documentElement.style.setProperty('--accent-rgb', rgb);
  }

  $('brand-text').textContent = C.serverName || 'NONAME';
  $('brand-badge').textContent = C.badge || '';
  $('brand-tagline').textContent = C.tagline || '';
  if (C.logo) {
    const img = $('brand-logo');
    img.src = C.logo;
    img.onload = () => { img.classList.remove('hidden'); $('brand-text').classList.add('hidden'); };
  }
  $('hint').textContent = T.hideHint || '';

  /* =====================================================================
     Infos envoyées par le serveur (deferrals.handover)
     ===================================================================== */
  function applyHandover() {
    const h = window.nuiHandoverData;
    if (!h) return false;
    if (h.playerName && T.welcome) {
      const name = `<b>${escapeHtml(h.playerName)}</b>`;
      $('brand-welcome').innerHTML = T.welcome.split('{name}').map(escapeHtml).join(name);
      $('brand-welcome').classList.remove('hidden');
    }
    if (h.maxPlayers && T.players) {
      $('players').textContent = fmt(T.players, { count: h.players ?? 0, max: h.maxPlayers });
      $('players').classList.remove('hidden');
    }
    return true;
  }
  if (!applyHandover()) {
    let tries = 0;
    const t = setInterval(() => { if (applyHandover() || ++tries > 20) clearInterval(t); }, 250);
  }

  /* =====================================================================
     Vidéo de fond
     ===================================================================== */
  const video = $('bg-video');
  if (C.video) {
    if (C.videoPoster) video.poster = C.videoPoster;
    video.addEventListener('canplay', () => { video.classList.add('ready'); video.play().catch(() => {}); }, { once: true });
    video.addEventListener('error', () => video.remove(), { once: true });
    video.src = C.video;
  } else {
    video.remove();
  }

  /* =====================================================================
     Lecteur de musique
     ===================================================================== */
  const M = C.music || {};
  const audio = $('audio');
  const player = $('player');
  let tracks = (M.tracks || []).filter((t) => t && t.src);
  let index = 0;
  let broken = 0;
  let wantPlay = M.autoplay !== false;

  if (M.shuffle) {
    for (let i = tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
    }
  } else {
    index = Math.min(store.get('track', 0), Math.max(tracks.length - 1, 0));
  }

  let volume = store.get('volume', typeof M.volume === 'number' ? M.volume : 0.35);
  let muted = store.get('muted', false);

  function applyVolume() {
    audio.volume = muted ? 0 : Math.pow(volume, 1.6); // courbe plus naturelle à l'oreille
    $('vol').value = Math.round(volume * 100);
    $('vol').style.setProperty('--v', `${volume * 100}%`);
    player.classList.toggle('muted', muted || volume === 0);
  }

  function setPlaying(on) {
    player.classList.toggle('playing', on);
    $('eq').classList.toggle('on', on);
  }

  function showTrack(t) {
    const title = $('np-title');
    title.textContent = t ? t.title || t.src.split('/').pop() : (T.noMusic || 'Aucune musique');
    $('np-artist').textContent = t ? t.artist || '' : '';
    const mq = title.parentElement;
    mq.classList.remove('scroll');
    requestAnimationFrame(() => { if (title.scrollWidth > mq.clientWidth + 4) mq.classList.add('scroll'); });
  }

  function load(i, autoplay) {
    if (!tracks.length) { player.classList.add('empty'); showTrack(null); return; }
    index = (i + tracks.length) % tracks.length;
    if (!M.shuffle) store.set('track', index);
    const t = tracks[index];
    showTrack(t);
    audio.src = t.src;
    if (autoplay) play();
  }

  function play() {
    wantPlay = true;
    const p = audio.play();
    if (p && p.catch) p.catch(() => setPlaying(false));
  }

  function pause() {
    wantPlay = false;
    audio.pause();
  }

  audio.addEventListener('playing', () => { broken = 0; setPlaying(true); });
  audio.addEventListener('pause', () => setPlaying(false));
  audio.addEventListener('ended', () => load(index + 1, true));
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) $('seek-fill').style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  });
  audio.addEventListener('error', () => {
    // Fichier manquant ou illisible : on passe au suivant, sans boucler à l'infini
    if (++broken >= tracks.length) { tracks = []; setPlaying(false); load(0); return; }
    load(index + 1, wantPlay);
  });

  $('btn-play').addEventListener('click', () => (audio.paused ? play() : pause()));
  $('btn-next').addEventListener('click', () => load(index + 1, true));
  $('btn-prev').addEventListener('click', () => {
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    load(index - 1, true);
  });
  $('btn-mute').addEventListener('click', () => {
    muted = !muted;
    if (!muted && volume === 0) volume = 0.3;
    store.set('muted', muted);
    applyVolume();
  });
  $('vol').addEventListener('input', (e) => {
    volume = e.target.value / 100;
    muted = false;
    store.set('volume', volume);
    store.set('muted', false);
    applyVolume();
  });

  // Si le navigateur bloque l'autoplay, on démarre au premier clic / touche
  const unlock = () => { if (wantPlay && audio.paused && tracks.length) play(); };
  window.addEventListener('pointerdown', unlock, { once: true });
  window.addEventListener('keydown', unlock, { once: true });

  applyVolume();
  load(index, wantPlay);

  /* =====================================================================
     Raccourcis clavier
     ===================================================================== */
  window.addEventListener('keydown', (e) => {
    if (e.target && e.target.tagName === 'INPUT' && e.code !== 'Space') return;
    switch (e.code) {
      case 'KeyH': document.body.classList.toggle('cinema'); break;
      case 'Space': e.preventDefault(); audio.paused ? play() : pause(); break;
      case 'ArrowRight': load(index + 1, true); break;
      case 'ArrowLeft': load(index - 1, true); break;
      case 'ArrowUp': volume = Math.min(1, volume + 0.05); muted = false; store.set('volume', volume); applyVolume(); break;
      case 'ArrowDown': volume = Math.max(0, volume - 0.05); store.set('volume', volume); applyVolume(); break;
      case 'KeyM': $('btn-mute').click(); break;
    }
  });

  /* =====================================================================
     Astuces
     ===================================================================== */
  const tips = C.tips || [];
  if (tips.length) {
    let ti = Math.floor(Math.random() * tips.length);
    const tipEl = $('tip');
    tipEl.textContent = tips[ti];
    if (tips.length > 1) {
      setInterval(() => {
        tipEl.classList.add('swap');
        setTimeout(() => {
          ti = (ti + 1) % tips.length;
          tipEl.textContent = tips[ti];
          tipEl.classList.remove('swap');
        }, 400);
      }, C.tipInterval || 7000);
    }
  } else {
    $('tip-wrap').classList.add('hidden');
  }

  /* =====================================================================
     Réseaux
     ===================================================================== */
  const ICONS = {
    discord: '<svg viewBox="0 0 24 24"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.4 18.4 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18.1a19.9 19.9 0 0 0 6 3l1.3-2a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.5 8 10.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path d="M16 3a5 5 0 0 0 5 5M16 3v12.5a4.5 4.5 0 1 1-4.5-4.5"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z"/></svg>',
    web: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
  };
  const socials = $('socials');
  (C.socials || []).forEach((s) => {
    const b = document.createElement('button');
    b.className = `social ${s.icon || ''}`;
    b.innerHTML = (ICONS[s.icon] || ICONS.web) + `<span>${escapeHtml(s.label || '')}</span>`;
    b.addEventListener('click', () => {
      if (inGame) window.invokeNative('openUrl', s.url);
      else window.open(s.url, '_blank');
    });
    socials.appendChild(b);
  });

  /* =====================================================================
     Progression du chargement (événements natifs FiveM)
     ===================================================================== */
  // Chaque étape occupe une portion de la barre
  const STAGES = {
    INIT_CORE:              [0.00, 0.08],
    INIT_BEFORE_MAP_LOADED: [0.08, 0.20],
    MAP:                    [0.20, 0.55],
    INIT_AFTER_MAP_LOADED:  [0.55, 0.85],
    INIT_SESSION:           [0.85, 1.00],
  };
  let stage = 'INIT_CORE';
  let stageCount = 0;
  let stageIdx = 0;
  let dataCount = 0;
  let dataIdx = 0;
  let progress = 0;

  const stageText = (s) => (T.stages && T.stages[s]) || s;
  $('stage').textContent = stageText(stage);

  function render(p) {
    p = Math.max(progress, Math.min(1, p));
    progress = p;
    const pct = Math.floor(p * 100);
    $('bar-fill').style.width = `${p * 100}%`;
    $('pct').textContent = `${pct}%`;
    if (pct >= 100) $('stage').textContent = stageText('DONE');
  }

  function stageProgress() {
    const [a, b] = STAGES[stage] || [0, 1];
    let f = 0;
    if (stage === 'MAP' && dataCount) f = dataIdx / dataCount;
    else if (stageCount) f = stageIdx / stageCount;
    return a + (b - a) * Math.min(1, f);
  }

  function setStage(s) {
    if (!STAGES[s]) return;
    stage = s;
    stageIdx = 0;
    $('stage').textContent = stageText(s);
  }

  const handlers = {
    startInitFunctionOrder(d) { setStage(d.type); stageCount = d.count || 0; render(stageProgress()); },
    initFunctionInvoking(d) { if (d.type && d.type !== stage) setStage(d.type); stageIdx = (d.idx || 0) + 1; render(stageProgress()); },
    startDataFileEntries(d) { setStage('MAP'); dataCount = d.count || 0; dataIdx = 0; },
    onDataFileEntry() { dataIdx++; render(stageProgress()); },
    performMapLoadFunction() { dataIdx++; render(stageProgress()); },
    loadProgress(d) { if (typeof d.loadFraction === 'number') render(d.loadFraction); },
    onLogLine(d) { if (d.message) $('log').textContent = d.message.replace(/\.{3}$/, '') + '…'; },
    'noname:fadeOut'() {
      $('root').classList.add('out');
      const v0 = audio.volume;
      let n = 0;
      const f = setInterval(() => { audio.volume = Math.max(0, v0 * (1 - ++n / 10)); if (n >= 10) clearInterval(f); }, 50);
    },
  };

  window.addEventListener('message', (e) => {
    const d = e.data;
    if (d && handlers[d.eventName]) handlers[d.eventName](d);
  });

  /* =====================================================================
     Aperçu hors jeu (ouvrir index.html dans un navigateur)
     ===================================================================== */
  if (!inGame) {
    const order = ['INIT_CORE', 'INIT_BEFORE_MAP_LOADED', 'MAP', 'INIT_AFTER_MAP_LOADED', 'INIT_SESSION'];
    let si = 0, n = 0;
    const counts = [6, 10, 40, 30, 8];
    const fake = (eventName, extra) => window.postMessage({ eventName, ...extra }, '*');
    fake('startInitFunctionOrder', { type: order[0], count: counts[0] });
    const sim = setInterval(() => {
      if (order[si] === 'MAP') fake('onDataFileEntry', {});
      else fake('initFunctionInvoking', { type: order[si], idx: n, name: 'demo' });
      fake('onLogLine', { message: `Chargement ${order[si].toLowerCase()} (${n + 1}/${counts[si]})` });
      if (++n >= counts[si]) {
        n = 0;
        if (++si >= order.length) { clearInterval(sim); fake('loadProgress', { loadFraction: 1 }); return; }
        if (order[si] === 'MAP') { setStage('MAP'); fake('startDataFileEntries', { count: counts[si] }); }
        else fake('startInitFunctionOrder', { type: order[si], count: counts[si] });
      }
    }, 120);
  }
})();
