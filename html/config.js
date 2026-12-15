/* ==========================================================================
   NoName Loadscreen - configuration
   Everything visual is changed here. No server restart needed:
   `restart noname-loadscreen` is enough (players see it on their next connection).
   ========================================================================== */
window.LS_CONFIG = {
  // ---- Language -----------------------------------------------------------
  locale: 'en',                      // 'en' or 'fr' (texts are in "languages" below)

  // ---- Identity -----------------------------------------------------------
  serverName: 'NONAME',
  badge: 'RP',                       // small badge next to the name ('' to hide)
  tagline: '',                       // leave '' to use the language default below
  logo: '',                          // e.g. 'media/logo.png' (replaces the text name)

  // Main color
  accent: '#65a1ff',

  // ---- Background ---------------------------------------------------------
  // Local file (in html/media/) or a full URL.
  // IMPORTANT: FiveM cannot play H.264 (.mp4). Use .webm (VP9).
  video: 'media/background.webm',
  videoPoster: '',                   // image shown while the video loads
  // If the video is missing or fails to load, an animated background is used instead.

  // ---- Music --------------------------------------------------------------
  music: {
    autoplay: true,
    shuffle: false,
    volume: 0.35,                    // 0.0 -> 1.0 (the player's last volume is remembered)
    tracks: [
      // Safe formats: .mp3 or .ogg in html/music/ (missing files are skipped)
      { title: 'Track 1', artist: 'Artist', src: 'music/track1.mp3' },
      { title: 'Track 2', artist: 'Artist', src: 'music/track2.mp3' },
      { title: 'Track 3', artist: 'Artist', src: 'music/track3.mp3' },
    ],
  },

  // ---- Tips (bottom of the screen) ----------------------------------------
  tipInterval: 7000,
  tips: null,                        // null = language default below, or your own list: ['Tip 1', 'Tip 2']

  // ---- Links (bottom right) -----------------------------------------------
  socials: [
    { label: 'Discord', icon: 'discord', url: 'https://discord.gg/yourlink' },
    // { label: 'TikTok',  icon: 'tiktok',  url: 'https://tiktok.com/@...' },
    // { label: 'Website', icon: 'web',     url: 'https://...' },
  ],

  // ---- Texts per language -------------------------------------------------
  languages: {
    en: {
      tagline: 'Roleplay server',
      tips: [
        'Welcome! Read the rules on our Discord before playing.',
        'Report bugs on the Discord with a screenshot.',
        'Press H to hide the interface and enjoy the video.',
        'Space bar: pause / play the music.',
      ],
      text: {
        welcome: 'Welcome, {name}',
        players: '{count} / {max} players',
        stages: {
          INIT_CORE: 'Starting the game',
          INIT_BEFORE_MAP_LOADED: 'Preparing',
          MAP: 'Loading the map',
          INIT_AFTER_MAP_LOADED: 'Loading resources',
          INIT_SESSION: 'Joining the session',
          DONE: 'Almost ready…',
        },
        nowPlaying: 'Now playing',
        noMusic: 'No music',
        hideHint: 'H: hide interface',
      },
    },
    fr: {
      tagline: 'Serveur roleplay',
      tips: [
        'Bienvenue ! Lis les règlements sur notre Discord avant de jouer.',
        'Signale les bugs sur le Discord avec une capture d\'écran.',
        'Appuie sur H pour cacher l\'interface et profiter de la vidéo.',
        'Barre d\'espace : pause / lecture de la musique.',
      ],
      text: {
        welcome: 'Bienvenue, {name}',
        players: '{count} / {max} joueurs',
        stages: {
          INIT_CORE: 'Initialisation du jeu',
          INIT_BEFORE_MAP_LOADED: 'Préparation',
          MAP: 'Chargement de la carte',
          INIT_AFTER_MAP_LOADED: 'Chargement des ressources',
          INIT_SESSION: 'Connexion à la session',
          DONE: 'Presque prêt…',
        },
        nowPlaying: 'En lecture',
        noMusic: 'Aucune musique',
        hideHint: 'H : cacher l\'interface',
      },
    },
  },
};

// Applies the chosen language (do not edit)
(function (c) {
  const l = c.languages[c.locale] || c.languages.en;
  c.text = l.text;
  if (!c.tips) c.tips = l.tips;
  if (!c.tagline) c.tagline = l.tagline;
})(window.LS_CONFIG);
