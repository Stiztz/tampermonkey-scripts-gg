// ==UserScript==
// @name         DibuPoly
// @namespace    DibuVerse
// @version      0.12.0
// @description  Polymarket scraper
// @author       Dibujito
// @icon         https://www.google.com/s2/favicons?sz=64&domain=polymarket.com
// @match        *://polymarket.com/*
// @match        *://*.polymarket.com/*
// @updateURL    https://raw.githubusercontent.com/Stiztz/tampermonkey-scripts-gg/main/dibu-poly.user.js
// @downloadURL  https://raw.githubusercontent.com/Stiztz/tampermonkey-scripts-gg/main/dibu-poly.user.js
// @connect      gamma-api.polymarket.com
// @grant        unsafeWindow
// @grant        GM_getResourceURL
// @grant        GM_registerMenuCommand
// @resource     map_cs2_ancient    https://liquipedia.net/commons/images/thumb/f/fc/CS2_de_ancient.png/534px-CS2_de_ancient.png
// @resource     map_cs2_anubis     https://liquipedia.net/commons/images/thumb/2/28/CS2_de_anubis.png/534px-CS2_de_anubis.png
// @resource     map_cs2_cache      https://liquipedia.net/commons/images/thumb/b/b6/CS2_de_cache.png/534px-CS2_de_cache.png
// @resource     map_cs2_dust2      https://liquipedia.net/commons/images/thumb/d/d7/CS2_Dust_2_A_Site.jpg/534px-CS2_Dust_2_A_Site.jpg
// @resource     map_cs2_inferno    https://liquipedia.net/commons/images/thumb/0/08/CS2_de_inferno.png/534px-CS2_de_inferno.png
// @resource     map_cs2_mirage     https://liquipedia.net/commons/images/thumb/f/f1/CS2_de_mirage.png/534px-CS2_de_mirage.png
// @resource     map_cs2_nuke       https://liquipedia.net/commons/images/thumb/a/ad/CS2_de_nuke.png/534px-CS2_de_nuke.png
// @resource     map_r6_border      https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/4hqsrL3cokFqedkfjiEaGf/655acbe5ae4ffab54f742d17f929d2af/R6S_Maps_Border_EXT.jpg
// @resource     map_r6_chalet      https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/Km3ZJUM7ZMVbGsi6gad5Y/5656a6da468b39f5e8effe5307592f28/R6S_Maps_Chalet_EXT.jpg
// @resource     map_r6_clubhouse   https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/1vCw5eD2XzxZlv6Au1gtui/06a84bacaacab62937dd6d4d8ae393c7/R6S_Maps_ClubHouse_EXT.jpg
// @resource     map_r6_bank        https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/6ilgtuzucX7hEu2MvjhRtp/c7c7e63cff53c8b2192fdec68a736619/R6S_Maps_Bank_EXT.jpg
// @resource     map_r6_kafe        https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/2nIuPSHvbM57TK90VSwBEm/c9b6b012d961c03a930902fb14e36ea1/R6S_Maps_RussianCafe_EXT.jpg
// @resource     map_r6_lair        https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/423IqxUqD6yfPEy6CissY0/8fadc01d9fe5ec8695b80be8be9850a7/ModernizedMap_Lair_keyart.jpg
// @resource     map_r6_nighthaven  https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/57i2PyuzpgVFzOvLUSAItO/97a571fdb6f568ae69951b75f572d361/ModernizedMap_Nighthaven_keyart.jpg
// @resource     map_r6_fortress    https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/1MrLwvq61aSSvvUj3dDiZg/58bd501d0064d7b453396bb5a2bd56be/fortress-reworked-thumbnail.jpg
// @resource     map_r6_villa       https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/Io6dxNeHbCbJoF9WLJf9s/0b9ed52de358585c47c327c46907d1cd/r6s-maps-villa-thumb.jpg
// @resource     op_noor            https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/6DHgKOCoB9bcrQJiOjvQad/8b60ed79e3ce1dd3a352a0d1018cc604/r6s-operators-badge-noor.png
// @resource     op_solidsnake      https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/7l8uzV1767cot7GpTcnK7t/9be16729f34b76e97dbcbbd0a81bd74c/r6s-operators-badge-solidsnake.png
// @resource     op_denari          https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/17XNHqqrkLQ7lYFqciEwmP/21d50fb6c296d26a47f8dd84dd19298b/r6s-operators-badge-denari.png
// @run-at       document-start
// ==/UserScript==

/*
  Runs on polymarket.com esports event pages only. It reads what the page itself loads
  (series-state, gamma, the GRID widget sockets, the CLOB order book) and shows it as a HUD:
  real-time score and Polymarket odds, the delayed GRID widgets, the map veto and the
  match's stream.

  Pictures (map backgrounds, operators GRID has no picture for) are @resource lines:
  Tampermonkey downloads them once, at install or update, and hands them over as a local
  address. Polymarket's page only shows pictures from its own hosts, from GRID, or local
  ones, so a picture straight from another site would be blocked.
*/

(function () {
  'use strict';
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  // Polymarket's GRID widgets live in iframes (/grid/1/widget.html?type=series-livelog...)
  // and it is THOSE frames that open the GRID sockets; the main page cannot reach GRID
  // (its own sockets never open). Inside such a frame this script only listens to the
  // frame's GRID sockets and forwards every message to the main page.
  if (W.top !== W.self) {
    if (/polymarket\.com$/.test(location.host) && /^\/grid\//.test(location.pathname)) {
      console.log('[PM-ESPORTS] widget-frame relay active in', location.href);
      try { W.top.postMessage({ tag: 'pm-grid-relay:v1', hello: location.href }, '*'); } catch (err) {}
      const FrameWS = W.WebSocket;
      const Relay = function (url, protocols) {
        const ws = protocols === undefined ? new FrameWS(url) : new FrameWS(url, protocols);
        if (/api\.grid\.gg\/widgets/.test(String(url))) {
          console.log('[PM-ESPORTS] widget frame opened a GRID socket:', String(url));
          ws.addEventListener('message', (e) => {
            const send = (data) => { try { W.top.postMessage({ tag: 'pm-grid-relay:v1', url: String(url), data }, '*'); } catch (err) {} };
            if (typeof e.data === 'string') send(e.data); else if (e.data && typeof e.data.text === 'function') e.data.text().then(send);
          });
        }
        return ws;
      };
      Relay.prototype = FrameWS.prototype; ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED'].forEach(k => { Relay[k] = FrameWS[k]; });
      W.WebSocket = Relay;
    }
    return;
  }
  const TAG = '[PM-ESPORTS]';
  const HOST = location.host;
  if (!/polymarket\.com$/.test(HOST)) return;

  const now = () => Date.now();
  const fmtT = (t) => new Date(t).toLocaleTimeString('en-GB', { hour12: false });
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mmss = (s) => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const NativeWS = W.WebSocket, nativeFetch = W.fetch.bind(W);

  // ================================================================ pictures, maps, operators, stream
  // A @resource as a local address ('' when Tampermonkey could not download it).
  const resCache = {};
  const resUrl = (name) => { if (name in resCache) return resCache[name]; let u = ''; try { u = typeof GM_getResourceURL === 'function' ? GM_getResourceURL(name) || '' : ''; } catch (e) { u = ''; } return (resCache[name] = u); };
  // One key per map however it is written: "de_mirage", "Mirage", "Chalet_V2_MOD" and
  // "Chalet V2 MOD" give "mirage" and "chalet".
  const mapKey = (n) => String(n || '').toLowerCase().replace(/[_\s-]+/g, ' ').replace(/^(de|cs) /, '').replace(/\b(v\d+|mod)\b/g, '').replace(/[^a-z0-9]+/g, '');
  // GRID writes some maps under the game's internal name: "Russiancafe" is Kafe Dostoyevsky,
  // "Italy" is Villa, "Morocco" is Fortress, "Viperstrike" is Lair (veto of FaZe-LOS, 9 Nov).
  const MAP_ALIASES = { kafedostoyevsky: 'russiancafe', kafe: 'russiancafe', villa: 'italy', fortress: 'morocco', lair: 'viperstrike', dust2: 'dustii' };
  // How well a picture fits a map: 2 the same map (same key, or a known other name), 1 one
  // name starts with the other ("nighthaven" / "nighthavenlabs"), 0 not this map.
  function mapFit(pic, map) {
    const f = mapKey(pic), k = mapKey(map);
    if (!f || !k) return 0;
    if (f === k || MAP_ALIASES[f] === k || MAP_ALIASES[k] === f) return 2;
    return Math.min(f.length, k.length) >= 5 && (f.startsWith(k) || k.startsWith(f)) ? 1 : 0;
  }
  // The map pictures this script carries (@resource map_<game>_<map>), by game. Only the
  // maps of the competitive pools.
  const MAP_PICS = {
    cs2: ['ancient', 'anubis', 'cache', 'dust2', 'inferno', 'mirage', 'nuke'],
    r6: ['bank', 'border', 'chalet', 'clubhouse', 'fortress', 'kafe', 'lair', 'nighthaven', 'villa'],
  };
  // The game an event is for, from the first word of its slug ("cs2-pcy-tt3-…", "r6siege-…").
  const GAME_ALIASES = { r6siege: 'r6', r6: 'r6', cs2: 'cs2', csgo: 'cs2', val: 'valorant', valorant: 'valorant', lol: 'lol', dota2: 'dota2', dota: 'dota2' };
  const gameOfSlug = (slug) => { const w = String(slug || '').toLowerCase().split('-')[0]; return GAME_ALIASES[w] || w || ''; };

  // Operators (R6). GRID's catalogue lags behind the game: a new operator can come with no
  // name at all ("default-0x679c49b955") or with a name but no picture (its icon address
  // answers {"error":"Invalid resize path"}), and it may name one by an internal code
  // ("DIAMOND" is Solid Snake) - DarkZero vs Team Liquid and VP vs M80, 12 Nov. The id at the
  // end of the icon address is always there, so the table goes by that id.
  const OPERATORS = {
    '0x679c49b955': { name: 'Noor', res: 'op_noor' },
    '0x64d62db918': { name: 'Solid Snake', res: 'op_solidsnake' },
    '0x62bfaa45d7': { name: 'Denari', res: 'op_denari' },
  };
  const OP_ID = /\b(0x[0-9a-f]{6,})\b/i;
  function operatorOf(character) {
    if (!character) return null;
    const label = String(character.label || '').trim();
    const iconUrl = /^https:\/\/cdn\.grid\.gg\//.test(character.iconUrl || '') ? character.iconUrl : '';
    const m = OP_ID.exec(iconUrl.split('/').pop() || '') || OP_ID.exec(label);
    const id = m ? m[1].toLowerCase() : null;
    const row = id ? OPERATORS[id] : null;
    const unnamed = !label || /^default-0x/i.test(label);
    const name = row ? row.name : unnamed ? (id ? `Unknown operator (${id.slice(0, 6)}…)` : 'Unknown operator') : label;
    const initials = !row && unnamed ? '?' : name.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';
    return { id, name, label, iconUrl, fallback: row ? resUrl(row.res) : '', initials, known: !!row || !unnamed };
  }

  // The match's stream: the event names its broadcast in resolutionSource. It is a stream
  // only on these hosts (Polymarket's page lets their players in); hltv, vlr or liquipedia
  // are where the result is checked, not something to watch.
  function streamOf(url) {
    let u; try { u = new URL(String(url || '')); } catch (e) { return null; }
    if (u.protocol !== 'https:') return null;
    const host = u.hostname.replace(/^(www|m)\./, ''); const parts = u.pathname.split('/').filter(Boolean);
    if (host === 'twitch.tv' && parts[0] && /^[a-z0-9_]{2,25}$/i.test(parts[0]) && !['videos', 'directory', 'p', 'search'].includes(parts[0].toLowerCase())) {
      const channel = parts[0].toLowerCase();
      return { kind: 'twitch', label: 'Twitch', channel, url: `https://www.twitch.tv/${channel}`, player: (parent) => `https://player.twitch.tv/?channel=${encodeURIComponent(channel)}&parent=${encodeURIComponent(parent)}&autoplay=true&muted=true` };
    }
    if (host === 'kick.com' && parts[0] && /^[a-z0-9_-]{2,40}$/i.test(parts[0])) {
      const channel = parts[0].toLowerCase();
      return { kind: 'kick', label: 'Kick', channel, url: `https://kick.com/${channel}`, player: () => `https://player.kick.com/${encodeURIComponent(channel)}?autoplay=true&muted=true` };
    }
    let vid = null;
    if (host === 'youtube.com' && parts[0] === 'watch') vid = u.searchParams.get('v');
    else if (host === 'youtube.com' && (parts[0] === 'live' || parts[0] === 'embed') && parts[1]) vid = parts[1];
    else if (host === 'youtu.be' && parts[0]) vid = parts[0];
    if (vid && /^[A-Za-z0-9_-]{6,20}$/.test(vid)) return { kind: 'youtube', label: 'YouTube', channel: vid, url: `https://www.youtube.com/watch?v=${vid}`, player: () => `https://www.youtube.com/embed/${vid}?autoplay=1&mute=1` };
    return null;
  }

  // ================================================================ shared: market normalisation
  // Returns {key,label} so the same market from different books lands in the same table.
  function normMarket(name, extra) {
    const raw = (name || ''); let n = raw.toLowerCase().replace(/\((incl\.?|including|incluy[^)]*|включая)[^)]*\)/g, ' ').replace(/\s+/g, ' ').trim(); const x = (extra || '').toLowerCase(); const all = n + ' ' + x;
    const slug = (t) => t.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
    let mn = null, m;
    // R6 calls its maps "games" ("Game 2 Winner"); same thing. A line like "O/U 2.5 games"
    // is not a game number, hence the no-digit-or-dot lookbehind.
    if ((m = /(?:map|mapa|карта|game)\s*(\d)(?:st|nd|rd|th)?\b/.exec(all))) mn = m[1];
    else if ((m = /(?<![\d.])(\d)(?:st|nd|rd|th|-?я|-?й)?\s*(?:map|mapa|карта|game)\b/.exec(all))) mn = m[1];
    const ctx = mn ? `map${mn}` : 'match', ctxLabel = mn ? `Map ${mn}` : 'Match';
    const other = () => ({ key: `${ctx}_${slug(n)}`, label: raw });
    // round-level / event-level props are never merged into match or map tables
    if (/round\s*(winner|\d)|\bround\s*\d|pistol|ronda\s*\d|раунд|first (kill|blood|tower|dragon|baron)|knife|ace\b|clutch/.test(all)) return other();
    if (/half|mitad|половин|correct (map )?score|marcador exacto|точный|winning margin|margen|odd|even|par\b|impar|^(will there be|habrá|будет)/.test(all)) return other();
    if (/team total|individual total|индивидуальный/.test(all)) return other();
    if (/handicap|hándicap|hápdicap|фора|spread|hcp/.test(all)) return { key: `${ctx}_handicap`, label: `${ctxLabel} handicap` };
    if (/total|тотал|o\/u|over|under|más de|menos de|больше|меньше/.test(all)) return { key: `${ctx}_total`, label: `${ctxLabel} total` };
    if (/^(ganador|winner|match winner|to win|победа|победитель|исход|moneyline|1x2|result|resultado|map winner)\b/.test(n) || /(^|[\s-])(winner|ganador|победитель|to win|match lines|lines)$/.test(n) || /to win.*(match lines|lines)/.test(n)) return { key: `${ctx}_winner`, label: `${ctxLabel} winner` };
    return other();
  }


  // ---------------------------------------------------------------- shared hooks
  function hookWS(urlTest, onMsg) {
    function Hooked(url, protocols) { const ws = protocols === undefined ? new NativeWS(url) : new NativeWS(url, protocols); if (urlTest(String(url))) ws.addEventListener('message', (e) => onMsg(e.data, String(url))); return ws; }
    Hooked.prototype = NativeWS.prototype; ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED'].forEach(k => { Hooked[k] = NativeWS[k]; }); W.WebSocket = Hooked;
  }
  function hookFetch(urlTest, onJson) {
    const orig = W.fetch;
    W.fetch = async function (input, init) { const url = typeof input === 'string' ? input : (input && input.url) || ''; const res = await orig.apply(this, arguments); try { if (urlTest(url)) res.clone().json().then(j => onJson(j, url)).catch(() => {}); } catch {} return res; };
    const XO = W.XMLHttpRequest.prototype.open, XS = W.XMLHttpRequest.prototype.send;
    W.XMLHttpRequest.prototype.open = function (m, url) { this.__pm = String(url); return XO.apply(this, arguments); };
    W.XMLHttpRequest.prototype.send = function () { this.addEventListener('load', () => { try { if (urlTest(this.__pm) && (this.responseType === '' || this.responseType === 'text')) onJson(JSON.parse(this.responseText), this.__pm); } catch {} }); return XS.apply(this, arguments); };
  }

  // ================================================================ POLYMARKET MODE
  const LIVE_POLL_MS = 1000, MAX_FRAMES = 4000, MAX_STATE_SNAPSHOTS = 3000;
  const BIG_SERVICES = new Set(['series_table', 'series_comparison']);
  // Polymarket now opens three separate GRID sockets, the first two with delay=zero
  // (capture of 2 Nov). One combined socket without that parameter gets nothing
  // back, which is why 0.7.0 showed "error" and no veto. These mirror the page exactly.
  const GRID_SOCKETS = {
    main: 'delay=zero&events=series_scoreboard_v2,team_scoreboard&isCompressionEnabled=true',
    log: 'delay=zero&events=live_log&isCompressionEnabled=true',
    colors: 'events=team_colors&isCompressionEnabled=true',
  };
  const PREFS_KEY = 'pmr6_prefs';
  const prefs = (() => { try { return JSON.parse(localStorage.getItem(PREFS_KEY) || '{}'); } catch { return {}; } })();
  const savePrefs = () => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch {} };
  // Swap the two teams (left <-> right) in REAL-TIME and DELAYED. Display only, and kept per
  // match (the event's slug): which team is "home" differs from match to match, so a global
  // switch would turn the next match the wrong way round. The 40 most recent are remembered.
  const swapKey = () => S.slug || '-';
  const swapped = () => !!(prefs.swap && prefs.swap[swapKey()]);
  function toggleSwap() {
    prefs.swap = prefs.swap || {}; const k = swapKey();
    if (prefs.swap[k]) delete prefs.swap[k];
    else { prefs.swap[k] = now(); const ks = Object.keys(prefs.swap).sort((x, y) => prefs.swap[x] - prefs.swap[y]); ks.slice(0, Math.max(0, ks.length - 40)).forEach(x => delete prefs.swap[x]); }
    savePrefs();
  }

  const S = {
    seriesId: null, slug: null, live: null, liveT: 0, liveChanges: [],
    scoreboard: null, teamsBoard: null, colors: {}, log: [], clock: null, delayedRound: null,
    frames: [], states: [], declaredDelay: null, boardDelay: null, delaySamples: [],
    gridOwn: null, gridStatus: 'idle', gridLastMsg: 0, gridFirstMsg: 0, gridRetryT: 0, veto: [], sockState: {}, pageLogSeen: 0,
    market: null, pmMarkets: [], clobWs: null, gamma: null, gammaT: 0, gammaLog: [], headlineKey: null,   // null: follow the map being played
    sounds: { live: true }, polling: true, pollTimer: null,
  };

  // ---------------------------------------------------------------- series-state (real time)
  function currentGame(json) { return (json.games || []).find(g => g.started && !g.finished) || (json.games || [])[json.games.length - 1]; }
  let actx; function tone(seq) { try { actx = actx || new (W.AudioContext || W.webkitAudioContext)(); let t0 = actx.currentTime; for (const [f, ms, type] of seq) { const o = actx.createOscillator(), g = actx.createGain(); o.type = type || 'sine'; o.frequency.value = f; g.gain.value = 0.09; o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + ms / 1000); t0 += ms / 1000; } } catch {} }
  const SFX = { roundEnd: () => tone([[880, 120], [660, 180]]), mapEnd: () => tone([[660, 120], [880, 120], [1100, 250]]) };
  function onSeriesState(json, via) {
    if (!json || !Array.isArray(json.teams)) return;
    const t = now(); S.states.push({ t, via, data: json }); if (S.states.length > MAX_STATE_SNAPSHOTS) S.states.shift();
    const prev = S.live; S.live = json; S.liveT = t; const game = currentGame(json); if (!game) return;
    if (prev) {
      const pg = (prev.games || []).find(g => g.sequenceNumber === game.sequenceNumber);
      const ps = pg ? pg.teams.map(x => x.score).join('-') : null, cs = game.teams.map(x => x.score).join('-');
      if (ps !== null && ps !== cs) { const winner = game.teams.find((x, i) => x.score > (pg.teams[i]?.score ?? 0)); pushLive(`ROUND ${game.teams.reduce((a, x) => a + x.score, 0)} END · map ${game.sequenceNumber} ${cs}${winner ? ' · ' + winner.name + ' wins' : ''}`, 'end'); if (S.sounds.live) SFX.roundEnd(); }
      if (pg && !pg.finished && game.finished) { pushLive(`MAP ${game.sequenceNumber} FINISHED ${cs}`, 'map'); if (S.sounds.live) SFX.mapEnd(); }
      const pser = prev.teams.map(x => x.score).join('-'), cser = json.teams.map(x => x.score).join('-'); if (pser !== cser) pushLive(`SERIES ${cser}`, 'map');
      if (!prev.finished && json.finished) pushLive('SERIES FINISHED', 'map');
      if (!prev.started && json.started) { pushLive('SERIES STARTED', 'map'); connectGrid(true); }
    } else pushLive(`connected · ${json.format} · ${json.started ? 'live' : 'not started'} · map ${game.sequenceNumber} ${game.teams.map(x => x.score).join('-')}`, 'info');
    render();
  }
  function pushLive(text, cls) { S.liveChanges.push({ t: now(), text, cls }); if (S.liveChanges.length > 80) S.liveChanges.shift(); }
  async function pollLive() { if (!S.polling || !S.seriesId) return; try { const r = await nativeFetch(`/api/esports/series-state?seriesId=${S.seriesId}`, { credentials: 'include' }); if (r.ok) onSeriesState(await r.json(), 'poll'); } catch {} }
  // The veto is kept per series in this site's storage: a reload or a late
  // opening shows it at once, and the live log only has to add what is new.
  const vetoKey = (id) => 'pm_veto_' + id;
  // A veto saved by 0.8.x may still hold R6 operator steps: filtered on the way in.
  function loadVeto(id) { try { const v = JSON.parse(localStorage.getItem(vetoKey(id)) || 'null'); if (Array.isArray(v) && v.length && !S.veto.length) S.veto = v.filter(x => x.action === 'side' || vetoIsMap(null, x.map)).map(x => ({ ...x, map: String(x.map || '').replace(/_v\d+/i, '').replace(/_mod$/i, '') })); } catch {} }
  function saveVeto() { if (!S.seriesId || !S.veto.length) return; try { localStorage.setItem(vetoKey(S.seriesId), JSON.stringify(S.veto)); } catch {} }
  function setSeries(id) {
    if (!id || S.seriesId === id) return;
    // Another series: whatever score is on screen belongs to the old one.
    S.seriesId = id; S.live = null; S.liveT = 0; S.veto = []; loadVeto(id);
    clearInterval(S.pollTimer); S.pollTimer = setInterval(pollLive, LIVE_POLL_MS); pollLive(); connectGrid();
  }
  // The page's own series-state calls. Right after navigating, the previous event's
  // component can still poll ITS series for a moment; once gamma has named this event's
  // series, states of any other series are ignored, or the old score would come back.
  hookFetch((u) => /\/api\/esports\/series-state/.test(u), (j, url) => {
    const m = /seriesId=(\d+)/.exec(url); const sid = m ? m[1] : null;
    if (sid && !acceptSeries(sid)) return;
    if (sid) setSeries(sid);
    onSeriesState(j, 'page');
  });
  // Which series ids may name this event's series. Once gamma has said which it is, only
  // that one; before that, anything but the series of the event just left. The hidden
  // widget frames and the page's own components of the previous match keep relaying its
  // live log for a while after a switch, and up to 0.9.0 the first relayed message set
  // the series straight back to the old one: old veto, old score (9 Nov).
  function acceptSeries(sid) { if (!sid) return false; if (S.seriesId) return sid === S.seriesId; return sid !== S.prevSeriesId; }

  // ---------------------------------------------------------------- GRID series by hand (0.12.0)
  // Some events have no GRID series linked on Polymarket (gamma's eventMetadata.gridSeriesId
  // is empty), so neither the real-time score nor the widgets start. GRID may still have the
  // match: its series id (the Dibu Scraper and Dibu Poly show it from betboom, or another
  // Polymarket event of the same match has it) can be given here, and everything keyed by the
  // series id runs with it: series-state polling, the GRID sockets, the widget frames and the
  // veto. Kept per event for 14 days, in this site's storage. A series chosen by hand wins over
  // the event's own. Ways in, none of them in the HUD: Tampermonkey menu (DibuPoly > Set GRID
  // series id…), Ctrl+Shift+G, or __pmR6.setSeries('3019853') in the console.
  const MANUAL_KEY = 'pm_sid_manual', MANUAL_TTL = 14 * 86400e3;
  function manualAll() {
    let all = {}; try { all = JSON.parse(localStorage.getItem(MANUAL_KEY) || '{}') || {}; } catch { all = {}; }
    let changed = false;
    for (const k of Object.keys(all)) if (!all[k] || now() - (all[k].at || 0) > MANUAL_TTL) { delete all[k]; changed = true; }
    if (changed) { try { localStorage.setItem(MANUAL_KEY, JSON.stringify(all)); } catch {} }
    return all;
  }
  const saveManual = (all) => { try { localStorage.setItem(MANUAL_KEY, JSON.stringify(all)); } catch {} };
  const manualFor = (slug) => { const m = slug ? manualAll()[slug] : null; return m && /^\d{4,}$/.test(String(m.sid)) ? String(m.sid) : null; };
  // Takes down what belongs to the series in use, so another one starts clean (as a switch
  // of event does, but the event and its markets stay).
  function dropSeries() {
    try { if (S.gridOwn) Object.values(S.gridOwn).forEach(ws => ws.close()); } catch {}
    S.gridOwn = null; S.gridStatus = 'idle'; S.gridLastMsg = 0; S.gridFirstMsg = 0; S.gridRetryT = 0; S.sockState = {};
    S.prevSeriesId = S.seriesId || S.prevSeriesId || null;
    Object.keys(auto).forEach(k => { try { auto[k].el.remove(); } catch {} delete auto[k]; });
    S.seriesId = null; S.live = null; S.liveT = 0; S.pageLogSeen = 0; S.declaredDelay = null; S.boardDelay = null;
    S.scoreboard = null; S.teamsBoard = null; S.colors = {}; S.log = []; S.veto = []; S.clock = null; S.delayedRound = null; S.delaySamples = [];
    clearInterval(S.pollTimer); S.pollTimer = null;
  }
  // "3019853", an address with seriesId= / match_id= (betboom's GRID link, a GRID widget), or a
  // Polymarket event link (its gridSeriesId is looked up). The id, or an Error saying why not.
  async function seriesFromText(text) {
    const t = String(text || '').trim();
    if (/^\d{4,}$/.test(t)) return t;
    const inUrl = /[?&](?:seriesId|match_id|series_id)=(\d{4,})/.exec(t) || /\/live\/(\d{4,})/.exec(t);
    if (inUrl) return inUrl[1];
    const slug = (/polymarket\.com\/(?:[a-z]{2}\/)?(?:event|esports|sports)\/(?:[^?#]*\/)?([^/?#]+)/i.exec(t) || [])[1];
    if (!slug) throw new Error('paste a GRID series id (digits), or a Polymarket event link');
    const r = await nativeFetch(`https://gamma-api.polymarket.com/events?slug=${encodeURIComponent(slug)}`); const arr = await r.json();
    const ev = Array.isArray(arr) ? arr[0] : arr; const sid = ev && ev.eventMetadata && ev.eventMetadata.gridSeriesId;
    if (!sid) throw new Error('that Polymarket event has no GRID series either');
    return String(sid);
  }
  async function setManualSeries(text) {
    const slug = S.slug || slugFromUrl(); if (!slug) { alert('DibuPoly: open a Polymarket event first.'); return false; }
    if (!String(text || '').trim()) return clearManualSeries();
    let sid; try { sid = await seriesFromText(text); } catch (e) { alert(`DibuPoly: ${e.message}`); return false; }
    const all = manualAll(); all[slug] = { sid, at: now() }; saveManual(all);
    if (S.seriesId !== sid) { dropSeries(); S.prevSeriesId = null; setSeries(sid); }
    pushLive(`GRID series ${sid} set by you for this event (kept 14 days) — real-time score, widgets and veto follow it`, 'info'); render();
    return true;
  }
  function clearManualSeries() {
    const slug = S.slug || slugFromUrl(); const all = manualAll(); const had = !!(slug && all[slug]);
    if (slug) { delete all[slug]; saveManual(all); }
    if (!had) return false;
    const own = S.gamma && S.gamma.gridSeriesId ? String(S.gamma.gridSeriesId) : null;
    dropSeries(); S.prevSeriesId = null; if (own) setSeries(own);
    pushLive(own ? `your GRID series removed — back to the event's own (${own})` : 'your GRID series removed — this event links none', 'info'); render();
    return true;
  }
  function askSeries() {
    const cur = manualFor(S.slug || slugFromUrl());
    const own = S.gamma && S.gamma.gridSeriesId ? `Polymarket's own: ${S.gamma.gridSeriesId}` : 'Polymarket links none';
    const v = prompt(`GRID series id for this event (${own}).\nDigits, an address with match_id= / seriesId=, or a Polymarket event link.\nLeave it empty to remove yours.`, cur || '');
    if (v === null) return;
    setManualSeries(v);
  }
  try { GM_registerMenuCommand('Set GRID series id for this event…', askSeries); GM_registerMenuCommand('Remove my GRID series id for this event', clearManualSeries); } catch {}
  window.addEventListener('keydown', (e) => { if (e.ctrlKey && e.shiftKey && e.code === 'KeyG') { e.preventDefault(); askSeries(); } }, true);

  // ---------------------------------------------------------------- Polymarket markets (gamma + CLOB)
  // gamma says what each market is in sportsMarketType (event of 8 Nov, R6 FaZe-Falcons:
  // moneyline = match winner, child_moneyline = one map's winner, totals, map_handicap).
  // Up to 0.8.2 only the title was read, and "Game 1 Winner", "Game 2 Winner" and the match
  // market all normalised to match_winner: three "Match winner" buttons, the finished map 1
  // (0.1% / 99.9%) shown as the match price. The title is still the fallback.
  function pmNorm(m, count) {
    const title = String(m.groupItemTitle || m.question || ''); const kind = String(m.sportsMarketType || '');
    const num = /(?:map|game)\s*(\d)/i.exec(title); const unit = /game/i.test(title) ? 'Game' : 'Map';
    const line = m.line != null ? `:${m.line}` : '';
    if (kind === 'moneyline') return { key: 'match_winner', label: 'Match winner' };
    if (kind === 'child_moneyline' && num) return { key: `map${num[1]}_winner`, label: `${unit} ${num[1]} winner` };
    if (kind === 'totals') return { key: `${num ? 'map' + num[1] : 'match'}_total${line}`, label: `${num ? unit + ' ' + num[1] : 'Match'} total${m.line != null ? ` (${m.line})` : ''}` };
    if (/handicap|spread/.test(kind)) return { key: `${num ? 'map' + num[1] : 'match'}_handicap${line}`, label: `${num ? unit + ' ' + num[1] : 'Match'} handicap${m.line != null ? ` (${m.line})` : ''}` };
    if (count === 1) return { key: 'match_winner', label: 'Match winner' };
    return normMarket(title, '');
  }
  function slugFromUrl() { const parts = location.pathname.split('/').filter(Boolean); return parts.length ? parts[parts.length - 1] : null; }
  const pct = (p) => p == null ? '--' : (p * 100).toFixed(1) + '%';
  const dec = (p) => p == null || p <= 0 ? '--' : (1 / p).toFixed(2);
  // Decimal odds with a bookmaker's margin on top of the fair probability (half the margin
  // on each side), the way Raiden quotes: a 49% fair price reads 1.89, not 2.04.
  const MARGIN = 0.08;
  const decM = (p) => p == null || p <= 0 ? '--' : (1 / Math.min(0.99, p + MARGIN / 2)).toFixed(2);
  async function loadMarket() {
    const slug = slugFromUrl(); if (!slug || slug === S.slug) return; S.slug = slug;
    try {
      const r = await nativeFetch(`https://gamma-api.polymarket.com/events?slug=${encodeURIComponent(slug)}`); const arr = await r.json(); const ev = Array.isArray(arr) ? arr[0] : arr; if (!ev || !ev.markets) return;
      S.pmMarkets = ev.markets.map(m => { const outcomes = JSON.parse(m.outcomes || '[]'), tokens = JSON.parse(m.clobTokenIds || '[]'), op = JSON.parse(m.outcomePrices || '[]'); return { id: m.id, question: m.question, title: m.groupItemTitle || m.question, norm: pmNorm(m, ev.markets.length), outcomes, tokens, prices: tokens.map((_, i) => ({ bid: null, ask: null, mid: Number(op[i]) || null, last: Number(op[i]) || null, bookSeen: false, quoted: false })) }; });
      S.market = S.pmMarkets.find(m => m.norm.key === 'match_winner') || S.pmMarkets[0];
      const dup = S.pmMarkets.map(m => m.norm.key).filter((k, i, a) => a.indexOf(k) !== i);
      if (dup.length) console.warn(TAG, 'markets sharing a key (the last one wins in the board):', dup, S.pmMarkets.map(m => `${m.title} → ${m.norm.key}`));
      S.gammaEventId = ev.id; onGamma(ev);
      // A series chosen by hand for this event wins (the person chose it); else the event's own.
      const gsid = ev.eventMetadata && ev.eventMetadata.gridSeriesId; const mine = manualFor(slug);
      if (mine) { setSeries(mine); pushLive(`GRID series ${mine} — set by you for this event${gsid && String(gsid) !== mine ? ` (Polymarket links ${gsid})` : ''}`, 'info'); }
      else if (gsid) setSeries(String(gsid));
      else pushLive('no GRID series linked to this event — if you know it (the Dibu Scraper / Dibu Poly show it from betboom), set it: Tampermonkey menu > Set GRID series id, or Ctrl+Shift+G', 'info');
      connectClob();
    } catch (e) { console.warn(TAG, 'market load failed', e); }
  }
  // gamma event record: Polymarket's own score/live/period fields (updated server-side even when no widgets exist)
  function onGamma(ev) {
    if (!ev) return; const t = now(); const prev = S.gamma;
    const g = { score: ev.score || '', live: !!ev.live, ended: !!ev.ended, period: ev.period || '', source: typeof ev.resolutionSource === 'string' ? ev.resolutionSource : '', gridSeriesId: ev.eventMetadata?.gridSeriesId || null, pandascoreMatchId: ev.eventMetadata?.pandascoreMatchId || null, league: ev.eventMetadata?.league || '', updatedAt: ev.updatedAt };
    S.gamma = g; S.gammaT = t;
    if (prev && (prev.score !== g.score || prev.live !== g.live || prev.ended !== g.ended || prev.period !== g.period)) { S.gammaLog.push({ t, ...g }); if (S.gammaLog.length > 300) S.gammaLog.shift(); pushLive(`GAMMA score ${g.score || '—'} · period ${g.period || '—'} · ${g.ended ? 'ended' : g.live ? 'live' : 'not live'}`, 'gamma'); if (!S.seriesId && prev.score !== g.score && S.sounds.live) SFX.roundEnd(); }
    if (!prev) S.gammaLog.push({ t, ...g });
  }
  async function pollGamma() { if (!S.slug) return; try { const r = await nativeFetch(`https://gamma-api.polymarket.com/events?slug=${encodeURIComponent(S.slug)}`); const arr = await r.json(); const ev = Array.isArray(arr) ? arr[0] : arr; if (ev) { onGamma(ev); if (!S.seriesId && ev.eventMetadata?.gridSeriesId) setSeries(String(ev.eventMetadata.gridSeriesId)); render(); } } catch {} }
  setInterval(pollGamma, 5000);
  function connectClob() {
    if (!S.pmMarkets.length || S.clobWs) return;
    try {
      const ws = new NativeWS('wss://ws-subscriptions-clob.polymarket.com/ws/market'); S.clobWs = ws;
      const assets = S.pmMarkets.flatMap(m => m.tokens);
      ws.addEventListener('open', () => { ws.send(JSON.stringify({ assets_ids: assets, type: 'market' })); S.clobPing = setInterval(() => { try { ws.send('PING'); } catch {} }, 10000); });
      ws.addEventListener('message', (e) => { if (typeof e.data !== 'string' || e.data === 'PONG') return; let j; try { j = JSON.parse(e.data); } catch { return; } (Array.isArray(j) ? j : [j]).forEach(onClob); });
      ws.addEventListener('close', () => { clearInterval(S.clobPing); S.clobWs = null; setTimeout(connectClob, 5000); });
    } catch (e) { console.warn(TAG, 'clob ws', e); }
  }
  function findTok(asset) { for (const m of S.pmMarkets) { const i = m.tokens.indexOf(String(asset)); if (i >= 0) return { m, i }; } return null; }
  function onClob(msg) {
    if (!msg) return; let changed = false;
    // A book snapshot is the truth for both sides: an empty side clears what was there.
    // Up to 0.9.1 an empty book left the old bid/ask - or gamma's placeholder - in place.
    if (msg.event_type === 'book') { const f = findTok(msg.asset_id); if (!f) return; const bb = (msg.bids || []).reduce((a, x) => Math.max(a, +x.price), 0) || null; const ba = (msg.asks || []).length ? (msg.asks || []).reduce((a, x) => Math.min(a, +x.price), 1) : null; const p = f.m.prices[f.i]; p.bid = bb; p.ask = ba; p.bookSeen = true; changed = recomputeMids(f.m); }
    else if (msg.event_type === 'price_change') { for (const ch of msg.changes || msg.price_changes || []) { const f = findTok(ch.asset_id); if (!f) continue; const p = f.m.prices[f.i]; if (ch.best_bid != null) p.bid = +ch.best_bid > 0 ? +ch.best_bid : null; if (ch.best_ask != null) p.ask = +ch.best_ask > 0 && +ch.best_ask < 1 ? +ch.best_ask : null; p.bookSeen = true; changed = recomputeMids(f.m) || changed; } }
    else if (msg.event_type === 'last_trade_price') { const f = findTok(msg.asset_id); if (f) { f.m.prices[f.i].last = +msg.price; f.m.prices[f.i].lastT = now(); changed = recomputeMids(f.m) || true; } }
    if (changed) render();
  }
  // When is the middle of the book a price? Each outcome's bid/ask is its own or the complement
  // of the other outcome's (buying B at 0.85 is selling A at 0.15: it is one book). Then:
  //   tight  bid and ask at most SPREAD_MAX apart -> the mid is the price;
  //   wide   further apart -> NOT a price. When the market makers pull their quotes (a round
  //          being played, news) only far-off resting orders are left, e.g. bids at 15% on both
  //          outcomes, which is asks at 85% on both: the mid reads 50% and Polymarket's buttons,
  //          which show the ask, read 1.18 / 1.18 (Brest-regnum4games and FaZe-LOS, 9 Nov).
  //          Polymarket itself stops using the mid past a 10-cent spread; same threshold here.
  //   none   book seen and empty (paused market): "--".
  //   gamma  book not heard from yet: gamma's outcomePrices, labelled; on a paused market they
  //          read 0.5 / 0.5 (FaZe-Falcons map 2, 9 Nov).
  // A one-sided book counts as a price only at the extremes (a decided market: bid 99.9%).
  const SPREAD_MAX = 0.10;
  function recomputeMids(m) {
    const P = m.prices; let changed = false;
    for (let i = 0; i < P.length; i++) {
      const p = P[i], o = P.length === 2 ? P[1 - i] : null; const old = `${p.mid}|${p.q}|${p.ebid}|${p.eask}`; let bid = p.bid, ask = p.ask;
      if (o) { if ((bid == null || bid <= 0) && o.ask != null && o.ask < 1) bid = 1 - o.ask; if ((ask == null || ask >= 1) && o.bid != null && o.bid > 0) ask = 1 - o.bid; }
      const hasBid = bid != null && bid > 0, hasAsk = ask != null && ask < 1;
      const seen = p.bookSeen || (o && o.bookSeen);
      let mid = null, q = 'none';
      if (hasBid && hasAsk) { if (ask - bid <= SPREAD_MAX + 1e-9) { mid = (bid + ask) / 2; q = 'tight'; } else q = 'wide'; }
      else if (hasBid) { if (bid >= 0.9) { mid = bid; q = 'tight'; } else q = 'wide'; }
      else if (hasAsk) { if (ask <= 0.1) { mid = ask; q = 'tight'; } else q = 'wide'; }
      else if (!seen && p.last != null) { mid = p.last; q = 'gamma'; }
      p.mid = mid; p.q = q; p.ebid = hasBid ? bid : null; p.eask = hasAsk ? ask : null; p.quoted = q === 'tight';
      if (old !== `${p.mid}|${p.q}|${p.ebid}|${p.eask}`) changed = true;
    }
    return changed;
  }

  // ---------------------------------------------------------------- GRID (delayed)
  function connectGrid(force) {
    if (!S.seriesId) return;
    if (!force && S.live && !S.live.started && now() - S.gridRetryT < 30000) return; // prematch: retry every 30s
    S.gridRetryT = now();
    S.gridOwn = S.gridOwn || {};
    for (const [k, qs] of Object.entries(GRID_SOCKETS)) {
      if (S.gridOwn[k]) continue;
      try {
        const ws = new NativeWS(`wss://api.grid.gg/widgets-v2/live/${S.seriesId}?${qs}`); S.gridOwn[k] = ws;
        if (S.gridStatus === 'idle' || /closed|error/.test(S.gridStatus)) S.gridStatus = 'connecting';
        ws.addEventListener('open', () => { if (!S.gridLastMsg) S.gridStatus = S.live && !S.live.started ? 'connected · waiting for match start' : 'connected (no data yet)'; render(); });
        S.sockState[k] = 'connecting';
        ws.addEventListener('open', () => { S.sockState[k] = 'open'; });
        ws.addEventListener('message', (e) => { S.sockState[k] = 'data'; if (!S.gridFirstMsg) S.gridFirstMsg = now(); S.gridLastMsg = now(); S.gridStatus = 'streaming'; if (typeof e.data === 'string') onGridMessage(e.data); else if (e.data instanceof Blob) e.data.text().then(onGridMessage); });
        ws.addEventListener('close', (ev) => {
          S.sockState[k] = `closed ${ev.code}`;
          if (!S.gridOwn || S.gridOwn[k] !== ws) return;
          delete S.gridOwn[k];
          if (!Object.keys(S.gridOwn).length) { S.gridOwn = null; S.gridStatus = `closed (${ev.code})` + (S.gridLastMsg ? '' : ' — no widgets for this series?'); }
          render(); setTimeout(() => connectGrid(false), S.gridLastMsg ? 5000 : 30000);
        });
        ws.addEventListener('error', () => { if (!S.gridLastMsg) S.gridStatus = 'error'; });
      } catch (e) { S.gridStatus = 'failed'; }
    }
  }
  async function gunzipB64(b64) { const bin = atob(b64); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); const buf = await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); return JSON.parse(new TextDecoder().decode(buf)); }
  async function onGridMessage(raw) {
    let msg; try { msg = JSON.parse(raw); } catch { return; } if (!msg || !msg.service) return;
    // GRID now sends its services as "integrity_safe_<name>" (integrity_safe_live_log, ...).
    // 0.6.0 matched the bare names only, so the live log and scoreboards stayed empty.
    msg.service = String(msg.service).replace(/^integrity_safe_/, '');
    if (msg.scope && msg.scope.id) { const sid = String(msg.scope.id); if (!acceptSeries(sid)) return; setSeries(sid); }
    // Each service declares its own delay, and they differ (CCT South America, 12 Nov: the
    // series scoreboard - score, sides, round clock - declares 0 and its score moved a second
    // BEFORE Polymarket's own real-time score; players and live log declare 8 and arrived a
    // median 8.8 s after the event; team colours declare 135). Kept apart: one number for
    // the score row, one for the players and the log.
    if (typeof msg.delay === 'number') {
      if (msg.service === 'series_scoreboard_v2') S.boardDelay = msg.delay;
      else if (msg.service === 'team_scoreboard' || msg.service === 'live_log') S.declaredDelay = msg.delay;
    }
    for (const item of msg.data || []) { let data = item; try { if (item && item.isCompressed && item.data) data = await gunzipB64(item.data); else if (item && typeof item.data === 'string') { try { data = JSON.parse(item.data); } catch { data = item; } } } catch { continue; } recordFrame(msg.service, msg.delay, data); try { handleService(msg.service, data); } catch (e) { console.warn(TAG, e); } }
    render();
  }
  function recordFrame(service, delay, data) { S.frames.push({ t: now(), service, delay, data }); if (BIG_SERVICES.has(service)) { const big = S.frames.filter(f => BIG_SERVICES.has(f.service)); if (big.length > 20) { const idx = S.frames.indexOf(big[0]); if (idx >= 0) S.frames.splice(idx, 1); } } if (S.frames.length > MAX_FRAMES) S.frames.shift(); }
  function addDelaySample(iso) { if (!S.gridFirstMsg || now() - S.gridFirstMsg < 15000) return; const o = Date.parse(iso); if (!o) return; const dl = (now() - o) / 1000; if (dl > 0 && dl < 3600) { S.delaySamples.push(dl); if (S.delaySamples.length > 20) S.delaySamples.shift(); } }
  // ---------------------------------------------------------------- VETO (from the live log)
  // Live-log entries are structured: [team chunk (color "teams.<id>", or "Series"), action
  // (banned / picked / picked_side), map ("Map [Cache]") or side ("Counter-Terrorists [Mirage]")].
  // The whole series backlog arrives on connect, so the veto shows up even if the socket opens late.
  function parseVeto(e) {
    const ch = e && e.sentenceChunks; if (!ch || ch.length < 3) return null;
    const key = (c) => (c && c.textTranslation && c.textTranslation.key) || '';
    const act = key(ch[1]) || String(ch[1].text || '').toLowerCase().replace(/\s+/g, '_');
    const team = String(ch[0].text || '').trim(); const series = key(ch[0]) === 'series' || /^series$/i.test(team);
    const teamId = (/teams\.(\d+)/.exec(ch[0].color || '') || [])[1] || null;
    // GRID's R6 map names carry an internal suffix (Border_v2_mod, Russiancafe_mod): dropped.
    const clean = (v) => String(v || '').replace(/^Map\s*/i, '').replace(/[\[\]]/g, '').replace(/_v\d+/i, '').replace(/_mod$/i, '').trim();
    if (act === 'banned' || act === 'picked') {
      const tt = ch[2].textTranslation, vars = tt && tt.variables;
      if (!vetoIsMap(tt, ch[2].text)) return null;
      const map = clean((vars && vars.map_name) || ch[2].text);
      return { id: e.id, ts: e.timestamp, team: series ? 'Series' : team, teamId, action: act === 'banned' ? 'ban' : (series ? 'decider' : 'pick'), map };
    }
    if (act === 'picked_side') {
      const m = /^(.*?)\s*\[(.+)\]\s*$/.exec(String(ch[2].text || '')); if (!m) return null;
      const raw = m[1].trim(); const side = /counter/i.test(raw) ? 'CT' : /^terror/i.test(raw) ? 'T' : /attack/i.test(raw) ? 'ATK' : /defen/i.test(raw) ? 'DEF' : raw;
      return { id: e.id, ts: e.timestamp, team, teamId, action: 'side', side, map: clean(m[2]) };
    }
    return null;
  }
  // R6 picks and bans operators every three rounds through the same live-log sentences as the
  // map veto, and that made the veto 138 steps long (FaZe-Falcons, 8 Nov), pushing the widgets
  // out of sight. GRID labels the third chunk: a map carries textTranslation.key "map_name"
  // (with the name in variables.map_name); an operator carries its own name as the key
  // ("azami", "glaz") and a default/unknown operator "default_0x679c49b955" - export of
  // 100T-ENTERPRISE, 9 Nov. So with a translation the key decides. Without one (older
  // entries, a saved veto), the text: an internal name with its _mod / _v2 suffix is a map,
  // anything entirely in capitals is an operator, the rest ("Inferno", "Dust2") a map.
  function vetoIsMap(tt, text) {
    if (tt && typeof tt === 'object' && tt.key) return tt.key === 'map_name';
    const t = String(text || '').replace(/^Map\s*/i, '').replace(/[\[\]]/g, '').trim();
    if (!t) return false;
    if (/^default[-_]0x/i.test(t)) return false;
    if (/_mod\b|_v\d/i.test(t)) return true;
    return !/^[A-Z0-9][A-Z0-9 .'-]*$/.test(t) || !/[A-Z]/.test(t);
  }
  // Maps in play order: team picks first (in veto order), then the decider(s). Sides attach by map name.
  function vetoMaps(steps) {
    const maps = [];
    for (const s of steps) if (s.action === 'pick') maps.push({ map: s.map, by: s.team, sides: [] });
    for (const s of steps) if (s.action === 'decider') maps.push({ map: s.map, by: 'decider', sides: [] });
    for (const s of steps) if (s.action === 'side') { const m = maps.find(x => x.map.toLowerCase() === s.map.toLowerCase()); if (m) m.sides.push({ team: s.team, side: s.side }); }
    return maps.map((m, i) => ({ seq: i + 1, ...m }));
  }

  // ---------------------------------------------------------------- who is alive (from the live log)
  // GRID's fast feed gives HP for R6 but nothing of the kind for CS2: its team_scoreboard is
  // K/D/A only (export of 10 Nov), so a dead player looked exactly like a live one. The live
  // log does say who died: "[killer] killed [victim]" and "[player] committed suicide", each
  // player chunk with the same entityId the scoreboard uses. Dead this round = every victim
  // since the last "Round N started". Same feed, same delay as the rest of this section.
  function killOf(e) {
    const ch = e && e.sentenceChunks; if (!ch || ch.length < 2 || e.eventCategory !== 'Kills') return null;
    const key = (ch[1].textTranslation && ch[1].textTranslation.key) || String(ch[1].text || '').toLowerCase().replace(/\s+/g, '_');
    if (key === 'killed' && ch[2]) return { k: ch[0].entityId || null, kn: String(ch[0].text || ''), v: ch[2].entityId || null, vn: String(ch[2].text || '') };
    if (key === 'committed_suicide') return { k: null, kn: '', v: ch[0].entityId || null, vn: String(ch[0].text || '') };
    return null;
  }
  // The bomb is not in any scoreboard either; the live log has "[player] planted the bomb"
  // and "Bomb detonated" (Objectives, export of 10 Nov: 26 plants, 9 detonations), and
  // "[player] defused the bomb" (line reported by the user, 10 Nov; matched by its wording as
  // its translation key was not captured). Returns { a: 'plant', by } or { a: 'end' }.
  function bombOf(e) {
    const ch = e && e.sentenceChunks; if (!ch || !ch.length || e.eventCategory !== 'Objectives') return null;
    const keys = ch.map(c => (c.textTranslation && c.textTranslation.key) || '').join(' '), text = ch.map(c => c.text || '').join(' ');
    if (/planted_the_bomb/.test(keys) || /planted the bomb/i.test(text)) { const pl = ch.find(c => c.entityType === 'player'); return { a: 'plant', by: pl ? String(pl.text || '') : '' }; }
    if (/bomb_detonated|defus/.test(keys) || /bomb (detonated|exploded)|defused/i.test(text)) return { a: 'end' };
    return null;
  }
  // log: S.log in time order. Returns { known, dead: key -> killer name, kills: killer id -> n,
  // bomb: { by } while it is planted, else null }; a player's key is its id, or "n:<name>" when
  // the entry carried no id. The bomb is over at its detonation or defuse, and in any case
  // when the round is won or ends. A plant AFTER the round is won (the winners planting in the
  // seconds before the next round: 4 of the 26 plants of that map) is not shown.
  function roundState(log) {
    const dead = new Map(), kills = new Map(); let start = -1, bomb = null, won = false;
    for (let i = log.length - 1; i >= 0; i--) if (/^Round \d+ started$/.test(log[i].text)) { start = i; break; }
    if (start < 0) return { known: false, dead, kills, bomb };
    for (let i = start + 1; i < log.length; i++) {
      const r = log[i];
      if (r.bomb) bomb = r.bomb.a === 'plant' && !won ? { by: r.bomb.by } : null;
      else if (/ won Round \d+$|^Round \d+ ended$/.test(r.text)) { bomb = null; won = true; }
      const k = r.kill; if (!k) continue;
      dead.set(k.v || 'n:' + k.vn.toLowerCase(), k.kn);
      if (k.k) kills.set(k.k, (kills.get(k.k) || 0) + 1);
    }
    return { known: true, dead, kills, bomb };
  }
  const isDead = (rs, p) => rs.dead.has(p.id) || rs.dead.has('n:' + String(p.name || '').toLowerCase());
  // Side labels as GRID writes them: "CT" / "T" for CS2 (also "counter-terrorist" on a player),
  // "ATK" / "DEF" for R6. Up to 0.10.3 everything that was not DEF was shown as ATK, so in CS2
  // both teams read ATK.
  function sideOf(txt) {
    const t = String(txt || '').trim(); if (!t) return '';
    if (/^(ct|counter)/i.test(t)) return 'CT';
    if (/^(t|terrorists?)$/i.test(t)) return 'T';
    if (/def/i.test(t)) return 'DEF';
    if (/atk|attack/i.test(t)) return 'ATK';
    return t.toUpperCase().slice(0, 4);
  }

  // An operator GRID could not name, and the table does not have either: one console line
  // per id, so it can be added to OPERATORS.
  const opsReported = new Set();
  function reportOperators(d) {
    for (const tm of d.teams || []) for (const p of tm.players || []) {
      const op = operatorOf(p.character); if (!op || op.known || !op.id || opsReported.has(op.id)) continue;
      opsReported.add(op.id); console.warn(TAG, `operator not in the table: ${op.id} (GRID calls it "${op.label}", played by ${p.name || 'a player'})`);
    }
  }
  function handleService(service, d) {
    const t = now();
    if (service === 'series_scoreboard_v2') { S.scoreboard = { ...d, t }; const g = (d.games || [])[d.activeGameIndex || 0]; if (g && g.gameClock) { S.clock = { seconds: g.gameClock.currentSeconds, ticking: !!g.gameClock.isTicking, backwards: !!g.gameClock.tickingBackwards, recvT: t }; } if (g && Array.isArray(g.momentum)) { const act = g.momentum.find(m => m.active && /^\d+$/.test(m.contentText || '')); if (act) S.delayedRound = +act.contentText; } }
    else if (service === 'team_scoreboard') { S.teamsBoard = { ...d, t }; reportOperators(d); }
    else if (service === 'team_colors') { for (const tm of d.teams || []) S.colors[tm.id] = tm; }
    else if (service === 'live_log') {
      const entries = d.type === 'addEntry' && d.body?.entryToAdd ? [d.body.entryToAdd] : (d.entries || d.body?.entries || []); const fresh = d.type === 'addEntry';
      let vetoNew = false;
      for (const e of entries) { const v = parseVeto(e); if (v && !S.veto.some(x => x.id === v.id)) { S.veto.push(v); vetoNew = true; } }
      if (vetoNew) { S.veto.sort((a, b) => (a.ts || '').localeCompare(b.ts || '')); saveVeto(); }
      for (const e of entries) { if (S.log.some(x => x.id === e.id)) continue; const text = (e.sentenceChunks || []).map(c => c.text).join(' '); const rec = { t, ts: e.timestamp, gameTime: e.gameTime, cat: e.eventCategory, text, id: e.id }; const kill = killOf(e); if (kill) rec.kill = kill; const bomb = bombOf(e); if (bomb) rec.bomb = bomb; S.log.push(rec); const m = /^Round (\d+) started$/.exec(text); if (m) S.delayedRound = +m[1]; if (fresh && e.timestamp) addDelaySample(e.timestamp); }
      if (S.log.length > 800) S.log.splice(0, S.log.length - 800); if (!fresh) S.log.sort((a, b) => (a.ts || '').localeCompare(b.ts || ''));
    }
  }
  // The page's own GRID sockets are always read too, not only when ours are down: when
  // the page shows its Live Log tab, the veto arrives through it even if GRID ignores
  // our own connection. Log entries and veto steps are de-duplicated by id.
  const onPageGrid = (data, u) => {
    const m = /\/live\/(\d+)/.exec(u); const sid = m ? m[1] : null;
    if (sid && !acceptSeries(sid)) return;              // another series (the match just left): not ours
    if (sid) setSeries(sid);
    if (/live_log/.test(u)) S.pageLogSeen = now(); S.gridLastMsg = now(); S.gridStatus = 'streaming (via page)';
    if (typeof data === 'string') onGridMessage(data); else if (data instanceof Blob) data.text().then(onGridMessage);
  };
  hookWS((u) => /api\.grid\.gg\/widgets/.test(u), onPageGrid);
  // ... and what the widget iframes relay (that is where Polymarket's GRID sockets are).
  // Accepted only from this page's own iframes: the widget lives on vendor.polymarket.com
  // (seen on 2 Nov), so any polymarket.com origin - or "null" from a sandboxed frame - as
  // long as the sender is one of this document's iframes.
  const ownFrame = (ev) => [...document.querySelectorAll('iframe')].some(f => f.contentWindow === ev.source);
  const fromOwnFrame = (ev) => ev.origin === location.origin ||
    ((/^https:\/\/([a-z0-9-]+\.)*polymarket\.com$/.test(ev.origin) || ev.origin === 'null') && ownFrame(ev));
  W.addEventListener('message', (ev) => {
    const d = ev.data; if (!d || d.tag !== 'pm-grid-relay:v1') return;
    if (!fromOwnFrame(ev)) { S.relayRejected = (S.relayRejected || 0) + 1; S.relayRejectedOrigin = ev.origin; return; }
    S.relayFrames = S.relayFrames || {}; S.relayFrames[String(d.hello || d.url || '').slice(0, 80)] = now();
    if (d.hello) return;
    S.relayMsgs = (S.relayMsgs || 0) + 1; onPageGrid(d.data, d.url);
  });

  // ---------------------------------------------------------------- hidden GRID widgets
  // Polymarket's own tabs ("Live Log", "Map") only matter because they create the widget
  // iframe on vendor.polymarket.com, which is what connects to GRID. This creates the same
  // iframes, hidden, as soon as the series is known - unless one of that type and series
  // already exists (the page's, or another script's). The exact URL is learned the first time
  // Polymarket creates one; until then a minimal URL with the same main parameters.
  const WIDGET_TYPES = ['series-livelog', 'game-overview'];
  function allFrames() { const out = []; (function walk(root) { root.querySelectorAll('*').forEach(el => { if (el.tagName === 'IFRAME') out.push(el); if (el.shadowRoot) walk(el.shadowRoot); }); })(document); return out; }
  const auto = {};                       // type -> { el, sid, at }
  // Default: the exact URL Polymarket uses (captured 3 Nov). Its options carry
  // {"teamColorType":"team","delay":"zero"} - delay "zero" is what makes GRID send the fast
  // feed; the earlier minimal fallback lacked it, so a new user got nothing until they opened
  // the page's Live Log tab once (which taught the script the real URL). theme = colours only.
  const WIDGET_TPL = 'https://vendor.polymarket.com/grid/1/widget.html?type={TYPE}&seriesId={SID}&options=%7B%22teamColorType%22%3A%22team%22%2C%22delay%22%3A%22zero%22%7D&theme=%7B%22colourScheme%22%3A%22dark%22%2C%22colors%22%3A%7B%22primary%22%3A%5B%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%22rgba%28210%2C+213%2C+216%2C+1%29%22%5D%2C%22secondary%22%3A%5B%22rgba%28125%2C+128%2C+136%2C+1%29%22%2C%22rgba%28153%2C+158%2C+167%2C+1%29%22%2C%22rgba%28183%2C+187%2C+197%2C+1%29%22%5D%2C%22slate%22%3A%5B%22rgba%28153%2C+158%2C+167%2C+1%29%22%2C%22rgba%28183%2C+187%2C+197%2C+1%29%22%2C%22rgba%28125%2C+128%2C+136%2C+1%29%22%2C%22rgba%28125%2C+128%2C+136%2C+1%29%22%5D%2C%22dark%22%3A%5B%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%5D%2C%22light%22%3A%5B%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%22rgba%28210%2C+213%2C+216%2C+1%29%22%2C%22rgba%28183%2C+187%2C+197%2C+1%29%22%2C%22rgba%28153%2C+158%2C+167%2C+1%29%22%5D%2C%22base%22%3A%7B%220%22%3A%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%225%22%3A%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%2210%22%3A%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%2215%22%3A%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%2220%22%3A%22rgba%28210%2C+213%2C+216%2C+1%29%22%2C%2225%22%3A%22rgba%28183%2C+187%2C+197%2C+1%29%22%2C%2230%22%3A%22rgba%28153%2C+158%2C+167%2C+1%29%22%2C%2235%22%3A%22rgba%28125%2C+128%2C+136%2C+1%29%22%2C%2240%22%3A%22rgba%28125%2C+128%2C+136%2C+1%29%22%2C%2245%22%3A%22rgba%2899%2C+101%2C+106%2C+1%29%22%2C%2250%22%3A%22rgba%2868%2C+71%2C+79%2C+1%29%22%2C%2255%22%3A%22rgba%2868%2C+71%2C+79%2C+1%29%22%2C%2260%22%3A%22rgba%2844%2C+49%2C+55%2C+1%29%22%2C%2265%22%3A%22rgba%2844%2C+49%2C+55%2C+1%29%22%2C%2270%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%2275%22%3A%22rgba%2812%2C+14%2C+19%2C+1%29%22%2C%2280%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%2285%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%2290%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%2295%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22100%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%7D%2C%22main%22%3A%7B%22background%22%3A%5B%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%5D%2C%22typography%22%3A%5B%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%22rgba%28183%2C+187%2C+197%2C+1%29%22%2C%22rgba%28153%2C+158%2C+167%2C+1%29%22%2C%22rgba%28125%2C+128%2C+136%2C+1%29%22%5D%7D%7D%7D&colorScheme=dark&parentOrigin=https%3A%2F%2Fpolymarket.com';
  function widgetUrl(type, sid) {
    const tpl = (prefs.widgetTpl || {})[type];
    if (tpl) return tpl.replace('{SID}', sid);
    return WIDGET_TPL.replace('{TYPE}', type).replace('{SID}', sid);
  }
  function ensureWidgetFrames() {
    if (prefs.autoWidgets === false || !S.seriesId || !document.body) return;
    const frames = allFrames();
    // learn the real URLs from the page's own widget frames
    for (const f of frames) {
      const m = /^https:\/\/vendor\.polymarket\.com\/grid\/[^?]*\?(?:.*&)?type=([a-z-]+)/.exec(f.src || '');
      if (m && !f.dataset.autoGrid && /seriesId=\d+/.test(f.src)) {
        const tpl = f.src.replace(/seriesId=\d+/, 'seriesId={SID}');
        prefs.widgetTpl = prefs.widgetTpl || {};
        if (prefs.widgetTpl[m[1]] !== tpl) { prefs.widgetTpl[m[1]] = tpl; savePrefs(); }
      }
    }
    for (const type of WIDGET_TYPES) {
      const mine = auto[type];
      if (mine && mine.sid !== S.seriesId) { try { mine.el.remove(); } catch {} delete auto[type]; }
      const exists = frames.some(f => f !== (auto[type] && auto[type].el) && new RegExp(`type=${type}\\b`).test(f.src || '') && new RegExp(`seriesId=${S.seriesId}\\b`).test(f.src || ''));
      if (exists) continue;
      if (auto[type]) {
        // nothing came through it in 2 minutes (e.g. widgets not enabled yet): reload it
        const quiet = type === 'series-livelog' ? !S.pageLogSeen || S.pageLogSeen < auto[type].at : !S.gridLastMsg || S.gridLastMsg < auto[type].at;
        if (quiet && now() - auto[type].at > 120000) { auto[type].el.src = widgetUrl(type, S.seriesId); auto[type].at = now(); }
        continue;
      }
      const f = document.createElement('iframe');
      f.src = widgetUrl(type, S.seriesId);
      f.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      f.dataset.autoGrid = 'pm';
      f.title = 'GRID ' + type + ' (hidden, Polymarket Esports Scoreboard)';
      f.style.cssText = 'position:fixed;left:-10000px;top:0;width:400px;height:300px;opacity:0;pointer-events:none;border:0';
      document.body.appendChild(f);
      auto[type] = { el: f, sid: S.seriesId, at: now() };
    }
  }

  // ---------------------------------------------------------------- export
  function buildExport() { return { page: location.href, seriesId: S.seriesId, pmMarkets: S.pmMarkets, gamma: S.gamma, gammaLog: S.gammaLog, exported: now(), declaredDelay: S.declaredDelay, delaySamples: S.delaySamples, liveChanges: S.liveChanges, states: S.states, log: S.log, veto: S.veto, frames: S.frames }; }
  function download(name, text) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  function copyText(t) { try { navigator.clipboard.writeText(t); } catch { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } }

  // ---------------------------------------------------------------- HUD
  let hud, visibleHud = true, renderQueued = false, logFilter = 'all', tab = 'players', logOpen = false, histOpen = false, histMarket = '', menuOpen = false, popup = null, mktOpen = false;
  const cache = {}; const setHTML = (el, html) => { if (cache[el.id] !== html) { cache[el.id] = html; el.innerHTML = html; } };
  const CSS = `
      #pm-r6{position:fixed;left:8px;bottom:8px;width:600px;min-width:400px;min-height:160px;max-height:95vh;z-index:2147483647;background:#0d1117;color:#c9d1d9;font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;border:1px solid #30363d;border-radius:6px;box-shadow:0 4px 24px #000a;overflow:auto;display:flex;flex-direction:column}
      #pm-r6.popped{position:static;width:auto;height:100vh;max-height:none;resize:none;border:0;border-radius:0}
      #pm-r6 .hd{display:flex;gap:8px;align-items:center;padding:4px 8px;background:#161b22;border-bottom:1px solid #30363d;cursor:move;position:sticky;top:0;z-index:2}
      #pm-r6.popped .hd{cursor:default}#pm-r6 .hd b{color:#f78166}#pm-r6 .sp{flex:1}
      #pm-r6 button{background:#21262d;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;padding:1px 7px;font:inherit;cursor:pointer}#pm-r6 button.on{background:#1f6feb;color:#fff}#pm-r6 button.sm{padding:0 5px;font-size:10px}
      #pm-r6 input{background:#0d1117;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;padding:2px 6px;font:inherit}
      #pm-r6 .menu{position:relative}#pm-r6 .dd{display:none;position:absolute;right:0;top:22px;background:#161b22;border:1px solid #30363d;border-radius:6px;padding:4px;min-width:220px;box-shadow:0 4px 16px #000a}
      #pm-r6 .dd.open{display:block}#pm-r6 .dd button{display:block;width:100%;text-align:left;margin:2px 0;border:0;background:transparent}#pm-r6 .dd button:hover{background:#21262d}#pm-r6 .dd button.on{background:#1f6feb33;color:#79c0ff}
      #pm-r6 .blk{margin:6px;border-radius:6px;border:1px solid;transition:transform .18s ease}
      #pm-r6 #pm-blocks{position:relative}
      #pm-r6 .blk.dragging{transition:none;z-index:5;position:absolute;left:0;right:0;box-shadow:0 10px 28px #000d;opacity:.96;pointer-events:none}
      #pm-r6 .blk.dropping{transition:top .16s ease}
      #pm-r6 .blk-ph{margin:6px;border:1px dashed #30363d;border-radius:6px;background:#ffffff06}
      #pm-r6 .bt{cursor:pointer;user-select:none}#pm-r6 .bt .grip{cursor:grab;padding:0 6px 0 0;opacity:.75}#pm-r6 .bt .grip:active{cursor:grabbing}#pm-r6 .bt .chev{display:inline-block;width:12px}
      #pm-r6 .blk.collapsed .bb{display:none}
      #pm-r6 .rz{position:absolute;z-index:6}#pm-r6 .rz.e{top:0;right:0;width:6px;height:100%;cursor:ew-resize}#pm-r6 .rz.w{top:0;left:0;width:6px;height:100%;cursor:ew-resize}#pm-r6 .rz.n{top:0;left:0;height:6px;width:100%;cursor:ns-resize}#pm-r6 .rz.s{bottom:0;left:0;height:6px;width:100%;cursor:ns-resize}#pm-r6 .rz.ne{top:0;right:0;width:12px;height:12px;cursor:nesw-resize}#pm-r6 .rz.se{bottom:0;right:0;width:12px;height:12px;cursor:nwse-resize}#pm-r6 .rz.nw{top:0;left:0;width:12px;height:12px;cursor:nwse-resize}#pm-r6 .rz.sw{bottom:0;left:0;width:12px;height:12px;cursor:nesw-resize}
      #pm-r6.popped .rz{display:none}
      #pm-r6 .blk-live{border-color:#2ea043;background:#0f1a12}#pm-r6 .blk-del{border-color:#d29922;background:#1a150b}#pm-r6 .blk-veto{border-color:#a371f7;background:#150f22}
      #pm-r6 .bt{display:flex;justify-content:space-between;align-items:center;padding:3px 8px;font-weight:bold;font-size:11px;letter-spacing:.5px}
      #pm-r6 .blk-live .bt{background:#2ea043;color:#fff}#pm-r6 .blk-del .bt{background:#d29922;color:#000}#pm-r6 .blk-veto .bt{background:#a371f7;color:#fff}#pm-r6 .veto-sid{margin-bottom:4px}#pm-r6 .veto-sid b{color:#d2a8ff;font-size:13px;letter-spacing:.5px}#pm-r6 .veto-steps div{padding:1px 0}#pm-r6 .va{font-weight:bold}#pm-r6 .va-ban{color:#f85149}#pm-r6 .va-pick{color:#3fb950}#pm-r6 .va-decider{color:#d29922}#pm-r6 .va-side{color:#a371f7}#pm-r6 .vct{color:#58a6ff;font-weight:bold}#pm-r6 .vt{color:#e3b341;font-weight:bold}#pm-r6 table.veto-maps{width:100%;margin-top:6px;border-collapse:collapse}#pm-r6 table.veto-maps th,#pm-r6 table.veto-maps td{text-align:left;padding:2px 4px;border-bottom:1px solid #30363d}
      #pm-r6 .bb{padding:6px 8px}
      #pm-r6 .score{display:grid;grid-template-columns:1fr 110px 1fr;align-items:center;gap:6px}
      #pm-r6 .score .tn{font-weight:bold;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
      #pm-r6 .score .tn.r{text-align:right}#pm-r6 .score .tn.long{font-size:11px}#pm-r6 .score .tn.xlong{font-size:10px}
      #pm-r6 .num{font-size:26px;font-weight:bold;color:#3fb950;text-align:center;white-space:nowrap}#pm-r6 .blk-del .num{color:#ffa657}
      #pm-r6 .round{text-align:center;font-size:12px;color:#8b949e;margin:2px 0}#pm-r6 .round b{color:#c9d1d9;font-size:15px}
      #pm-r6 .pmodds{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin-top:4px;padding-top:4px;border-top:1px dashed #30363d}#pm-r6 .pmodds .o{text-align:center}#pm-r6 .pmodds .o b{font-size:16px}#pm-r6 .pmodds .o small{color:#8b949e}#pm-r6 .pmodds .o{min-width:0;padding:0 3px}#pm-r6 .pmodds .o small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@keyframes pmbomb{0%,49%{background:#da3633;color:#fff}50%,100%{background:#4a1412;color:#ff9a92}}#pm-r6 .bomb{display:inline-block;animation:pmbomb 1s steps(1) infinite;background:#da3633;color:#fff;border-radius:3px;padding:0 5px;cursor:help}#pm-r6 .pmst{text-align:center;font-size:12px;margin:2px 0;height:32px;overflow:hidden}#pm-r6 .pmst>div{height:16px;line-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      #pm-r6 .side{font-size:10px;padding:0 4px;border-radius:3px;margin:0 4px;vertical-align:middle}.side-DEF{background:#1f6feb;color:#fff}.side-ATK{background:#d29922;color:#000}#pm-r6 .side-CT{background:#4A71D4;color:#fff}#pm-r6 .side-T{background:#EEB730;color:#000}#pm-r6 .side-X{background:#30363d;color:#c9d1d9}
      #pm-r6 .dim{color:#8b949e}#pm-r6 .ok{color:#3fb950}#pm-r6 .bad{color:#ff7b72}
      #pm-r6 .ev{max-height:80px;overflow:auto;margin-top:4px;padding-top:4px;border-top:1px dashed #30363d}#pm-r6 .ev .end{color:#3fb950;font-weight:bold}.ev .map{color:#d2a8ff;font-weight:bold}.ev .info{color:#8b949e}.ev .gamma{color:#79c0ff}
      #pm-r6 .tabs{display:flex;gap:4px;margin:4px 0}#pm-r6 .tabs button{font-size:11px}
      #pm-r6 table{width:100%;border-collapse:collapse;table-layout:fixed}#pm-r6 td,#pm-r6 th{padding:2px 4px;border-bottom:1px dashed #21262d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
      #pm-r6 th{color:#8b949e;font-weight:normal;text-align:left}#pm-r6 .c{text-align:center}#pm-r6 .rr{text-align:right}#pm-r6 tr.team td{font-weight:bold;background:#ffffff08}
      #pm-r6 td.pn{font-weight:bold;color:#f0f6fc}#pm-r6 tr.dead td{color:#6e7681;font-weight:normal;opacity:.7}#pm-r6 tr.dead .vct,#pm-r6 tr.dead .vt{color:inherit;font-weight:normal}#pm-r6 .st{white-space:nowrap}#pm-r6 .hpw{display:inline-flex;align-items:center;gap:4px;justify-content:flex-end;width:100%}#pm-r6 .hp{display:inline-block;width:36px;height:6px;background:#21262d;border-radius:3px;overflow:hidden}#pm-r6 .hp i{display:block;height:100%}#pm-r6 .hpn{display:inline-block;width:26px;text-align:right}
      #pm-r6 .fold{display:flex;justify-content:space-between;align-items:center;margin-top:6px;padding:3px 6px;background:#ffffff0a;border-radius:4px;cursor:pointer;user-select:none}
      #pm-r6 .log{max-height:160px;overflow:auto;margin-top:4px}#pm-r6 .log .Kills{color:#ff7b72}.log .General{color:#3fb950;font-weight:bold}.log .Other{color:#8b949e}.log .Objectives{color:#ffa657}
      #pm-r6 .cap{display:flex;justify-content:space-between;color:#8b949e}
      /* ---------- DELAYED section (redesign) ---------- */
      #pm-del{position:relative;overflow:hidden;container-type:inline-size;font-family:ui-sans-serif,"Inter","Segoe UI",system-ui,sans-serif;font-variant-numeric:tabular-nums;padding:8px}
      #pm-del>*{position:relative}
      #pm-del .mapbg{position:absolute;inset:-12px;background-size:cover;background-position:center;opacity:.55}
      #pm-del .mapbg.pic{filter:blur(6px) saturate(.9);opacity:.85}
      #pm-del .mapveil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,17,23,.38),rgba(13,17,23,.66))}
      #pm-del .dsc{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px}
      #pm-del .dt{display:flex;align-items:center;gap:7px;min-width:0;font-weight:700;font-size:15px}
      #pm-del .dt.l{justify-content:flex-end}#pm-del .dt.r{justify-content:flex-start}
      /* A long name takes two balanced lines before it gets smaller; the score stays in the middle. */
      #pm-del .dtn{min-width:0;overflow:hidden;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
      #pm-del .dt.l .dtn{text-align:right}
      #pm-del .dtn.long{font-size:13px}#pm-del .dtn.xlong{font-size:12px}
      #pm-del .dnum{font-size:30px;font-weight:800;line-height:1;white-space:nowrap;text-shadow:0 1px 3px #000a}
      #pm-del .dnum i{font-style:normal;color:#8b949e;margin:0 7px;font-weight:600}
      #pm-del .side{margin:0;font-weight:700;font-size:10.5px;padding:1px 5px;border-radius:4px;flex:none}
      #pm-del .tlogo{width:22px;height:22px;object-fit:contain;flex:none}#pm-del .tlogo.sm{width:16px;height:16px}
      #pm-del #pm-del-meta{text-align:center;color:#9aa7b6;font-size:12.5px;margin:5px 0 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      #pm-del #pm-del-meta b{color:#e6edf3;font-size:14px}
      #pm-del #pm-del-meta .dot{margin:0 6px;color:#6e7681}
      #pm-del #pm-del-meta .dclock{font-size:14px}
      #pm-del .dchip{font-size:10px;font-weight:700;letter-spacing:.06em;color:#f0b429;background:#3a2a05cc;border:1px solid #6b4e0a;border-radius:4px;padding:1px 5px;cursor:help;vertical-align:1px}
      #pm-del .tabs{margin:6px 0 4px}
      #pm-del .dteam{margin-top:6px;border-radius:6px;overflow:hidden;background:rgba(13,17,23,.5);border:1px solid color-mix(in srgb,var(--sc) 55%,transparent)}
      #pm-del .drow{display:grid;grid-template-columns:minmax(0,1fr) 0 84px 38px 30px;align-items:center;column-gap:6px;padding:0 9px;height:28px;border-top:1px solid #ffffff0f;font-size:13.5px}
      #pm-del .dteams.has-op .drow{grid-template-columns:minmax(0,1fr) 62px 84px 38px 30px}
      #pm-del .dteams.has-hp .drow{grid-template-columns:minmax(0,1fr) 0 84px 38px 74px}
      #pm-del .dteams.has-op.has-hp .drow{grid-template-columns:minmax(0,1fr) 62px 84px 38px 74px}
      #pm-del .dteams.is-lo .drow{grid-template-columns:minmax(0,34%) 0 minmax(0,1fr)}
      #pm-del .dteams.is-lo.has-op .drow{grid-template-columns:minmax(0,30%) 62px minmax(0,1fr)}
      #pm-del .dband{border-top:0;height:28px;background:color-mix(in srgb,var(--sc) 20%,transparent);box-shadow:inset 0 -1px 0 color-mix(in srgb,var(--sc) 55%,transparent);color:var(--sc);font-weight:700}
      #pm-del .dbl{display:flex;align-items:center;gap:6px;min-width:0;white-space:nowrap}
      #pm-del .dbn{min-width:3ch;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;letter-spacing:.03em}
      #pm-del .sep{font-style:normal;opacity:.45;font-weight:400}
      #pm-del .dkt{color:#c9d1d9;font-weight:600}
      #pm-del .dal{color:#9aa7b6;font-weight:600;font-size:11.5px;letter-spacing:.04em}#pm-del .dal b{color:var(--sc)}
      #pm-del .dcap{font-size:10px;font-weight:600;letter-spacing:.04em;color:#9aa7b6;white-space:nowrap;overflow:hidden}
      #pm-del .dcap .n{display:none}
      #pm-del .dcap.c,#pm-del .dk,#pm-del .dop{text-align:center}#pm-del .dcap.r{text-align:right}
      #pm-del .dn{font-weight:600;color:#f0f6fc;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #pm-del .dop{overflow:hidden;height:22px;display:flex;align-items:center;justify-content:center}
      #pm-del .opi{width:22px;height:22px;object-fit:contain}
      #pm-del .opt{font-size:10.5px;color:#c9d1d9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #pm-del .dk{color:#e6edf3;font-weight:600;white-space:nowrap}#pm-del .dk i{font-style:normal;color:#6e7681;margin:0 4px;font-weight:400}
      #pm-del .dcw{display:flex;align-items:center;justify-content:center;height:26px}
      #pm-del .dst{display:flex;align-items:center;justify-content:flex-end}
      #pm-del .dpill{display:inline-block;width:18px;height:7px;border-radius:4px;background:#3fb950;box-shadow:0 0 6px #3fb95088}
      #pm-del .dskull{fill:#f85149}#pm-del .dskull .eye{fill:#0d1117}
      #pm-del .dcards .cb{fill:#0d1117;stroke:var(--sc);stroke-width:1.2;opacity:.8}
      #pm-del .dcards .cf{fill:color-mix(in srgb,var(--sc) 22%,#0d1117);stroke:var(--sc);stroke-width:1.4}
      #pm-del .dcards .cs{fill:var(--sc)}#pm-del .dcards .cs .eye{fill:#0d1117}
      #pm-del .dcards .cn{fill:#fff;font:800 10.5px ui-sans-serif,"Segoe UI",system-ui,sans-serif}
      #pm-del .drow.dead .dn{color:#6e7681;font-weight:500}#pm-del .drow.dead .dk{color:#6e7681}#pm-del .drow.dead .dk i{color:#484f58}
      #pm-del .drow.dead .opi,#pm-del .drow.dead .opt{opacity:.45}
      #pm-del .dlo{color:#9aa7b6;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #pm-del .hpw{gap:5px}#pm-del .hp{width:38px;height:6px;background:#30363d}#pm-del .hpn{width:24px;font-size:12px;color:#c9d1d9}
      #pm-del .dbl>*{flex-shrink:0}#pm-del .dbl>.dbn{flex-shrink:1}#pm-del .dbl{overflow:hidden}
      /* A narrow window keeps the team's name and drops what the rows already say. */
      @container (max-width:470px){#pm-del .dkt{display:none}#pm-del .dal .lbl{display:none}#pm-del .dt{font-size:13px}#pm-del .dnum{font-size:26px}#pm-del .drow{font-size:12.5px;padding:0 7px}}
      @container (max-width:470px){
      #pm-del .dteams:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 0 70px 34px 26px}
      #pm-del .dteams.has-op:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 26px 70px 34px 26px}
      #pm-del .dteams.has-hp:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 0 70px 34px 58px}
      #pm-del .dteams.has-op.has-hp:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 26px 70px 34px 58px}
      #pm-del .dcap .w{display:none}#pm-del .dcap .n{display:inline}#pm-del .hp{width:24px}#pm-del .dk i{margin:0 3px}}
      @container (max-width:330px){#pm-del .dal,#pm-del .dband .sep{display:none}}
      /* With an operator and a health column the band is short of room first: the team's K/D/A goes before its name does. */
      @container (max-width:600px){#pm-del .dteams.has-op.has-hp .dkt{display:none}}
      #pm-del .dchip.live{color:#3fb950;background:#12331fcc;border-color:#1f5c36}
      #pm-del .tabs{align-items:center}#pm-del .tabs .sp{flex:1}

      /* ---------- operators without a picture ---------- */
      #pm-del .opini{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:4px;background:#30363d;color:#e6edf3;font-size:10px;font-weight:700;letter-spacing:.02em;cursor:help}
      #pm-del .drow.dead .opini{opacity:.45}

      /* ---------- stream ---------- */
      #pm-r6 .blk-stream{border-color:#9146ff;background:#130d1f}
      #pm-r6 .blk-stream .bt{background:#9146ff;color:#fff}
      #pm-stream-box{width:100%;aspect-ratio:16/9;background:#000;border-radius:4px}
      #pm-r6 .blk-stream.sized #pm-stream-box{aspect-ratio:auto;height:100%}
      #pm-stream-msg:empty{display:none}

      /* ---------- section size grips ---------- */
      #pm-r6 .blk{position:relative}
      #pm-r6 .rsz{position:absolute;left:0;right:0;bottom:-6px;height:8px;cursor:ns-resize;z-index:3}
      #pm-r6 .rsz:hover,#pm-r6 .rsz:active{background:linear-gradient(transparent 3px,#58a6ff 3px,#58a6ff 5px,transparent 5px)}
      #pm-r6 .blk.collapsed .rsz{display:none}
      #pm-r6 .blk.sized>.bb{overflow:auto}
      #pm-r6.resizing-y,#pm-r6.resizing-y *{cursor:ns-resize!important;user-select:none}
      #pm-r6.resizing-x,#pm-r6.resizing-x *{cursor:ew-resize!important;user-select:none}

      /* ---------- side by side ---------- */
      #pm-r6.lay-h{min-height:0;overflow:hidden}
      #pm-r6.popped.lay-h{height:100vh!important}
      #pm-r6.lay-h #pm-blocks{flex:1;min-height:0;display:flex;flex-direction:row;align-items:stretch;overflow-x:auto;overflow-y:hidden}
      #pm-r6.lay-h .blk{flex:none;width:380px;display:flex;flex-direction:column;min-height:0}
      #pm-r6.lay-h .blk>.bb{flex:1;min-height:0;overflow:auto;height:auto!important}
      #pm-r6.lay-h .blk-ph{flex:none}
      #pm-r6.lay-h .blk.dragging{top:0;bottom:0;right:auto}
      #pm-r6.lay-h .rsz{left:auto;top:0;bottom:0;right:-6px;width:8px;height:auto;cursor:ew-resize}
      #pm-r6.lay-h .rsz:hover,#pm-r6.lay-h .rsz:active{background:linear-gradient(90deg,transparent 3px,#58a6ff 3px,#58a6ff 5px,transparent 5px)}
      /* Folded side by side: a narrow strip with the title written downwards. */
      #pm-r6.lay-h .blk.collapsed{width:30px!important}
      #pm-r6.lay-h .blk.collapsed>.bt{flex:1;writing-mode:vertical-rl;justify-content:flex-start;padding:8px 3px}
      #pm-r6.lay-h .blk.collapsed>.bt>span:last-child{display:none}
      #pm-r6.lay-h .blk-stream.sized #pm-stream-box,#pm-r6.lay-h .blk-stream #pm-stream-box{aspect-ratio:16/9;height:auto}
      /* A section with a size of its own scrolls inside: the map picture then stays within it. */
      #pm-r6 .blk.sized>#pm-del .mapbg,#pm-r6.lay-h #pm-del .mapbg{inset:0}
      #pm-r6.lay-h .blk:not(.collapsed)>.bt>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
      #pm-r6.lay-h .blk:not(.collapsed)>.bt>span:last-child{flex:none;max-width:45%;margin-left:8px}
      #pm-stream-box iframe{display:block;width:100%;height:100%;border:0;border-radius:4px}
      #pm-r6.busy iframe{pointer-events:none}
      #pm-r6 .blk-stream .bb{position:relative}

      `;
  function buildHud() {
    if (hud || !document.body) return;
    hud = document.createElement('div'); hud.id = 'pm-r6';
    hud.innerHTML = `<style>${CSS}</style>
    <div class="hd"><b>PM</b><span id="pm-sum"></span><span class="sp"></span>
      <button id="pm-stream-open" title="Open the match's stream in a new tab">▶</button>
      <button id="pm-layout" title="Sections one under the other, or side by side">⇅</button>
      <button id="pm-swap" title="Swap the two teams (left ↔ right) in REAL-TIME and GRID — remembered for this match">⇄</button>
      <span class="menu"><button id="pm-menu">☰</button><div class="dd" id="pm-dd">
        <button id="pm-snd-live" class="on">🔊 sound on real-time round end</button>
        <button id="pm-poll" class="on">⟳ poll series-state every 1s</button>
        <button id="pm-export">⬇ Export JSON (everything)</button>
        <button id="pm-pop">⧉ Pop-out window</button>
        <button id="pm-reset">↺ Reset size, position and sections</button>
        <button id="pm-auto">${prefs.autoWidgets === false ? '☐' : '☑'} open GRID widgets hidden (no need for the Live Log / Map tabs)</button>
        <button id="pm-x">× Hide (Ctrl+Shift+R)</button></div></span></div>
    <div id="pm-blocks">
    <div class="blk blk-live" data-blk="live"><div class="bt"><span><span class="grip" title="Drag to move this section">⠿</span><span class="chev"></span>⚡ REAL-TIME — series-state + Polymarket odds</span><span id="pm-live-t"></span></div><div class="bb" id="pm-live">waiting for series-state…</div></div>
    <div class="blk blk-del" data-blk="del"><div class="bt"><span><span class="grip" title="Drag to move this section">⠿</span><span class="chev"></span>⏳ GRID — live score · delayed players</span><span id="pm-del-t"></span></div><div class="bb" id="pm-del"><div class="mapbg" id="pm-mapbg"></div><div class="mapveil"></div><div id="pm-del-head"></div><div id="pm-del-meta"></div><div id="pm-del-tabs"></div><div id="pm-del-table"></div></div></div>
    <div class="blk blk-stream" data-blk="stream"><div class="bt"><span><span class="grip" title="Drag to move this section">⠿</span><span class="chev"></span>📺 STREAM</span><span id="pm-stream-t"></span></div><div class="bb"><div id="pm-stream-box" style="display:none"></div><div id="pm-stream-msg" class="dim">waiting for the event…</div></div></div>
    <div class="blk blk-veto" data-blk="veto"><div class="bt"><span><span class="grip" title="Drag to move this section">⠿</span><span class="chev"></span>🗳 VETO · LIVE LOG — GRID</span><span id="pm-veto-t"></span></div><div class="bb"><div class="tabs" id="pm-vtabs"></div><div id="pm-veto"></div><div id="pm-vlog"></div></div></div>
    </div>
    <div class="rz n"></div><div class="rz s"></div><div class="rz e"></div><div class="rz w"></div><div class="rz ne"></div><div class="rz nw"></div><div class="rz se"></div><div class="rz sw"></div>`;
    document.body.appendChild(hud); applyPrefs();
    const q = (id) => hud.querySelector('#' + id);
    q('pm-swap').onclick = (e) => { e.stopPropagation(); toggleSwap(); paint(); };
    q('pm-stream-open').onclick = (e) => { e.stopPropagation(); const st = streamNow(); W.open(st ? st.url : location.href, '_blank', 'noopener'); };
    q('pm-layout').onclick = (e) => { e.stopPropagation(); setLayout(layout() === 'h' ? 'v' : 'h'); };
    q('pm-menu').onclick = (e) => { e.stopPropagation(); menuOpen = !menuOpen; q('pm-dd').classList.toggle('open', menuOpen); };
    hud.addEventListener('click', (e) => { if (menuOpen && !e.target.closest('.menu')) { menuOpen = false; q('pm-dd').classList.remove('open'); } });
    q('pm-x').onclick = () => toggle(false);
    q('pm-auto').onclick = (e) => { prefs.autoWidgets = prefs.autoWidgets === false; savePrefs(); e.target.textContent = `${prefs.autoWidgets === false ? '☐' : '☑'} open GRID widgets hidden (no need for the Live Log / Map tabs)`; if (prefs.autoWidgets === false) Object.keys(auto).forEach(k => { try { auto[k].el.remove(); } catch {} delete auto[k]; }); };
    q('pm-snd-live').onclick = (e) => { S.sounds.live = !S.sounds.live; e.target.classList.toggle('on', S.sounds.live); };
    q('pm-poll').onclick = (e) => { S.polling = !S.polling; e.target.classList.toggle('on', S.polling); };
    q('pm-export').onclick = () => download(`pm-esports_${S.seriesId || 'series'}_${new Date().toISOString().replace(/[:.]/g, '-')}.json`, JSON.stringify(buildExport()));
    q('pm-pop').onclick = () => popOut();
    q('pm-reset').onclick = () => { ['w', 'h', 'mh', 'hw', 'hh', 'x', 'y', 'order', 'collapsed', 'sizes'].forEach(k => delete prefs[k]); savePrefs(); hud.style.cssText = ''; applyPrefs(); applySections(); };
    hud.addEventListener('click', (e) => {
      const t = e.target; const b = t.closest('button, .fold'); if (!b) return;
      const d = b.dataset || {};
      if (d.vtab) { prefs.vetoTab = d.vtab; savePrefs(); paint(); return; }
      if (d.head) { S.headlineKey = d.head; paint(); return; }
      if (d.f) { logFilter = d.f; paint(); return; } if (d.tab) { tab = d.tab; paint(); return; }
      if (d.copysid) { copyText(d.copysid); b.textContent = '✓ copied'; setTimeout(() => render(), 1200); return; }
      if (d.copyveto) {
        const verb = { ban: 'banned', pick: 'picked', decider: 'decider', side: 'chose' };
        copyText(S.veto.map(v => `${v.ts ? new Date(v.ts).toTimeString().slice(0, 5) + ' ' : ''}${v.team} ${verb[v.action] || v.action} ${v.action === 'side' ? `${v.side} on ${v.map}` : v.map}`).join('\n'));
        b.textContent = '✓ copied'; setTimeout(() => render(), 1200); return;
      }
    });
    // A click on a section's title (not on its grip) folds or unfolds it.
    hud.querySelectorAll('#pm-blocks > .blk > .bt').forEach(bt => bt.addEventListener('click', (e) => {
      if (e.target.closest('.grip') || e.target.closest('button')) return;
      const key = bt.parentElement.dataset.blk; prefs.collapsed = prefs.collapsed || {}; prefs.collapsed[key] = !isCollapsed(key); savePrefs(); applySections(); render();
    }));
    // A picture that does not load: an operator goes to the picture this script carries, then
    // to its initials; anything else is hidden. (Load errors do not bubble: caught on the way down.)
    hud.addEventListener('error', (e) => { const t = e.target; if (!t || t.tagName !== 'IMG') return; if (t.classList.contains('opi')) opPicFailed(t); else t.style.display = 'none'; }, true);
    drag(hud, hud.querySelector('.hd'));
    sectionDrag(); sectionResize(); resizeFrame(); applySections();
    render();
  }
  // Size: width and a MAXIMUM height (prefs.mh). The panel is as tall as its content up to
  // that maximum, so folding a section shortens it.
  // Side by side the panel has a fixed height (the sections share it) and its own width and
  // height, kept apart from the ones it has one section under the other.
  function applyPrefs() {
    if (hud.classList.contains('popped')) return;
    if (layout() === 'h') { hud.style.width = (prefs.hw || Math.min(innerWidth - 16, 1600)) + 'px'; hud.style.height = (prefs.hh || Math.min(innerHeight - 16, 520)) + 'px'; hud.style.maxHeight = ''; }
    else { hud.style.width = prefs.w ? prefs.w + 'px' : ''; hud.style.height = ''; hud.style.maxHeight = prefs.mh ? prefs.mh + 'px' : ''; }
    if (prefs.x != null) { hud.style.left = Math.min(prefs.x, Math.max(0, innerWidth - 120)) + 'px'; hud.style.top = Math.min(prefs.y, Math.max(0, innerHeight - 60)) + 'px'; hud.style.bottom = 'auto'; }
  }
  function setLayout(v) { prefs.layout = v; savePrefs(); applyPrefs(); applySections(); render(); }
  const BLOCKS = ['live', 'del', 'stream', 'veto'];
  // The stream starts folded: unfolding it is what starts the player.
  const isCollapsed = (k) => { const c = prefs.collapsed || {}; return Object.prototype.hasOwnProperty.call(c, k) ? !!c[k] : k === 'stream'; };
  // Two layouts: one section under the other (as before) or side by side. Sizes share one
  // dimension so nothing overlaps and no gaps open: one under the other, they all have the
  // panel's width and each has its own height; side by side, they all have the panel's
  // height and each has its own width. Each layout keeps its own sizes.
  const layout = () => prefs.layout === 'h' ? 'h' : 'v';
  const sizeOf = (k) => ((prefs.sizes || {})[layout()] || {})[k];
  function setSize(k, px) { prefs.sizes = prefs.sizes || {}; const L = layout(); prefs.sizes[L] = prefs.sizes[L] || {}; if (px == null) delete prefs.sizes[L][k]; else prefs.sizes[L][k] = Math.round(px); }
  function applySizes() {
    const h = layout() === 'h';
    hud.querySelectorAll('#pm-blocks > .blk').forEach(el => {
      const px = sizeOf(el.dataset.blk); const bb = el.querySelector('.bb');
      el.style.width = h && px ? px + 'px' : '';
      bb.style.height = !h && px ? px + 'px' : '';
      el.classList.toggle('sized', !!px);
    });
  }
  function applySections() {
    const box = hud.querySelector('#pm-blocks'); if (!box) return;
    const order = (prefs.order || []).filter(k => BLOCKS.includes(k)); BLOCKS.forEach(k => { if (!order.includes(k)) order.push(k); });
    order.forEach(k => box.appendChild(box.querySelector(`[data-blk="${k}"]`)));
    box.querySelectorAll('.blk').forEach(el => { const c = isCollapsed(el.dataset.blk); el.classList.toggle('collapsed', c); el.querySelector('.chev').textContent = c ? '▸' : '▾'; });
    hud.classList.toggle('lay-h', layout() === 'h');
    const lb = hud.querySelector('#pm-layout'); lb.textContent = layout() === 'h' ? '⇆' : '⇅';
    lb.title = layout() === 'h' ? 'Sections side by side — click to put them one under the other' : 'Sections one under the other — click to put them side by side';
    applySizes();
  }
  // The window the panel lives in: the page's, or the pop-out's.
  const hudWin = () => (hud && hud.ownerDocument && hud.ownerDocument.defaultView) || window;
  // A grip on the free edge of every section (the bottom one under the other, the right one
  // side by side): dragging it sets that section's height or width. A double click gives the
  // section back its natural size.
  function sectionResize() {
    const box = hud.querySelector('#pm-blocks');
    box.querySelectorAll('.blk').forEach(el => { const g = document.createElement('div'); g.className = 'rsz'; g.title = 'Drag to resize this section · double click: natural size'; el.appendChild(g); });
    box.addEventListener('dblclick', (e) => { const g = e.target.closest('.rsz'); if (!g) return; setSize(g.parentElement.dataset.blk, null); savePrefs(); applySizes(); });
    box.addEventListener('pointerdown', (e) => {
      const g = e.target.closest('.rsz'); if (!g || e.button > 0) return; e.preventDefault(); e.stopPropagation();
      const el = g.parentElement; const k = el.dataset.blk; const h = layout() === 'h'; const win = hudWin();
      const bb = el.querySelector('.bb'); const start = h ? el.getBoundingClientRect().width : bb.getBoundingClientRect().height; const p0 = h ? e.clientX : e.clientY;
      hud.classList.add('busy', h ? 'resizing-x' : 'resizing-y');
      const move = (ev) => { setSize(k, Math.max(h ? 200 : 40, start + (h ? ev.clientX : ev.clientY) - p0)); applySizes(); };
      const up = () => { win.removeEventListener('pointermove', move); win.removeEventListener('pointerup', up); hud.classList.remove('busy', 'resizing-x', 'resizing-y'); savePrefs(); };
      win.addEventListener('pointermove', move); win.addEventListener('pointerup', up);
    });
  }
  // Drag a section by its grip. While dragged it floats above the others (taken out of the
  // flow, exactly where it was) and a dashed placeholder holds its slot; the placeholder moves
  // as the pointer crosses the middle of another section, and the others slide (FLIP). On
  // release the section glides into the placeholder. The order is kept. Side by side, the same
  // happens along the width.
  function sectionDrag() {
    const box = hud.querySelector('#pm-blocks');
    box.addEventListener('pointerdown', (e) => {
      const grip = e.target.closest('.grip'); if (!grip || e.button > 0) return;
      const blk = grip.closest('.blk'); e.preventDefault();
      const X = layout() === 'h'; const win = hudWin();
      const cs = win.getComputedStyle(blk); const m0 = parseFloat(X ? cs.marginLeft : cs.marginTop) || 0;
      const start = (X ? blk.offsetLeft : blk.offsetTop) - m0, p0 = X ? e.clientX : e.clientY;
      const ph = blk.ownerDocument.createElement('div'); ph.className = 'blk-ph';
      if (X) ph.style.width = blk.offsetWidth + 'px'; else ph.style.height = blk.offsetHeight + 'px';
      blk.before(ph);
      if (X) { blk.style.width = blk.offsetWidth + 'px'; blk.style.left = start + 'px'; } else blk.style.top = start + 'px';
      blk.classList.add('dragging'); hud.classList.add('busy');
      const others = () => [...box.children].filter(x => x !== blk && x !== ph);
      const pos = (r) => X ? r.left : r.top;
      const flip = (fn) => { const first = new Map(others().map(x => [x, pos(x.getBoundingClientRect())])); fn(); others().forEach(x => { const d = first.get(x) - pos(x.getBoundingClientRect()); if (!d) return; x.style.transition = 'none'; x.style.transform = X ? `translateX(${d}px)` : `translateY(${d}px)`; win.requestAnimationFrame(() => { x.style.transition = ''; x.style.transform = ''; }); }); };
      const move = (ev) => {
        const p = X ? ev.clientX : ev.clientY;
        if (X) blk.style.left = (start + p - p0) + 'px'; else blk.style.top = (start + p - p0) + 'px';
        for (const x of others()) {
          const r = x.getBoundingClientRect(); const mid = X ? r.left + r.width / 2 : r.top + r.height / 2;
          const xBeforePh = !!(ph.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_PRECEDING);
          if (xBeforePh && p < mid) { flip(() => x.before(ph)); break; }
          if (!xBeforePh && p > mid) { flip(() => x.after(ph)); break; }
        }
      };
      const up = () => {
        win.removeEventListener('pointermove', move); win.removeEventListener('pointerup', up);
        blk.classList.add('dropping'); if (X) blk.style.left = (ph.offsetLeft - m0) + 'px'; else blk.style.top = (ph.offsetTop - m0) + 'px';
        setTimeout(() => {
          blk.classList.remove('dragging', 'dropping'); blk.style.top = ''; blk.style.left = ''; hud.classList.remove('busy');
          ph.replaceWith(blk);
          prefs.order = [...box.querySelectorAll('.blk')].map(x => x.dataset.blk); savePrefs(); applySizes();
        }, 170);
      };
      win.addEventListener('pointermove', move); win.addEventListener('pointerup', up);
    });
  }
  // Resize from any edge or corner (the browser's own grip sat in a corner the page edge hid).
  function resizeFrame() {
    hud.querySelectorAll('.rz').forEach(h => h.addEventListener('pointerdown', (e) => {
      if (hud.classList.contains('popped')) return; e.preventDefault(); e.stopPropagation();
      const d = [...h.classList].find(c => c !== 'rz'); const r = hud.getBoundingClientRect();
      // anchor by top-left while resizing, whatever it was before
      hud.style.left = r.left + 'px'; hud.style.top = r.top + 'px'; hud.style.bottom = 'auto';
      const sx = e.clientX, sy = e.clientY;
      const move = (ev) => {
        const dx = ev.clientX - sx, dy = ev.clientY - sy; let { left, top, width, height } = r;
        if (d.includes('e')) width = r.width + dx;
        if (d.includes('w')) { width = r.width - dx; left = r.left + dx; }
        if (d.includes('s')) height = r.height + dy;
        if (d.includes('n')) { height = r.height - dy; top = r.top + dy; }
        width = Math.max(360, Math.min(width, innerWidth)); height = Math.max(120, Math.min(height, innerHeight));
        const H = layout() === 'h';
        hud.style.width = width + 'px'; if (H) hud.style.height = height + 'px'; else hud.style.maxHeight = height + 'px'; hud.style.left = Math.max(0, left) + 'px'; hud.style.top = Math.max(0, top) + 'px';
        Object.assign(prefs, H ? { hw: Math.round(width), hh: Math.round(height) } : { w: Math.round(width), mh: Math.round(height) }, { x: Math.max(0, Math.round(left)), y: Math.max(0, Math.round(top)) });
      };
      const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); savePrefs(); };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    }));
  }
  function toggle(v) { visibleHud = v === undefined ? !visibleHud : v; if (hud) { hud.style.display = visibleHud ? 'flex' : 'none'; if (!visibleHud) paintStream(); else render(); } }
  function drag(el, handle) { let sx, sy, ox, oy, on = false; handle.addEventListener('mousedown', (e) => { if (el.classList.contains('popped') || e.target.closest('button,.dd,input')) return; on = true; sx = e.clientX; sy = e.clientY; const r = el.getBoundingClientRect(); ox = r.left; oy = r.top; e.preventDefault(); }); window.addEventListener('mousemove', (e) => { if (!on) return; const x = Math.max(0, ox + e.clientX - sx), y = Math.max(0, oy + e.clientY - sy); el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.bottom = 'auto'; prefs.x = x; prefs.y = y; }); window.addEventListener('mouseup', () => { if (on) savePrefs(); on = false; }); }
  function popOut() {
    if (popup && !popup.closed) { popup.focus(); return; }
    const w = W.open('', 'pmr6_popup', `popup=yes,width=${Math.max(460, hud.offsetWidth)},height=${Math.max(600, hud.offsetHeight + 40)}`); if (!w) { alert('Popup blocked — allow popups for polymarket.com'); return; }
    popup = w; w.document.open(); w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Polymarket Esports Scoreboard</title><style>html,body{margin:0;background:#0d1117;height:100%;overflow:hidden}</style></head><body></body></html>'); w.document.close();
    menuOpen = false; hud.querySelector('#pm-dd').classList.remove('open'); hud.classList.add('popped'); hud.style.cssText = ''; w.document.body.appendChild(w.document.adoptNode(hud)); resetStream();
    w.addEventListener('beforeunload', () => { if (!hud.classList.contains('popped')) return; hud.classList.remove('popped'); document.body.appendChild(document.adoptNode(hud)); applyPrefs(); popup = null; resetStream(); render(); });
    window.addEventListener('beforeunload', () => { try { w.close(); } catch {} }); render();
  }
  function render() { if (renderQueued) return; renderQueued = true; requestAnimationFrame(() => { renderQueued = false; paint(); }); }
  const sideTag = (txt) => { const sd = sideOf(txt); return sd ? `<span class="side side-${/^(CT|T|DEF|ATK)$/.test(sd) ? sd : 'X'}">${esc(sd)}</span>` : ''; };
  const colorOf = (id) => (S.colors[id] && S.colors[id].sideColor) || '#c9d1d9';
  // Team names wrap to two balanced lines first; only a name too long for two lines gets a
  // smaller font (and then "…").
  const nameCls = (n) => (n || '').length > 32 ? 'xlong' : (n || '').length > 24 ? 'long' : '';
  // Polymarket lists a market's two outcomes in its own order ("Weibo Gaming", "DarkZero
  // Esports"), which need not be the order series-state gives the teams ("DarkZero", "Weibo
  // Gaming" - match of 11 Nov: DarkZero's score sat above Weibo's price). The two are paired
  // by name: generic words and accents dropped, then exact > contained > shared word or
  // initials > same first letters. Reversed only when the crossed pairing scores higher.
  const nameKey = (n) => String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\b(e-?sports?|gaming|team|clan|club)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
  function nameSim(a, b) {
    const x = nameKey(a), y = nameKey(b); if (!x || !y) return 0;
    const xc = x.replace(/ /g, ''), yc = y.replace(/ /g, ''); if (xc === yc) return 4;
    if (xc.includes(yc) || yc.includes(xc)) return 3;
    const xt = x.split(' '), yt = y.split(' '), ini = (t) => t.map(w => w[0]).join('');
    if (xt.some(w => w.length > 1 && yt.includes(w)) || (xt.length > 1 && ini(xt) === yc) || (yt.length > 1 && ini(yt) === xc)) return 2;
    return xc.slice(0, 3) === yc.slice(0, 3) ? 1 : 0;
  }
  function outcomesReversed(outcomes, teams) {
    if (!outcomes || !teams || outcomes.length !== 2 || teams.length !== 2) return false;
    return nameSim(outcomes[0], teams[1]) + nameSim(outcomes[1], teams[0]) > nameSim(outcomes[0], teams[0]) + nameSim(outcomes[1], teams[1]);
  }
  const shortName = (n) => (n || '').replace(/\s+(Alienware|Esports|E-?sports|Gaming|Team)$/i, '').slice(0, 14);

  let paintAllKeys = [];
  function paint() {
    if (!hud || !visibleHud) return;
    const L = S.live; const game = L ? (currentGame(L) || { teams: L.teams, sequenceNumber: '-' }) : null;
    // Team order on screen: series-state's (the score row), or mirrored by the ⇄ button.
    // Everything else follows that order: ord() mirrors a pair, flipIf() mirrors every "a-b"
    // score inside a text. What comes from Polymarket (a market's outcomes and prices, gamma's
    // score record) is first put in the score row's order when its own is the other way round
    // (pmRev), then mirrored like the rest - hence the "!==" (one or the other, not both).
    const sw = swapped(); const ord = (arr) => sw ? arr.slice().reverse() : arr;
    const flipIf = (on, txt) => on ? String(txt ?? '').replace(/\b(\d+)-(\d+)\b/g, '$2-$1') : txt;
    const flipSc = (txt) => flipIf(sw, txt);
    const pmRev = (m) => !!(m && game && game.teams && outcomesReversed(m.outcomes, game.teams.map(t => t.name)));
    const ordPm = (m, arr) => pmRev(m) !== sw ? arr.slice().reverse() : arr;
    const gammaFlip = pmRev(S.market || S.pmMarkets.find(m => m.norm.key === 'match_winner') || S.pmMarkets[0]) !== sw;
    const gT = game ? ord(game.teams) : null;
    hud.querySelector('#pm-swap').classList.toggle('on', sw);
    hud.querySelector('#pm-sum').textContent = (!game && S.gamma && S.market) ? `${ord(S.market.outcomes).map(shortName).join(' vs ')} · gamma ${flipSc(S.gamma.score).split('|')[0] || '—'} · ${S.gamma.live ? 'live' : 'not live'}` : game ? `${shortName(gT[0].name)} ${gT[0].score}:${gT[1].score} ${shortName(gT[1].name)} · R${game.finished ? '—' : gT[0].score + gT[1].score + 1} · map ${game.sequenceNumber} · series ${ord(L.teams).map(x => x.score).join(':')}${L.started ? '' : ' · not started'}` : `series ${S.seriesId || '?'}`;
    // ---- real-time
    hud.querySelector('#pm-live-t').textContent = L ? `updated ${fmtT(S.liveT)}` : '';
    let html = '';
    if (!L && !S.gamma) html += '<div class="dim">waiting for series-state / gamma…</div>';
    if (L) { const [a, b] = gT; const roundNo = game.finished ? '—' : (a.score + b.score + 1); html += `<div class="score"><span class="tn r ${nameCls(a.name)}" style="color:${colorOf(a.id)}">${esc(a.name)}</span><span class="num">${a.score} : ${b.score}</span><span class="tn ${nameCls(b.name)}" style="color:${colorOf(b.id)}">${esc(b.name)}</span></div><div class="round"><b>ROUND ${roundNo}</b> · map ${game.sequenceNumber}${game.finished ? ' finished' : ''} · ${esc(L.format)} · series ${ord(L.teams).map(x => x.score).join(':')}${L.finished ? ' · SERIES FINISHED' : L.started ? '' : ' · NOT STARTED'}</div>`; }
    if (S.gamma) { const sc = String(flipIf(gammaFlip, S.gamma.score)).split('|'); html += `<div class="round" style="margin-top:${L ? 0 : 6}px"><span class="dim">Polymarket (gamma):</span> <b>${esc(sc[0] || '—')}</b>${sc[1] ? ` <span class="dim">series</span> <b>${esc(sc[1])}</b>` : ''}${sc[2] ? ` <span class="dim">${esc(sc[2])}</span>` : ''} · ${S.gamma.ended ? 'ended' : S.gamma.live ? '<span class="ok">live</span>' : '<span class="dim">not live</span>'}${S.gamma.period ? ` · period ${esc(S.gamma.period)}` : ''}${S.gamma.gridSeriesId ? '' : ' · <span class="bad">no GRID feed</span>'} <span class="dim">· ${fmtT(S.gammaT)}</span></div>`; }
    // A map already played (finished in series-state, or a side priced at 99%+) has nothing
    // left to show: its market goes away.
    const mapDone = (m) => { const n = (/^map(\d)_winner$/.exec(m.norm.key) || [])[1]; if (!n) return false; const gm = L && (L.games || []).find(x => x.sequenceNumber === +n); if (gm && gm.finished) return true; return (m.prices || []).some(p => p && p.mid != null && (p.mid >= 0.99 || p.mid <= 0.01)); };
    const winnerMkts = S.pmMarkets.filter(m => /^(match|map\d)_winner$/.test(m.norm.key) && !mapDone(m)).sort((a, b) => a.norm.key.localeCompare(b.norm.key));
    // Headline: the button the user pressed; otherwise the map being played (series-state,
    // else gamma's period "2/3"), then the match winner, then whatever is left.
    const periodMap = (/^(\d+)\//.exec((S.gamma && S.gamma.period) || '') || [])[1];
    const liveMap = game && game.sequenceNumber !== '-' && !game.finished ? game.sequenceNumber : (periodMap ? +periodMap : null);
    const headline = winnerMkts.find(m => m.norm.key === S.headlineKey) || (liveMap && winnerMkts.find(m => m.norm.key === `map${liveMap}_winner`)) || (S.market && !mapDone(S.market) ? S.market : null) || winnerMkts[0];
    if (winnerMkts.length > 1) html += `<div style="display:flex;gap:4px;justify-content:center;margin-top:4px">${winnerMkts.map(m => `<button class="sm ${headline && m.norm.key === headline.norm.key ? 'on' : ''}" data-head="${esc(m.norm.key)}">${esc(m.norm.label)}</button>`).join('')}</div>`;
    if (headline) {
      const P = headline.prices;
      const seen = P.some(p => p.bookSeen), tight = P.some(p => p.q === 'tight'), wide = !tight && P.some(p => p.q === 'wide');
      // The decimal carries a bookmaker's margin (MARGIN, split evenly over the two sides), so
      // it reads like a Raiden / kiki price; hovering it shows the raw fair odds (1 / mid).
      html += `<div class="pmodds">${ordPm(headline, headline.outcomes.map((o, i) => { const p = P[i]; const live = p.q === 'tight' || !seen; return `<div class="o"><div class="dim">${esc(o)}</div><b class="${live ? '' : 'dim'}">${live ? pct(p.mid) : '--'}</b> <span title="${live ? `fair ${dec(p.mid)} (no margin) · shown with ${Math.round(MARGIN * 100)}% margin` : 'no price'}" style="cursor:help;border-bottom:1px dotted #8b949e">→ ${live ? decM(p.mid) : '--'}</span><br><small>bid ${pct(p.ebid ?? p.bid)} · ask ${pct(p.eask ?? p.ask)}${live ? ` · fair ${dec(p.mid)}` : ''}</small></div>`; })).join('')}</div>`;
      // Say it in words too: a market that is not being priced must never read as a price.
      // The status sits in a slot of fixed height (two lines, each cut with "…" if the panel
      // is narrow, full text on hover) that is there in every state, priced or not. Up to
      // 0.10.4 a priced market had no line, NO QUOTES one and WIDE SPREAD three, so a book
      // that opens and closes every few seconds made the whole panel jump each time.
      const lt = P.filter(p => p.lastT).sort((x, y) => y.lastT - x.lastT)[0];
      const asks = P.some(p => p.eask) ? `page buttons (ask) ${ordPm(headline, P.map(p => p.eask ? (1 / p.eask).toFixed(2) : '--')).join(' / ')}` : '';
      const lastTxt = lt ? `last trade ${headline.outcomes[P.indexOf(lt)]} ${pct(lt.last)} ${fmtT(lt.lastT)}` : '';
      const detail = [asks, lastTxt].filter(Boolean).join(' · ');
      const sp = P[0] && P[0].ebid != null && P[0].eask != null ? `spread ${((P[0].eask - P[0].ebid) * 100).toFixed(1)} pts` : 'one-sided book';
      let st, tip;
      if (wide) { st = '<span class="bad">WIDE SPREAD — no real price right now</span>'; tip = 'Only far-off orders are left in the book, so its middle is not a price. Polymarket\'s buttons show the ask of each side.'; }
      else if (seen && !tight) { st = '<span class="bad">NO QUOTES — Polymarket is not offering a price right now</span>'; tip = 'The order book of this market is empty (paused, or nobody is quoting).'; }
      else if (!seen) { st = '<span class="dim">last price from gamma · waiting for the order book</span>'; tip = 'Polymarket\'s reference price; replaced as soon as the live order book arrives.'; }
      else { st = `<span class="ok">● priced</span> <span class="dim">· ${sp}</span>`; tip = 'Bid and ask are close enough for their middle to be a price.'; }
      html += `<div class="pmst"><div title="${esc(tip)}">${st}</div><div class="dim" title="${esc(detail)}">${detail ? esc(detail) : '&nbsp;'}</div></div>`;
    }
    else html += `<div class="dim" style="margin-top:4px">market: loading…</div>`;
    html += `<div class="ev">${S.liveChanges.slice().reverse().map(e => `<div><span class="dim">${fmtT(e.t)}</span> <span class="${e.cls || ''}">${esc(flipIf(/^GAMMA score/.test(e.text) ? gammaFlip : sw, e.text))}</span></div>`).join('')}</div>`;
    setHTML(hud.querySelector('#pm-live'), html);

    // ---- veto
    const vst = !S.seriesId ? 'no GRID series for this event' : S.veto.length ? `${S.veto.length} steps${S.gridLastMsg ? '' : ' · saved'}`
      : S.gridLastMsg ? 'Connected — no veto yet' : /open/.test(S.sockState.log || '') ? 'Connected — GRID has sent nothing yet' : 'Not connected yet — waiting for GRID';
    hud.querySelector('#pm-veto-t').textContent = vst;
    // GRID series id, with a copy button.
    let vh = S.seriesId ? `<div class="veto-sid">GRID series <b>${esc(S.seriesId)}</b> <button class="sm" data-copysid="${esc(S.seriesId)}" title="Copy the GRID series id">⧉ copy</button>${S.veto.length ? ' <button class="sm" data-copyveto="1" title="Copy the veto as text, one step per line">⧉ copy veto</button>' : ''}</div>` : '';
    if (!S.veto.length) {
      const st = S.sockState.log || 'not opened';
      vh += `<div class="dim">${esc(vst)}</div><div class="dim">page live log: ${S.pageLogSeen ? 'seen ' + fmtT(S.pageLogSeen) : 'not seen — open the page’s "Live Log" tab (Polymarket shows it once the match is live)'} · our own socket: ${esc(st)}</div>`;
      const frames = Object.keys(S.relayFrames || {});
      vh += `<div class="dim">widget frames heard: ${frames.length ? frames.length + ' · ' + (S.relayMsgs || 0) + ' GRID msgs relayed' : 'none (the script is not running inside the widget iframe)'}${S.relayRejected ? ` · ${S.relayRejected} rejected from origin ${esc(S.relayRejectedOrigin)}` : ''}</div>`;
    }
    else {
      const sideCls = (s) => s === 'CT' ? 'vct' : s === 'T' ? 'vt' : '';
      const act = { ban: 'banned', pick: 'picked', decider: 'decider', side: 'side' };
      vh += '<div class="veto-steps">' + S.veto.map(v => `<div><span class="dim">${v.ts ? fmtT(Date.parse(v.ts)) : ''}</span> <b${v.teamId ? ` style="color:${(S.colors[v.teamId] && S.colors[v.teamId].teamColor) || '#c9d1d9'}"` : ''}>${esc(v.team)}</b> <span class="va va-${v.action}">${act[v.action]}</span> ${v.action === 'side' ? `<span class="${sideCls(v.side)}">${esc(v.side)}</span> <span class="dim">on</span> ` : ''}${esc(v.map)}</div>`).join('') + '</div>';
      const maps = vetoMaps(S.veto);
      if (maps.length) vh += '<table class="veto-maps"><tr><th>#</th><th>map</th><th>picked by</th><th>side choice</th></tr>' + maps.map(m => `<tr><td>${m.seq}</td><td><b>${esc(m.map)}</b></td><td>${m.by === 'decider' ? '<span class="dim">decider</span>' : esc(m.by)}</td><td>${m.sides.length ? m.sides.map(x => `${esc(x.team)} <span class="${sideCls(x.side)}">${esc(x.side)}</span>`).join(', ') : '<span class="dim">—</span>'}</td></tr>`).join('') + '</table>';
    }
    const vtab = prefs.vetoTab === 'log' ? 'log' : 'veto';
    setHTML(hud.querySelector('#pm-vtabs'), `<button class="sm ${vtab === 'veto' ? 'on' : ''}" data-vtab="veto">Veto${S.veto.length ? ' · ' + S.veto.length : ''}</button><button class="sm ${vtab === 'log' ? 'on' : ''}" data-vtab="log">Live log · ${S.log.length}</button>`);
    hud.querySelector('#pm-veto').style.display = vtab === 'veto' ? '' : 'none';
    hud.querySelector('#pm-vlog').style.display = vtab === 'log' ? '' : 'none';
    setHTML(hud.querySelector('#pm-veto'), vh);
    if (vtab === 'log') {
      const rows = S.log.filter(e => logFilter === 'all' || e.cat === logFilter || (logFilter === 'rounds' && /^Round|won Round|Game \d|Series/.test(e.text))).slice(-200).reverse();
      setHTML(hud.querySelector('#pm-vlog'), `<div class="log" style="max-height:none"><div class="cap"><span class="dim">${S.log.length} entries · newest first</span><span>${['all', 'rounds', 'Kills', 'Objectives', 'Other'].map(f => `<button class="sm ${logFilter === f ? 'on' : ''}" data-f="${f}">${f}</button>`).join(' ')}</span></div>` +
        (rows.length ? rows.map(e => `<div><span class="dim">${esc(e.gameTime || '')} ${e.ts ? fmtT(Date.parse(e.ts)) : ''}</span> <span class="${esc(e.cat)}">${esc(e.text)}</span></div>`).join('') : '<div class="dim">no live log yet</div>') + '</div>');
    }

    paintDelayed(game, sw);
    paintStream();
  }

  // ---------------------------------------------------------------- delayed (GRID widgets)
  // Small drawings, all inline so they take the colour of the side they sit in.
  const SKULL = '<path d="M8 1.5c-3.3 0-5.6 2.3-5.6 5.3 0 1.8.8 3 1.8 3.7v1.6c0 .6.5 1.1 1.1 1.1h5.4c.6 0 1.1-.5 1.1-1.1v-1.6c1-.7 1.8-1.9 1.8-3.7 0-3-2.3-5.3-5.6-5.3z"/><circle cx="5.8" cy="7" r="1.5" class="eye"/><circle cx="10.2" cy="7" r="1.5" class="eye"/><path d="M7.2 10.4h1.6v2.4H7.2z" class="eye"/>';
  const skullIcon = (title) => `<svg class="dskull" viewBox="0 0 16 14" width="16" height="14"><title>${esc(title)}</title>${SKULL}</svg>`;
  // Kills in the round, as a hand of cards: one card per kill up to three, the count on the
  // front one. Our own drawing of the idea, kept simple so it reads at 24px.
  function killCards(n) {
    if (!n) return '';
    const back = Math.min(n, 3) - 1; let s = `<svg class="dcards" viewBox="0 0 34 26" width="34" height="26"><title>${n} kill${n === 1 ? '' : 's'} this round</title>`;
    for (let i = back; i >= 1; i--) s += `<rect class="cb" x="15" y="3" width="15" height="21" rx="2.4" transform="rotate(${-14 * i} 22.5 26) translate(${-1.5 * i} 0)"/>`;
    return s + `<rect class="cf" x="15" y="3" width="15" height="21" rx="2.4"/><g class="cs" transform="translate(18.3 4.8) scale(.52)">${SKULL}</g><text class="cn" x="22.5" y="22" text-anchor="middle">${n}</text></svg>`;
  }
  const kdaHtml = (v) => esc(v || '').replace(/\//g, '<i>|</i>');
  // An operator's picture: GRID's, else the one this script carries, else a box with the
  // initials. A picture that failed once is not asked for again (the table is redrawn often).
  const badPics = new Set(); const notedOps = new Set();
  function opHtml(op) {
    if (!op) return '';
    const tip = op.label && op.label !== op.name ? `${op.name} · GRID: ${op.label}` : op.name;
    const fb = op.fallback || '';
    const src = op.iconUrl && !badPics.has(op.iconUrl) ? op.iconUrl : fb && !badPics.has(fb) ? fb : '';
    if (!src) return `<span class="opini" title="${esc(tip)}">${esc(op.initials)}</span>`;
    return `<img class="opi" src="${esc(src)}" alt="${esc(op.name)}" title="${esc(tip)}" data-fb="${src === fb ? '' : esc(fb)}" data-op="${esc(op.id || op.name)}" data-name="${esc(op.name)}" referrerpolicy="no-referrer">`;
  }
  function opPicFailed(img) {
    const failed = img.getAttribute('src'); badPics.add(failed);
    const id = img.dataset.op, name = img.dataset.name, fb = img.dataset.fb;
    if (id && !notedOps.has(id + failed)) { notedOps.add(id + failed); console.warn(TAG, `operator picture did not load: ${name} (${id})${/^https:/.test(failed) ? ' from GRID' : ' carried by the script'}${fb ? ', using the one the script carries' : ''}`); }
    if (fb && !badPics.has(fb)) { img.dataset.fb = ''; img.src = fb; return; }
    const box = img.ownerDocument.createElement('span'); box.className = 'opini'; box.title = img.title; box.textContent = (name || '?').split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase(); img.replaceWith(box);
  }
  const prettyMap = (n) => String(n || '').replace(/[_]+/g, ' ').replace(/\s*\b(v\d+|mod)\b/gi, '').replace(/^(de|cs) /i, '').trim();
  // A background for the map: the picture this script carries for it (@resource), else a
  // quiet colour that is always the same for the same map.
  function mapBackground(name) {
    const key = mapKey(name); if (!key) return { css: '', tip: '' };
    const game = gameOfSlug(S.slug);
    const order = Object.keys(MAP_PICS).filter(g => g === game).concat(Object.keys(MAP_PICS).filter(g => g !== game));
    // The game's own pictures first; the same map before a name that only starts alike.
    for (const want of [2, 1]) for (const g of order) { const hit = MAP_PICS[g].find(p => mapFit(p, name) === want); const u = hit ? resUrl(`map_${g}_${hit}`) : ''; if (u) return { css: `url("${u}")`, tip: `Background: ${g} ${hit}`, img: true }; }
    let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) % 360;
    return { css: `linear-gradient(135deg,hsl(${h} 38% 24%),hsl(${(h + 50) % 360} 32% 12%))`, tip: 'No picture for this map', img: false };
  }

  function paintDelayed(game, sw) {
    // The middle value of the last samples: one late entry (a backlog, a hiccup) must not move it.
    const sorted = S.delaySamples.slice().sort((x, y) => x - y);
    const measured = sorted.length ? Math.round(sorted[Math.floor(sorted.length / 2)]) : null;
    hud.querySelector('#pm-del-t').textContent = `${S.gridStatus} · score ${S.boardDelay === 0 ? 'live' : S.boardDelay != null ? S.boardDelay + 's' : '?'} · players ${measured != null ? '~' + measured : S.declaredDelay ?? '?'}s`;
    const sb = S.scoreboard, tb = S.teamsBoard; let dHead = '', dMeta = '', dTabs = '', dTable = '';
    const bg = hud.querySelector('#pm-mapbg');
    if (!sb && !tb) {
      dHead = `<div class="dim">${S.gridStatus === 'idle' ? 'waiting for seriesId…' : 'no widget data yet (' + esc(S.gridStatus) + ')'}</div>`;
      if (bg.dataset.k) { bg.dataset.k = ''; bg.style.backgroundImage = ''; bg.className = 'mapbg'; }
    } else {
      const g = sb && (sb.games || [])[sb.activeGameIndex || 0];
      // A team's colour is its side's. CS2: taken from the side label itself (CT blue, T yellow),
      // so name and tag always agree and switch in the same frame. Other games keep GRID's
      // team_colors, then the scoreboard's own side colour.
      const sideColor = (gt) => { if (!gt) return '#c9d1d9'; const sd = sideOf(gt.infoText && gt.infoText.text); if (sd === 'CT') return '#58a6ff'; if (sd === 'T') return '#e3b341'; const c = S.colors[gt.id] && S.colors[gt.id].sideColor; if (c) return c; const ic = gt.infoText && gt.infoText.color; return /^#[0-9a-f]{3,8}$/i.test(ic || '') ? ic : '#c9d1d9'; };
      const logoOf = (id) => { const a = ((sb && sb.series && sb.series.teams) || []).find(x => x.id === id); const b = ((tb && tb.teams) || []).find(x => x.id === id); const u = (a && a.logoUrl) || (b && b.iconUrl) || ''; return /^https:\/\/cdn\.grid\.gg\//.test(u) ? u : ''; };
      const logo = (id, cls) => { const u = logoOf(id); return u ? `<img class="tlogo ${cls || ''}" src="${esc(u)}" alt="" referrerpolicy="no-referrer">` : ''; };
      const rs = roundState(S.log);
      // The delayed blocks keep each team on the side it has in the real-time row: GRID's
      // scoreboard order is turned round when its two team ids are the real-time ones crossed.
      const rtIds = game && game.teams && game.teams.length === 2 ? game.teams.map(t => String(t.id)) : null;
      const crossed = (arr) => !!(rtIds && arr && arr.length === 2 && String(arr[0].id) === rtIds[1] && String(arr[1].id) === rtIds[0]);
      const ordD = (arr) => crossed(arr) !== sw ? arr.slice().reverse() : arr;

      if (g) {
        const [a, b] = ordD(g.teams); const nm = (id) => (S.teamsBoard?.teams || sb.series?.teams || []).find(x => x.id === id)?.name || id;
        dHead = `<div class="dsc"><div class="dt l" style="color:${sideColor(a)}">${logo(a.id)}<span class="dtn ${nameCls(nm(a.id))}" title="${esc(nm(a.id))}">${esc(nm(a.id))}</span>${sideTag(a.infoText?.text)}</div>` +
          `<div class="dnum"><b style="color:${sideColor(a)}">${a.score}</b><i>:</i><b style="color:${sideColor(b)}">${b.score}</b></div>` +
          `<div class="dt r" style="color:${sideColor(b)}">${sideTag(b.infoText?.text)}<span class="dtn ${nameCls(nm(b.id))}" title="${esc(nm(b.id))}">${esc(nm(b.id))}</span>${logo(b.id)}</div></div>`;
        // The line under the score is rewritten every second (the clock), so it holds no picture.
        let clockTxt = '';
        if (S.clock) { let sec = S.clock.seconds; if (S.clock.ticking) { const el = (now() - S.clock.recvT) / 1000; sec = S.clock.backwards ? sec - el : sec + el; } clockTxt = `⏱ ${mmss(sec)}${S.clock.ticking ? '' : ' (paused)'}`; }
        // Bomb planted: the clock itself becomes the marker, a red pill that blinks. Rewriting
        // the line restarts a CSS animation, hence the negative delay that keeps it in phase.
        if (rs.bomb) clockTxt = `<span class="bomb" style="animation-delay:-${now() % 1000}ms" title="${esc(rs.bomb.by ? 'bomb planted by ' + rs.bomb.by : 'bomb planted')}">💣 ${S.clock ? clockTxt.replace('⏱ ', '') : 'BOMB'}</span>`;
        const rawMap = g.centeredInfoText || g.mapName || ''; const mb = mapBackground(g.mapName || g.centeredInfoText);
        dMeta = `<b>ROUND ${S.delayedRound ?? (a.score + b.score + 1)}</b><span class="dot">·</span><span${mb.tip ? ` title="${esc(mb.tip)}"` : ''}>${esc(prettyMap(rawMap))}</span>${clockTxt ? `<span class="dot">·</span><b class="dclock">${clockTxt}</b>` : ''}<span class="dot">·</span>${S.boardDelay === 0 ? '<span class="dchip live" title="GRID sends the score, the sides and the round clock without delay. The players, the kills and the live log below arrive later.">LIVE</span>' : `<span class="dchip" title="GRID is sending the score and the clock with this delay.">DELAYED${S.boardDelay != null ? ' ' + S.boardDelay + 's' : ''}</span>`}${g.status ? ` <span class="dim">${esc(g.status)}</span>` : ''}`;
        const k = mb.css; if (bg.dataset.k !== k) { bg.dataset.k = k; bg.style.backgroundImage = k; bg.className = 'mapbg' + (mb.img ? ' pic' : ''); }
      }

      if (tb) {
        const behind = measured != null ? measured : S.declaredDelay;
        dTabs = `<div class="tabs"><button data-tab="players" class="${tab === 'players' ? 'on' : ''}">Players</button><button data-tab="loadout" class="${tab === 'loadout' ? 'on' : ''}">Loadout</button><span class="sp"></span>${behind ? `<span class="dchip" title="Players, K/D/A, kills, who is alive and the bomb come from GRID's delayed feeds: what you see here happened about this long ago.">PLAYERS ${measured != null ? '~' : ''}${behind}s BEHIND</span>` : ''}</div>`;
        const all = (tb.teams || []).flatMap(tm => tm.players || []);
        const hasHp = all.some(p => p.primaryFillBar);
        // An operator is a character that is not just the side's name (CS2 sends "Terrorist").
        const hasOp = all.some(p => p.character && p.character.label && !/terrorist/i.test(p.character.label));
        const hpOf = (p) => p.primaryFillBar ? Math.round((p.primaryFillBar.fillFraction || 0) * 100) : null;
        const deadOf = (p) => { const hp = hpOf(p); return hp != null ? hp === 0 : (rs.known && isDead(rs, p)); };
        const nameOf = (p) => 'n:' + String(p.name || '').toLowerCase();
        dTable = `<div class="dteams${hasOp ? ' has-op' : ''}${hasHp ? ' has-hp' : ''}${tab === 'loadout' ? ' is-lo' : ''}">`;
        for (const team of ordD(tb.teams || [])) {
          const gt = g ? g.teams.find(x => x.id === team.id) : null; const side = gt && gt.infoText ? gt.infoText.text : ''; const kda = (team.dataPoints || []).find(d => d.label === 'K/D/A')?.value || '';
          const players = team.players || [];
          const alive = (hasHp || rs.known) && tab === 'players' ? `<i class="sep">|</i><span class="dal"><span class="lbl">ALIVE </span><b>${players.filter(p => !deadOf(p)).length}/${players.length}</b></span>` : '';
          const caps = tab === 'players' ? `<span class="dcap c">${hasOp ? '<span class="w">OPERATOR</span><span class="n">OP</span>' : ''}</span><span class="dcap c">K / D / A</span><span class="dcap"></span><span class="dcap r">${hasHp ? 'HP' : ''}</span>` : `<span class="dcap c">${hasOp ? '<span class="w">OPERATOR</span><span class="n">OP</span>' : ''}</span><span class="dcap">LOADOUT</span>`;
          dTable += `<div class="dteam" style="--sc:${gt ? sideColor(gt) : colorOf(team.id)}"><div class="dband drow"><span class="dbl">${logo(team.id, 'sm')}<span class="dbn" title="${esc(team.name)}">${esc(team.name)}</span>${sideTag(side)}${kda && tab === 'players' ? `<i class="sep dkt">|</i><span class="dkt" title="Team K/D/A">${esc(kda)}</span>` : ''}${alive}</span>${caps}</div>`;
          for (const p of players) {
            const hp = hpOf(p), dead = deadOf(p);
            const opCell = hasOp ? opHtml(operatorOf(p.character)) : '';
            const head = `<span class="dn" title="${esc(p.name)}">${esc(p.name)}</span><span class="dop">${opCell}</span>`;
            if (tab === 'players') {
              const by = dead && rs.known ? (rs.dead.get(p.id) ?? rs.dead.get(nameOf(p)) ?? '') : '';
              const rk = rs.known ? (rs.kills.get(p.id) || rs.kills.get(nameOf(p)) || 0) : 0;
              let st;
              if (dead) st = skullIcon(by ? 'killed by ' + by : 'dead');
              else if (hp != null) st = `<span class="hpw"><span class="hp"><i style="width:${hp}%;background:${hp > 50 ? '#3fb950' : hp > 20 ? '#d29922' : '#ff7b72'}"></i></span><span class="hpn">${hp}</span></span>`;
              else st = rs.known ? '<span class="dpill" title="alive"></span>' : '';
              dTable += `<div class="drow${dead ? ' dead' : ''}">${head}<span class="dk">${kdaHtml((p.dataPoints || []).find(d => d.label === 'K/D/A')?.value)}</span><span class="dcw">${killCards(rk)}</span><span class="dst">${st}</span></div>`;
            } else { const items = (p.items || []).map(i => i.label).filter(Boolean).join(', '); dTable += `<div class="drow${dead ? ' dead' : ''}">${head}<span class="dlo" title="${esc(items)}">${esc(items)}</span></div>`; }
          }
          dTable += '</div>';
        }
        dTable += '</div>';
      }
    }
    setHTML(hud.querySelector('#pm-del-head'), dHead); setHTML(hud.querySelector('#pm-del-meta'), dMeta); setHTML(hud.querySelector('#pm-del-tabs'), dTabs); setHTML(hud.querySelector('#pm-del-table'), dTable);
  }


  // ---------------------------------------------------------------- stream
  // The official player of the event's broadcast, as a frame of this page (Polymarket's own
  // page shows the same players). Folded, hidden or without a stream, the frame is removed, so
  // nothing plays out of sight. It starts muted.
  const streamNow = () => S.gamma ? streamOf(S.gamma.source) : null;
  function resetStream() { const box = hud && hud.querySelector('#pm-stream-box'); if (box) { box.dataset.src = ''; box.innerHTML = ''; } }
  function paintStream() {
    if (!hud) return;
    const st = streamNow(); const box = hud.querySelector('#pm-stream-box');
    const want = st && visibleHud && !isCollapsed('stream');
    // Twitch wants the site the player sits in: this page's (the pop-out is this page's too).
    const url = want ? st.player(location.hostname) : '';
    if (box.dataset.src !== url) { box.dataset.src = url; box.innerHTML = url ? `<iframe src="${esc(url)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="stream"></iframe>` : ''; }
    let host = ''; try { host = new URL(S.gamma ? S.gamma.source : '').hostname.replace(/^www\./, ''); } catch (e) { /* none */ }
    hud.querySelector('#pm-stream-t').textContent = st ? `${st.label} · ${st.channel}` : S.gamma ? 'no stream for this event' : '';
    box.style.display = st ? '' : 'none';
    const msg = hud.querySelector('#pm-stream-msg');
    msg.textContent = st ? '' : !S.gamma ? 'waiting for the event…' : `This event names no stream${host ? ` (its source is ${host})` : ''}. ▶ opens this match's page in a new tab instead.`;
    const b = hud.querySelector('#pm-stream-open'); b.title = st ? `Open the stream (${st.label} · ${st.channel}) in a new tab` : 'Open this match page in a new tab (this event names no stream)';
  }


  window.addEventListener('keydown', (e) => { if (e.ctrlKey && e.shiftKey && e.code === 'KeyR') { e.preventDefault(); toggle(); } }, true);
  function resetForNewEvent() {
    try { if (S.clobWs) S.clobWs.close(); } catch {} S.clobWs = null;
    try { if (S.gridOwn) Object.values(S.gridOwn).forEach(ws => ws.close()); } catch {} S.gridOwn = null; S.gridStatus = 'idle'; S.gridLastMsg = 0; S.gridFirstMsg = 0;
    // Remember the series just left (its frames keep talking for a while) and take down our
    // own hidden widget frames for it right away.
    S.prevSeriesId = S.seriesId || S.prevSeriesId || null;
    Object.keys(auto).forEach(k => { try { auto[k].el.remove(); } catch {} delete auto[k]; });
    S.market = null; S.pmMarkets = []; S.seriesId = null; S.gamma = null; S.gammaT = 0;
    // The real-time score too: up to 0.8.2 it stayed on screen after a switch, so the
    // previous match's score was shown until the new series-state arrived (or a reload).
    S.live = null; S.liveT = 0; S.headlineKey = null; S.pageLogSeen = 0; S.sockState = {}; S.declaredDelay = null; S.boardDelay = null;
    S.scoreboard = null; S.teamsBoard = null; S.colors = {}; S.log = []; S.veto = []; S.clock = null; S.delayedRound = null;
    S.frames = []; S.states = []; S.liveChanges = []; S.gammaLog = []; S.delaySamples = []; S.b365T = 0;
    Object.keys(cache).forEach(k => delete cache[k]);
    clearInterval(S.pollTimer); S.pollTimer = null;
    loadMarket();
    pushLive('switched event — board reset', 'info'); render();
  }
  function onReady() {
    buildHud(); loadMarket();
    setInterval(render, 1000);
    setInterval(ensureWidgetFrames, 5000);
    // Polymarket is a single-page app: a new match is a pushState, not a load. React to the
    // navigation itself, and keep a 1s check for anything that changes the URL some other way.
    const checkSlug = () => { if (slugFromUrl() !== S.slug) resetForNewEvent(); };
    setInterval(() => { checkSlug(); if (S.live && !S.live.started) connectGrid(false); }, 1000);
    try {
      for (const k of ['pushState', 'replaceState']) { const orig = W.history[k]; W.history[k] = function () { const r = orig.apply(this, arguments); setTimeout(checkSlug, 0); return r; }; }
      W.addEventListener('popstate', () => setTimeout(checkSlug, 0));
    } catch {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady); else onReady();
  W.__pmR6 = { state: S, export: buildExport, setSeries: setManualSeries, clearSeries: clearManualSeries };
  console.log(TAG, 'v0.12.0 installed (Ctrl+Shift+R toggles · Ctrl+Shift+G sets a GRID series id)');
})();
