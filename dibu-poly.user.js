// ==UserScript==
// @name         DibuPoly
// @namespace    DibuVerse
// @version      0.13.2
// @description  Polymarket esports scoreboard: real-time score and odds, GRID's live score and players, the veto, the live log and the stream
// @author       Dibujito
// @icon         data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%A6%AD%3C/text%3E%3C/svg%3E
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

// DibuPoly: the scoreboard over Polymarket's esports matches.
(function () {
  'use strict';
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  // Polymarket's GRID widgets live in frames on vendor.polymarket.com (/grid/1/widget.html),
  // and those frames open the GRID sockets. Inside such a frame this script only passes every
  // GRID message on to the match page.
  if (W.top !== W.self) {
    if (/polymarket\.com$/.test(location.host) && /^\/grid\//.test(location.pathname)) {
      try { W.top.postMessage({ tag: 'pm-grid-relay:v1', hello: location.href }, '*'); } catch { /* top gone */ }
      const FrameWS = W.WebSocket;
      const Relay = function (url, protocols) {
        const ws = protocols === undefined ? new FrameWS(url) : new FrameWS(url, protocols);
        if (/api\.grid\.gg\/widgets/.test(String(url))) {
          ws.addEventListener('message', (e) => {
            const send = (data) => { try { W.top.postMessage({ tag: 'pm-grid-relay:v1', url: String(url), data }, '*'); } catch { /* top gone */ } };
            if (typeof e.data === 'string') send(e.data); else if (e.data && typeof e.data.text === 'function') e.data.text().then(send);
          });
        }
        return ws;
      };
      Relay.prototype = FrameWS.prototype; ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED'].forEach((k) => { Relay[k] = FrameWS[k]; });
      W.WebSocket = Relay;
      // Weapons: GRID sends no loadout in the data feed, but the game-overview widget draws each
      // player's current weapon as an icon whose file name is the weapon. We read that name from
      // this frame's own DOM and pass just the text to the match page (no images for now).
      if (/[?&]type=game-overview\b/.test(location.search)) {
        const WEAP = new Set(['classic','shorty','frenzy','ghost','sheriff','stinger','spectre','bucky','judge','bulldog','guardian','phantom','vandal','marshal','outlaw','operator','ares','odin','melee','knife','deagle','glock','usp','p250','fiveseven','tec9','cz75a','p2000','elite','revolver','mac10','mp9','mp7','mp5sd','ump45','p90','bizon','nova','xm1014','sawedoff','mag7','m249','negev','galilar','famas','ak47','m4a4','m4a1','aug','sg556','ssg08','awp','g3sg1','scar20','taser']);
        const stemOf = (src) => (String(src || '').split('?')[0].split('/').pop() || '').replace(/\.\w+$/, '').toLowerCase();
        const allRoots = () => { const out = []; (function walk(n) { try { n.querySelectorAll('*').forEach((el) => { if (el.shadowRoot) { out.push(el.shadowRoot); walk(el.shadowRoot); } }); } catch { /* detached */ } })(document); return out; };
        let dumped = false;
        setInterval(() => {
          try {
            const map = {}, dbg = [];
            for (const root of allRoots()) {
              for (const im of root.querySelectorAll('img')) {
                const src = im.currentSrc || im.src || ''; const stem = stemOf(src);
                if (!(/\/weapons?\//i.test(src) || WEAP.has(stem))) continue;
                let row = im;
                for (let i = 0; i < 8 && row; i++) {
                  const t = (row.innerText || '').trim();
                  const m = t.match(/^(\S+)\s+\d+\s*[\/|]\s*\d+\s*[\/|]\s*\d+/);
                  if (m && t.length < 90) { map[m[1].toLowerCase()] = stem; dbg.push(m[1] + '=' + stem); break; }
                  row = row.parentElement;
                }
              }
            }
            if (Object.keys(map).length) {
              try { W.top.postMessage({ tag: 'pm-grid-loadout:v1', loadout: map }, '*'); } catch { /* top gone */ }
              if (!dumped) { dumped = true; try { console.log('[DibuPoly] loadout read from game-overview:', dbg.join(', ')); } catch { /* no console */ } }
            }
          } catch { /* keep polling */ }
        }, 800);
      }
    }
    return;
  }

  const PolyShared = (function () {
    const module = { exports: {} }; const exports = module.exports;
    const require = (n) => {  throw new Error('not in the userscript: ' + n); };
    // Shared: the pure rules of the Polymarket scoreboard. No window, no network, no storage, so
    // the same file runs in the app (the engine) and in the scoreboard window (the panel).
    // Ported from the userscript 0.10.9; the comments keep the match or capture each rule came from.
    (function (root, factory) {
      if (typeof module === 'object' && module.exports) module.exports = factory();
      else root.PolyShared = factory();
    })(typeof self !== 'undefined' ? self : this, function () {
    'use strict';
    const fmtT = (t) => new Date(t).toLocaleTimeString('en-GB', { hour12: false });
    const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const mmss = (s) => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };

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

    // ---------------------------------------------------------------- series-state
    function currentGame(json) { return (json.games || []).find(g => g.started && !g.finished) || (json.games || [])[json.games.length - 1]; }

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
    const pct = (p) => p == null ? '--' : (p * 100).toFixed(1) + '%';
    const dec = (p) => p == null || p <= 0 ? '--' : (1 / p).toFixed(2);
    // Decimal odds with a bookmaker's margin on top of the fair probability (half the margin
    // on each side), the way a bookmaker quotes: a 49% fair price reads 1.89, not 2.04.
    const MARGIN = 0.08;
    const decM = (p) => p == null || p <= 0 ? '--' : (1 / Math.min(0.99, p + MARGIN / 2)).toFixed(2);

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
        // By id when the entry carries one (CS2), and always by name: R6's entries have no ids.
        if (k.k) kills.set(k.k, (kills.get(k.k) || 0) + 1);
        if (k.kn) { const nk = 'n:' + k.kn.toLowerCase(); kills.set(nk, (kills.get(nk) || 0) + 1); }
      }
      return { known: true, dead, kills, bomb };
    }
    const isDead = (rs, p) => rs.dead.has(p.id) || rs.dead.has('n:' + String(p.name || '').toLowerCase());
    // ---------------------------------------------------------------- who is alive (games without rounds)
    // Dota 2 has no rounds, so roundState never knows anything there. A hero is dead from
    // "[killer] killed [hero]" (or "multikilled", filed under Other; or a team or creep as the
    // killer) until "Game respawned [hero]", or until "[hero] self revived": a buyback.
    // Export of Nemiga vs InterActive (Dota 2, 15 Nov): 121 kills, 107 respawns and 10 buybacks
    // over two games, never a kill of a hero already dead, and the two heroes this left dead
    // at the end are exactly the two GRID's scoreboard draws in grey (#A1A3A5).
    function lifeOf(e) {
      const ch = e && e.sentenceChunks; if (!ch || ch.length < 2) return null;
      const key = (c) => (c && c.textTranslation && c.textTranslation.key) || String((c && c.text) || '').toLowerCase().replace(/\s+/g, '_');
      const who = (c) => ({ v: c.entityId || null, vn: String(c.text || '') });
      const k1 = key(ch[1]);
      if ((k1 === 'killed' || k1 === 'multikilled') && ch[2] && ch[2].entityType === 'player') return { a: 'dead', ...who(ch[2]), kn: String(ch[0].text || '') };
      if (k1 === 'committed_suicide' && ch[0].entityType === 'player') return { a: 'dead', ...who(ch[0]), kn: '' };
      if (k1 === 'respawned' && ch[2] && ch[2].entityType === 'player') return { a: 'up', ...who(ch[2]) };
      if (k1 === 'self_revived' && ch[0].entityType === 'player') return { a: 'bb', ...who(ch[0]) };
      return null;
    }
    // "33:56" -> 2036, "-00:03" -> -3.
    const gameSec = (s) => { const m = /^(-?)(\d+):(\d{2})$/.exec(String(s || '').trim()); return m ? (m[1] ? -1 : 1) * (+m[2] * 60 + +m[3]) : null; };
    // log: S.log in time order. From the last "Game N started": dead (key -> { by, gt, t }),
    // up (key -> { gt, t, bb } of the last time each came back) and bb (key -> { n, gt }, the
    // buybacks this game). Keys as in roundState: the player's id and "n:<name>".
    function lifeState(log) {
      const dead = new Map(), up = new Map(), bb = new Map(); let start = -1, seen = false;
      for (let i = log.length - 1; i >= 0; i--) if (/^Game \d+ started$/.test(log[i].text)) { start = i; break; }
      const keys = (l) => [l.v, l.vn ? 'n:' + l.vn.toLowerCase() : null].filter(Boolean);
      for (let i = start + 1; i < log.length; i++) {
        const r = log[i], l = r.life; if (!l) continue;
        seen = true; const gt = gameSec(r.gameTime);
        if (l.a === 'dead') { if (!keys(l).some((k) => dead.has(k))) for (const k of keys(l)) dead.set(k, { by: l.kn, gt, t: r.t }); continue; }
        for (const k of keys(l)) { dead.delete(k); up.set(k, { gt, t: r.t, bb: l.a === 'bb' }); }
        if (l.a === 'bb') { const was = bb.get(keys(l)[0]); for (const k of keys(l)) bb.set(k, { n: (was ? was.n : 0) + 1, gt }); }
      }
      return { known: seen, dead, up, bb };
    }
    // Seconds a Dota 2 hero stays dead, by level: what the same export measured (kill to
    // "respawned", 94 deaths; the few longer ones were heroes killed by a respawn-time debuff).
    // A guide shown with "~", not a rule.
    const RESPAWN_S = [11, 15, 18, 20, 24, 26, 27, 30, 32, 33, 36, 43, 45, 48, 50, 52, 54, 65, 70, 74, 80, 84, 90, 95, 100];
    const respawnSec = (level) => (level > 0 ? RESPAWN_S[Math.min(level, RESPAWN_S.length) - 1] : null);
    // GRID's internal hero names, where they are not the names players use.
    const HERO_NAMES = {
      doom_bringer: 'Doom', shredder: 'Timbersaw', obsidian_destroyer: 'Outworld Destroyer', windrunner: 'Windranger', nevermore: 'Shadow Fiend',
      zuus: 'Zeus', furion: "Nature's Prophet", wisp: 'Io', skeleton_king: 'Wraith King', rattletrap: 'Clockwerk', magnataur: 'Magnus',
      necrolyte: 'Necrophos', life_stealer: 'Lifestealer', queenofpain: 'Queen of Pain', vengefulspirit: 'Vengeful Spirit', treant: 'Treant Protector',
      centaur: 'Centaur Warrunner', abyssal_underlord: 'Underlord', antimage: 'Anti-Mage', keeper_of_the_light: 'Keeper of the Light',
      sand_king: 'Sand King', drow_ranger: 'Drow Ranger', shadow_shaman: 'Shadow Shaman', tusk: 'Tusk', jakiro: 'Jakiro', mirana: 'Mirana',
      dark_willow: 'Dark Willow', earthshaker: 'Earthshaker', tidehunter: 'Tidehunter', rubick: 'Rubick', puck: 'Puck', clinkz: 'Clinkz',
      dragon_knight: 'Dragon Knight', witch_doctor: 'Witch Doctor', shadow_demon: 'Shadow Demon', monkey_king: 'Monkey King', marci: 'Marci',
    };
    const heroName = (label) => { const k = String(label || '').trim().toLowerCase().replace(/[\s-]+/g, '_'); return HERO_NAMES[k] || String(label || '').trim().replace(/\b[a-z]/g, (c) => c.toUpperCase()); };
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

    // ---------------------------------------------------------------- pairing names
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

    // ---------------------------------------------------------------- maps and games
    // One key per map however it is written: "de_mirage", "Mirage", "Chalet_V2_MOD" and
    // "Chalet V2 MOD" give "mirage" and "chalet". Picture files are matched by this key.
    const mapKey = (n) => String(n || '').toLowerCase().replace(/[_\s-]+/g, ' ').replace(/^(de|cs) /, '').replace(/\b(v\d+|mod)\b/g, '').replace(/[^a-z0-9]+/g, '');
    // GRID writes some maps under another name than the one players know: the game's internal
    // name ("Russiancafe" is Kafe Dostoyevsky, "Italy" is Villa, "Morocco" is Fortress,
    // "Viperstrike" is Lair - veto of FaZe-LOS, 9 Nov), or another spelling. Known name -> the key GRID's name gives.
    const MAP_ALIASES = { kafedostoyevsky: 'russiancafe', kafe: 'russiancafe', villa: 'italy', fortress: 'morocco', lair: 'viperstrike', dust2: 'dustii' };
    // How well a picture file fits a map: 2 the same map (same key, or a known other name),
    // 1 one name starts with the other ("nighthaven" / "nighthavenlabs", "stadium" /
    // "stadiumbravo"), 0 not this map. "house" never fits "clubhouse".
    function mapFit(fileName, map) {
      const f = mapKey(String(fileName || '').replace(/\.[^.]+$/, '')), k = mapKey(map);
      if (!f || !k) return 0;
      if (f === k || MAP_ALIASES[f] === k || MAP_ALIASES[k] === f) return 2;
      return Math.min(f.length, k.length) >= 5 && (f.startsWith(k) || k.startsWith(f)) ? 1 : 0;
    }
    // The game an event is for, from the first word of its slug ("cs2-pcy-tt3-…", "r6siege-…").
    const GAME_ALIASES = { r6siege: 'r6', r6: 'r6', cs2: 'cs2', csgo: 'cs2', val: 'valorant', valorant: 'valorant', lol: 'lol', dota2: 'dota2', dota: 'dota2' };
    const gameOfSlug = (slug) => { const w = String(slug || '').toLowerCase().split('-')[0]; return GAME_ALIASES[w] || w || ''; };

    // ---------------------------------------------------------------- operators (R6)
    // GRID's operator catalogue lags behind the game. Two failures seen (DarkZero vs Team Liquid
    // and VP vs M80, 12 Nov): a new operator with no name at all (the label is
    // "default-0x679c49b955"), and one with a name but no picture (its icon address answers
    // {"error":"Invalid resize path"}). GRID can also name an operator by an internal code
    // ("DIAMOND" is Solid Snake). The id at the end of the icon address is always there, so the
    // table goes by that id. `icon` is a file in assets/operators/<game>/ that ships with the app.
    const OPERATORS = {
      '0x679c49b955': { name: 'Noor', icon: 'r6/noor.png' },
      '0x64d62db918': { name: 'Solid Snake', icon: 'r6/solidsnake.png' },
      '0x62bfaa45d7': { name: 'Denari', icon: 'r6/denari.png' },
    };
    const OP_ID = /\b(0x[0-9a-f]{6,})\b/i;
    // What to show for one player's character: the name (table, else GRID's label, else
    // "Unknown operator (0x679c…)"), GRID's own label for the tooltip, GRID's picture and the
    // picture that came with the app. `known` is false for an id GRID could not name and the
    // table does not have: those are worth a line in the session log.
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
      return { id, name, label, iconUrl, fallback: row ? row.icon : '', initials, known: !!row || !unnamed };
    }

    // ---------------------------------------------------------------- the match's stream
    // An event names its broadcast in resolutionSource. It is a stream only on these hosts; an
    // hltv, vlr or liquipedia page is where the result is checked, not something to watch.
    function streamOf(url) {
      let u; try { u = new URL(String(url || '')); } catch { return null; }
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

    // ---------------------------------------------------------------- live log, by round
    // GRID's live log, read as rounds for the visual tab. What it carries (exports of WorldEdit
    // vs NS Club, CS2, and DarkZero vs Liquid, R6 - 13 Nov): kills (killer and victim; CS2 adds
    // each player's side as an icon, R6 only the team), R6 knock-downs and team kills, bomb
    // planted / defused (CS2), the site chosen (R6 "completed (bombSiteSelected1FStorage)"), the
    // operators each team bans and picks (R6), freezetime / preparation / timeouts / pauses, who
    // won each round and each map. Not how a kill was made: no weapon, no headshot, no assists.
    // Why a round ended is not in the log either; it is in the scoreboard's momentum.

    // The parts of one entry, kept small: text, translation key, team, side (CS2), player.
    function partsOf(e) {
      return ((e && e.sentenceChunks) || []).map(c => {
        const p = { t: String(c.text || '') };
        const tt = c.textTranslation; if (tt && tt.key) p.k = String(tt.key); if (tt && tt.variables) p.v = tt.variables;
        const tm = /teams\.(\d+)/.exec(c.color || ''); if (tm) p.team = tm[1];
        if (/counter-terrorist/i.test(c.iconUrl || '')) p.side = 'CT'; else if (/\/terrorist\./i.test(c.iconUrl || '')) p.side = 'T';
        if (c.entityType === 'player') p.pl = 1;
        return p;
      });
    }
    // "bombSiteSelected1FKitchenService" -> "1F Kitchen Service".
    const siteName = (raw) => String(raw || '').replace(/[()]/g, '').replace(/^bombSiteSelected/i, '').replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/(\d[A-Z])([A-Z][a-z])/g, '$1 $2').trim();
    // Why a round ended, from the scoreboard's momentum icon or text.
    const ROUND_END = { dead: 'Enemy eliminated', defuse: 'Bomb defused', bomb_explode: 'Bomb exploded', time: 'Time ran out', DD: 'Defuser (DD)' };
    const roundEnd = (m) => { if (!m) return ''; const k = String(m.contentIcon || '').split('/').pop() || String(m.contentText || ''); return ROUND_END[k] || k; };
    // Each map's momentum, without the half-time marker and the rounds not played yet:
    // [{ team, how }] where index 0 is round 1.
    function roundsOfMomentum(momentum) {
      const out = [];
      for (const m of momentum || []) {
        if (/^HT$/i.test(m.contentText || '')) continue;
        const team = (/teams\.(\d+)/.exec(m.color || '') || [])[1];
        if (!team) { if (/^\d+$/.test(m.contentText || '')) break; continue; }
        out.push({ team, how: roundEnd(m) });
      }
      return out;
    }

    /**
     * The log (S.log, in time order) as maps and rounds.
     * Returns [{ map: n, rounds: [{ n, events: [...], won: { name, team } | null, ended }], won, forfeit }],
     * with `seriesWon` set on the array when the log says who won the series.
     * Round 0 holds what came before round 1 (a map's operator bans in R6, its first freezetime).
     * Events: kill { k, v, tk, alive }, down { k, v }, plant / defuse { by }, explode, site { team, sites },
     * forfeit { team }, serieswon { team }, veto { steps } (the map veto, as one line),
     * ops { team, act: 'ban'|'pick', list }, phase { what, state }, note { text }.
     * A player or team is { name, team, side }. `alive` is the players left per team id after a
     * kill (5 a side; a team kill counts too, a knock-down does not).
     */
    function logRounds(log) {
      const maps = []; let map = null, round = null, series = null;
      const who = (p) => p ? { name: p.t, team: p.team || null, side: p.side || null } : null;
      const newMap = (n) => { map = { map: n || maps.length + 1, rounds: [], won: null, forfeit: null }; maps.push(map); round = { n: 0, events: [], won: null, ended: false, dead: {} }; map.rounds.push(round); };
      // A map has begun once it has a round, a winner or a forfeit; the veto and "Series started" do not count.
      const mapUsed = () => !!(map.won || map.forfeit || map.rounds.some(r => r.n > 0));
      newMap();
      for (const r of log || []) {
        const P = r.parts || null; const text = String(r.text || '');
        const keys = P ? P.map(p => p.k || '') : [];
        const base = { t: r.t, ts: r.ts, gt: r.gameTime || '', id: r.id };
        let m;
        // Round N started: a new round; round 1 again (or lower) means a new map.
        const started = P ? (keys[0] === 'round' && keys[2] === 'started' ? +P[1].t : null) : ((m = /^Round (\d+) started$/.exec(text)) ? +m[1] : null);
        if (started != null) {
          const last = map.rounds[map.rounds.length - 1];
          if (last.n > 0 && started <= last.n) newMap();
          round = { n: started, events: [], won: null, ended: false, dead: {} }; map.rounds.push(round); continue;
        }
        const ended = P ? (keys[0] === 'round' && keys[2] === 'ended') : /^Round \d+ ended$/.test(text);
        if (ended) { round.ended = true; continue; }
        if (P && keys[1] === 'won' && keys[2] === 'round_num') { round.won = who(P[0]); round.ended = true; continue; }
        if (P && keys[1] === 'won' && keys[2] === 'game_num') { map.won = who(P[0]); continue; }
        if (!P && (m = /^(.+) won Round \d+$/.exec(text))) { round.won = { name: m[1], team: null, side: null }; round.ended = true; continue; }
        // "Game N started" opens map N (a forfeited map has no rounds to tell it apart).
        if (P && keys[0] === 'game' && keys[2] === 'started' && /^\d+$/.test(P[1].t)) { const n = +P[1].t; if (mapUsed()) newMap(n); else map.map = n; continue; }
        if (P && keys[0] === 'game' && keys[2] === 'ended') continue;
        // A map given up: "<team> forfeited Game"; it is won by the other team, usually 1-0.
        if (P && keys[1] === 'forfeited') { map.forfeit = who(P[0]); round.events.push({ ...base, type: 'forfeit', team: who(P[0]) }); continue; }
        // The series: started, won, ended.
        if (P && keys[0] === 'series' && (keys[1] === 'started' || keys[1] === 'ended') && P.length === 2) { round.events.push({ ...base, type: 'phase', what: 'Series', state: keys[1] }); continue; }
        if (P && keys[1] === 'won' && keys[2] === 'series') { series = who(P[0]); round.events.push({ ...base, type: 'serieswon', team: who(P[0]) }); continue; }
        // The map veto (it has a section of its own): kept as one line.
        if (P && ((keys[1] === 'picked' || keys[1] === 'banned') && keys[2] === 'map_name' || keys[1] === 'picked_side')) {
          const last = round.events[round.events.length - 1];
          if (last && last.type === 'veto') last.steps += 1; else round.events.push({ ...base, type: 'veto', steps: 1 });
          continue;
        }
        if (/^bomb (detonated|exploded)$/i.test(text)) { round.events.push({ ...base, type: 'explode' }); continue; }
        if (!P) { if (r.kill) round.events.push({ ...base, type: 'kill', k: { name: r.kill.kn, team: null, side: null }, v: { name: r.kill.vn, team: null, side: null } }); continue; }
        // Noise: the clock being set, R6 respawn lines.
        if (keys.includes('gameclock') || keys[1] === 'respawned') continue;
        if (keys[1] === 'killed' || keys[1] === 'teamkilled') {
          const k = who(P[0]), v = who(P[2]);
          if (v && v.team) round.dead[v.team] = (round.dead[v.team] || 0) + 1;
          const alive = {}; for (const id of new Set([k && k.team, v && v.team].concat(Object.keys(round.dead)).filter(Boolean))) alive[id] = Math.max(0, 5 - (round.dead[id] || 0));
          round.events.push({ ...base, type: 'kill', k, v, tk: keys[1] === 'teamkilled', alive }); continue;
        }
        if (keys[1] === 'knocked_down') { round.events.push({ ...base, type: 'down', k: who(P[0]), v: who(P[2]) }); continue; }
        if (keys[1] === 'planted_the_bomb') { round.events.push({ ...base, type: 'plant', by: who(P[0]) }); continue; }
        if (keys[1] === 'defused_the_bomb') { round.events.push({ ...base, type: 'defuse', by: who(P[0]) }); continue; }
        if (keys[1] === 'completed_objective') {
          const site = siteName((P[1].v && P[1].v.objective_name) || P[1].t.replace(/^completed\s*/i, ''));
          const prev = round.events.find(x => x.type === 'site' && x.team.team === (P[0].team || null) && x.team.name === P[0].t);
          if (prev) { if (!prev.sites.includes(site)) prev.sites.push(site); } else round.events.push({ ...base, type: 'site', team: who(P[0]), sites: [site] });
          continue;
        }
        if ((keys[1] === 'picked' || keys[1] === 'banned') && P[2] && !P[2].pl) {
          const act = keys[1] === 'banned' ? 'ban' : 'pick'; const team = who(P[0]);
          const prev = round.events.find(x => x.type === 'ops' && x.act === act && x.team.name === team.name);
          if (prev) prev.list.push(P[2].t); else round.events.push({ ...base, type: 'ops', act, team, list: [P[2].t] });
          continue;
        }
        if ((keys[1] === 'started' || keys[1] === 'ended') && P.length === 2) { round.events.push({ ...base, type: 'phase', what: P[0].t, state: keys[1] }); continue; }
        if (keys[0] === 'game' && (keys[2] === 'paused' || keys[2] === 'resumed')) { round.events.push({ ...base, type: 'phase', what: 'Game', state: keys[2] }); continue; }
        round.events.push({ ...base, type: 'note', text });
      }
      // A map with nothing but an empty round 0 (the log has not reached it) is left out.
      const out = maps.filter(mp => mp.rounds.some(r => r.n > 0 || r.events.length)).map(mp => ({ ...mp, rounds: mp.rounds.filter(r => r.n > 0 || r.events.length).map(({ dead, ...r }) => r) }));
      out.seriesWon = series;
      return out;
    }

    return { fmtT, esc, mmss, normMarket, currentGame, pmNorm, pct, dec, MARGIN, decM, SPREAD_MAX, recomputeMids, parseVeto, vetoIsMap, vetoMaps, killOf, bombOf, roundState, isDead, lifeOf, lifeState, gameSec, respawnSec, heroName, sideOf, nameKey, nameSim, outcomesReversed, shortName, mapKey, mapFit, gameOfSlug, OPERATORS, operatorOf, streamOf, partsOf, siteName, roundEnd, roundsOfMomentum, logRounds };
    });

    return module.exports;
  })();
  const FeedLog = (function () {
    const module = { exports: {} }; const exports = module.exports;
    const require = (n) => {  throw new Error('not in the userscript: ' + n); };
    'use strict';
    // BetBoom's game feed (core/bb/game.js) turned into what the scoreboard already draws, as the
    // Dibu Scraper drew it: the live log is written from what changes between two states of the
    // game (a kill, the bomb, the phase, a round won), and the GRID box gets the score, sides, round
    // clock and who is alive. All of it from the feed's ~8 s; nothing from GRID's widgets, which
    // came 135 s late through betboom's proxy (17 Nov 2026). Pure: states in, objects out.
    //
    // Entries are written in GRID's live-log shape (sentence chunks with translation keys, team
    // colours "teams.<id>", players as entities) so the log, its rounds, kills, bomb and sounds work
    // as they do with GRID itself.

    const SIDE_ICON = { CT: 'side/counter-terrorist.png', T: 'side/terrorist.png' };
    const chunk = (text, key) => (key ? { text: String(text), textTranslation: { key } } : { text: String(text) });

    function createFeedLog() {
      const seen = new Set();          // ids written
      const kda = new Map();           // "map:steam" -> { k, d, a }
      let prev = null;

      const teamOf = (g, id) => g.teams.find((t) => t.id === String(id)) || null;
      const playerOf = (g, steam) => { for (const t of g.teams) { const p = t.players.find((x) => x.steam === String(steam)); if (p) return { t, p }; } return null; };
      const liveMap = (g) => (g.maps || []).find((m) => m.live) || (g.maps || [])[g.maps.length - 1] || null;
      const total = (m) => (m ? Object.values(m.sides).reduce((a, s) => a + s.rounds, 0) : 0);
      const sideIn = (m, teamId) => (m && m.sides[teamId] ? m.sides[teamId].side : null);
      const teamChunk = (g, m, id) => { const t = teamOf(g, id); const sd = sideIn(m, id); return { text: t ? t.name : String(id), color: `teams.${id}`, ...(sd ? { iconUrl: SIDE_ICON[sd] } : {}) }; };
      const playerChunk = (g, m, steam) => { const hit = playerOf(g, steam); const sd = hit ? sideIn(m, hit.t.id) : null; return { text: hit ? hit.p.nick : String(steam || '?').slice(-5), entityType: 'player', entityId: String(steam || ''), ...(hit ? { color: `teams.${hit.t.id}` } : {}), ...(sd ? { iconUrl: SIDE_ICON[sd] } : {}) }; };
      // ts: the moment it happened; null for history (sorted first, in the order written); none: now.
      const entry = (id, cat, ts, chunks) => ({ id, eventCategory: cat, timestamp: ts === null ? '' : (ts || new Date().toISOString()), gameTime: '', sentenceChunks: chunks });

      function add(out, e) { if (seen.has(e.id)) return; seen.add(e.id); out.push(e); }
      const started = (g, m, n, ts) => entry(`bb:${g.id}:${m.num}:r${n}:start`, 'General', ts, [chunk('Round', 'round'), chunk(n), chunk('started', 'started')]);
      const won = (g, m, h, ts) => entry(`bb:${g.id}:${m.num}:r${h.round}:won`, 'General', ts, [teamChunk(g, m, h.teamId), chunk('won', 'won'), chunk(`Round ${h.round}`, 'round_num')]);

      /** The next state of the game: { fresh: entries as they happen, backfill: what was before }. */
      function step(g) {
        const fresh = [], backfill = [];
        const m = liveMap(g); if (!m || !g.teams || g.teams.length !== 2) { prev = g; return { fresh, backfill }; }
        const pm = prev ? liveMap(prev) : null;
        const now = new Date().toISOString();
        // A new map (or the first state): the map opens, and the rounds already played are history.
        if (!pm || pm.num !== m.num || prev.id !== g.id) {
          add(backfill, entry(`bb:${g.id}:${m.num}:game`, 'General', null, [chunk('Game', 'game'), chunk(m.num), chunk('started', 'started')]));
          for (const h of m.history) { add(backfill, started(g, m, h.round, null)); add(backfill, won(g, m, h, null)); }
          const n = total(m) + 1;
          if (g.phase && g.phase !== 'finished') add(backfill, started(g, m, n, g.phaseStart || null));
          prev = g;
          return { fresh, backfill };
        }
        const n = total(m) + 1;
        // Rounds won since the last state (the feed's own history says how).
        for (const h of m.history) if (!seen.has(`bb:${g.id}:${m.num}:r${h.round}:won`)) add(fresh, won(g, m, h, g.phaseStart && g.phase === 'round_end' ? g.phaseStart : undefined));
        // The phase.
        if (g.phase !== prev.phase) {
          const ts = g.phaseStart || now;
          if (g.phase === 'freezetime') { add(fresh, started(g, m, n, ts)); add(fresh, entry(`bb:${g.id}:${m.num}:r${n}:fz`, 'General', ts, [chunk('Freezetime', 'freezetime'), chunk('started', 'started')])); }
          else if (g.phase === 'round') { add(fresh, started(g, m, n, ts)); add(fresh, entry(`bb:${g.id}:${m.num}:r${n}:live`, 'General', ts, [chunk('Freezetime', 'freezetime'), chunk('ended', 'ended')])); }
          else if (g.phase === 'bomb_has_been_planted') add(fresh, entry(`bb:${g.id}:${m.num}:r${n}:plant`, 'Objectives', ts, [chunk('Bomb'), chunk('planted the bomb', 'planted_the_bomb')]));
          else if (g.phase === 'bomb_has_been_exploded') add(fresh, entry(`bb:${g.id}:${m.num}:r${n}:boom`, 'Objectives', ts, [chunk('Bomb', 'bomb'), chunk('detonated', 'bomb_detonated')]));
          else if (g.phase === 'bomb_has_been_defused') add(fresh, entry(`bb:${g.id}:${m.num}:r${n}:defuse`, 'Objectives', ts, [chunk('Bomb'), chunk('defused', 'defused')]));
          else if (g.phase === 'timeout') add(fresh, entry(`bb:${g.id}:${m.num}:r${n}:to`, 'General', ts, [chunk('Timeout', 'timeout'), chunk('started', 'started')]));
        }
        // Kills since the last state.
        const had = new Set((prev.kills || []).map((k) => k.at));
        for (const k of g.kills || []) {
          if (had.has(k.at)) continue;
          const key = (s) => `${m.num}:${s}`;
          const bump = (s, f) => { if (!s) return; const r = kda.get(key(s)) || { k: 0, d: 0, a: 0 }; r[f] += 1; kda.set(key(s), r); };
          const world = !k.weapon || k.killer === k.victim;
          if (!world) bump(k.killer, 'k'); bump(k.victim, 'd'); if (k.assist) bump(k.assist, 'a');
          const chunks = world ? [playerChunk(g, m, k.victim), chunk('committed suicide', 'committed_suicide')]
            : [playerChunk(g, m, k.killer), chunk('killed', 'killed'), playerChunk(g, m, k.victim), chunk(`(${k.weapon}${k.hs ? ' · HS' : ''})`)];
          add(fresh, entry(`bb:${g.id}:kill:${k.at}:${k.victim}`, 'Kills', k.at, chunks));
        }
        prev = g;
        return { fresh, backfill };
      }

      /** The GRID box: score and sides (series_scoreboard_v2's shape), players (team_scoreboard's). */
      function boards(g, latency) {
        const m = liveMap(g); if (!m || !g.teams || g.teams.length !== 2) return null;
        const t = Date.now();
        let clock = null;
        if (g.phaseStart && g.phaseDur) { const left = (Date.parse(g.phaseStart) + g.phaseDur * 1000 - t) / 1000; clock = { seconds: Math.max(0, left), ticking: left > 0, backwards: true, recvT: t }; }
        const scoreboard = {
          t, activeGameIndex: 0, viaBB: true,
          series: { teams: g.teams.map((x) => ({ id: x.id, name: x.name })) },
          games: [{ mapName: m.name ? `de_${String(m.name).toLowerCase()}` : '', centeredInfoText: m.name, status: String(g.phase || '').replace(/_/g, ' '),
            teams: g.teams.map((x) => ({ id: x.id, score: m.sides[x.id] ? m.sides[x.id].rounds : 0, infoText: { text: sideIn(m, x.id) || '' } })) }],
        };
        const kdaOf = (steam) => { const r = kda.get(`${m.num}:${steam}`) || { k: 0, d: 0, a: 0 }; return `${r.k}/${r.d}/${r.a}`; };
        const teamsBoard = {
          t, viaBB: true,
          teams: g.teams.map((x) => {
            const alive = m.sides[x.id] ? m.sides[x.id].alive : {};
            const ids = Object.keys(alive).length ? Object.keys(alive) : x.players.map((p) => p.steam);
            const sum = ids.reduce((a, s) => { const r = kda.get(`${m.num}:${s}`) || { k: 0, d: 0, a: 0 }; return [a[0] + r.k, a[1] + r.d, a[2] + r.a]; }, [0, 0, 0]);
            return { id: x.id, name: x.name, dataPoints: [{ label: 'K/D/A', value: sum.join('/') }],
              players: ids.map((s) => { const p = x.players.find((y) => y.steam === s); return { id: s, name: p ? p.nick : s.slice(-5), dataPoints: [{ label: 'K/D/A', value: kdaOf(s) }], primaryFillBar: { fillFraction: alive[s] === 0 ? 0 : 1 } }; }) };
          }),
        };
        return { scoreboard, teamsBoard, clock, round: g.phase === 'round_end' ? total(m) : total(m) + 1, latency: latency == null ? null : Math.round(latency) };
      }

      const reset = () => { seen.clear(); kda.clear(); prev = null; };
      return { step, boards, reset };
    }

    module.exports = { createFeedLog };

    return module.exports;
  })();
  const EngineModule = (function () {
    const module = { exports: {} }; const exports = module.exports;
    const require = (n) => { if (n === "node:zlib") return { gunzipSync: () => { throw new Error('compressed GRID item: opened by the host first'); } }; if (n === "./shared") return PolyShared; if (n === "../bb/feedlog") return FeedLog; throw new Error('not in the userscript: ' + n); };
    'use strict';
    // Engine: turns the feeds of one Polymarket match into one state object. Pure in the sense
    // that matters: it opens no connection, draws nothing and keeps time through `now`, so the
    // same frames always give the same state. The capture layer feeds it; panels and, later,
    // the bridge read it.
    //
    // Ported from the userscript 0.10.9. What changed is only where data comes from: there the
    // script opened its own sockets and polled; here every frame arrives through feed*().
    const zlib = require('node:zlib');
    const { createFeedLog } = require('../bb/feedlog');
    const { streamOf } = require('./shared');
    const { currentGame, pmNorm, recomputeMids, parseVeto, vetoIsMap, killOf, bombOf, lifeOf, operatorOf, partsOf, nameSim, mapKey } = require('./shared');

    // The veto in its real order. GRID's timestamps have one-second steps, so a pick and its side
    // (or two bans) often share a second: a sort by time alone could swap them, and a veto kept
    // from an earlier visit, merged with the rest, came out as ban ban pick ban pick (report of
    // 22 Nov). Order: by time, ties in the order GRID gave them; a side right after its map.
    function orderVeto(list) {
      const arr = list.map((v, i) => ({ v, i })).sort((a, b) => (a.v.ts || '').localeCompare(b.v.ts || '') || a.i - b.i).map((x) => x.v);
      const out = arr.filter((v) => v.action !== 'side');
      for (const sd of arr.filter((v) => v.action === 'side')) {
        const k = mapKey(sd.map);
        const at = out.findIndex((v) => (v.action === 'pick' || v.action === 'decider') && mapKey(v.map) === k);
        let j;
        if (at >= 0) { j = at + 1; while (j < out.length && out[j].action === 'side' && mapKey(out[j].map) === k) j++; }
        else { j = out.length; while (j > 0 && (out[j - 1].ts || '') > (sd.ts || '')) j--; }
        out.splice(j, 0, sd);
      }
      return out;
    }
    // A full live log (what GRID sends on connect) is the authority on the order of what it
    // holds; steps only known from before (a long log may have lost its start) go in by time.
    function mergeVeto(base, ordered) {
      const ids = new Set(ordered.map((v) => v.id)); const out = ordered.slice();
      for (const r of base) { if (ids.has(r.id)) continue; let j = out.length; while (j > 0 && (out[j - 1].ts || '') > (r.ts || '')) j--; out.splice(j, 0, r); }
      return orderVeto(out);
    }
    // GRID's backlog may come newest first: read it oldest first.
    function oldestFirst(entries) {
      let up = 0, down = 0;
      for (let i = 1; i < entries.length; i++) { const a = entries[i - 1].timestamp || '', b = entries[i].timestamp || ''; if (a < b) up++; else if (a > b) down++; }
      return down > up ? entries.slice().reverse() : entries;
    }

    const MAX_FRAMES = 4000;
    const MAX_STATE_SNAPSHOTS = 3000;
    const BIG_SERVICES = new Set(['series_table', 'series_comparison']);

    /**
     * @param {{ store?: { get: (key: string) => any, set: (key: string, value: any) => void },
     *           now?: () => number, onChange?: () => void, warn?: (msg: string) => void }} [env]
     */
    function createEngine(env = {}) {
      const store = env.store || { get: () => null, set: () => {} };
      const now = env.now || Date.now;
      const changed = env.onChange || (() => {});
      const warn = env.warn || (() => {});

      const blank = () => ({
        seriesId: null, prevSeriesId: null, slug: null, url: '', live: null, liveT: 0, liveChanges: [],
        scoreboard: null, teamsBoard: null, colors: {}, log: [], logV: 0, clock: null, delayedRound: null,
        frames: [], states: [], declaredDelay: null, boardDelay: null, delaySamples: [],
        gridStatus: 'idle', gridLastMsg: 0, gridFirstMsg: 0, liveLogSeen: 0, veto: [],
        market: null, pmMarkets: [], marketsLoaded: false, gamma: null, gammaT: 0, gammaLog: [], gammaEventId: null,
        sfx: { n: 0, kind: '' }, sfxq: [],
        // Where the real-time part comes from: 'pm' (Polymarket's series-state and markets) or
        // 'bb' (BetBoom's score and prices). GRID is the same either way.
        source: 'pm', bb: null, stream: '', streamFound: {}, streamPick: null,
        // A GRID series given by the person (or opened on its own): { sid, via }. It wins over the event's.
        manual: null,
      });
      const S = blank();
      const opsReported = new Set();          // operator ids already reported in the session log

      const pushLive = (text, cls) => { S.liveChanges.push({ t: now(), text, cls }); if (S.liveChanges.length > 80) S.liveChanges.shift(); };
      // A sound is an event in the state; the panel decides whether to play it. They queue up:
      // a kill and the round's end can land in the same push.
      const sfx = (kind, extra) => { S.sfx = { n: S.sfx.n + 1, kind, ...(extra || {}) }; S.sfxq.push(S.sfx); if (S.sfxq.length > 16) S.sfxq.shift(); };

      // ---------------------------------------------------------------- series-state (real time)
      function onSeriesState(json, via) {
        if (!json || !Array.isArray(json.teams)) return;
        const t = now(); S.states.push({ t, via, data: json }); if (S.states.length > MAX_STATE_SNAPSHOTS) S.states.shift();
        const prev = S.live; S.live = json; S.liveT = t; const game = currentGame(json); if (!game) return;
        if (prev) {
          const pg = (prev.games || []).find(g => g.sequenceNumber === game.sequenceNumber);
          const ps = pg ? pg.teams.map(x => x.score).join('-') : null, cs = game.teams.map(x => x.score).join('-');
          if (ps !== null && ps !== cs) { const winner = game.teams.find((x, i) => x.score > (pg.teams[i]?.score ?? 0)); pushLive(`ROUND ${game.teams.reduce((a, x) => a + x.score, 0)} END · map ${game.sequenceNumber} ${cs}${winner ? ' · ' + winner.name + ' wins' : ''}`, 'end'); sfx('roundEnd'); }
          if (pg && !pg.finished && game.finished) { pushLive(`MAP ${game.sequenceNumber} FINISHED ${cs}`, 'map'); sfx('mapEnd'); }
          const pser = prev.teams.map(x => x.score).join('-'), cser = json.teams.map(x => x.score).join('-'); if (pser !== cser) pushLive(`SERIES ${cser}`, 'map');
          if (!prev.finished && json.finished) pushLive('SERIES FINISHED', 'map');
          if (!prev.started && json.started) pushLive('SERIES STARTED', 'map');
        } else pushLive(`connected · ${json.format} · ${json.started ? 'live' : 'not started'} · map ${game.sequenceNumber} ${game.teams.map(x => x.score).join('-')}`, 'info');
      }

      // The veto is kept per series in the app's own storage: reopening a match, or opening it
      // late, shows it at once, and the live log only has to add what is new.
      const vetoKey = (id) => 'veto:' + id;
      function loadVeto(id) {
        const v = store.get(vetoKey(id));
        if (Array.isArray(v) && v.length && !S.veto.length) S.veto = orderVeto(v.filter(x => x.action === 'side' || vetoIsMap(null, x.map)).map(x => ({ ...x, map: String(x.map || '').replace(/_v\d+/i, '').replace(/_mod$/i, '') })));
      }
      function saveVeto() { if (S.seriesId && S.veto.length) store.set(vetoKey(S.seriesId), S.veto); }

      function setSeries(id) {
        if (!id || S.seriesId === id) return;
        // Another series: whatever score is on screen belongs to the old one.
        S.seriesId = id; S.live = null; S.liveT = 0; S.veto = []; loadVeto(id);
        if (S.gridStatus === 'idle') S.gridStatus = 'waiting for the GRID widgets';
      }
      // Which series ids may name this event's series. Once gamma has said which it is, only
      // that one; before that, anything but the series of the event just left: its frames can
      // keep talking for a moment after a switch, and the old veto and score would come back.
      function acceptSeries(sid) { if (!sid) return false; if (S.seriesId) return sid === S.seriesId; return sid !== S.prevSeriesId; }

      // ---------------------------------------------------------------- markets (gamma + order book)
      function buildMarkets(ev) {
        const parse = (s) => { try { const v = JSON.parse(s || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
        S.pmMarkets = ev.markets.map(m => { const outcomes = parse(m.outcomes), tokens = parse(m.clobTokenIds), op = parse(m.outcomePrices); return { id: m.id, question: m.question, title: m.groupItemTitle || m.question, norm: pmNorm(m, ev.markets.length), outcomes, tokens: tokens.map(String), prices: tokens.map((_, i) => ({ bid: null, ask: null, mid: Number(op[i]) || null, last: Number(op[i]) || null, bookSeen: false, quoted: false })) }; });
        S.market = S.pmMarkets.find(m => m.norm.key === 'match_winner') || S.pmMarkets[0] || null;
        const dup = S.pmMarkets.map(m => m.norm.key).filter((k, i, a) => a.indexOf(k) !== i);
        if (dup.length) warn(`markets sharing a key (the last one wins): ${dup.join(', ')}`);
        S.gammaEventId = ev.id; S.marketsLoaded = true;
      }
      // gamma event record: Polymarket's own score/live/period fields (kept up to date on their
      // side even when the event has no widgets).
      function onGamma(ev) {
        const t = now(); const prev = S.gamma;
        const g = { score: ev.score || '', live: !!ev.live, ended: !!ev.ended, period: ev.period || '', source: typeof ev.resolutionSource === 'string' ? ev.resolutionSource : '', gridSeriesId: ev.eventMetadata?.gridSeriesId || null, pandascoreMatchId: ev.eventMetadata?.pandascoreMatchId || null, league: ev.eventMetadata?.league || '', startTime: ev.startTime || (Array.isArray(ev.markets) && (ev.markets.find(m => m.gameStartTime) || {}).gameStartTime) || '', updatedAt: ev.updatedAt };
        S.gamma = g; S.gammaT = t; S.streamFound.pm = g.source || ''; streamRecalc();
        if (prev && (prev.score !== g.score || prev.live !== g.live || prev.ended !== g.ended || prev.period !== g.period)) { S.gammaLog.push({ t, ...g }); if (S.gammaLog.length > 300) S.gammaLog.shift(); pushLive(`GAMMA score ${g.score || '—'} · period ${g.period || '—'} · ${g.ended ? 'ended' : g.live ? 'live' : 'not live'}`, 'gamma'); if (!S.seriesId && prev.score !== g.score) sfx('roundEnd'); }
        if (!prev) S.gammaLog.push({ t, ...g });
      }
      const findTok = (asset) => { for (const m of S.pmMarkets) { const i = m.tokens.indexOf(String(asset)); if (i >= 0) return { m, i }; } return null; };
      function onClob(msg) {
        if (!msg) return false; let touched = false;
        // A book snapshot is the truth for both sides: an empty side clears what was there.
        if (msg.event_type === 'book') { const f = findTok(msg.asset_id); if (!f) return false; const bb = (msg.bids || []).reduce((a, x) => Math.max(a, +x.price), 0) || null; const ba = (msg.asks || []).length ? (msg.asks || []).reduce((a, x) => Math.min(a, +x.price), 1) : null; const p = f.m.prices[f.i]; p.bid = bb; p.ask = ba; p.bookSeen = true; touched = recomputeMids(f.m); }
        else if (msg.event_type === 'price_change') { for (const ch of msg.changes || msg.price_changes || []) { const f = findTok(ch.asset_id); if (!f) continue; const p = f.m.prices[f.i]; if (ch.best_bid != null) p.bid = +ch.best_bid > 0 ? +ch.best_bid : null; if (ch.best_ask != null) p.ask = +ch.best_ask > 0 && +ch.best_ask < 1 ? +ch.best_ask : null; p.bookSeen = true; touched = recomputeMids(f.m) || touched; } }
        else if (msg.event_type === 'last_trade_price') { const f = findTok(msg.asset_id); if (f) { f.m.prices[f.i].last = +msg.price; f.m.prices[f.i].lastT = now(); recomputeMids(f.m); touched = true; } }
        return touched;
      }

      // ---------------------------------------------------------------- GRID (delayed)
      const gunzipB64 = (b64) => JSON.parse(zlib.gunzipSync(Buffer.from(b64, 'base64')).toString('utf8'));
      function recordFrame(service, delay, data) { S.frames.push({ t: now(), service, delay, data }); if (BIG_SERVICES.has(service)) { const big = S.frames.filter(f => BIG_SERVICES.has(f.service)); if (big.length > 20) { const idx = S.frames.indexOf(big[0]); if (idx >= 0) S.frames.splice(idx, 1); } } if (S.frames.length > MAX_FRAMES) S.frames.shift(); }
      function addDelaySample(iso) { if (!S.gridFirstMsg || now() - S.gridFirstMsg < 15000) return; const o = Date.parse(iso); if (!o) return; const dl = (now() - o) / 1000; if (dl > 0 && dl < 3600) { S.delaySamples.push(dl); if (S.delaySamples.length > 20) S.delaySamples.shift(); } }

      // own: written from BetBoom's game feed. While that feed runs, GRID's widgets through
      // betboom's proxy (135 s late) give only the veto.
      function handleService(service, d, own) {
        const t = now();
        if (S.bbGame && !own && service !== 'live_log') return;
        if (service === 'series_scoreboard_v2') { S.scoreboard = { ...d, t }; const g = (d.games || [])[d.activeGameIndex || 0]; if (g && g.gameClock) { S.clock = { seconds: g.gameClock.currentSeconds, ticking: !!g.gameClock.isTicking, backwards: !!g.gameClock.tickingBackwards, recvT: t }; } if (g && Array.isArray(g.momentum)) { const act = g.momentum.find(m => m.active && /^\d+$/.test(m.contentText || '')); if (act) S.delayedRound = +act.contentText; } }
        else if (service === 'team_scoreboard') { S.teamsBoard = { ...d, t }; reportOperators(d); }
        else if (service === 'team_colors') { for (const tm of d.teams || []) S.colors[tm.id] = tm; }
        else if (service === 'live_log') {
          const entries = d.type === 'addEntry' && d.body?.entryToAdd ? [d.body.entryToAdd] : (d.entries || d.body?.entries || []); const fresh = d.type === 'addEntry';
          if (fresh) {
            const v = entries.length ? parseVeto(entries[0]) : null;
            if (v && !S.veto.some(x => x.id === v.id)) { S.veto.push(v); S.veto = orderVeto(S.veto); saveVeto(); }
          } else {
            const got = oldestFirst(entries).map(parseVeto).filter(Boolean);
            if (got.length) { const before = JSON.stringify(S.veto); S.veto = mergeVeto(S.veto, got); if (JSON.stringify(S.veto) !== before) saveVeto(); }
          }
          if (S.bbGame && !own) return;
          const before = S.log.length;
          for (const e of entries) { if (S.log.some(x => x.id === e.id)) continue; const text = (e.sentenceChunks || []).map(c => c.text).join(' '); const rec = { t, ts: e.timestamp, gameTime: e.gameTime, cat: e.eventCategory, text, id: e.id, parts: partsOf(e) }; const kill = killOf(e); if (kill) rec.kill = kill; const bomb = bombOf(e); if (bomb) rec.bomb = bomb; const life = lifeOf(e); if (life) rec.life = life; S.log.push(rec); const m = /^Round (\d+) started$/.exec(text); if (m) S.delayedRound = +m[1]; if (fresh && e.timestamp) addDelaySample(e.timestamp); if (fresh) logSound(rec, e); }
          if (S.log.length > 800) S.log.splice(0, S.log.length - 800); if (!fresh) S.log.sort((a, b) => (a.ts || '').localeCompare(b.ts || ''));
          if (S.log.length !== before || entries.length) S.logV += 1;
        }
      }

      // Sounds from the live log (same delay as the log): a kill, by the killer's team; the bomb
      // planted; a round starting. Only for entries that arrive one by one: the backlog GRID
      // sends on connect is history, not news.
      function logSound(rec, e) {
        if (rec.kill && rec.kill.k) { const team = (/teams\.(\d+)/.exec(((e.sentenceChunks || [])[0] || {}).color || '') || [])[1] || null; sfx('kill', { team }); }
        else if (rec.bomb && rec.bomb.a === 'plant') sfx('bomb');
        else if (/^Round \d+ started$/.test(rec.text)) sfx('roundStart');
      }

      // An operator GRID could not name, and the table does not have either: one line per id, so
      // it reaches a bug report and can be added to the table.
      function reportOperators(d) {
        for (const tm of d.teams || []) for (const p of tm.players || []) {
          const op = operatorOf(p.character); if (!op || op.known || !op.id || opsReported.has(op.id)) continue;
          opsReported.add(op.id); warn(`operator not in the table: ${op.id} (GRID calls it "${op.label}", played by ${p.name || 'a player'})`);
        }
      }

      function onGridMessage(raw) {
        let msg; try { msg = JSON.parse(raw); } catch { return; } if (!msg || !msg.service) return;
        // GRID sends its services as "integrity_safe_<name>" (integrity_safe_live_log, ...).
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
        for (const item of msg.data || []) {
          let data = item;
          try { if (item && item.isCompressed && item.data) data = gunzipB64(item.data); else if (item && typeof item.data === 'string') { try { data = JSON.parse(item.data); } catch { data = item; } } } catch { continue; }
          recordFrame(msg.service, msg.delay, data);
          try { handleService(msg.service, data); } catch (e) { warn(`GRID ${msg.service}: ${e.message}`); }
        }
      }

      // ---------------------------------------------------------------- what the capture layer calls
      /** Polymarket's own real-time score. `url` carries the series it is for. */
      function feedSeriesState(text, url) {
        let j; try { j = JSON.parse(text); } catch { return; }
        const m = /seriesId=(\d+)/.exec(String(url || '')); const sid = m ? m[1] : null;
        if (sid && !acceptSeries(sid)) return;
        if (sid) setSeries(sid);
        onSeriesState(j, 'page'); changed();
      }
      /** The event record, asked for by its slug every few seconds. */
      function feedGamma(text) {
        let arr; try { arr = JSON.parse(text); } catch { return; }
        const ev = Array.isArray(arr) ? arr[0] : arr; if (!ev || typeof ev !== 'object') return;
        if (ev.slug && S.slug && ev.slug !== S.slug) return;              // the match just left
        const first = !S.marketsLoaded && Array.isArray(ev.markets);
        if (first) buildMarkets(ev);
        onGamma(ev);
        const gsid = ev.eventMetadata && ev.eventMetadata.gridSeriesId;
        if (gsid) { if (!S.seriesId) setSeries(String(gsid)); }
        else if (first) pushLive('no GRID series linked to this event (no series-state / widgets available)', 'info');
        changed();
      }
      /** One text frame of the order-book socket. */
      function feedBook(text) {
        if (typeof text !== 'string' || text === 'PONG') return;
        let j; try { j = JSON.parse(text); } catch { return; }
        let touched = false;
        for (const msg of Array.isArray(j) ? j : [j]) touched = onClob(msg) || touched;
        if (touched) changed();
      }
      /** One text frame of a GRID widget socket. `url` carries the series and the services. */
      function feedGrid(text, url) {
        const u = String(url || ''); const m = /\/live\/(\d+)/.exec(u); const sid = m ? m[1] : null;
        if (sid && !acceptSeries(sid)) return;                  // another series (the match just left): not ours
        if (sid) setSeries(sid);
        const t = now();
        if (/live_log|livelog/i.test(u)) S.liveLogSeen = t;
        if (!S.gridFirstMsg) S.gridFirstMsg = t;
        S.gridLastMsg = t; if (!S.bbGame) S.gridStatus = 'streaming';
        onGridMessage(text); changed();
      }

      // ---------------------------------------------------------------- BetBoom
      // GRID's own team ids, by name, so colours and logos follow the teams as with Polymarket.
      function gridIds(names) {
        const teams = ((S.scoreboard && S.scoreboard.series && S.scoreboard.series.teams) || []).concat((S.teamsBoard && S.teamsBoard.teams) || []);
        return names.map((n, i) => {
          let best = null, sc = 1;
          for (const t of teams) { const x = nameSim(n, t.name); if (x > sc) { sc = x; best = t; } }
          return best ? String(best.id) : i ? 'bb-away' : 'bb-home';
        });
      }
      /** BetBoom's view of the open match (core/bb view()): its score as series-state, its
       *  match and map winners as markets. */
      function feedBB(v) {
        if (!v || !v.live) return;
        S.source = 'bb';
        S.bb = { id: v.id, url: v.url, league: v.league, start: v.start, game: v.game && v.game.label, statId: v.statId || null };
        if (v.stream) S.streamFound.bb = v.stream;
        streamRecalc();
        if (v.seriesId && !S.seriesId && acceptSeries(String(v.seriesId))) setSeries(String(v.seriesId));
        const ids = gridIds(v.live.teams.map(t => t.name));
        const withIds = (teams) => teams.map((t, i) => ({ ...t, id: ids[i] }));
        const live = { ...v.live, teams: withIds(v.live.teams), games: v.live.games.map(g => ({ ...g, teams: withIds(g.teams) })) };
        if (JSON.stringify(live) !== JSON.stringify(S.live)) onSeriesState(live, 'bb');
        S.pmMarkets = v.markets; S.marketsLoaded = true;
        S.market = S.pmMarkets.find(m => m.norm.key === 'match_winner') || S.pmMarkets[0] || null;
        changed();
      }

      // BetBoom's game feed (~8 s), as the Dibu Scraper read it: the live log written from what
      // changes, the GRID box from the state itself. core/bb/feedlog.js.
      const feedLog = createFeedLog();
      function feedBBGame(g, latency) {
        if (!g) return;
        if (!S.bbGame) { S.bbGame = true; S.log = []; S.scoreboard = null; S.teamsBoard = null; S.delaySamples = []; }
        const { fresh, backfill } = feedLog.step(g);
        if (backfill.length) handleService('live_log', { entries: backfill }, true);
        for (const e of fresh) handleService('live_log', { type: 'addEntry', body: { entryToAdd: e } }, true);
        const b = feedLog.boards(g, latency);
        if (b) { S.scoreboard = b.scoreboard; S.teamsBoard = b.teamsBoard; S.clock = b.clock; S.delayedRound = b.round; S.boardDelay = b.latency; S.declaredDelay = b.latency; }
        const t = now(); if (!S.gridFirstMsg) S.gridFirstMsg = t;
        S.gridLastMsg = t; S.liveLogSeen = t; S.gridStatus = 'BetBoom game feed';
        changed();
      }

      // ---------------------------------------------------------------- the stream
      // What the event names (Polymarket's source, BetBoom's Twitch), unless the person chose
      // another for this match: one of those, or a link of their own (Polymarket gave two CCT
      // matches the same stream, 18 Nov). The choice is kept per match for two weeks; the links
      // pasted lately are offered again.
      const PICKS = 'streamPicks', RECENT = 'streamRecent';
      function streamRecalc() {
        const f = S.streamFound || {};
        const auto = (S.source === 'bb' ? f.bb || f.pm : f.pm || f.bb) || '';
        S.stream = (S.streamPick && streamOf(S.streamPick) ? S.streamPick : '') || auto;
      }
      function loadPick(slug) {
        const all = store.get(PICKS) || {}; const p = slug && all[slug];
        S.streamPick = p && now() - (p.at || 0) < 14 * 86400e3 ? p.url : null;
      }
      /** The person's stream for the open match: a link (Twitch, Kick, YouTube), or null for the event's own. */
      function setStream(url) {
        const u = url ? String(url).trim() : '';
        const st = u ? streamOf(u) : null;
        if (u && !st) return false;
        if (!S.slug) return false;
        const all = store.get(PICKS) || {};
        for (const k of Object.keys(all)) if (now() - (all[k].at || 0) > 14 * 86400e3) delete all[k];
        if (st) all[S.slug] = { url: st.url, at: now() }; else delete all[S.slug];
        store.set(PICKS, all);
        S.streamPick = st ? st.url : null;
        const f = S.streamFound || {};
        if (st && st.url !== (streamOf(f.pm || '') || {}).url && st.url !== (streamOf(f.bb || '') || {}).url) {
          const rec = (store.get(RECENT) || []).filter((x) => x !== st.url); rec.unshift(st.url); store.set(RECENT, rec.slice(0, 6));
        }
        streamRecalc(); changed();
        return true;
      }

      /** A GRID series chosen by the person for the open match (via: 'mine' | 'solo' | where it
       *  was found). Set right after reset(): the event's own series is then only shown, not used. */
      function setSeriesOverride(sid, via) {
        sid = sid ? String(sid) : '';
        if (!/^\d{4,12}$/.test(sid)) return false;
        S.manual = { sid, via: via || 'mine' };
        if (S.seriesId !== sid) { S.seriesId = null; setSeries(sid); }
        pushLive(`GRID series ${sid} ${via === 'solo' ? 'opened on its own' : 'set by you'}`, 'info');
        changed();
        return true;
      }

      /** A link used lately, forgotten: it is no longer offered (a match's own choice stays). */
      function forgetStream(url) {
        const st = url ? streamOf(String(url)) : null; const u = st ? st.url : String(url || '');
        const rec = store.get(RECENT) || []; const left = rec.filter((x) => x !== u && (streamOf(x) || {}).url !== u);
        if (left.length === rec.length) return false;
        store.set(RECENT, left); changed(); return true;
      }

      /** A new match (or none): everything about the old one goes, except which series it was. */
      function reset(slug, url, source) {
        const prevSeries = S.seriesId || S.prevSeriesId || null;
        const hadMatch = !!S.slug;
        feedLog.reset();
        Object.assign(S, blank(), { bbGame: false, prevSeriesId: prevSeries, slug: slug || null, url: url || '', sfx: S.sfx, source: source === 'bb' ? 'bb' : 'pm' });
        loadPick(slug); streamRecalc();
        if (hadMatch && slug) pushLive('switched event — board reset', 'info');
        changed();
      }

      /** Same shape as the userscript's export, so the same tools read both. */
      const exportData = () => ({ page: S.url, seriesId: S.seriesId, pmMarkets: S.pmMarkets, gamma: S.gamma, gammaLog: S.gammaLog, exported: now(), declaredDelay: S.declaredDelay, delaySamples: S.delaySamples, liveChanges: S.liveChanges, states: S.states, log: S.log, veto: S.veto, frames: S.frames, source: S.source, bb: S.bb });

      /** What a panel needs to draw. The log is the heavy part: left out unless asked for. */
      function snapshot(withLog = true) {
        const o = {
          seriesId: S.seriesId, slug: S.slug, url: S.url, live: S.live, liveT: S.liveT, liveChanges: S.liveChanges,
          scoreboard: S.scoreboard, teamsBoard: S.teamsBoard, colors: S.colors, logV: S.logV, clock: S.clock, delayedRound: S.delayedRound,
          declaredDelay: S.declaredDelay, boardDelay: S.boardDelay, delaySamples: S.delaySamples, gridStatus: S.gridStatus, gridLastMsg: S.gridLastMsg, liveLogSeen: S.liveLogSeen,
          veto: S.veto, marketId: S.market ? S.market.id : null, pmMarkets: S.pmMarkets, gamma: S.gamma, gammaT: S.gammaT, sfx: S.sfx, sfxq: S.sfxq,
          gridVia: S.manual ? S.manual.via : S.seriesId ? (S.source === 'bb' && !(S.gamma && S.gamma.gridSeriesId) ? 'bb' : 'pm') : null, pmSeriesId: (S.gamma && S.gamma.gridSeriesId) ? String(S.gamma.gridSeriesId) : null,
          source: S.source, bb: S.bb, stream: S.stream, streamFound: S.streamFound, streamPick: S.streamPick, streamRecent: store.get(RECENT) || [],
        };
        if (withLog) o.log = S.log;
        return o;
      }

      return { S, feedSeriesState, feedGamma, feedBook, feedGrid, feedBB, feedBBGame, setStream, forgetStream, setSeriesOverride, handleService, onSeriesState, reset, exportData, snapshot };
    }

    module.exports = { createEngine, orderVeto, mergeVeto };

    return module.exports;
  })();
  const { createEngine } = EngineModule;

  // The scoreboard panel (panels/poly/poly.js), in the document it is given.
  function mountPanel(document, window, poly) {
    const localStorage = window.localStorage;
    const requestAnimationFrame = window.requestAnimationFrame.bind(window);
    const ResizeObserver = window.ResizeObserver;
    const getComputedStyle = window.getComputedStyle.bind(window);
    const setInterval = window.setInterval.bind(window), setTimeout = window.setTimeout.bind(window);
    const clearInterval = window.clearInterval.bind(window), clearTimeout = window.clearTimeout.bind(window);
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    'use strict';
    /* global poly, PolyShared */
    // Scoreboard panel: draws the state the engine sends. It opens no connection of its own and
    // decides nothing about the match; what it keeps is how the person likes to look at it
    // (which team is on the left, which sections are folded, their order, sound on or off).
    // The drawing code is the userscript's (0.10.9), reading the same state fields.
    const { fmtT, esc, mmss, currentGame, pct, dec, MARGIN, decM, vetoMaps, roundState, isDead, lifeState, respawnSec, heroName, sideOf, outcomesReversed, shortName, mapKey, mapFit, gameOfSlug, operatorOf, streamOf, logRounds, roundsOfMomentum } = PolyShared;
    const now = () => Date.now();
    const hud = document.getElementById('pm-r6');
    // What the host of this panel offers. The app lays native views over the stream and HLTV
    // boxes; the userscript has no HLTV, puts the player in the box itself, and carries its own
    // pictures and its own header buttons (pop out, minimise, hide).
    const HOST = {
      hltv: typeof poly.hltvBox === 'function',
      embed: poly.streamEmbed || null,                    // { parent }: the player goes in the box as a frame
      onTop: poly.canOnTop !== false,
      idle: poly.idleText || 'Open a match in the Dibu Poly window.',
      series: typeof poly.setSeries === 'function',        // a GRID series id can be given here
    };
    const assetUrl = (rel) => (typeof poly.assetUrl === 'function' ? poly.assetUrl(rel) : '../../assets/' + String(rel).split('/').map(encodeURIComponent).join('/'));
    let S = null;
    let ASSETS = { maps: {} };       // pictures that came with the app: { maps: { <game>: [file names] } }
    let logFilter = 'all', tab = 'players', menuOpen = false, rdOpen = {}, headlineKey = null, renderQueued = false, sfxSeen = null;
    const cache = {}; const setHTML = (el, html) => { if (cache[el.id] !== html) { cache[el.id] = html; el.innerHTML = html; } };

    const PREFS_KEY = 'poly_prefs';
    const prefs = (() => { try { return JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') || {}; } catch { return {}; } })();
    const savePrefs = () => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch { /* storage not available */ } };
    // Swap the two teams (left <-> right) in REAL-TIME and DELAYED. Display only, and kept per
    // match (the event's slug): which team is "home" differs from match to match, so a global
    // switch would turn the next match the wrong way round. The 40 most recent are remembered.
    const swapKey = () => (S && S.slug) || '-';
    const swapped = () => !!(prefs.swap && prefs.swap[swapKey()]);
    function toggleSwap() {
      prefs.swap = prefs.swap || {}; const k = swapKey();
      if (prefs.swap[k]) delete prefs.swap[k];
      else { prefs.swap[k] = now(); const ks = Object.keys(prefs.swap).sort((x, y) => prefs.swap[x] - prefs.swap[y]); ks.slice(0, Math.max(0, ks.length - 40)).forEach(x => delete prefs.swap[x]); }
      savePrefs();
    }

    // ---------------------------------------------------------------- sounds
    // Whatever the source: a round starting, a kill (bright and rising for the team on the left,
    // low and dull for the one on the right, so who got it is heard without looking), the bomb,
    // a round's end (a dry thud) and a map's end. The kill, bomb and round-start sounds come with
    // GRID's live log (its ~8 s); the round's and map's end with the real-time score.
    // The sounds are Dibu Scraper's (1.13.4).
    let actx = null;
    const ac = () => { try { actx = actx || new AudioContext(); if (actx.state === 'suspended') actx.resume(); } catch { actx = null; } return actx; };
    function beep(freq, dur, type, gain, delay) {
      const a = ac(); if (!a) return;
      const t0 = a.currentTime + (delay || 0); const o = a.createOscillator(), g = a.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(gain || 0.12, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.03);
    }
    function thud() {
      const a = ac(); if (!a) return;
      const dur = 0.16; const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate); const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2);
      const src = a.createBufferSource(); src.buffer = buf; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(460, a.currentTime);
      const g = a.createGain(); g.gain.setValueAtTime(0.34, a.currentTime); src.connect(f); f.connect(g); g.connect(a.destination); src.start();
      beep(88, 0.13, 'sine', 0.2);
    }
    const SFX = {
      killLeft: () => { beep(1046, 0.09, 'triangle', 0.16); beep(1568, 0.08, 'triangle', 0.11, 0.045); },
      killRight: () => { beep(392, 0.11, 'sawtooth', 0.11); beep(262, 0.12, 'sawtooth', 0.09, 0.05); },
      roundStart: () => { beep(523, 0.08, 'sine', 0.13); beep(659, 0.08, 'sine', 0.13, 0.085); beep(784, 0.14, 'sine', 0.14, 0.17); },
      bomb: () => { for (let i = 0; i < 3; i++) beep(1180, 0.055, 'square', 0.14, i * 0.13); },
      roundEnd: () => thud(),
      mapEnd: () => { beep(660, 0.12, 'sine', 0.12); beep(880, 0.12, 'sine', 0.12, 0.12); beep(1100, 0.25, 'sine', 0.13, 0.24); },
    };
    // Which group each sound belongs to (each one has its switch in the menu).
    const SND_GROUP = { kill: 'kills', roundStart: 'rounds', roundEnd: 'rounds', mapEnd: 'rounds', bomb: 'bomb' };
    const sndOn = (grp) => prefs.sound !== false && !((prefs.snd || {})[grp] === false);
    function playSfx(e) {
      const grp = SND_GROUP[e.kind]; if (!grp || !sndOn(grp)) return;
      if (e.kind === 'kill') { const left = lastOrder[0] && e.team && String(e.team) === String(lastOrder[0]); const right = lastOrder[1] && e.team && String(e.team) === String(lastOrder[1]); (right && !left ? SFX.killRight : SFX.killLeft)(); return; }
      if (SFX[e.kind]) SFX[e.kind]();
    }

    function render() { if (renderQueued) return; renderQueued = true; requestAnimationFrame(() => { renderQueued = false; paint(); }); }

    // ---------------------------------------------------------------- sections: fold, order, layout, size
    const BLOCKS = ['live', 'del', 'stream', 'hltv', 'veto', 'log'].filter((k) => k !== 'hltv' || HOST.hltv);
    // The stream starts folded: unfolding it is what starts the player.
    const isCollapsed = (k) => { const c = prefs.collapsed || {}; return Object.prototype.hasOwnProperty.call(c, k) ? !!c[k] : k === 'stream' && !poly.streamOpen; };
    // Two layouts for the whole window.
    // - Side by side: one row of sections; they all have the window's height and each has its
    //   own width.
    // - Rows (the default): sections one under the other, and up to three side by side in a row.
    //   Within a row the sections share the height and split the width (a divider between two
    //   moves it); each row has its own height. So nothing overlaps and no gap opens, and a wide
    //   section (the stream) can sit next to narrow ones instead of leaving black bars.
    // Each layout keeps its own sizes.
    const layout = () => prefs.layout === 'h' ? 'h' : 'v';
    const sizeOf = (k) => ((prefs.sizes || {}).h || {})[k];
    function setSize(k, px) { prefs.sizes = prefs.sizes || {}; prefs.sizes.h = prefs.sizes.h || {}; if (px == null) delete prefs.sizes.h[k]; else prefs.sizes.h[k] = Math.round(px); }
    const MAX_PER_ROW = 3;
    // The rows, made whole: every section exactly once, at most three to a row, a width share
    // for each. Without saved rows: one section per row, in the saved order.
    function vRows() {
      let rows = Array.isArray(prefs.vrows) ? prefs.vrows.map(r => ({ k: Array.isArray(r && r.k) ? r.k.filter(k => BLOCKS.includes(k)) : [], h: r && r.h > 0 ? r.h : null, w: Array.isArray(r && r.w) ? r.w : [] }))
        : !prefs.order && Array.isArray(poly.defaultRows) ? poly.defaultRows.map(k => ({ k: k.slice(), h: null, w: [] }))      // the host's first layout (the userscript: three in a row)
        : (prefs.order || []).filter(k => BLOCKS.includes(k)).map(k => ({ k: [k], h: ((prefs.sizes || {}).v || {})[k] || null, w: [1] }));
      const seen = new Set();
      rows.forEach(r => { r.k = r.k.filter(k => !seen.has(k)).slice(0, MAX_PER_ROW); r.k.forEach(k => seen.add(k)); });
      rows = rows.filter(r => r.k.length);
      BLOCKS.forEach(k => { if (!seen.has(k)) rows.push({ k: [k], h: null, w: [1] }); });
      rows.forEach(r => { r.w = r.k.map((_, i) => +r.w[i] > 0 ? +r.w[i] : 1); });
      return rows;
    }
    const blkOf = (k) => document.querySelector(`#pm-blocks .blk[data-blk="${k}"]`);
    function applySizes() {
      const box = document.getElementById('pm-blocks');
      if (layout() === 'h') {
        box.querySelectorAll('.blk').forEach(el => {
          const px = sizeOf(el.dataset.blk); const bb = el.querySelector('.bb');
          el.style.width = px ? px + 'px' : ''; el.style.flex = ''; bb.style.height = '';
          el.classList.toggle('sized', !!px);
        });
        return;
      }
      const rows = vRows();
      box.querySelectorAll('.vrow').forEach(row => {
        const r = rows[+row.dataset.row]; if (!r) return;
        row.classList.toggle('sized', !!r.h); row.classList.toggle('multi', r.k.length > 1);
        r.k.forEach((k, i) => {
          const el = blkOf(k); if (!el) return; const bb = el.querySelector('.bb');
          el.style.width = ''; el.style.flex = `${r.w[i]} 1 0px`;
          bb.style.height = r.h && !el.classList.contains('collapsed') ? r.h + 'px' : '';
          el.classList.toggle('sized', !!r.h);
        });
      });
    }
    function applySections() {
      const box = document.getElementById('pm-blocks'); if (!box) return;
      // Take every section out of its row, then lay them out again.
      box.querySelectorAll('.blk').forEach(b => box.appendChild(b));
      box.querySelectorAll('.vrow, .dropmark').forEach(x => x.remove());
      if (layout() === 'h') {
        const order = (prefs.order || []).filter(k => BLOCKS.includes(k)); BLOCKS.forEach(k => { if (!order.includes(k)) order.push(k); });
        order.forEach(k => box.appendChild(blkOf(k)));
      } else {
        vRows().forEach((r, i) => {
          const row = document.createElement('div'); row.className = 'vrow'; row.dataset.row = i;
          r.k.forEach((k, j) => {
            if (j) { const d = document.createElement('div'); d.className = 'csz'; d.dataset.i = j - 1; d.title = 'Drag to share the width · double click: equal'; row.appendChild(d); }
            row.appendChild(blkOf(k));
          });
          const g = document.createElement('div'); g.className = 'rrsz'; g.title = 'Drag to set this row\'s height · double click: natural height'; row.appendChild(g);
          box.appendChild(row);
        });
      }
      box.querySelectorAll('.blk').forEach(el => { const c = isCollapsed(el.dataset.blk); el.classList.toggle('collapsed', c); el.querySelector('.chev').textContent = c ? '▸' : '▾'; });
      hud.classList.toggle('lay-h', layout() === 'h');
      q('pm-layout').textContent = layout() === 'h' ? '⇆' : '⊞';
      q('pm-layout').title = layout() === 'h' ? 'Sections side by side — click for rows' : 'Rows (drag a section onto the side of another to put them together) — click for side by side';
      applySizes(); streamBoxSoon();
    }
    // Rows: the height grip under a row, and the dividers between the sections of a row.
    function rowResize() {
      const box = document.getElementById('pm-blocks');
      const save = (rows) => { prefs.vrows = rows; savePrefs(); };
      box.addEventListener('dblclick', (e) => {
        const g = e.target.closest('.rrsz, .csz'); if (!g) return;
        const rows = vRows(); const r = rows[+g.closest('.vrow').dataset.row]; if (!r) return;
        if (g.classList.contains('rrsz')) r.h = null; else r.w = r.w.map(() => 1);
        save(rows); applySizes(); streamBoxSoon();
      });
      box.addEventListener('pointerdown', (e) => {
        const g = e.target.closest('.rrsz, .csz'); if (!g || e.button > 0 || layout() === 'h') return; e.preventDefault();
        const row = g.closest('.vrow'); const rows = vRows(); const r = rows[+row.dataset.row]; if (!r) return;
        const els = r.k.map(blkOf);
        dragging = true; streamBoxSoon();
        let move;
        if (g.classList.contains('rrsz')) {
          const open = els.find(el => !el.classList.contains('collapsed')); if (!open) { dragging = false; return; }
          const start = open.querySelector('.bb').getBoundingClientRect().height, y0 = e.clientY;
          document.body.classList.add('resizing-y');
          move = (ev) => { r.h = Math.round(Math.max(60, start + ev.clientY - y0)); prefs.vrows = rows; applySizes(); };
        } else {
          const i = +g.dataset.i; const wa = els[i].getBoundingClientRect().width, wb = els[i + 1].getBoundingClientRect().width, x0 = e.clientX;
          const share = r.w[i] + r.w[i + 1];
          document.body.classList.add('resizing-x');
          move = (ev) => { const a = Math.min(Math.max(180, wa + ev.clientX - x0), wa + wb - 180); r.w[i] = share * a / (wa + wb); r.w[i + 1] = share - r.w[i]; prefs.vrows = rows; applySizes(); streamBoxSoon(); };
        }
        const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); document.body.classList.remove('resizing-x', 'resizing-y'); dragging = false; save(rows); streamBoxSoon(); };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
      });
    }
    // Rows: drag a section by its grip and drop it onto another section. On its left or right
    // quarter it joins that row (three at most); higher or lower it gets a row of its own above
    // or below. A line shows where it will go.
    function rowDrag(e, blk) {
      const box = document.getElementById('pm-blocks'); const key = blk.dataset.blk;
      const br = box.getBoundingClientRect(), r0 = blk.getBoundingClientRect();
      const dx = e.clientX - r0.left, dy = e.clientY - r0.top;
      const mark = document.createElement('div'); mark.className = 'dropmark'; box.appendChild(mark);
      box.appendChild(blk); blk.classList.add('dragging');
      Object.assign(blk.style, { width: r0.width + 'px', left: (r0.left - br.left) + 'px', top: (r0.top - br.top + box.scrollTop) + 'px' });
      dragging = true; streamBoxSoon();
      let drop = null;
      const rows = vRows();
      const rowOfKey = (k) => rows.findIndex(r => r.k.includes(k));
      const move = (ev) => {
        const b = box.getBoundingClientRect();
        blk.style.left = (ev.clientX - b.left - dx) + 'px'; blk.style.top = (ev.clientY - b.top - dy + box.scrollTop) + 'px';
        const under = document.elementsFromPoint(ev.clientX, ev.clientY).map(x => x.closest && x.closest('.blk')).find(x => x && x !== blk);
        drop = null; mark.style.display = 'none';
        if (!under) {
          const rowsEl = [...box.querySelectorAll('.vrow')]; const last = rowsEl[rowsEl.length - 1];
          if (last && ev.clientY > last.getBoundingClientRect().bottom) { drop = { where: 'below', row: +last.dataset.row }; const lr = last.getBoundingClientRect(); Object.assign(mark.style, { display: 'block', left: (lr.left - b.left + 6) + 'px', top: (lr.bottom - b.top + box.scrollTop - 2) + 'px', width: (lr.width - 12) + 'px', height: '4px' }); }
          return;
        }
        const tk = under.dataset.blk; const ri = rowOfKey(tk); const rowEl = under.closest('.vrow');
        const r = under.getBoundingClientRect(), rr = rowEl.getBoundingClientRect();
        const fx = (ev.clientX - r.left) / r.width, fy = (ev.clientY - r.top) / r.height;
        const others = rows[ri].k.filter(k => k !== key).length;
        if ((fx < 0.25 || fx > 0.75) && others < MAX_PER_ROW) {
          drop = { where: fx < 0.25 ? 'left' : 'right', row: ri, key: tk };
          Object.assign(mark.style, { display: 'block', left: ((fx < 0.25 ? r.left : r.right) - b.left - 2) + 'px', top: (r.top - b.top + box.scrollTop) + 'px', width: '4px', height: r.height + 'px' });
        } else {
          drop = { where: fy < 0.5 ? 'above' : 'below', row: ri };
          Object.assign(mark.style, { display: 'block', left: (rr.left - b.left + 6) + 'px', top: ((fy < 0.5 ? rr.top : rr.bottom) - b.top + box.scrollTop - 2) + 'px', width: (rr.width - 12) + 'px', height: '4px' });
        }
      };
      const up = () => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
        blk.classList.remove('dragging'); Object.assign(blk.style, { width: '', left: '', top: '' }); mark.remove();
        if (drop) {
          // Take the section out of its row, then put it where the line was.
          const target = drop.row; const fromRow = rows[rowOfKey(key)];
          const at = fromRow.k.indexOf(key); fromRow.k.splice(at, 1); fromRow.w.splice(at, 1);
          if (drop.where === 'left' || drop.where === 'right') {
            const tr = rows[target]; const ti = tr.k.indexOf(drop.key) + (drop.where === 'right' ? 1 : 0);
            tr.k.splice(ti, 0, key); tr.w.splice(ti, 0, tr.w.length ? tr.w.reduce((x, y) => x + y, 0) / tr.w.length : 1);
          } else {
            const tr = rows[target]; let ti = rows.indexOf(tr) + (drop.where === 'below' ? 1 : 0);
            rows.splice(ti, 0, { k: [key], h: null, w: [1] });
          }
          prefs.vrows = rows.filter(r => r.k.length); savePrefs();
        }
        dragging = false; applySections();
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    }
    // A grip on the free edge of every section (the bottom one under the other, the right one
    // side by side): dragging it sets that section's height or width. A double click gives the
    // section back its natural size.
    function sectionResize() {
      const box = document.getElementById('pm-blocks');
      box.querySelectorAll('.blk').forEach(el => { const g = document.createElement('div'); g.className = 'rsz'; g.title = 'Drag to resize this section · double click: natural size'; el.appendChild(g); });
      box.addEventListener('dblclick', (e) => { const g = e.target.closest('.rsz'); if (!g) return; setSize(g.parentElement.dataset.blk, null); savePrefs(); applySizes(); streamBoxSoon(); });
      box.addEventListener('pointerdown', (e) => {
        const g = e.target.closest('.rsz'); if (!g || e.button > 0 || layout() !== 'h') return; e.preventDefault();
        const el = g.parentElement; const k = el.dataset.blk; const h = true;
        const bb = el.querySelector('.bb'); const start = h ? el.getBoundingClientRect().width : bb.getBoundingClientRect().height; const p0 = h ? e.clientX : e.clientY;
        dragging = true; streamBoxSoon(); document.body.classList.add(h ? 'resizing-x' : 'resizing-y');
        const move = (ev) => { setSize(k, Math.max(h ? 200 : 40, start + (h ? ev.clientX : ev.clientY) - p0)); applySizes(); };
        const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); document.body.classList.remove('resizing-x', 'resizing-y'); dragging = false; savePrefs(); streamBoxSoon(); };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
      });
    }
    // Drag a section by its grip. While dragged it floats above the others (taken out of the
    // flow, exactly where it was) and a dashed placeholder holds its slot; the placeholder moves
    // as the pointer crosses the middle of another section, and the others slide (FLIP). On
    // release the section glides into the placeholder. The order is kept. Side by side, the same
    // happens along the width.
    function sectionDrag() {
      const box = document.getElementById('pm-blocks');
      box.addEventListener('pointerdown', (e) => {
        const grip = e.target.closest('.grip'); if (!grip || e.button > 0) return;
        const blk = grip.closest('.blk'); e.preventDefault();
        if (layout() !== 'h') { rowDrag(e, blk); return; }
        const X = true;
        const cs = getComputedStyle(blk); const m0 = parseFloat(X ? cs.marginLeft : cs.marginTop) || 0;
        const start = (X ? blk.offsetLeft : blk.offsetTop) - m0, p0 = X ? e.clientX : e.clientY;
        const ph = document.createElement('div'); ph.className = 'blk-ph';
        if (X) { ph.style.width = blk.offsetWidth + 'px'; } else ph.style.height = blk.offsetHeight + 'px';
        blk.before(ph);
        if (X) { blk.style.width = blk.offsetWidth + 'px'; blk.style.left = start + 'px'; } else blk.style.top = start + 'px';
        blk.classList.add('dragging'); dragging = true; streamBoxSoon();
        const others = () => [...box.children].filter(x => x !== blk && x !== ph);
        const pos = (r) => X ? r.left : r.top;
        const flip = (fn) => { const first = new Map(others().map(x => [x, pos(x.getBoundingClientRect())])); fn(); others().forEach(x => { const d = first.get(x) - pos(x.getBoundingClientRect()); if (!d) return; x.style.transition = 'none'; x.style.transform = X ? `translateX(${d}px)` : `translateY(${d}px)`; requestAnimationFrame(() => { x.style.transition = ''; x.style.transform = ''; }); }); };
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
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
          blk.classList.add('dropping'); if (X) blk.style.left = (ph.offsetLeft - m0) + 'px'; else blk.style.top = (ph.offsetTop - m0) + 'px';
          setTimeout(() => {
            blk.classList.remove('dragging', 'dropping'); blk.style.top = ''; blk.style.left = '';
            ph.replaceWith(blk);
            prefs.order = [...box.querySelectorAll('.blk')].map(x => x.dataset.blk); savePrefs();
            dragging = false; applySizes(); streamBoxSoon();
          }, 170);
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
      });
    }

    // ---------------------------------------------------------------- teams on screen
    // The two team ids in the order they are on screen (left, right): the real-time row's order,
    // mirrored by ⇄. GRID's own order is used when there is no real-time score.
    function screenOrder(game, sw) {
      const ids = game && game.teams && game.teams.length === 2 ? game.teams.map(t => String(t.id)) : null;
      const g = S.scoreboard && (S.scoreboard.games || [])[S.scoreboard.activeGameIndex || 0];
      const gridIds = g && g.teams && g.teams.length === 2 ? g.teams.map(t => String(t.id)) : ((S.scoreboard && S.scoreboard.series && S.scoreboard.series.teams) || []).map(t => String(t.id)).slice(0, 2);
      // series-state and GRID use the same ids; when they do not (or there is no series-state), GRID's.
      const base = ids && gridIds.length === 2 && ids.every(id => gridIds.includes(id)) ? ids : gridIds;
      return sw ? base.slice().reverse() : base;
    }
    const teamOf = (id) => ((S.scoreboard && S.scoreboard.series && S.scoreboard.series.teams) || []).find(t => String(t.id) === String(id)) || ((S.teamsBoard && S.teamsBoard.teams) || []).find(t => String(t.id) === String(id)) || null;
    const teamNameOf = (id) => { const t = teamOf(id); return t ? t.name : ''; };
    // A team's colour in the log and the veto. GRID often gives one team its default grey
    // (#5b6f7e), or both the same colour: then each side of the screen keeps its own colour.
    let lastOrder = [];
    const POS_COL = ['#58a6ff', '#f0883e'];
    function teamColorOf(id) {
      const tc = (x) => { const c = S.colors[x]; const v = c && c.teamColor; return /^#[0-9a-f]{6}$/i.test(v || '') && v.toLowerCase() !== '#5b6f7e' ? v : null; };
      const [a, b] = lastOrder; const ca = a ? tc(a) : null, cb = b ? tc(b) : null;
      const usable = ca && cb && ca.toLowerCase() !== cb.toLowerCase();
      const i = lastOrder.indexOf(String(id));
      if (usable) return i === 0 ? ca : i === 1 ? cb : (tc(id) || '#c9d1d9');
      return i >= 0 ? POS_COL[i] : (tc(id) || '#c9d1d9');
    }
    const initialsOf = (name) => String(name || '?').replace(/\b(team|esports?|gaming|club)\b/ig, '').trim().split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 3).toUpperCase() || '?';
    // A team's logo, or its initials in a shaded disc when GRID has none (GRID's "generic" logo
    // counts as none). The full name is on hover either way.
    function teamBadge(id, name, cls) {
      const t = teamOf(id); const nm = name || (t && t.name) || '';
      const u = t && (t.logoUrl || t.iconUrl) || '';
      if (/^https:\/\/cdn\.grid\.gg\//.test(u) && !/\/generic$/.test(u)) return `<img class="tbadge ${cls || ''}" src="${esc(u)}" alt="" title="${esc(nm)}" data-ini="${esc(initialsOf(nm))}" data-tc="${id ? teamColorOf(id) : '#8b949e'}" referrerpolicy="no-referrer">`;
      return `<span class="tbadge ini ${cls || ''}" title="${esc(nm)}" style="--tc:${id ? teamColorOf(id) : '#8b949e'}">${esc(initialsOf(nm))}</span>`;
    }
    const SIDE_COL = { CT: '#58a6ff', T: '#e3b341' };
    const sideBadge = (sd) => { const s2 = sideOf(sd); return s2 ? `<span class="side side-${/^(CT|T|DEF|ATK)$/.test(s2) ? s2 : 'X'}">${esc(s2)}</span>` : ''; };

    // ---------------------------------------------------------------- veto and maps
    // Two parts. The steps as cards (BLAST's way): the map's picture, the team, BAN / PICK /
    // DECIDER and the step number; bans greyed out. Then the maps of the series (HLTV's way, plus
    // what HLTV leaves out: which side the other team took), each with its score and state.
    // The name players know for a map GRID writes another way ("Russiancafe" is Kafe).
    const MAP_NAMES = { russiancafe: 'Kafe', italy: 'Villa', morocco: 'Fortress', viperstrike: 'Lair', dustii: 'Dust2' };
    const mapLabel = (n) => MAP_NAMES[mapKey(n)] || prettyMap(n).replace(/\b\w/g, c => c.toUpperCase());
    function mapsOfSeries() {
      const games = (S.scoreboard && S.scoreboard.games) || [];
      const planned = vetoMaps(S.veto);
      const rows = planned.map(m => ({ ...m, game: null }));
      // Each played or scheduled map of the scoreboard goes to its veto map; one the veto does not
      // have (no veto yet) is added in its order.
      games.forEach((g, i) => {
        if (!g || !g.mapName) { if (rows[i] && !rows[i].game) rows[i].game = g; return; }
        const hit = rows.find(r => !r.game && mapFit(r.map, g.mapName) === 2) || rows.find(r => !r.game && mapFit(r.map, g.mapName) === 1);
        if (hit) hit.game = g; else rows.push({ seq: rows.length + 1, map: prettyMap(g.mapName), by: '', sides: [], game: g });
      });
      return rows;
    }
    // A GRID series given by hand (the userscript): a small form in the VETO section.
    let sidEditing = false, sidMsg = '';
    function sidForm() {
      return `<form class="sid-form" id="pm-sidf"><span class="sid-lbl">GRID series</span><input id="pm-sid" placeholder="3019853, or a link with match_id=" spellcheck="false" autocomplete="off"><button type="submit" class="go">Use</button>${S.seriesId ? '<button type="button" class="ghost" data-sid="cancel">Cancel</button>' : ''}</form>`
        + `<div class="sid-hint${sidMsg ? ' bad' : ''}">${esc(sidMsg || 'Kept for this event (2 weeks). Everything keyed by the series follows it: real time, GRID, live log, veto.')}</div>`;
    }
    function paintVeto(order) {
      const logMaps = logRounds(S.log); const ff = {}; for (const mp of logMaps) if (mp.forfeit) ff[mp.map] = mp.forfeit;
      const seriesOver = !!((S.scoreboard && S.scoreboard.series && S.scoreboard.series.status === 'finished') || (S.live && S.live.finished) || logMaps.seriesWon);
      const vst = !S.seriesId ? 'no GRID series for this event' : S.veto.length ? `${S.veto.filter(v => v.action !== 'side').length} steps${S.gridLastMsg ? '' : ' · saved'}`
        : S.liveLogSeen ? 'Connected — no veto yet' : S.gridLastMsg ? 'Connected — the live log has sent nothing yet' : 'Not connected yet — waiting for GRID';
      hud.querySelector('#pm-veto-t').textContent = vst;
      let vh = '';
      const steps = S.veto.filter(v => v.action !== 'side');
      if (steps.length) {
        const word = { ban: 'BAN', pick: 'PICK', decider: 'DECIDER' };
        vh += '<div class="vt-steps">' + steps.map((v, i) => {
          const mb = mapBackground(v.map);
          return `<div class="vt-card ${v.action}" style="--bg:${esc(mb.css)};--tcol:${v.teamId ? teamColorOf(v.teamId) : '#d29922'}" title="${esc(`${i + 1}. ${v.team} ${v.action === 'decider' ? 'left over' : v.action === 'ban' ? 'banned' : 'picked'} ${mapLabel(v.map)}`)}">`
            + `<span class="vt-n">${i + 1}</span>${v.action === 'decider' ? '<span class="tbadge ini dec">?</span>' : teamBadge(v.teamId, v.team)}`
            + `<span class="vt-txt"><b>${word[v.action]}</b><span>${esc(mapLabel(v.map))}</span></span></div>`;
        }).join('') + '</div>';
      }
      const maps = mapsOfSeries();
      if (logMaps.seriesWon) { const allFf = maps.filter(m => m.game && m.game.status === 'finished').every(m => ff[m.seq]); vh += `<div class="vt-over${allFf ? ' ff' : ''}">${teamBadge(logMaps.seriesWon.team, logMaps.seriesWon.name, 'sm')}<b>${esc(logMaps.seriesWon.name)}</b> won the series${allFf ? ' · <span>by forfeit</span>' : ''}</div>`; }
      if (maps.length) {
        vh += '<div class="vt-maps">' + maps.map(m => {
          const g = m.game; const mb = mapBackground(m.map);
          // A map given up is shown in black and white with who gave it up; a map the series
          // never reached (it ended first) says so instead of NEXT.
          const forfeit = ff[m.seq] || null; const unplayed = seriesOver && (!g || g.status === 'upcoming');
          const st = forfeit ? `<span class="vt-st ff" title="${esc(forfeit.name)} forfeited this map">FORFEIT · ${esc(forfeit.name)}</span>` : unplayed ? '<span class="vt-st">NOT PLAYED</span>' : !g ? '' : g.status === 'live' ? '<span class="vt-st live">LIVE</span>' : g.status === 'finished' ? '<span class="vt-st fin">FINAL</span>' : '<span class="vt-st">NEXT</span>';
          const pickId = m.by && m.by !== 'decider' ? (S.veto.find(v => v.action === 'pick' && v.map === m.map) || {}).teamId : null;
          const pick = m.by === 'decider' ? '<span class="vt-lbl">Decider</span>' : m.by ? `<span class="vt-lbl">Pick</span>${teamBadge(pickId, m.by, 'sm')}` : '';
          // The side choice: the team that chose, with the side it took.
          const side = m.sides.length ? m.sides.map(x => { const sv = S.veto.find(v => v.action === 'side' && v.map === m.map && v.team === x.team) || {}; return `<span class="vt-lbl">Side</span>${teamBadge(sv.teamId, x.team, 'sm')}${sideBadge(x.side)}`; }).join(' ') : '';
          let score = '';
          if (g && g.teams && g.teams.length === 2 && g.status !== 'upcoming') {
            const byId = (id) => g.teams.find(t => String(t.id) === String(id));
            const ids = order.length === 2 && order.every(id => byId(id)) ? order : g.teams.map(t => String(t.id));
            const [a, b] = ids.map(byId);
            const cls = (x, y) => g.status === 'finished' ? (x.score > y.score ? 'w' : 'l') : '';
            if (forfeit) { const w = [a, b].find(x => x.won) || null; score = `<span class="vt-score ff" title="${esc(forfeit.name)} forfeited${w ? ` · map to ${esc(teamNameOf(w.id))}` : ''}">${teamBadge(a.id, '', 'xs')}<b class="${a.won ? 'w' : 'l'}">${a.won ? 'W' : 'FF'}</b><i>:</i><b class="${b.won ? 'w' : 'l'}">${b.won ? 'W' : 'FF'}</b>${teamBadge(b.id, '', 'xs')}</span>`; }
            else score = `<span class="vt-score">${teamBadge(a.id, '', 'xs')}<b class="${cls(a, b)}">${a.score}</b><i>:</i><b class="${cls(b, a)}">${b.score}</b>${teamBadge(b.id, '', 'xs')}</span>`;
          }
          return `<div class="vt-map${g && g.status === 'live' ? ' is-live' : ''}${g && g.status === 'finished' ? ' is-done' : ''}${forfeit ? ' is-ff' : ''}${unplayed ? ' is-off' : ''}" style="--bg:${esc(mb.css)}"><div class="vt-mh"><span class="vt-seq">${m.seq}</span><b class="vt-mn">${esc(mapLabel(m.map))}</b>${st}<span class="sp"></span>${score}</div><div class="vt-ml">${pick}${side ? `<span class="vt-gap"></span>${side}` : ''}</div></div>`;
        }).join('') + '</div>';
      }
      if (!steps.length && !maps.length) vh += S.seriesId ? `<div class="vt-empty"><span class="vt-ei">🗳</span><div><b>${esc(vst)}</b><span>GRID live log: ${S.liveLogSeen ? 'last heard ' + fmtT(S.liveLogSeen) : 'nothing yet — the veto comes with it, usually just before the match'}</span></div></div>`
        : `<div class="vt-empty"><span class="vt-ei">🔗</span><div><b>Polymarket links no GRID series to this event</b><span>No GRID score, players, live log or veto until it does.${HOST.series ? ' If you know the series (from another site), give it here.' : ''}</span></div></div>`;
      if (HOST.series && (!S.seriesId || sidEditing)) vh += sidForm();
      // GRID series id, with copy buttons.
      if (S.seriesId && !sidEditing) vh += `<div class="veto-sid">GRID series <b>${esc(S.seriesId)}</b>${S.gridVia === 'mine' ? ` <span class="vsrc mine" title="${HOST.series ? 'Given by you for this event' : 'Given by you in the Dibu Poly window'}">yours</span>` : S.gridVia === 'solo' ? ' <span class="vsrc mine" title="No Polymarket event: GRID on its own">on its own</span>' : ''}${S.gridVia === 'mine' && S.pmSeriesId && S.pmSeriesId !== S.seriesId ? ` <span class="vsrc conf" title="Polymarket links another series to this event">Polymarket: ${esc(S.pmSeriesId)}</span>` : ''} <button class="sm" data-copysid="${esc(S.seriesId)}" title="Copy the GRID series id">⧉ copy</button>${S.veto.length ? ' <button class="sm" data-copyveto="1" title="Copy the veto as text, one step per line">⧉ copy veto</button>' : ''}${HOST.series ? ` <button class="sm" data-sid="edit" title="Use another GRID series for this event (when Polymarket linked the wrong one)">✎ change</button>${S.gridVia === 'mine' ? ` <button class="sm" data-sid="clear" title="${S.pmSeriesId ? `Back to Polymarket's own (${esc(S.pmSeriesId)})` : 'Take yours back (this event links none)'}">✕ remove mine</button>` : ''}` : ''}</div>`;
      const inp = q('pm-sid'); const keep = inp ? { v: inp.value, f: document.activeElement === inp } : null;
      setHTML(hud.querySelector('#pm-veto'), vh);
      if (keep) { const i2 = q('pm-sid'); if (i2 && i2 !== inp) { i2.value = keep.v; if (keep.f) i2.focus(); } }
    }

    // ---------------------------------------------------------------- live log
    // Two tabs: the text as GRID sends it, and a visual one by round (HLTV's way): newest round
    // on top, each with a bar saying who won it, why and the score after it; inside, the kills
    // with the players left on each side, the bomb, and in R6 the site and the operators.
    const opIcons = () => { const m = {}; for (const t of (S.teamsBoard && S.teamsBoard.teams) || []) for (const p of t.players || []) { const op = operatorOf(p.character); if (op && op.iconUrl) m[String(p.character.label || '').toLowerCase()] = op; } return m; };
    function personHtml(x, cs2) {
      if (!x) return '';
      const col = cs2 && SIDE_COL[x.side] ? SIDE_COL[x.side] : x.team ? teamColorOf(x.team) : '#c9d1d9';
      return `<span class="lp" style="--pc:${col}">${esc(x.name)}${cs2 && x.side ? `<i>${x.side}</i>` : ''}</span>`;
    }
    function opChip(name, icons) {
      const op = operatorOf({ label: name }) || { name }; const known = icons[String(name).toLowerCase()];
      const title = (x) => String(x).toLowerCase().replace(/(^|[\s-])\w/g, c => c.toUpperCase());
      const nm = op.name && !/^Unknown/.test(op.name) ? (op.name === String(op.name).toUpperCase() ? title(op.name) : op.name) : title(name);
      const pic = known && known.iconUrl && !badPics.has(known.iconUrl) ? known.iconUrl : op.fallback ? assetUrl('operators/' + op.fallback) : '';
      return `<span class="lop" title="${esc(nm)}">${pic ? `<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer">` : ''}${esc(nm)}</span>`;
    }
    function eventHtml(ev, cs2, order, icons) {
      const t = `<span class="lt" title="${ev.ts ? esc(fmtT(Date.parse(ev.ts))) : ''}">${esc(ev.gt || '')}</span>`;
      if (ev.type === 'kill') {
        const al = ev.alive && order.length === 2 && order.every(id => ev.alive[id] != null) ? `<span class="lal" title="players left">${ev.alive[order[0]]}v${ev.alive[order[1]]}</span>` : '';
        return `<div class="le kill">${t}${personHtml(ev.k, cs2)}<span class="lx">${ev.tk ? '<b class="ltk">TK</b>' : skullIcon('killed')}</span>${personHtml(ev.v, cs2)}<span class="sp"></span>${al}</div>`;
      }
      if (ev.type === 'down') return `<div class="le down">${t}${personHtml(ev.k, cs2)}<span class="lx dim">knocked down</span>${personHtml(ev.v, cs2)}</div>`;
      if (ev.type === 'plant') return `<div class="le lbomb">${t}<span class="lb">💣</span>${personHtml(ev.by, cs2)}<span>planted the bomb</span></div>`;
      if (ev.type === 'defuse') return `<div class="le ldef">${t}<span class="lb">✂</span>${personHtml(ev.by, cs2)}<span>defused the bomb</span></div>`;
      if (ev.type === 'explode') return `<div class="le lbomb">${t}<span class="lb">💥</span><span>Bomb detonated</span></div>`;
      if (ev.type === 'site') return `<div class="le site">${t}<span class="lb">📍</span>${personHtml(ev.team, false)}<span class="dim">site</span><b>${esc(ev.sites.join(' / '))}</b></div>`;
      if (ev.type === 'ops') return `<div class="le ops ${ev.act}">${t}${personHtml(ev.team, false)}<span class="dim">${ev.act === 'ban' ? 'banned' : 'picked'}</span><span class="lops">${ev.list.map(n => opChip(n, icons)).join('')}</span></div>`;
      if (ev.type === 'phase') {
        if (ev.state === 'ended' && /freezetime|preparation|characterbanning/i.test(ev.what)) return '';
        const w = /preparation/i.test(ev.what) ? 'Preparation phase' : /characterbanning/i.test(ev.what) ? 'Operator bans' : ev.what === 'Game' || ev.what === 'Series' ? `${ev.what} ${ev.state}` : ev.what;
        return `<div class="le phase">${t}<span>${esc(w)}${ev.what === 'Game' || ev.what === 'Series' ? '' : ev.state === 'ended' ? ' ended' : ''}</span></div>`;
      }
      if (ev.type === 'forfeit') return `<div class="le lff">${t}<span class="lb">🏳</span>${personHtml(ev.team, false)}<span>forfeited the map</span></div>`;
      if (ev.type === 'serieswon') return `<div class="le lwin">${t}<span class="lb">🏆</span>${personHtml(ev.team, false)}<span>won the series</span></div>`;
      if (ev.type === 'veto') return `<div class="le phase">${t}<span>Map veto · ${ev.steps} steps (see VETO · MAPS)</span></div>`;
      return `<div class="le note">${t}<span>${esc(ev.text || '')}</span></div>`;
    }
    function paintLog(order, bar) {
      hud.querySelector('#pm-log-t').textContent = S.log.length ? `${S.log.length} entries` : '';
      const ltab = prefs.logTab === 'text' ? 'text' : 'visual';
      setHTML(hud.querySelector('#pm-ltabs'), `<button class="sm ${ltab === 'visual' ? 'on' : ''}" data-ltab="visual">Rounds</button><button class="sm ${ltab === 'text' ? 'on' : ''}" data-ltab="text">Text · ${S.log.length}</button>`);
      const box = hud.querySelector('#pm-log');
      if (ltab === 'text') {
        const rows = S.log.filter(e => logFilter === 'all' || e.cat === logFilter || (logFilter === 'rounds' && /^Round|won Round|Game \d|Series/.test(e.text))).slice(-200).reverse();
        setHTML(box, `<div class="log" style="max-height:none"><div class="dcap"><span class="dim">newest first</span><span>${['all', 'rounds', 'Kills', 'Objectives', 'Other'].map(f => `<button class="sm ${logFilter === f ? 'on' : ''}" data-f="${f}">${f}</button>`).join(' ')}</span></div>` +
          (rows.length ? rows.map(e => `<div><span class="dim">${esc(e.gameTime || '')} ${e.ts ? fmtT(Date.parse(e.ts)) : ''}</span> <span class="${esc(e.cat)}">${esc(e.text)}</span></div>`).join('') : '<div class="dim">no live log yet</div>') + '</div>');
        return;
      }
      let h = '';
      if (bar) {
        const [a, b] = bar.sides; const pa = Math.round(a.p * 1000) / 10, pb = Math.round(b.p * 1000) / 10;
        const gNow = S.scoreboard && (S.scoreboard.games || [])[S.scoreboard.activeGameIndex || 0];
        const sideNow = (id) => { const t = gNow && (gNow.teams || []).find(x => String(x.id) === String(id)); return t && t.infoText ? sideOf(t.infoText.text) : ''; };
        const colOf = (id) => (SIDE_COL[sideNow(id)]) || (id ? teamColorOf(id) : '#8b949e');
        const ca = colOf(order[0]), cb = colOf(order[1]);
        h += `<div class="lbar" title="Polymarket · ${esc(bar.label)}: the market's price is its probability"><span class="lbn" style="color:${ca}">${pct(a.p)}</span><span class="lbt"><i style="width:${pa}%;background:${ca}"></i><i style="width:${pb}%;background:${cb}"></i></span><span class="lbn" style="color:${cb}">${pct(b.p)}</span><span class="lbl">${esc(bar.label)}</span></div>`;
      }
      const maps = logRounds(S.log);
      if (!maps.length) { setHTML(box, h + '<div class="dim">no live log yet</div>'); return; }
      const games = (S.scoreboard && S.scoreboard.games) || [];
      const cs2 = gameOfSlug(S.slug) === 'cs2' || S.log.some(r => (r.parts || []).some(p => p.side));
      const icons = opIcons();
      // The newest three rounds open, the rest folded; a click on a round changes that.
      const all = []; maps.forEach(mp => mp.rounds.forEach(r => all.push(`${mp.map}:${r.n}`)));
      const recent = new Set(all.slice(-3));
      for (const mp of maps.slice().reverse()) {
        const g = games[mp.map - 1]; const mom = g ? roundsOfMomentum(g.momentum) : [];
        if (maps.length > 1 || mp.won) h += `<div class="lmap">MAP ${mp.map}${g && g.mapName ? ` · ${esc(mapLabel(g.mapName))}` : ''}${mp.won ? ` · <span style="color:${mp.won.team ? teamColorOf(mp.won.team) : '#c9d1d9'}">${esc(mp.won.name)}</span> won` : ''}${mp.forfeit ? ` <span class="lffm">${esc(mp.forfeit.name)} forfeited</span>` : ''}</div>`;
        for (const r of mp.rounds.slice().reverse()) {
          const key = `${mp.map}:${r.n}`; const open = key in rdOpen ? rdOpen[key] : recent.has(key);
          const m = r.n > 0 ? mom[r.n - 1] : null;
          // The winner's colour: its side that round (CS2, from the kills), else its team's.
          const wTeam = (r.won && r.won.team) || (m && m.team) || null;
          const wSide = cs2 && wTeam ? (r.events.find(e => e.type === 'kill' && ((e.k && e.k.team === wTeam && e.k.side) || (e.v && e.v.team === wTeam && e.v.side))) || null) : null;
          const sd = wSide ? (wSide.k.team === wTeam ? wSide.k.side : wSide.v.side) : null;
          const wc = sd ? SIDE_COL[sd] : wTeam ? teamColorOf(wTeam) : '#30363d';
          let sc = '';
          if (m && order.length === 2) { const upto = mom.slice(0, r.n); sc = `${upto.filter(x => x.team === order[0]).length}-${upto.filter(x => x.team === order[1]).length}`; }
          const head = r.n === 0 ? `<b>${mp.forfeit ? 'FORFEIT' : 'MAP START'}</b>` : `<b>ROUND ${r.n}</b>${r.won ? `<span class="lw" style="color:${wc}">${esc(r.won.name)}${sd ? ` <i>${sd}</i>` : ''}</span>${m ? `<span class="lhow">${esc(m.how)}</span>` : ''}` : r.ended ? '' : '<span class="llive">LIVE</span>'}`;
          const evs = r.events.slice().reverse().map(ev => eventHtml(ev, cs2, order, icons)).join('');
          h += `<div class="lrd${open ? ' open' : ''}${r.won ? ' done' : ''}" style="--wc:${wc}"><div class="lrh" data-rd="${key}"><span class="chev">${open ? '▾' : '▸'}</span>${head}<span class="sp"></span>${sc ? `<span class="lsc">${sc}</span>` : ''}</div>${open ? `<div class="lev">${evs || '<div class="le note"><span class="dim">nothing yet</span></div>'}</div>` : ''}</div>`;
        }
      }
      setHTML(box, h);
    }

    // ---------------------------------------------------------------- stream
    // The player is not drawn by this page: the app lays a view of its own over the box below,
    // so this page never loads anything from a video site. The page only says where the box is,
    // and hides it while something should be on top (the menu, a section being dragged).
    let dragging = false, streamQueued = false, streamSent = '', hltvSent = '';
    let HLTV_ST = null;            // what the app says about the HLTV view: looking, found, none
    const streamNow = () => (S && S.stream ? streamOf(S.stream) : null);
    function streamBoxSoon() { if (streamQueued) return; streamQueued = true; requestAnimationFrame(() => { streamQueued = false; sendStreamBox(); }); }
    // Where a box the app lays a view over is on screen, or that it should be out of sight (the
    // menu covers it, a section is moving, it is scrolled away) or closed (`on` false).
    function viewBox(boxId, k, on) {
      const box = q(boxId); const blk = box && box.closest('.blk');
      // keep: the view stays loaded but out of sight. Without it the view is closed.
      let msg = { show: false, keep: !!(on && blk && blk.style.display !== 'none' && !isCollapsed(k)) };
      // The open menu hides the view only where it would cover it (the view sits above the page).
      const over = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      const menuOver = menuOpen && box && over(q('pm-dd').getBoundingClientRect(), box.getBoundingClientRect());
      if (msg.keep && !dragging && !menuOver && document.visibilityState === 'visible') {
        const r = box.getBoundingClientRect(); const top = q('pm-r6').querySelector('.hd').getBoundingClientRect().bottom;
        const x0 = Math.max(r.left, 0), y0 = Math.max(r.top, top), x1 = Math.min(r.right, window.innerWidth), y1 = Math.min(r.bottom, window.innerHeight);
        // Half of it out of sight: the view goes away rather than being squeezed.
        if (x1 - x0 >= r.width * 0.5 && y1 - y0 >= r.height * 0.5 && r.width > 60 && r.height > 40) msg = { show: true, x: Math.round(x0), y: Math.round(y0), width: Math.round(x1 - x0), height: Math.round(y1 - y0) };
      }
      return msg;
    }
    function sendStreamBox() {
      if (HOST.embed) { embedStream(); return; }
      const st = streamNow();
      const msg = viewBox('pm-stream-box', 'stream', !!st); if (msg.show) msg.source = S.stream;
      const key = JSON.stringify(msg); if (key !== streamSent) { streamSent = key; poly.streamBox(msg); }
      if (!HOST.hltv) return;
      const h = viewBox('pm-hltv-box', 'hltv', isCs2());
      const hk = JSON.stringify(h); if (hk !== hltvSent) { hltvSent = hk; poly.hltvBox(h); }
    }
    // The player as a frame in the box (the userscript): folded, hidden or without a stream, the
    // frame goes, so nothing plays out of sight. It starts muted.
    function embedStream() {
      const st = streamNow(); const box = q('pm-stream-box'); const blk = box && box.closest('.blk');
      const on = !!(st && blk && blk.style.display !== 'none' && !isCollapsed('stream'));
      const url = on ? st.player(HOST.embed.parent) : '';
      if (box.dataset.src !== url) { box.dataset.src = url; box.innerHTML = url ? `<iframe src="${esc(url)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="stream"></iframe>` : ''; }
    }
    // ---------------------------------------------------------------- HLTV
    // Only for CS2. Like the stream, the page itself is a view the app lays over the box; here
    // is only the line that says which match it found, and the buttons.
    const isCs2 = () => !!S && (gameOfSlug(S.slug) === 'cs2' || /^cs/i.test((S.scoreboard && S.scoreboard.series && S.scoreboard.series.title) || ''));
    function paintHltv() {
      if (!HOST.hltv) return;
      const blk = document.querySelector('.blk-hltv'); const on = isCs2();
      const want = on ? '' : 'none'; if (blk.style.display !== want) { blk.style.display = want; streamBoxSoon(); }
      if (!on) return;
      const h = HLTV_ST || {};
      const st = { found: `<b>${esc(h.text)}</b>`, finding: '<span class="dim">looking for this match…</span>', none: `<span class="warn">No match found</span> <span class="dim">· ${esc(h.text)}</span>`, list: `<span class="dim">${esc(h.text)}</span>`, error: `<span class="bad">${esc(h.text)}</span>` }[h.status] || '<span class="dim">opens with a CS2 match</span>';
      setHTML(q('pm-hltv-st'), st);
      q('pm-hltv-t').textContent = h.status === 'found' && h.match && h.match.live ? 'live on HLTV' : h.status === 'found' ? 'on HLTV' : '';
    }

    // Which stream: the event's own (Polymarket, BetBoom), one pasted for this match, or one
    // pasted lately. A choice is kept per match. While the link is typed the bar is left alone.
    let sAdding = false, sBad = false, sBarKey = '';
    const SHORT = { twitch: 'T', kick: 'K', youtube: '▶' };
    function streamChoices() {
      const out = []; const seen = new Set(); const f = (S && S.streamFound) || {};
      const add = (url, from, mine) => { const st = streamOf(url || ''); if (!st || seen.has(st.url)) return; seen.add(st.url); out.push({ url: st.url, st, from, mine }); };
      add(f.pm, 'Polymarket'); add(f.bb, 'BetBoom');
      if (S && S.streamPick) add(S.streamPick, 'yours', true);
      for (const u of (S && S.streamRecent) || []) add(u, 'recent');
      return out;
    }
    function paintStreamBar() {
      const bar = q('pm-sbar'); if (!S || !S.slug) { if (bar.innerHTML) { bar.innerHTML = ''; sBarKey = ''; } return; }
      const cur = streamOf(S.stream || ''); const ch = streamChoices();
      const key = JSON.stringify([ch.map((c) => c.url + c.from), cur && cur.url, sAdding, sBad]);
      if (key === sBarKey) return; sBarKey = key;
      if (sAdding) {
        bar.innerHTML = `<form id="pm-sform"><input id="pm-surl" class="${sBad ? 'bad' : ''}" placeholder="Paste a Twitch, Kick or YouTube link" spellcheck="false" autocomplete="off"><button type="submit">Use</button><button type="button" class="ghost" id="pm-scancel" title="Cancel">✕</button></form>` +
          `<span class="shint">${sBad ? 'That is not a Twitch, Kick or YouTube link.' : 'Only for this match. It stays chosen until you change it.'}</span>`;
        const inp = q('pm-surl'); inp.focus();
        q('pm-sform').onsubmit = async (e) => { e.preventDefault(); const r = await poly.setStream(inp.value.trim()); if (r && r.ok) { sAdding = false; sBad = false; } else { sBad = true; } sBarKey = ''; paintStreamBar(); };
        q('pm-scancel').onclick = () => { sAdding = false; sBad = false; sBarKey = ''; paintStreamBar(); };
        inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Escape') q('pm-scancel').click(); };
        return;
      }
      if (!ch.length) { bar.innerHTML = '<button class="sadd" id="pm-sadd" title="Watch another stream for this match">＋ Add a stream link</button>'; q('pm-sadd').onclick = () => { sAdding = true; sBarKey = ''; paintStreamBar(); }; return; }
      bar.innerHTML = ch.map((c, i) => `<button class="sch${cur && cur.url === c.url ? ' on' : ''}" data-i="${i}" title="${esc(`${c.st.label} · ${c.st.channel} — ${c.from === 'yours' ? 'chosen by you for this match' : c.from === 'recent' ? 'a link you used lately' : 'what ' + c.from + ' names for this match'}`)}">` +
        `<span class="ic ${c.st.kind}">${SHORT[c.st.kind] || '•'}</span><span class="nm">${esc(c.st.channel)}</span><span class="fr">${esc(c.from)}</span>${c.mine ? '<span class="x" data-x="1" title="Back to the event\'s own stream">×</span>' : c.from === 'recent' ? '<span class="x" data-forget="1" title="Forget this link: it is no longer offered">×</span>' : ''}</button>`).join('') +
        '<button class="sadd" id="pm-sadd" title="Paste the link of another stream for this match">＋ Link</button>';
      bar.querySelectorAll('.sch').forEach((b) => { b.onclick = (e) => {
        const c = ch[+b.dataset.i]; if (!c) return;
        if (e.target.closest('[data-x]')) { poly.setStream(null); return; }
        if (e.target.closest('[data-forget]')) { poly.forgetStream(c.url); return; }
        // The event's own stream, picked again, is no choice of yours any more.
        if (c.from === 'Polymarket' || c.from === 'BetBoom') { const autoUrl = (streamOf((S.source === 'bb' ? (S.streamFound.bb || S.streamFound.pm) : (S.streamFound.pm || S.streamFound.bb)) || '') || {}).url; if (c.url === autoUrl) { poly.setStream(null); return; } }
        poly.setStream(c.url);
      }; });
      q('pm-sadd').onclick = () => { sAdding = true; sBarKey = ''; paintStreamBar(); };
    }

    function paintStream() {
      paintStreamBar();
      const st = streamNow(); const src = S && S.stream ? S.stream : '';
      const bbSrc = !!S && S.source === 'bb'; const known = !!S && (bbSrc ? !!S.bb : !!S.gamma);
      let host = ''; try { host = new URL(src).hostname.replace(/^www\./, ''); } catch { /* none */ }
      const mine = !!(S && S.streamPick && st && streamOf(S.streamPick) && streamOf(S.streamPick).url === st.url);
      q('pm-stream-t').textContent = st ? `${st.label} · ${st.channel}${mine ? ' · your choice' : bbSrc ? ' · via BetBoom' : ''}` : known ? 'no stream for this event' : '';
      q('pm-stream-box').style.display = st ? '' : 'none';
      q('pm-stream-msg').textContent = st ? '' : !S || !S.slug ? HOST.idle : !known ? 'waiting for the event…'
        : bbSrc ? 'BetBoom shows no stream for this match (yet). ▶ opens the match page instead.' : `This event names no stream${host ? ` (its source is ${host})` : ''}. ▶ opens the match page instead.`;
      const b = q('pm-stream-open'); b.disabled = !S || !S.slug; b.title = st ? `Open the stream (${st.label} · ${st.channel}) in your browser` : 'Open the match page in your browser (this event names no stream)';
      streamBoxSoon();
    }


    // ---------------------------------------------------------------- drawing
    const sideTag = (txt) => { const sd = sideOf(txt); return sd ? `<span class="side side-${/^(CT|T|DEF|ATK)$/.test(sd) ? sd : 'X'}">${esc(sd)}</span>` : ''; };
    const colorOf = (id) => (S.colors[id] && S.colors[id].sideColor) || '#c9d1d9';
    // Team names wrap to two balanced lines first; only a name too long for two lines gets a
    // smaller font (and then "…").
    const nameCls = (n) => (n || '').length > 32 ? 'xlong' : (n || '').length > 24 ? 'long' : '';

    // ---------------------------------------------------------------- real-time helpers
    // A map already played (finished in series-state, or a side priced at 99%+) has nothing
    // left to show: its market goes away.
    function mapDone(m, L) { const n = (/^map(\d)_winner$/.exec(m.norm.key) || [])[1]; if (!n) return false; const gm = L && (L.games || []).find(x => x.sequenceNumber === +n); if (gm && gm.finished) return true; return (m.prices || []).some(p => p && p.mid != null && (p.mid >= 0.99 || p.mid <= 0.01)); }
    const agoS = (t) => { if (!t) return ''; const s = Math.max(0, Math.round((now() - t) / 1000)); return s < 60 ? `${s}s ago` : `${Math.floor(s / 60)}m ago`; };
    // What each market's price did while this window was open: one point whenever the middle
    // moves, or every 15 s, for 15 minutes. Kept here only: it is display, not data.
    const HIST_MS = 15 * 60e3;
    const hist = new Map();
    const histKey = (m) => `${S.slug || ''}|${m.id}`;
    function noteHist(m, P) {
      if (!P.every(p => p && p.q === 'tight' && p.mid != null)) return;
      const k = histKey(m); const arr = hist.get(k) || []; const t = now(); const mids = P.map(p => p.mid);
      const last = arr[arr.length - 1];
      if (!last || t - last.t > 15e3 || last.mids.some((v, i) => Math.abs(v - mids[i]) >= 0.001)) arr.push({ t, mids });
      while (arr.length && t - arr[0].t > HIST_MS) arr.shift();
      hist.set(k, arr);
    }
    const histOf = (m) => hist.get(histKey(m)) || [];
    // The left side's price over the last ten minutes, as a line with a soft fill under it.
    function sparkOf(h, i, col) {
      const t1 = now(), t0 = t1 - 10 * 60e3; const pts = h.filter(x => x.t >= t0 - 15e3);
      if (pts.length < 2) return `<div class="rt-spark empty">${pts.length ? 'the price line fills in as it moves' : ''}</div>`;
      const vals = pts.map(x => x.mids[i]); let lo = Math.min(...vals), hi = Math.max(...vals);
      if (hi - lo < 0.04) { const c = (hi + lo) / 2; lo = c - 0.02; hi = c + 0.02; }
      const from = Math.max(t0, pts[0].t);
      const X = (t) => ((t - from) / Math.max(1, t1 - from)) * 600, Y = (v) => 30 - ((v - lo) / (hi - lo)) * 26;
      let d = ''; pts.forEach((p, k) => { const x = X(Math.max(p.t, from)).toFixed(1), y = Y(p.mids[i]).toFixed(1); d += k ? ` H${x} V${y}` : `M${x} ${y}`; });
      d += ` H600`;
      const span = Math.round((t1 - from) / 60e3);
      const gid = 'rtg' + i;
      return `<div class="rt-spark"><svg viewBox="0 0 600 34" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".32"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>`
        + `<path d="${d} V34 H${X(Math.max(pts[0].t, from)).toFixed(1)}Z" fill="url(#${gid})"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`
        + `<span class="lbl">${span >= 10 ? 'last 10 min' : `last ${Math.max(1, span)} min`} · ${pct(lo)}–${pct(hi)}</span></div>`;
    }
    // Polymarket's own record of the score ("4-0", the series "0-1") against series-state's.
    // GRID's real-time score is the reference; Polymarket's lags behind it now and then, and
    // that is worth seeing at a glance. "000-000" is Polymarket's way of saying it has no score.
    function gammaPill(gSc, gT, series, moba) {
      if (!gSc.length) return '';
      const real = (s) => /^\d{1,2}-\d{1,2}$/.test(s || '');
      const mapSc = real(gSc[0]) ? gSc[0] : ''; const serSc = real(gSc[1]) ? gSc[1] : '';
      const shown = [mapSc ? `<b>${esc(mapSc)}</b>` : '', serSc ? `series <b>${esc(serSc)}</b>` : ''].filter(Boolean).join(' · ') || '<span class="dim">no score</span>';
      let sync = '';
      if (gT && mapSc) {
        const [x, y] = mapSc.split('-').map(Number); const behind = gT[0].score + gT[1].score - (x + y);
        const u = moba ? 'kill' : 'round';
        if (behind > 0) sync = ` · <span class="warn">${behind} ${u}${behind === 1 ? '' : 's'} behind</span>`;
        else if (behind === 0 && x === gT[0].score) sync = ' · <span class="ok">in sync</span>';
      } else if (series && serSc) {
        const [x, y] = serSc.split('-').map(Number);
        sync = x === series[0] && y === series[1] ? ' · <span class="ok">in sync</span>' : x + y < series[0] + series[1] ? ` · <span class="warn">series behind</span>` : '';
      }
      return `<span class="rt-pm" title="What Polymarket's event record says (gamma)">Polymarket says ${shown}${sync}</span>`;
    }

    function paint() {
      if (!S) return;
      const market = S.pmMarkets.find(m => m.id === S.marketId) || null;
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
      const gammaFlip = pmRev(market || S.pmMarkets.find(m => m.norm.key === 'match_winner') || S.pmMarkets[0]) !== sw;
      const gT = game ? ord(game.teams) : null;
      hud.querySelector('#pm-swap').classList.toggle('on', sw);
      const srcEl = hud.querySelector('#pm-src'); const bbSrc = S.source === 'bb';
      srcEl.textContent = bbSrc ? 'BB' : 'PM'; srcEl.className = bbSrc ? 'src bb' : 'src pm'; srcEl.title = bbSrc ? 'Real time from BetBoom (score and prices) · GRID through BetBoom' : 'Real time from Polymarket (score and prices) · GRID through Polymarket';
      hud.querySelector('#pm-sum').textContent = (!game && S.gamma && market) ? `${ord(market.outcomes).map(shortName).join(' vs ')} · gamma ${flipSc(S.gamma.score).split('|')[0] || '—'} · ${S.gamma.live ? 'live' : 'not live'}` : game ? `${shortName(gT[0].name)} ${gT[0].score}:${gT[1].score} ${shortName(gT[1].name)} · R${game.finished ? '—' : gT[0].score + gT[1].score + 1} · map ${game.sequenceNumber} · series ${ord(L.teams).map(x => x.score).join(':')}${L.started ? '' : ' · not started'}` : `series ${S.seriesId || '?'}`;
      // ---- real-time
      // One line on top (live or not, the game, the format, round and clock), the two teams with
      // the score of the map being played, the maps of the series with their scores, and the
      // market: its probability as a bar with where it was a few minutes ago and how it moved,
      // the book's numbers, and whether Polymarket's own score keeps up with the real one.
      const order = screenOrder(game, sw); lastOrder = order;
      const gk = gameOfSlug(S.slug);
      const moba = /^(dota2|lol)$/.test(gk) || /dota|league/i.test((S.scoreboard && S.scoreboard.series && S.scoreboard.series.title) || '');
      const unit = moba ? 'game' : 'map';
      hud.querySelector('#pm-live-t').textContent = L ? `${S.source === 'bb' ? 'BetBoom · ' : ''}updated ${agoS(S.liveT)}` : S.gamma ? `Polymarket ${agoS(S.gammaT)}` : '';
      const winnerMkts = S.pmMarkets.filter(m => /^(match|map\d)_winner$/.test(m.norm.key) && !mapDone(m, L)).sort((a, b) => a.norm.key.localeCompare(b.norm.key));
      // Headline: the button the user pressed; otherwise the map being played (series-state,
      // else gamma's period "2/3"), then the match winner, then whatever is left.
      const periodMap = (/^(\d+)\//.exec((S.gamma && S.gamma.period) || '') || [])[1];
      const liveMap = game && game.sequenceNumber !== '-' && !game.finished ? game.sequenceNumber : (periodMap ? +periodMap : null);
      const headline = winnerMkts.find(m => m.norm.key === headlineKey) || (liveMap && winnerMkts.find(m => m.norm.key === `map${liveMap}_winner`)) || (market && !mapDone(market, L) ? market : null) || winnerMkts[0];
      let html = '';
      if (!L && !S.gamma) html = `<div class="rt-wait">${S.source === 'bb' ? 'waiting for BetBoom’s score and prices…' : 'waiting for the real-time score and Polymarket…'}</div>`;
      else {
        // The line on top.
        const gSc = S.gamma ? String(flipIf(gammaFlip, S.gamma.score || '')).split('|') : [];
        const bo = +((/(\d+)/.exec((L && L.format) || gSc[2] || '') || [])[1] || 0);
        const live = L ? L.started && !L.finished : !!(S.gamma && S.gamma.live);
        const state = L && L.finished || (S.gamma && S.gamma.ended) ? '<span class="rt-st fin">FINAL</span>' : live ? '<span class="rt-st live">LIVE</span>' : '<span class="rt-st">NOT LIVE</span>';
        const GAMES = { cs2: 'CS2', r6: 'Rainbow Six', valorant: 'Valorant', dota2: 'Dota 2', lol: 'LoL' };
        const boTag = bo ? `<span class="rt-bo" title="best of ${bo}: first to ${Math.floor(bo / 2) + 1} ${unit}s">BO${bo}</span>` : '';
        let clock = '';
        if (S.clock && live) { let sec = S.clock.seconds; if (S.clock.ticking) { const el = (now() - S.clock.recvT) / 1000; sec = S.clock.backwards ? sec - el : sec + el; } clock = `⏱ <b>${mmss(Math.max(0, sec))}</b>${S.clock.ticking ? '' : ' <span class="dim">paused</span>'}`; }
        const roundNo = L && game && !game.finished && !moba && live ? game.teams[0].score + game.teams[1].score + 1 : null;
        const right = [roundNo ? `Round <b>${roundNo}</b>` : '', game && live && moba ? `Game <b>${game.sequenceNumber}</b>` : '', clock].filter(Boolean).join(' · ');
        html += `<div class="rt-top">${state}<span class="rt-g">${esc(GAMES[gk] || gk.toUpperCase())}</span>${boTag}<span class="sp"></span><span class="rt-rc">${right}</span></div>`;

        // Teams and the score of the map being played.
        const sbGame = S.scoreboard && (S.scoreboard.games || [])[S.scoreboard.activeGameIndex || 0];
        const sideTxt = (id) => { const t = sbGame && (sbGame.teams || []).find(x => String(x.id) === String(id)); return t && t.infoText ? t.infoText.text : ''; };
        const names = gT ? gT.map(t => ({ id: String(t.id), name: t.name })) : headline ? ordPm(headline, headline.outcomes).map((o, i) => ({ id: order[i] || '', name: o })) : [];
        const series = L ? ord(L.teams).map(t => t.score) : null;
        if (names.length === 2) {
          const side = (i) => { if (moba && !sideTxt(names[i].id)) return ''; const s = sideOf(sideTxt(names[i].id)); return s ? `<b style="color:${SIDE_COL[s] || teamColorOf(names[i].id)}">${esc(s.length > 4 ? s.slice(0, 4) : s)}</b>` : ''; };
          const sub = (i) => [side(i), series ? `SERIES ${series[i]}` : ''].filter(Boolean);
          const team = (i) => `<div class="rt-team ${i ? 'r' : 'l'}" style="--tc:${names[i].id ? teamColorOf(names[i].id) : POS_COL[i]}">${teamBadge(names[i].id, names[i].name, 'rt')}<div class="rt-tn"><div class="nm ${nameCls(names[i].name)}" title="${esc(names[i].name)}">${esc(names[i].name)}</div><div class="sub">${(i ? sub(i).reverse() : sub(i)).join(' · ')}</div></div></div>`;
          const sc = gT && game && game.started !== false ? gT.map(t => t.score) : null;
          const lead = sc ? (sc[0] > sc[1] ? 0 : sc[1] > sc[0] ? 1 : -1) : -1;
          const mid = sc ? `<div class="rt-sc"><div class="n"><span class="${lead === 1 ? 'tr' : ''}">${sc[0]}</span><i>:</i><span class="${lead === 0 ? 'tr' : ''}">${sc[1]}</span></div>${moba ? '<div class="u">KILLS</div>' : ''}</div>` : '<div class="rt-sc"><div class="n vs">vs</div></div>';
          html += `<div class="rt-head">${team(0)}${mid}${team(1)}</div>`;
        }

        // The maps (games) of the series: the score of each one played, the one live, the ones left.
        if (L && bo > 1) {
          const vm = moba ? [] : mapsOfSeries();
          const cells = [];
          for (let i = 1; i <= Math.max(bo, (L.games || []).length); i++) {
            const g = (L.games || []).find(x => x.sequenceNumber === i);
            const sbg = S.scoreboard && (S.scoreboard.games || [])[i - 1];
            const mapName = moba ? '' : (vm[i - 1] && vm[i - 1].map) || (sbg && sbg.mapName && !/^(defense of the ancients|summoner)/i.test(sbg.mapName) ? sbg.mapName : '');
            const label = moba ? `Game ${i}` : mapName ? mapLabel(mapName) : `Map ${i}`;
            if (g && g.finished) {
              const t = ord(g.teams); const w = t.findIndex(x => x.won); const wid = w >= 0 ? String(t[w].id) : '';
              cells.push(`<span class="rt-map done" style="--mc:${wid ? teamColorOf(wid) : '#8b949e'}" title="${esc(label)}: ${esc(t[0].name)} ${t[0].score}-${t[1].score} ${esc(t[1].name)}">${esc(label)} · ${t[0].score}-${t[1].score}</span>`);
            } else if (g && g.started) cells.push(`<span class="rt-map now">${esc(label)} · live</span>`);
            else cells.push(`<span class="rt-map${L.finished ? ' skip' : ''}">${esc(L.finished ? `${label} · not played` : label)}</span>`);
          }
          html += `<div class="rt-maps">${cells.join('')}</div>`;
        }

        // The market.
        if (headline) {
          const P = headline.prices;
          const seen = P.some(p => p.bookSeen), tight = P.some(p => p.q === 'tight'), wide = !tight && P.some(p => p.q === 'wide');
          // BetBoom quotes odds, not a book: no spread to judge, but a market can be suspended.
          // Then its last odds stay on screen, greyed, under a SUSPENDED mark.
          const isBB = !!headline.bb, sus = isBB && headline.suspended;
          const priced = (p) => p && p.mid != null && (isBB ? !sus : (p.q === 'tight' || !seen));
          const sides = ordPm(headline, headline.outcomes.map((o, i) => ({ o, p: P[i], i })));
          noteHist(headline, P);
          const h = histOf(headline);
          // How the left side moved: against a minute ago for the arrow, five for the marker.
          const at = (ms) => { const t = now() - ms; let best = null; for (const x of h) { if (x.t <= t) best = x; else break; } return best; };
          const leftNow = priced(sides[0].p) ? sides[0].p.mid : null;
          const leftOf = (x) => (x ? x.mids[sides[0].i] : null);
          const m1 = leftOf(at(60e3)), m5 = leftOf(at(300e3));
          const trend = (i) => { if (leftNow == null || m1 == null) return ''; const d = (leftNow - m1) * (i ? -1 : 1); return Math.abs(d) < 0.005 ? '' : d > 0 ? `<span class="up" title="up ${Math.abs(d * 100).toFixed(1)} pts in a minute">▲</span>` : `<span class="dn" title="down ${Math.abs(d * 100).toFixed(1)} pts in a minute">▼</span>`; };
          const end = (i) => {
            const s = sides[i]; const ok = priced(s.p); const last = isBB && s.p && s.p.mid != null;
            const odds = isBB ? `<span class="o" title="BetBoom's odds · fair ${dec(s.p.mid)} without its margin">${last ? s.p.odds.toFixed(2) : '--'}</span>`
              : `<span class="o" title="${ok ? `fair ${dec(s.p.mid)} (no margin) · shown with ${Math.round(MARGIN * 100)}% margin` : 'no price'}">${ok ? decM(s.p.mid) : '--'}</span>`;
            const p = `<span class="p">${ok || last ? pct(s.p.mid) : '--'}</span>`;
            return `<div class="rt-end ${i ? 'r' : 'l'}${ok ? '' : ' off'}" title="${esc(s.o)}">${i ? `${trend(1)}${odds}${p}` : `${p}${odds}${trend(0)}`}</div>`;
          };
          let st, tip;
          const sp = P[0] && P[0].ebid != null && P[0].eask != null ? ((P[0].eask - P[0].ebid) * 100).toFixed(1) : null;
          if (isBB) {
            const mg = headline.margin != null ? ` · margin ${(headline.margin * 100).toFixed(1)}%` : '';
            if (sus) { st = '<span class="rt-pill sus"><i class="pz"></i>SUSPENDED</span>'; tip = 'BetBoom has stopped taking bets on this market for now (a round being played, a review). The odds shown are the last ones it quoted.'; }
            else { st = `<span class="rt-pill ok">● Open${mg}</span>`; tip = 'BetBoom is taking bets. The big number is the fair probability (its margin taken out); next to it, BetBoom\'s own odds.'; }
          } else if (wide) { st = '<span class="rt-pill bad">Wide spread · no real price</span>'; tip = 'Only far-off orders are left in the book, so its middle is not a price. Polymarket\'s buttons show the ask of each side.'; }
          else if (seen && !tight) { st = '<span class="rt-pill bad">No quotes right now</span>'; tip = 'The order book of this market is empty (paused, or nobody is quoting).'; }
          else if (!seen) { st = '<span class="rt-pill n">Last price · waiting for the book</span>'; tip = 'Polymarket\'s reference price; replaced as soon as the live order book arrives.'; }
          else { st = `<span class="rt-pill ok">● Priced${sp != null ? ` · spread ${sp}` : ''}</span>`; tip = 'Bid and ask are close enough for their middle to be a price.'; }
          const tabs = winnerMkts.length > 1 ? `<div class="rt-seg">${winnerMkts.map(m => `<button class="${m.norm.key === headline.norm.key ? 'on' : ''}" data-head="${esc(m.norm.key)}">${esc(m.norm.label.replace(/ winner$/i, ' winner'))}</button>`).join('')}</div>` : `<div class="rt-mk">${esc(headline.norm.label)}</div>`;
          const ca = order[0] ? teamColorOf(order[0]) : POS_COL[0], cb = order[1] ? teamColorOf(order[1]) : POS_COL[1];
          let bar = '';
          const barLeft = leftNow != null ? leftNow : (sus && sides[0].p && sides[0].p.mid != null ? sides[0].p.mid : null);
          if (isBB && barLeft != null) {
            bar = `<div class="rt-bar${sus ? ' sus' : ''}" style="--ca:${ca};--cb:${cb}"><span class="a" style="width:${(barLeft * 100).toFixed(2)}%"></span><span class="b"></span>`
              + (m5 != null && Math.abs(m5 - barLeft) >= 0.003 ? `<span class="ghost" style="left:${(m5 * 100).toFixed(2)}%" title="5 minutes ago: ${pct(m5)}"></span>` : '') + '</div>';
          } else if (leftNow != null) {
            const lp = sides[0].p; const lo = Math.max(0, Math.min(1, lp.ebid ?? lp.bid ?? leftNow)), hi = Math.max(0, Math.min(1, lp.eask ?? lp.ask ?? leftNow));
            bar = `<div class="rt-bar" style="--ca:${ca};--cb:${cb}"><span class="a" style="width:${(leftNow * 100).toFixed(2)}%"></span><span class="b"></span>`
              + (hi > lo ? `<span class="spr" style="left:${(lo * 100).toFixed(2)}%;width:${((hi - lo) * 100).toFixed(2)}%" title="bid ${pct(lo)} · ask ${pct(hi)}"></span>` : '')
              + (m5 != null && Math.abs(m5 - leftNow) >= 0.003 ? `<span class="ghost" style="left:${(m5 * 100).toFixed(2)}%" title="5 minutes ago: ${pct(m5)}"></span>` : '') + '</div>';
          } else bar = `<div class="rt-bar off"><span class="b"></span></div>`;
          const spark = sparkOf(h, sides[0].i, ca);
          const row = (k, f) => sides.map((s) => `<div><span>${k}</span><b>${f(s.p)}</b></div>`).join('');
          const rows = isBB
            ? row('BetBoom odds', (p) => (p.odds ? p.odds.toFixed(2) : '--')) + row('Fair odds', (p) => (p.mid != null ? dec(p.mid) : '--')) + row('Fair %', (p) => pct(p.mid))
            : row('Bid / ask', (p) => `${pct(p.ebid ?? p.bid)} / ${pct(p.eask ?? p.ask)}`)
              + row('Fair odds', (p) => (priced(p) ? dec(p.mid) : '--'))
              + row('Page (ask)', (p) => (p.eask ? (1 / p.eask).toFixed(2) : '--'));
          html += `<div class="rt-mkt${sus ? ' sus' : ''}" style="--ca:${ca};--cb:${cb}"><div class="rt-mrow">${tabs}<span class="sp"></span><span title="${esc(tip)}">${st}</span></div>`
            + `<div class="rt-ends">${end(0)}${end(1)}</div>${bar}${spark}<div class="rt-rows">${rows}</div></div>`;

          // Polymarket's own score against the real one, and the last trade.
          const lt = P.filter(p => p.lastT).sort((x, y) => y.lastT - x.lastT)[0];
          const lastTxt = lt ? `<span class="rt-last" title="${fmtT(lt.lastT)}">Last trade <b>${esc(shortName(headline.outcomes[P.indexOf(lt)]))}</b> ${pct(lt.last)}</span>` : '';
          const bbPill = isBB ? `<span class="rt-pm bb" title="Real time from BetBoom: its own score and prices">BetBoom${S.bb && S.bb.league ? ` · ${esc(S.bb.league)}` : ''}</span>` : '';
          html += `<div class="rt-foot">${isBB ? bbPill : gammaPill(gSc, gT, series, moba)}<span class="sp"></span>${lastTxt}</div>`;
        } else html += `<div class="rt-wait">market: loading…</div>`;
      }
      if (S.liveChanges.length) html += `<div class="ev rt-ev">${S.liveChanges.slice().reverse().map(e => `<div><span class="dim">${fmtT(e.t)}</span> <span class="${e.cls || ''}">${esc(flipIf(/^GAMMA score/.test(e.text) ? gammaFlip : sw, e.text))}</span></div>`).join('')}</div>`;
      setHTML(hud.querySelector('#pm-live'), html);

      // ---- veto, live log: drawn from the same team order as everything above
      // The market of the map being played, as the probability bar over the visual live log.
      const mapMkt = liveMap ? S.pmMarkets.find(m => m.norm.key === `map${liveMap}_winner`) : null;
      const bar = mapMkt && mapMkt.prices.every(p => p.q === 'tight' && p.mid > 0.01 && p.mid < 0.99) ? { label: mapMkt.norm.label, sides: ordPm(mapMkt, mapMkt.outcomes.map((o, i) => ({ name: o, p: mapMkt.prices[i].mid }))) } : null;
      paintVeto(order);
      paintLog(order, bar);

      paintDelayed(game, sw);
      paintStream();
      paintHltv();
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
    // An operator's picture: GRID's, else the one that came with the app, else a box with the
    // initials. A picture that failed once is not asked for again (the table is redrawn often).
    const badPics = new Set(); const notedOps = new Set();
    function opHtml(op) {
      if (!op) return '';
      const tip = op.label && op.label !== op.name ? `${op.name} · GRID: ${op.label}` : op.name;
      const fb = op.fallback ? assetUrl('operators/' + op.fallback) : '';
      const src = op.iconUrl && !badPics.has(op.iconUrl) ? op.iconUrl : fb && !badPics.has(fb) ? fb : '';
      if (!src) return `<span class="opini" title="${esc(tip)}">${esc(op.initials)}</span>`;
      return `<img class="opi" src="${esc(src)}" alt="${esc(op.name)}" title="${esc(tip)}" data-fb="${src === fb ? '' : esc(fb)}" data-op="${esc(op.id || op.name)}" data-name="${esc(op.name)}" referrerpolicy="no-referrer">`;
    }
    function opPicFailed(img) {
      const failed = img.getAttribute('src'); badPics.add(failed);
      const id = img.dataset.op, name = img.dataset.name, fb = img.dataset.fb;
      if (id && !notedOps.has(id + failed) && poly.note) { notedOps.add(id + failed); poly.note(`operator picture did not load: ${name} (${id})${/^https:/.test(failed) ? ' from GRID' : ' that came with the app'}${fb ? ', using the one that came with the app' : ''}`); }
      if (fb && !badPics.has(fb)) { img.dataset.fb = ''; img.src = fb; return; }
      const box = document.createElement('span'); box.className = 'opini'; box.title = img.title; box.textContent = (name || '?').split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase(); img.replaceWith(box);
    }
    const prettyMap = (n) => String(n || '').replace(/[_]+/g, ' ').replace(/\s*\b(v\d+|mod)\b/gi, '').replace(/^(de|cs) /i, '').trim();
    // A background for the map: a picture from assets/maps/<game>/<map>.jpg when there is one,
    // else a quiet colour that is always the same for the same map.
    function mapBackground(name) {
      const key = mapKey(name); if (!key) return { css: '', tip: '' };
      const game = gameOfSlug(S.slug); const folders = Object.keys(ASSETS.maps || {});
      const order = folders.filter(f => f.toLowerCase() === game).concat(folders.filter(f => f.toLowerCase() !== game));
      // The game's own folder first; inside a folder, the same map before a name that only starts alike.
      for (const want of [2, 1]) for (const f of order) { const hit = ((ASSETS.maps || {})[f] || []).find(file => mapFit(file, name) === want); if (hit) return { css: `url("${assetUrl(`maps/${f}/${hit}`)}")`, tip: `Background: assets/maps/${f}/${hit}`, img: true }; }
      let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) % 360;
      return { css: `linear-gradient(135deg,hsl(${h} 38% 24%),hsl(${(h + 50) % 360} 32% 12%))`, tip: `No picture for this map: add assets/maps/${game || 'game'}/${key}.jpg (png, webp and avif work too)`, img: false };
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
          dMeta = `${gameOfSlug(S.slug) === 'dota2' ? '' : `<b>ROUND ${S.delayedRound ?? (a.score + b.score + 1)}</b><span class="dot">·</span>`}<span${mb.tip ? ` title="${esc(mb.tip)}"` : ''}>${esc(prettyMap(rawMap))}</span>${clockTxt ? `<span class="dot">·</span><b class="dclock">${clockTxt}</b>` : ''}<span class="dot">·</span>${S.boardDelay === 0 ? '<span class="dchip live" title="GRID sends the score, the sides and the round clock without delay. The players, the kills and the live log below arrive later.">LIVE</span>' : `<span class="dchip" title="GRID is sending the score and the clock with this delay.">DELAYED${S.boardDelay != null ? ' ' + S.boardDelay + 's' : ''}</span>`}${g.status ? ` <span class="dim">${esc(g.status)}</span>` : ''}`;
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
          const nameOf = (p) => 'n:' + String(p.name || '').toLowerCase();
          // Games without rounds (Dota 2): who is dead comes from kills, respawns and buybacks
          // in the live log; GRID's grey K/D/A (#A1A3A5) says the same when the log has nothing yet.
          const dota = gameOfSlug(S.slug) === 'dota2';
          const life = !rs.known ? lifeState(S.log) : null;
          const lifeKnown = !!(life && life.known);
          const lifeGet = (m, p) => m.get(p.id) || m.get(nameOf(p));
          const greyed = (p) => /^#a1a3a5$/i.test(((p.dataPoints || []).find(d => d.label === 'K/D/A') || {}).textColor || '');
          const deadOf = (p) => { const hp = hpOf(p); return hp != null ? hp === 0 : rs.known ? isDead(rs, p) : lifeKnown ? !!lifeGet(life.dead, p) : dota && greyed(p); };
          // The game clock where these players are: the live clock, less what this section is behind.
          let gtNow = null;
          if (S.clock) { let sec = S.clock.seconds; if (S.clock.ticking) { const el = (now() - S.clock.recvT) / 1000; sec = S.clock.backwards ? sec - el : sec + el; } gtNow = sec - (S.clock.ticking ? (behind || 0) : 0); }
          const opOf = (p) => { const op = operatorOf(p.character); if (op && dota) { op.name = heroName(op.label); op.initials = op.name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase(); } return op; };
          const capOp = dota ? '<span class="w">HERO</span><span class="n">HERO</span>' : '<span class="w">OPERATOR</span><span class="n">OP</span>';
          dTable = `<div class="dteams${hasOp ? ' has-op' : ''}${hasHp ? ' has-hp' : ''}${!rs.known && (lifeKnown || dota) ? ' has-life' : ''}${tab === 'loadout' ? ' is-lo' : ''}">`;
          for (const team of ordD(tb.teams || [])) {
            const gt = g ? g.teams.find(x => x.id === team.id) : null; const side = gt && gt.infoText ? gt.infoText.text : ''; const kda = (team.dataPoints || []).find(d => d.label === 'K/D/A')?.value || '';
            const players = team.players || [];
            const alive = (hasHp || rs.known || lifeKnown || dota) && tab === 'players' ? `<i class="sep">|</i><span class="dal"><span class="lbl">ALIVE </span><b>${players.filter(p => !deadOf(p)).length}/${players.length}</b></span>` : '';
            const caps = tab === 'players' ? `<span class="dcap c">${hasOp ? capOp : ''}</span><span class="dcap c">K / D / A</span><span class="dcap"></span><span class="dcap r">${hasHp ? 'HP' : ''}</span>` : `<span class="dcap c">${hasOp ? capOp : ''}</span><span class="dcap">LOADOUT</span>`;
            dTable += `<div class="dteam" style="--sc:${gt ? sideColor(gt) : colorOf(team.id)}"><div class="dband drow"><span class="dbl">${logo(team.id, 'sm')}<span class="dbn" title="${esc(team.name)}">${esc(team.name)}</span>${sideTag(side)}${kda && tab === 'players' ? `<i class="sep dkt">|</i><span class="dkt" title="Team K/D/A">${esc(kda)}</span>` : ''}${alive}</span>${caps}</div>`;
            for (const p of players) {
              const hp = hpOf(p), dead = deadOf(p);
              const opCell = hasOp ? opHtml(opOf(p)) : '';
              // Buybacks this game, as a small gold tag after the name.
              const bbs = lifeKnown ? lifeGet(life.bb, p) : null;
              const bbTag = bbs ? `<span class="dbb" title="bought back ${bbs.n === 1 ? 'once' : bbs.n + ' times'} this game${bbs.gt != null ? ', last at ' + mmss(bbs.gt) : ''}">BB${bbs.n > 1 ? '×' + bbs.n : ''}</span>` : '';
              const head = `<span class="dn" title="${esc(p.name)}">${esc(p.name)}${bbTag}</span><span class="dop">${opCell}</span>`;
              if (tab === 'players') {
                const by = dead && rs.known ? (rs.dead.get(p.id) ?? rs.dead.get(nameOf(p)) ?? '') : '';
                const rk = rs.known ? (rs.kills.get(p.id) || rs.kills.get(nameOf(p)) || 0) : 0;
                let st, flash = '';
                const dl = dead && lifeKnown ? lifeGet(life.dead, p) : null;
                const back = !dead && lifeKnown ? lifeGet(life.up, p) : null;
                // Back in the last few seconds of game time: a short flash, green for a respawn,
                // gold for a buyback. The row is drawn again every second, so the animation is
                // started at the point it had reached.
                const since = back ? (back.gt != null && gtNow != null ? gtNow - back.gt : (now() - back.t) / 1000) : null;
                if (back && since != null && since >= -2 && since < 6) flash = ` ${back.bb ? 'bought' : 'revived'}" style="animation-delay:-${Math.max(0, Math.round(since * 1000))}ms`;
                if (dl) {
                  let left = dl.gt != null && gtNow != null && p.level ? Math.round(dl.gt + respawnSec(p.level) - gtNow) : null;
                  if (left != null && (left > 130 || left < -40)) left = null;
                  const tip = [dl.by ? 'killed by ' + dl.by : 'dead', dl.gt != null ? 'at ' + mmss(dl.gt) : '', left != null ? (left > 0 ? `back in about ${left}s (level ${p.level})` : 'about to respawn') : ''].filter(Boolean).join(' · ');
                  st = `${left != null ? `<span class="dres" title="${esc(tip)}">${left > 0 ? '~' + left + 's' : '…'}</span>` : ''}${skullIcon(tip)}`;
                } else if (dead) st = skullIcon(by ? 'killed by ' + by : 'dead');
                else if (flash) st = back.bb ? '<span class="dback bb" title="bought back">BUYBACK</span>' : '<span class="dback" title="respawned">BACK</span>';
                else if (hp != null) st = `<span class="hpw"><span class="hp"><i style="width:${hp}%;background:${hp > 50 ? '#3fb950' : hp > 20 ? '#d29922' : '#ff7b72'}"></i></span><span class="hpn">${hp}</span></span>`;
                else st = rs.known ? '<span class="dpill" title="alive"></span>' : '';
                dTable += `<div class="drow${dead ? ' dead' : ''}${flash}">${head}<span class="dk">${kdaHtml((p.dataPoints || []).find(d => d.label === 'K/D/A')?.value)}</span>${weaponOf(p.name) ? '<span class="dwp" style="margin-left:6px;opacity:.7;font-size:11px" title="weapon from GRID buy phase (~8-11s delayed)">' + esc(weaponOf(p.name)) + '</span>' : ''}<span class="dcw">${killCards(rk)}</span><span class="dst">${st}</span></div>`;
              } else { const items = (p.items || []).map(i => i.label).filter(Boolean).join(', ') || weaponOf(p.name) || ''; dTable += `<div class="drow${dead ? ' dead' : ''}">${head}<span class="dlo" title="${esc(items)}">${esc(items)}</span></div>`; }
            }
            dTable += '</div>';
          }
          dTable += '</div>';
        }
      }
      setHTML(hud.querySelector('#pm-del-head'), dHead); setHTML(hud.querySelector('#pm-del-meta'), dMeta); setHTML(hud.querySelector('#pm-del-tabs'), dTabs); setHTML(hud.querySelector('#pm-del-table'), dTable);
    }

    // ---------------------------------------------------------------- controls
    const q = (id) => document.getElementById(id);
    const soundOn = () => prefs.sound !== false;
    function paintMenu(onTop) {
      q('pm-snd-live').classList.toggle('on', soundOn());
      q('pm-snd-live').textContent = soundOn() ? '🔊 sounds on' : '🔇 sounds off';
      for (const g of ['rounds', 'kills', 'bomb']) { const b = q('pm-snd-' + g); b.classList.toggle('on', sndOn(g)); b.disabled = !soundOn(); }
      if (onTop !== undefined && q('pm-ontop')) q('pm-ontop').classList.toggle('on', !!onTop);
    }
    q('pm-swap').onclick = (e) => { e.stopPropagation(); toggleSwap(); paint(); };
    q('pm-stream-open').onclick = (e) => { e.stopPropagation(); poly.openStream(); };
    q('pm-layout').onclick = (e) => { e.stopPropagation(); prefs.layout = layout() === 'h' ? 'v' : 'h'; savePrefs(); applySections(); };
    q('pm-menu').onclick = (e) => { e.stopPropagation(); menuOpen = !menuOpen; q('pm-dd').classList.toggle('open', menuOpen); streamBoxSoon(); };
    document.addEventListener('click', (e) => { const hb = e.target.closest('[data-hltv]'); if (hb) poly.hltv(hb.dataset.hltv); });
    document.addEventListener('click', (e) => { if (menuOpen && !e.target.closest('.menu')) { menuOpen = false; q('pm-dd').classList.remove('open'); streamBoxSoon(); } });
    q('pm-snd-live').onclick = () => { prefs.sound = !soundOn(); savePrefs(); paintMenu(); if (soundOn()) SFX.roundStart(); };
    for (const g of ['rounds', 'kills', 'bomb']) q('pm-snd-' + g).onclick = () => { prefs.snd = prefs.snd || {}; prefs.snd[g] = !sndOn(g); savePrefs(); paintMenu(); if (sndOn(g)) ({ rounds: SFX.roundEnd, kills: SFX.killLeft, bomb: SFX.bomb })[g](); };
    if (q('pm-ontop')) q('pm-ontop').onclick = () => poly.set('alwaysOnTop', !q('pm-ontop').classList.contains('on'));
    q('pm-export').onclick = () => poly.exportJson();
    q('pm-reset').onclick = () => { delete prefs.order; delete prefs.collapsed; delete prefs.sizes; delete prefs.vrows; savePrefs(); applySections(); };
    hud.addEventListener('click', (e) => {
      const rh = e.target.closest('.lrh'); if (rh) { const k = rh.dataset.rd; const was = rh.parentElement.classList.contains('open'); rdOpen[k] = !was; paint(); return; }
      const b = e.target.closest('button, .fold'); if (!b) return;
      const d = b.dataset || {};
      if (d.ltab) { prefs.logTab = d.ltab; savePrefs(); paint(); return; }
      if (d.sid) {
        if (d.sid === 'edit') { sidEditing = true; sidMsg = ''; delete cache['pm-veto']; paint(); const i = q('pm-sid'); if (i) i.focus(); }
        else if (d.sid === 'cancel') { sidEditing = false; sidMsg = ''; delete cache['pm-veto']; paint(); }
        else if (d.sid === 'clear') { sidEditing = false; Promise.resolve(poly.setSeries('')).then(() => { delete cache['pm-veto']; render(); }); }
        return;
      }
      if (d.head) { headlineKey = d.head; paint(); return; }
      if (d.f) { logFilter = d.f; paint(); return; }
      if (d.tab) { tab = d.tab; paint(); return; }
      if (d.copysid) { poly.copy(d.copysid); b.textContent = '✓ copied'; setTimeout(() => { delete cache['pm-veto']; render(); }, 1200); return; }
      if (d.copyveto) {
        const verb = { ban: 'banned', pick: 'picked', decider: 'decider', side: 'chose' };
        poly.copy(S.veto.map(v => `${v.ts ? new Date(v.ts).toTimeString().slice(0, 5) + ' ' : ''}${v.team} ${verb[v.action] || v.action} ${v.action === 'side' ? `${v.side} on ${v.map}` : v.map}`).join('\n'));
        b.textContent = '✓ copied'; setTimeout(() => { delete cache['pm-veto']; render(); }, 1200);
      }
    });
    hud.addEventListener('submit', (e) => {
      if (e.target.id !== 'pm-sidf') return; e.preventDefault();
      const v = q('pm-sid').value.trim(); if (!v) return;
      Promise.resolve(poly.setSeries(v)).then((r) => { if (r && r.ok) { sidEditing = false; sidMsg = ''; } else sidMsg = (r && r.error) || 'That is not a GRID series id'; delete cache['pm-veto']; render(); });
    });
    hud.addEventListener('keydown', (e) => { if (e.target && e.target.id === 'pm-sid') { e.stopPropagation(); if (e.key === 'Escape' && S && S.seriesId) { sidEditing = false; delete cache['pm-veto']; render(); } } });
    // A click on a section's title (not on its grip) folds or unfolds it.
    hud.querySelectorAll('#pm-blocks > .blk > .bt').forEach(bt => bt.addEventListener('click', (e) => {
      if (e.target.closest('.grip') || e.target.closest('button')) return;
      const key = bt.parentElement.dataset.blk; prefs.collapsed = prefs.collapsed || {}; prefs.collapsed[key] = !isCollapsed(key); savePrefs(); applySections();
    }));
    // The host's own buttons (the userscript: pop out, minimise, hide), before the menu.
    if (Array.isArray(poly.headerButtons)) {
      const menu = hud.querySelector('.hd .menu');
      for (const hb of poly.headerButtons) { const b = document.createElement('button'); b.id = hb.id; b.className = 'hostb'; b.textContent = hb.text; b.title = hb.title || ''; b.onclick = (e) => { e.stopPropagation(); hb.onClick(b); }; menu.before(b); }
    }
    if (!HOST.onTop) q('pm-ontop').remove();
    // In the menu too, for those who do not use the shortcut: opens the GRID series form in the VETO section.
    if (HOST.series) {
      const mb = document.createElement('button'); mb.id = 'pm-sid-open';
      mb.textContent = '🔗 GRID series id for this match…';
      mb.title = 'Give this match a GRID series id (when Polymarket links none, or the wrong one)';
      q('pm-export').before(mb);
      mb.onclick = (e) => {
        e.stopPropagation(); menuOpen = false; q('pm-dd').classList.remove('open');
        if (!S || !S.slug) return;
        prefs.collapsed = prefs.collapsed || {}; prefs.collapsed.veto = false; savePrefs(); applySections();
        sidEditing = true; sidMsg = ''; delete cache['pm-veto']; paint();
        const blk = hud.querySelector('.blk-veto'); if (blk) blk.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const i = q('pm-sid'); if (i) { if (S.gridVia === 'mine' && S.seriesId) { i.value = S.seriesId; i.select(); } i.focus(); }
      };
    }
    if (!HOST.hltv) { const hb = hud.querySelector('.blk-hltv'); if (hb) hb.remove(); }
    sectionDrag(); sectionResize(); rowResize(); applySections(); paintMenu();
    // The player follows its box: on any change of size, scroll or visibility the box is sent again.
    new ResizeObserver(() => streamBoxSoon()).observe(document.getElementById('pm-blocks'));
    window.addEventListener('resize', streamBoxSoon); window.addEventListener('scroll', streamBoxSoon, true);
    document.addEventListener('visibilitychange', streamBoxSoon);
    if (poly.onStreamAgain) poly.onStreamAgain(() => { streamSent = ''; hltvSent = ''; streamBoxSoon(); });
    document.addEventListener('error', (e) => {
      const t = e.target; if (!t || t.tagName !== 'IMG') return;
      if (t.classList.contains('opi')) { opPicFailed(t); return; }
      // A team logo that does not load becomes the team's initials.
      if (t.classList.contains('tbadge')) { const x = document.createElement('span'); x.className = t.className + ' ini'; x.title = t.title; x.style.setProperty('--tc', t.dataset.tc || '#8b949e'); x.textContent = t.dataset.ini || '?'; t.replaceWith(x); return; }
      t.style.display = 'none';
    }, true);

    // ---------------------------------------------------------------- state from the app
    poly.onState((msg) => {
      const next = msg.state; const prev = S;
      if (msg.hltv) HLTV_ST = msg.hltv;
      const sameMatch = prev && prev.slug === next.slug;
      if (next.log === undefined) next.log = sameMatch ? prev.log : [];      // the log only travels when it changed
      if (!sameMatch) { headlineKey = null; rdOpen = {}; Object.keys(cache).forEach(k => delete cache[k]); }
      S = next;
      // Every sound queued since the last state, in order (several can land in one push).
      if (sfxSeen !== null && S.sfx.n !== sfxSeen) for (const e of (S.sfxq || []).filter(x => x.n > sfxSeen).slice(-4)) playSfx(e);
      sfxSeen = S.sfx.n;
      const label = q('build-label');
      label.textContent = msg.build.label || `${msg.build.channel.toUpperCase()} ${msg.build.version}${msg.build.packaged ? '' : ' · dev'}`;
      label.className = msg.build.channel;
      paintMenu(msg.onTop);
      if (msg.assets) ASSETS = msg.assets;
      render();
    });
    setInterval(render, 1000);       // the clock and the ages keep counting between updates
    poly.ready();

  }

  // ================================================================ the page: Polymarket's event
  // What the page itself loads, asked for the same way it does (same origin, same cookies):
  // the event (gamma), the real-time score (series-state), the order book (CLOB) and GRID's
  // widget sockets. Everything goes into the engine (the same one Dibu Poly runs in its
  // window); the panel draws the engine's state.
  const TAG = '[DibuPoly]';
  const HOST = location.host;
  if (!/polymarket\.com$/.test(HOST)) return;
  const VERSION = '0.13.1';
  const now = () => Date.now();
  const NativeWS = W.WebSocket, nativeFetch = W.fetch.bind(W);

  // ---------------------------------------------------------------- storage (this site's)
  const LS = W.localStorage;
  const lsGet = (k) => { try { const v = LS.getItem(k); return v == null ? null : JSON.parse(v); } catch { return null; } };
  const lsSet = (k, v) => { try { LS.setItem(k, JSON.stringify(v)); } catch { /* full or blocked */ } };
  // The engine's store. A veto kept by 0.12 and earlier (pm_veto_<series>) is still read.
  const store = {
    get: (k) => { const v = lsGet('dp_' + k); if (v != null) return v; if (k.startsWith('veto:')) return lsGet('pm_veto_' + k.slice(5)); return null; },
    set: (k, v) => lsSet('dp_' + k, v),
  };
  const hostPrefs = lsGet('dp_host') || {};
  const saveHost = () => lsSet('dp_host', hostPrefs);

  // ---------------------------------------------------------------- the engine
  let dirty = true;
  const engine = createEngine({ store, onChange: () => { dirty = true; }, warn: (m) => console.warn(TAG, m) });
  const S = engine.S;

  // ---------------------------------------------------------------- pictures (@resource)
  const resCache = {};
  const resUrl = (name) => { if (name in resCache) return resCache[name]; let u = ''; try { u = typeof GM_getResourceURL === 'function' ? GM_getResourceURL(name) || '' : ''; } catch { u = ''; } return (resCache[name] = u); };
  const MAP_PICS = {
    cs2: ['ancient', 'anubis', 'cache', 'dust2', 'inferno', 'mirage', 'nuke'],
    r6: ['bank', 'border', 'chalet', 'clubhouse', 'fortress', 'kafe', 'lair', 'nighthaven', 'villa'],
  };
  const ASSETS = { maps: Object.fromEntries(Object.entries(MAP_PICS).map(([g, l]) => [g, l.map((n) => n + '.jpg')])) };
  const OP_RES = { noor: 'op_noor', solidsnake: 'op_solidsnake', denari: 'op_denari' };
  function assetUrl(rel) {
    const p = String(rel).split('/');
    if (p[0] === 'maps' && p.length === 3) return resUrl(`map_${p[1]}_${p[2].replace(/\.[a-z0-9]+$/i, '')}`) || '';
    if (p[0] === 'operators') { const k = p[p.length - 1].replace(/\.[a-z0-9]+$/i, ''); return OP_RES[k] ? resUrl(OP_RES[k]) : ''; }
    return '';
  }

  // ---------------------------------------------------------------- which page is a match
  const ESPORTS = /^(cs2|csgo|dota2|dota|val|valorant|lol|r6siege|r6|mlbb|ow|hok|cod|rl|pubg)$/i;
  // /esports/cs2/<league>/<slug>, /event/<slug>, and the same with a language first (/es/esports/…).
  const slugFromUrl = () => {
    const parts = location.pathname.split('/').filter(Boolean);
    if (parts.length && /^[a-z]{2}(?:-[a-z]{2})?$/i.test(parts[0]) && !/^(event|esports|sports)$/.test(parts[0])) parts.shift();
    return parts.length >= 2 && /^(event|esports|sports)$/.test(parts[0]) ? parts[parts.length - 1] : null;
  };
  const isEsports = (slug, ev) => ESPORTS.test(String(slug).split('-')[0]) || !!(ev && ev.eventMetadata && ev.eventMetadata.gridSeriesId) || !!(ev && (ev.tags || []).some((t) => /esports/i.test(`${t.slug || ''} ${t.label || ''}`)));
  const notMatch = new Set();          // slugs already looked up that are not an esports match
  const M = { slug: null, ev: null, clob: null, clobPing: null, sid: null, grid: null, gridRetryT: 0, gridQuiet: 0, frames: {}, lastPoll: 0, lastGamma: 0, lastFrames: 0, lookup: null };

  // ---------------------------------------------------------------- GRID series by hand
  // Some events have no GRID series linked on Polymarket, or a wrong one (team names it could
  // not pair). The person can give one: kept per event for 14 days, and it wins over the
  // event's own. In the VETO section, the Tampermonkey menu, or Ctrl+Shift+G.
  const MANUAL_KEY = 'pm_sid_manual', MANUAL_TTL = 14 * 86400e3;
  function manualAll() {
    const all = lsGet(MANUAL_KEY) || {}; let changed = false;
    for (const k of Object.keys(all)) if (!all[k] || now() - (all[k].at || 0) > MANUAL_TTL) { delete all[k]; changed = true; }
    if (changed) lsSet(MANUAL_KEY, all);
    return all;
  }
  const manualFor = (slug) => { const m = slug ? manualAll()[slug] : null; return m && /^\d{4,12}$/.test(String(m.sid)) ? String(m.sid) : null; };
  async function seriesFromText(text) {
    const t = String(text || '').trim();
    if (/^\d{4,12}$/.test(t)) return t;
    const inUrl = /[?&](?:seriesId|match_id|series_id|gridId)=(\d{4,12})/.exec(t) || /\/live\/(\d{4,12})/.exec(t) || /"?streamID"?\s*[:=]\s*"?gr:(\d{4,12})/.exec(t);
    if (inUrl) return inUrl[1];
    const slug = (/polymarket\.com\/(?:[a-z]{2}\/)?(?:event|esports|sports)\/(?:[^?#]*\/)?([^/?#]+)/i.exec(t) || [])[1];
    if (!slug) throw new Error('Paste a GRID series id (digits), a link with match_id=, or a Polymarket event link');
    const r = await nativeFetch(`https://gamma-api.polymarket.com/events?slug=${encodeURIComponent(slug)}`); const arr = await r.json();
    const ev = Array.isArray(arr) ? arr[0] : arr; const sid = ev && ev.eventMetadata && ev.eventMetadata.gridSeriesId;
    if (!sid) throw new Error('That Polymarket event has no GRID series either');
    return String(sid);
  }
  /** '' takes the person's back. Returns { ok, error }. */
  async function setManualSeries(text) {
    const slug = M.slug; if (!slug) return { ok: false, error: 'Open a Polymarket esports match first' };
    const all = manualAll();
    if (!String(text || '').trim()) { const had = !!all[slug]; delete all[slug]; lsSet(MANUAL_KEY, all); if (had) restartEvent(); return { ok: true }; }
    let sid; try { sid = await seriesFromText(text); } catch (e) { return { ok: false, error: e.message }; }
    all[slug] = { sid, at: now() }; lsSet(MANUAL_KEY, all);
    restartEvent();
    return { ok: true, sid };
  }
  function askSeries() {
    const cur = manualFor(M.slug);
    const own = S.gamma && S.gamma.gridSeriesId ? `Polymarket's own: ${S.gamma.gridSeriesId}` : 'Polymarket links none';
    const v = W.prompt(`GRID series id for this event (${own}).\nDigits, a link with match_id= / seriesId=, or a Polymarket event link.\nLeave it empty to take yours back.`, cur || '');
    if (v === null) return;
    setManualSeries(v).then((r) => { if (!r.ok) W.alert(`DibuPoly: ${r.error}`); });
  }

  // ---------------------------------------------------------------- the event
  async function fetchEvent(slug) {
    const r = await nativeFetch(`https://gamma-api.polymarket.com/events?slug=${encodeURIComponent(slug)}`);
    const text = await r.text(); let arr = null; try { arr = JSON.parse(text); } catch { /* not json */ }
    const ev = Array.isArray(arr) ? arr[0] : arr;
    return { ev: ev && typeof ev === 'object' ? ev : null, text };
  }
  async function checkPage() {
    const slug = slugFromUrl();
    if (slug === M.slug || (slug && slug === M.lookup)) return;
    if (!slug || notMatch.has(slug)) { if (M.slug) leaveEvent(); return; }
    M.lookup = slug;
    let got = null; try { got = await fetchEvent(slug); } catch { /* try again on the next check */ }
    if (M.lookup !== slug) return; M.lookup = null;
    if (!got) return;
    if (!got.ev || !isEsports(slug, got.ev)) { notMatch.add(slug); if (M.slug) leaveEvent(); return; }
    openEvent(slug, got.ev, got.text);
  }
  function openEvent(slug, ev, text) {
    stopEvent();
    M.slug = slug; M.ev = ev;
    engine.reset(slug, location.href);
    const mine = manualFor(slug); if (mine) engine.setSeriesOverride(mine, 'mine');
    engine.feedGamma(text || JSON.stringify([ev]));
    M.lastGamma = now();
    connectClob();
    console.log(TAG, `match: ${ev.title || slug} · GRID series ${S.seriesId || 'none'}${mine ? ' (yours)' : ''}`);
    showForMatch();
    dirty = true;
  }
  function restartEvent() { if (M.slug && M.ev) openEvent(M.slug, M.ev, JSON.stringify([M.ev])); }
  function stopEvent() {
    stopGrid();
    try { if (M.clob) M.clob.close(); } catch { /* closed */ } clearInterval(M.clobPing); M.clob = null;
  }
  function leaveEvent() { stopEvent(); M.slug = null; M.ev = null; engine.reset(null, ''); dirty = true; }
  async function pollGamma() {
    if (!M.slug) return; const slug = M.slug;
    try { const got = await fetchEvent(slug); if (got.ev && M.slug === slug) { M.ev = got.ev; engine.feedGamma(got.text); } } catch { /* next time */ }
  }

  // ---------------------------------------------------------------- order book
  function connectClob() {
    const tokens = (S.pmMarkets || []).flatMap((m) => m.tokens || []);
    if (!tokens.length || M.clob) return;
    try {
      const ws = new NativeWS('wss://ws-subscriptions-clob.polymarket.com/ws/market'); M.clob = ws;
      ws.addEventListener('open', () => { ws.send(JSON.stringify({ assets_ids: tokens, type: 'market' })); M.clobPing = setInterval(() => { try { ws.send('PING'); } catch { /* closing */ } }, 10000); });
      ws.addEventListener('message', (e) => { if (typeof e.data === 'string') engine.feedBook(e.data); });
      ws.addEventListener('close', () => { clearInterval(M.clobPing); if (M.clob === ws) { M.clob = null; setTimeout(() => { if (M.slug && !M.clob) connectClob(); }, 5000); } });
    } catch (e) { console.warn(TAG, 'order book', e); }
  }

  // ---------------------------------------------------------------- real-time score
  async function pollLive() {
    const sid = S.seriesId; if (!sid) return;
    try { const url = `/api/esports/series-state?seriesId=${sid}`; const r = await nativeFetch(url, { credentials: 'include' }); if (r.ok) engine.feedSeriesState(await r.text(), url); } catch { /* next second */ }
  }

  // ---------------------------------------------------------------- GRID
  // Polymarket opens three GRID sockets, two of them with delay=zero; these mirror them. The
  // compressed items are opened here (the engine reads them already open), in order.
  const GRID_SOCKETS = {
    main: 'delay=zero&events=series_scoreboard_v2,team_scoreboard&isCompressionEnabled=true',
    log: 'delay=zero&events=live_log&isCompressionEnabled=true',
    colors: 'events=team_colors&isCompressionEnabled=true',
  };
  async function gunzipB64(b64) { const bin = atob(b64); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); const buf = await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); return new TextDecoder().decode(buf); }
  let gridChain = Promise.resolve();
  function gridIn(raw, url) {
    gridChain = gridChain.then(async () => {
      if (typeof raw !== 'string') raw = raw && typeof raw.text === 'function' ? await raw.text() : '';
      let msg; try { msg = JSON.parse(raw); } catch { return; }
      if (msg && Array.isArray(msg.data) && msg.data.some((i) => i && i.isCompressed && i.data)) {
        const out = [];
        for (const i of msg.data) { if (i && i.isCompressed && i.data) { try { out.push({ data: await gunzipB64(i.data) }); } catch { /* unreadable item */ } } else out.push(i); }
        msg.data = out; raw = JSON.stringify(msg);
      }
      engine.feedGrid(raw, url);
    }).catch((e) => console.warn(TAG, 'GRID frame', e));
  }
  function stopGrid() {
    try { if (M.grid) Object.values(M.grid).forEach((ws) => ws.close()); } catch { /* closed */ }
    M.grid = null; M.sid = null;
    Object.keys(M.frames).forEach((k) => { try { M.frames[k].el.remove(); } catch { /* gone */ } delete M.frames[k]; });
  }
  function connectGrid(force) {
    const sid = S.seriesId; if (!sid) return;
    if (M.sid !== sid) { stopGrid(); M.sid = sid; }
    if (!force && S.live && !S.live.started && now() - M.gridRetryT < 30000) return;     // before the match: every 30 s
    M.gridRetryT = now(); M.grid = M.grid || {};
    for (const [k, qs] of Object.entries(GRID_SOCKETS)) {
      if (M.grid[k]) continue;
      try {
        const url = `wss://api.grid.gg/widgets-v2/live/${sid}?${qs}`;
        const ws = new NativeWS(url); M.grid[k] = ws;
        ws.addEventListener('message', (e) => gridIn(e.data, url));
        ws.addEventListener('close', () => {
          if (!M.grid || M.grid[k] !== ws) return;
          delete M.grid[k];
          setTimeout(() => { if (M.sid === sid) connectGrid(false); }, S.gridLastMsg ? 5000 : 30000);
        });
      } catch (e) { console.warn(TAG, 'GRID socket', e); }
    }
  }
  // The page's own GRID sockets, when it opens any, and what Polymarket's widget frames relay.
  function hookWS(urlTest, onMsg) {
    function Hooked(url, protocols) { const ws = protocols === undefined ? new NativeWS(url) : new NativeWS(url, protocols); if (urlTest(String(url))) ws.addEventListener('message', (e) => onMsg(e.data, String(url))); return ws; }
    Hooked.prototype = NativeWS.prototype; ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED'].forEach((k) => { Hooked[k] = NativeWS[k]; }); W.WebSocket = Hooked;
  }
  hookWS((u) => /api\.grid\.gg\/widgets/.test(u), (data, url) => { if (M.slug) gridIn(data, url); });
  const ownFrame = (ev) => [...document.querySelectorAll('iframe')].some((f) => f.contentWindow === ev.source);
  const fromOwnFrame = (ev) => ev.origin === location.origin || ((/^https:\/\/([a-z0-9-]+\.)*polymarket\.com$/.test(ev.origin) || ev.origin === 'null') && ownFrame(ev));
  W.addEventListener('message', (ev) => {
    const d = ev.data; if (!d || d.tag !== 'pm-grid-relay:v1' || d.hello || !M.slug) return;
    if (!fromOwnFrame(ev)) return;
    gridIn(d.data, d.url);
  });
  // Weapon names relayed from the game-overview frame (plain text; see the frame block at the top).
  let loadoutMap = {}, loadoutT = 0;
  W.addEventListener('message', (ev) => {
    const d = ev.data; if (!d || d.tag !== 'pm-grid-loadout:v1' || !d.loadout || !M.slug) return;
    if (!fromOwnFrame(ev)) return;
    loadoutMap = d.loadout; loadoutT = now();
  });
  const WEAP_LABEL = { usp: 'USP-S', ak47: 'AK-47', m4a4: 'M4A4', m4a1: 'M4A1-S', awp: 'AWP', ssg08: 'SSG 08', cz75a: 'CZ75', fiveseven: 'Five-SeveN', tec9: 'Tec-9', mac10: 'MAC-10', mp5sd: 'MP5-SD', ump45: 'UMP-45', xm1014: 'XM1014', sawedoff: 'Sawed-Off', galilar: 'Galil AR', sg556: 'SG 553', g3sg1: 'G3SG1', scar20: 'SCAR-20', deagle: 'Desert Eagle', elite: 'Dual Berettas', revolver: 'R8 Revolver', taser: 'Zeus' };
  function weaponOf(name) {
    if (!name || !loadoutT || now() - loadoutT > 60000) return '';
    const stem = loadoutMap[String(name).toLowerCase()]; if (!stem) return '';
    return WEAP_LABEL[stem] || (stem.charAt(0).toUpperCase() + stem.slice(1));
  }
  // The page's own real-time score requests (the engine keeps only this event's series).
  (function hookFetch() {
    const orig = W.fetch;
    W.fetch = async function (input, init) {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      const res = await orig.apply(this, arguments);
      try { if (M.slug && /\/api\/esports\/series-state/.test(url)) res.clone().text().then((t) => engine.feedSeriesState(t, url)).catch(() => {}); } catch { /* not readable */ }
      return res;
    };
  })();
  // Polymarket's GRID widgets are what GRID answers best: the same frames the page makes for
  // its Live Log and Map tabs, hidden, as soon as the series is known. The address the page
  // uses is learned the first time it makes one.
  const WIDGET_TYPES = ['series-livelog', 'game-overview'];
  const WIDGET_TPL = "https://vendor.polymarket.com/grid/1/widget.html?type={TYPE}&seriesId={SID}&options=%7B%22teamColorType%22%3A%22team%22%2C%22delay%22%3A%22zero%22%7D&theme=%7B%22colourScheme%22%3A%22dark%22%2C%22colors%22%3A%7B%22primary%22%3A%5B%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%22rgba%28210%2C+213%2C+216%2C+1%29%22%5D%2C%22secondary%22%3A%5B%22rgba%28125%2C+128%2C+136%2C+1%29%22%2C%22rgba%28153%2C+158%2C+167%2C+1%29%22%2C%22rgba%28183%2C+187%2C+197%2C+1%29%22%5D%2C%22slate%22%3A%5B%22rgba%28153%2C+158%2C+167%2C+1%29%22%2C%22rgba%28183%2C+187%2C+197%2C+1%29%22%2C%22rgba%28125%2C+128%2C+136%2C+1%29%22%2C%22rgba%28125%2C+128%2C+136%2C+1%29%22%5D%2C%22dark%22%3A%5B%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%5D%2C%22light%22%3A%5B%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%22rgba%28210%2C+213%2C+216%2C+1%29%22%2C%22rgba%28183%2C+187%2C+197%2C+1%29%22%2C%22rgba%28153%2C+158%2C+167%2C+1%29%22%5D%2C%22base%22%3A%7B%220%22%3A%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%225%22%3A%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%2210%22%3A%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%2215%22%3A%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%2220%22%3A%22rgba%28210%2C+213%2C+216%2C+1%29%22%2C%2225%22%3A%22rgba%28183%2C+187%2C+197%2C+1%29%22%2C%2230%22%3A%22rgba%28153%2C+158%2C+167%2C+1%29%22%2C%2235%22%3A%22rgba%28125%2C+128%2C+136%2C+1%29%22%2C%2240%22%3A%22rgba%28125%2C+128%2C+136%2C+1%29%22%2C%2245%22%3A%22rgba%2899%2C+101%2C+106%2C+1%29%22%2C%2250%22%3A%22rgba%2868%2C+71%2C+79%2C+1%29%22%2C%2255%22%3A%22rgba%2868%2C+71%2C+79%2C+1%29%22%2C%2260%22%3A%22rgba%2844%2C+49%2C+55%2C+1%29%22%2C%2265%22%3A%22rgba%2844%2C+49%2C+55%2C+1%29%22%2C%2270%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%2275%22%3A%22rgba%2812%2C+14%2C+19%2C+1%29%22%2C%2280%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%2285%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%2290%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%2295%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22100%22%3A%22rgba%2828%2C+31%2C+39%2C+1%29%22%7D%2C%22main%22%3A%7B%22background%22%3A%5B%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%2C%22rgba%2828%2C+31%2C+39%2C+1%29%22%5D%2C%22typography%22%3A%5B%22rgba%28236%2C+238%2C+241%2C+1%29%22%2C%22rgba%28183%2C+187%2C+197%2C+1%29%22%2C%22rgba%28153%2C+158%2C+167%2C+1%29%22%2C%22rgba%28125%2C+128%2C+136%2C+1%29%22%5D%7D%7D%7D&colorScheme=dark&parentOrigin=https%3A%2F%2Fpolymarket.com";
  function widgetUrl(type, sid) { const tpl = (hostPrefs.widgetTpl || {})[type]; return (tpl || WIDGET_TPL.replace('{TYPE}', type)).replace('{SID}', sid); }
  function allFrames() { const out = []; (function walk(root) { root.querySelectorAll('*').forEach((el) => { if (el.tagName === 'IFRAME') out.push(el); if (el.shadowRoot) walk(el.shadowRoot); }); })(document); return out; }
  function ensureWidgetFrames() {
    const sid = S.seriesId; if (!sid || !document.body) return;
    const frames = allFrames();
    for (const f of frames) {
      const m = /^https:\/\/vendor\.polymarket\.com\/grid\/[^?]*\?(?:.*&)?type=([a-z-]+)/.exec(f.src || '');
      if (m && !f.dataset.autoGrid && /seriesId=\d+/.test(f.src)) { const tpl = f.src.replace(/seriesId=\d+/, 'seriesId={SID}'); hostPrefs.widgetTpl = hostPrefs.widgetTpl || {}; if (hostPrefs.widgetTpl[m[1]] !== tpl) { hostPrefs.widgetTpl[m[1]] = tpl; saveHost(); } }
    }
    for (const type of WIDGET_TYPES) {
      const mine = M.frames[type];
      if (mine && !mine.el.isConnected) delete M.frames[type];
      else if (mine && mine.sid !== sid) { try { mine.el.remove(); } catch { /* gone */ } delete M.frames[type]; }
      if (frames.some((f) => f !== (M.frames[type] && M.frames[type].el) && new RegExp(`type=${type}\\b`).test(f.src || '') && new RegExp(`seriesId=${sid}\\b`).test(f.src || ''))) continue;
      if (M.frames[type]) { if ((!S.gridLastMsg || S.gridLastMsg < M.frames[type].at) && now() - M.frames[type].at > 120000) { M.frames[type].el.src = widgetUrl(type, sid); M.frames[type].at = now(); } continue; }
      const f = document.createElement('iframe');
      f.src = widgetUrl(type, sid); f.setAttribute('sandbox', 'allow-scripts allow-same-origin'); f.dataset.autoGrid = 'dp'; f.title = 'GRID ' + type;
      f.style.cssText = 'position:fixed;left:-10000px;top:0;width:400px;height:300px;opacity:0;pointer-events:none;border:0';
      document.body.appendChild(f); M.frames[type] = { el: f, sid, at: now() };
    }
  }

  // ---------------------------------------------------------------- one clock for everything
  // It runs on the panel's own window when the panel is popped out (a hidden tab slows its
  // timers down; the window being looked at does not).
  let lastPush = 0, logSent = -1, clock = null, clockWin = null;
  function tick() {
    const t = now();
    if (t - (tick.page || 0) > 1000) { tick.page = t; checkPage(); }
    if (M.slug) {
      if (S.seriesId && (S.seriesId !== M.sid || !M.grid || (S.live && S.live.started && Object.keys(M.grid).length < 3 && t - M.gridRetryT > 5000))) connectGrid(S.seriesId !== M.sid);
      if (t - M.lastPoll >= 1000) { M.lastPoll = t; pollLive(); }
      if (t - M.lastGamma >= 5000) { M.lastGamma = t; pollGamma(); if (!M.clob) connectClob(); }
      if (t - M.lastFrames >= 5000) { M.lastFrames = t; ensureWidgetFrames(); }
    }
    if (dirty && t - lastPush >= 150) push(false);
  }
  function startClock(win) {
    try { if (clock != null) clockWin.clearInterval(clock); } catch { /* window gone */ }
    clockWin = win && !win.closed ? win : W;
    clock = clockWin.setInterval(tick, 200);
  }

  // ================================================================ the panel
  // The scoreboard is Dibu Poly's own panel, in a document of its own: a frame floating over
  // the page, or a window of its own (pop out). Its sections, sounds and layout are the app's.
  const PANEL_CSS = "/* Scoreboard window. The rules below come from the userscript's floating panel; here the\n   window itself is the panel, so there is nothing to drag or resize inside it. */\nhtml,body{margin:0;background:#0d1117}\nbody{overflow-y:auto}\n#pm-r6{min-height:100vh;background:#0d1117;color:#c9d1d9;font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;display:flex;flex-direction:column}\n#pm-r6 .hd{display:flex;gap:8px;align-items:center;padding:4px 8px;background:#161b22;border-bottom:1px solid #30363d;position:sticky;top:0;z-index:2}\n#pm-r6 .hd b{color:#f78166}#pm-r6 .sp{flex:1}\n#pm-r6 button{background:#21262d;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;padding:1px 7px;font:inherit;cursor:pointer}#pm-r6 button.on{background:#1f6feb;color:#fff}#pm-r6 button.sm{padding:0 5px;font-size:10px}\n#pm-r6 input{background:#0d1117;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;padding:2px 6px;font:inherit}\n#pm-r6 .menu{position:relative}#pm-r6 .dd{display:none;position:absolute;right:0;top:22px;background:#161b22;border:1px solid #30363d;border-radius:6px;padding:4px;min-width:220px;box-shadow:0 4px 16px #000a}\n#pm-r6 .dd.open{display:block}#pm-r6 .dd button{display:block;width:100%;text-align:left;margin:2px 0;border:0;background:transparent}#pm-r6 .dd button:hover{background:#21262d}#pm-r6 .dd button.on{background:#1f6feb33;color:#79c0ff}\n#pm-r6 .blk{margin:6px;border-radius:6px;border:1px solid;transition:transform .18s ease}\n#pm-r6 #pm-blocks{position:relative}\n#pm-r6 .blk.dragging{transition:none;z-index:5;position:absolute;left:0;right:0;box-shadow:0 10px 28px #000d;opacity:.96;pointer-events:none}\n#pm-r6 .blk.dropping{transition:top .16s ease}\n#pm-r6 .blk-ph{margin:6px;border:1px dashed #30363d;border-radius:6px;background:#ffffff06}\n#pm-r6 .bt{cursor:pointer;user-select:none}#pm-r6 .bt .grip{cursor:grab;padding:0 6px 0 0;opacity:.75}#pm-r6 .bt .grip:active{cursor:grabbing}#pm-r6 .bt .chev{display:inline-block;width:12px}\n#pm-r6 .blk.collapsed .bb{display:none}\n#pm-r6 .blk-live{border-color:#2ea043;background:#0f1a12}#pm-r6 .blk-del{border-color:#d29922;background:#1a150b}#pm-r6 .blk-veto{border-color:#db3d72;background:#1c0d14}\n#pm-r6 .bt{display:flex;justify-content:space-between;align-items:center;padding:3px 8px;font-weight:bold;font-size:11px;letter-spacing:.5px}\n#pm-r6 .blk-live .bt{background:#2ea043;color:#fff}#pm-r6 .blk-del .bt{background:#d29922;color:#000}#pm-r6 .blk-veto .bt{background:#db3d72;color:#fff}#pm-r6 .veto-sid{margin-bottom:4px}#pm-r6 .veto-sid b{color:#ff9cbc;font-size:13px;letter-spacing:.5px}#pm-r6 .veto-steps div{padding:1px 0}#pm-r6 .va{font-weight:bold}#pm-r6 .va-ban{color:#f85149}#pm-r6 .va-pick{color:#3fb950}#pm-r6 .va-decider{color:#d29922}#pm-r6 .va-side{color:#a371f7}#pm-r6 .vct{color:#58a6ff;font-weight:bold}#pm-r6 .vt{color:#e3b341;font-weight:bold}#pm-r6 table.veto-maps{width:100%;margin-top:6px;border-collapse:collapse}#pm-r6 table.veto-maps th,#pm-r6 table.veto-maps td{text-align:left;padding:2px 4px;border-bottom:1px solid #30363d}\n#pm-r6 .bb{padding:6px 8px}\n#pm-r6 .score{display:grid;grid-template-columns:1fr 110px 1fr;align-items:center;gap:6px}\n#pm-r6 .score .tn{font-weight:bold;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n#pm-r6 .score .tn.r{text-align:right}#pm-r6 .score .tn.long{font-size:11px}#pm-r6 .score .tn.xlong{font-size:10px}\n#pm-r6 .num{font-size:26px;font-weight:bold;color:#3fb950;text-align:center;white-space:nowrap}#pm-r6 .blk-del .num{color:#ffa657}\n#pm-r6 .round{text-align:center;font-size:12px;color:#8b949e;margin:2px 0}#pm-r6 .round b{color:#c9d1d9;font-size:15px}\n#pm-r6 .pmodds{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin-top:4px;padding-top:4px;border-top:1px dashed #30363d}#pm-r6 .pmodds .o{text-align:center}#pm-r6 .pmodds .o b{font-size:16px}#pm-r6 .pmodds .o small{color:#8b949e}#pm-r6 .pmodds .o{min-width:0;padding:0 3px}#pm-r6 .pmodds .o small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@keyframes pmbomb{0%,49%{background:#da3633;color:#fff}50%,100%{background:#4a1412;color:#ff9a92}}#pm-r6 .bomb{display:inline-block;animation:pmbomb 1s steps(1) infinite;background:#da3633;color:#fff;border-radius:3px;padding:0 5px;cursor:help}#pm-r6 .pmst{text-align:center;font-size:12px;margin:2px 0;height:32px;overflow:hidden}#pm-r6 .pmst>div{height:16px;line-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#pm-r6 .side{font-size:10px;padding:0 4px;border-radius:3px;margin:0 4px;vertical-align:middle}.side-DEF{background:#1f6feb;color:#fff}.side-ATK{background:#d29922;color:#000}#pm-r6 .side-CT{background:#4A71D4;color:#fff}#pm-r6 .side-T{background:#EEB730;color:#000}#pm-r6 .side-X{background:#30363d;color:#c9d1d9}\n#pm-r6 .dim{color:#8b949e}#pm-r6 .ok{color:#3fb950}#pm-r6 .bad{color:#ff7b72}\n#pm-r6 .ev{max-height:80px;overflow:auto;margin-top:4px;padding-top:4px;border-top:1px dashed #30363d}#pm-r6 .ev .end{color:#3fb950;font-weight:bold}.ev .map{color:#d2a8ff;font-weight:bold}.ev .info{color:#8b949e}.ev .gamma{color:#79c0ff}\n#pm-r6 .tabs{display:flex;gap:4px;margin:4px 0}#pm-r6 .tabs button{font-size:11px}\n#pm-r6 table{width:100%;border-collapse:collapse;table-layout:fixed}#pm-r6 td,#pm-r6 th{padding:2px 4px;border-bottom:1px dashed #21262d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}\n#pm-r6 th{color:#8b949e;font-weight:normal;text-align:left}#pm-r6 .c{text-align:center}#pm-r6 .rr{text-align:right}#pm-r6 tr.team td{font-weight:bold;background:#ffffff08}\n#pm-r6 td.pn{font-weight:bold;color:#f0f6fc}#pm-r6 tr.dead td{color:#6e7681;font-weight:normal;opacity:.7}#pm-r6 tr.dead .vct,#pm-r6 tr.dead .vt{color:inherit;font-weight:normal}#pm-r6 .st{white-space:nowrap}#pm-r6 .hpw{display:inline-flex;align-items:center;gap:4px;justify-content:flex-end;width:100%}#pm-r6 .hp{display:inline-block;width:36px;height:6px;background:#21262d;border-radius:3px;overflow:hidden}#pm-r6 .hp i{display:block;height:100%}#pm-r6 .hpn{display:inline-block;width:26px;text-align:right}\n#pm-r6 .fold{display:flex;justify-content:space-between;align-items:center;margin-top:6px;padding:3px 6px;background:#ffffff0a;border-radius:4px;cursor:pointer;user-select:none}\n#pm-r6 .log{max-height:160px;overflow:auto;margin-top:4px}#pm-r6 .log .Kills{color:#ff7b72}.log .General{color:#3fb950;font-weight:bold}.log .Other{color:#8b949e}.log .Objectives{color:#ffa657}\n#pm-r6 .cap{display:flex;justify-content:space-between;color:#8b949e}\n\n#pm-r6 .hd{position:sticky;top:0}\n#pm-r6 #pm-sum{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}\n#pm-r6 .wait{padding:18px 12px;color:#8b949e}\n#build-label{font:600 10px/1 ui-monospace,Consolas,monospace;letter-spacing:.04em;padding:3px 6px;border-radius:4px;background:#21262d;color:#8b949e;border:1px solid #30363d;user-select:none;white-space:nowrap}\n#build-label.beta{background:#3a2a05;color:#f0b429;border-color:#6b4e0a}\n#build-label.stable{background:#12331f;color:#3fb950;border-color:#1f5c36}\n\n/* ---------- DELAYED section (redesign) ---------- */\n#pm-del{position:relative;overflow:hidden;container-type:inline-size;font-family:ui-sans-serif,\"Inter\",\"Segoe UI\",system-ui,sans-serif;font-variant-numeric:tabular-nums;padding:8px}\n#pm-del>*{position:relative}\n#pm-del .mapbg{position:absolute;inset:-12px;background-size:cover;background-position:center;opacity:.55}\n#pm-del .mapbg.pic{filter:blur(6px) saturate(.9);opacity:.85}\n#pm-del .mapveil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,17,23,.38),rgba(13,17,23,.66))}\n#pm-del .dsc{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px}\n#pm-del .dt{display:flex;align-items:center;gap:7px;min-width:0;font-weight:700;font-size:15px}\n#pm-del .dt.l{justify-content:flex-end}#pm-del .dt.r{justify-content:flex-start}\n/* A long name takes two balanced lines before it gets smaller; the score stays in the middle. */\n#pm-del .dtn{min-width:0;overflow:hidden;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n#pm-del .dt.l .dtn{text-align:right}\n#pm-del .dtn.long{font-size:13px}#pm-del .dtn.xlong{font-size:12px}\n#pm-del .dnum{font-size:30px;font-weight:800;line-height:1;white-space:nowrap;text-shadow:0 1px 3px #000a}\n#pm-del .dnum i{font-style:normal;color:#8b949e;margin:0 7px;font-weight:600}\n#pm-del .side{margin:0;font-weight:700;font-size:10.5px;padding:1px 5px;border-radius:4px;flex:none}\n#pm-del .tlogo{width:22px;height:22px;object-fit:contain;flex:none}#pm-del .tlogo.sm{width:16px;height:16px}\n#pm-del #pm-del-meta{text-align:center;color:#9aa7b6;font-size:12.5px;margin:5px 0 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#pm-del #pm-del-meta b{color:#e6edf3;font-size:14px}\n#pm-del #pm-del-meta .dot{margin:0 6px;color:#6e7681}\n#pm-del #pm-del-meta .dclock{font-size:14px}\n#pm-del .dchip{font-size:10px;font-weight:700;letter-spacing:.06em;color:#f0b429;background:#3a2a05cc;border:1px solid #6b4e0a;border-radius:4px;padding:1px 5px;cursor:help;vertical-align:1px}\n#pm-del .tabs{margin:6px 0 4px}\n#pm-del .dteam{margin-top:6px;border-radius:6px;overflow:hidden;background:rgba(13,17,23,.5);border:1px solid color-mix(in srgb,var(--sc) 55%,transparent)}\n#pm-del .drow{display:grid;grid-template-columns:minmax(0,1fr) 0 84px 38px 30px;align-items:center;column-gap:6px;padding:0 9px;height:28px;border-top:1px solid #ffffff0f;font-size:13.5px}\n#pm-del .dteams.has-op .drow{grid-template-columns:minmax(0,1fr) 62px 84px 38px 30px}\n#pm-del .dteams.has-hp .drow{grid-template-columns:minmax(0,1fr) 0 84px 38px 74px}\n#pm-del .dteams.has-op.has-hp .drow{grid-template-columns:minmax(0,1fr) 62px 84px 38px 74px}\n#pm-del .dteams.is-lo .drow{grid-template-columns:minmax(0,34%) 0 minmax(0,1fr)}\n#pm-del .dteams.is-lo.has-op .drow{grid-template-columns:minmax(0,30%) 62px minmax(0,1fr)}\n#pm-del .dband{border-top:0;height:28px;background:color-mix(in srgb,var(--sc) 20%,transparent);box-shadow:inset 0 -1px 0 color-mix(in srgb,var(--sc) 55%,transparent);color:var(--sc);font-weight:700}\n#pm-del .dbl{display:flex;align-items:center;gap:6px;min-width:0;white-space:nowrap}\n#pm-del .dbn{min-width:3ch;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;letter-spacing:.03em}\n#pm-del .sep{font-style:normal;opacity:.45;font-weight:400}\n#pm-del .dkt{color:#c9d1d9;font-weight:600}\n#pm-del .dal{color:#9aa7b6;font-weight:600;font-size:11.5px;letter-spacing:.04em}#pm-del .dal b{color:var(--sc)}\n#pm-del .dcap{font-size:10px;font-weight:600;letter-spacing:.04em;color:#9aa7b6;white-space:nowrap;overflow:hidden}\n#pm-del .dcap .n{display:none}\n#pm-del .dcap.c,#pm-del .dk,#pm-del .dop{text-align:center}#pm-del .dcap.r{text-align:right}\n#pm-del .dn{font-weight:600;color:#f0f6fc;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#pm-del .dop{overflow:hidden;height:22px;display:flex;align-items:center;justify-content:center}\n#pm-del .opi{width:22px;height:22px;object-fit:contain}\n#pm-del .opt{font-size:10.5px;color:#c9d1d9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#pm-del .dk{color:#e6edf3;font-weight:600;white-space:nowrap}#pm-del .dk i{font-style:normal;color:#6e7681;margin:0 4px;font-weight:400}\n#pm-del .dcw{display:flex;align-items:center;justify-content:center;height:26px}\n#pm-del .dst{display:flex;align-items:center;justify-content:flex-end}\n#pm-del .dpill{display:inline-block;width:18px;height:7px;border-radius:4px;background:#3fb950;box-shadow:0 0 6px #3fb95088}\n#pm-del .dskull{fill:#f85149}#pm-del .dskull .eye{fill:#0d1117}\n#pm-del .dcards .cb{fill:#0d1117;stroke:var(--sc);stroke-width:1.2;opacity:.8}\n#pm-del .dcards .cf{fill:color-mix(in srgb,var(--sc) 22%,#0d1117);stroke:var(--sc);stroke-width:1.4}\n#pm-del .dcards .cs{fill:var(--sc)}#pm-del .dcards .cs .eye{fill:#0d1117}\n#pm-del .dcards .cn{fill:#fff;font:800 10.5px ui-sans-serif,\"Segoe UI\",system-ui,sans-serif}\n#pm-del .drow.dead .dn{color:#6e7681;font-weight:500}#pm-del .drow.dead .dk{color:#6e7681}#pm-del .drow.dead .dk i{color:#484f58}\n#pm-del .drow.dead .opi,#pm-del .drow.dead .opt{opacity:.45}\n#pm-del .dlo{color:#9aa7b6;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#pm-del .hpw{gap:5px}#pm-del .hp{width:38px;height:6px;background:#30363d}#pm-del .hpn{width:24px;font-size:12px;color:#c9d1d9}\n#pm-del .dbl>*{flex-shrink:0}#pm-del .dbl>.dbn{flex-shrink:1}#pm-del .dbl{overflow:hidden}\n/* A narrow window keeps the team's name and drops what the rows already say. */\n@container (max-width:470px){#pm-del .dkt{display:none}#pm-del .dal .lbl{display:none}#pm-del .dt{font-size:13px}#pm-del .dnum{font-size:26px}#pm-del .drow{font-size:12.5px;padding:0 7px}}\n@container (max-width:470px){\n#pm-del .dteams:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 0 70px 34px 26px}\n#pm-del .dteams.has-op:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 26px 70px 34px 26px}\n#pm-del .dteams.has-hp:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 0 70px 34px 58px}\n#pm-del .dteams.has-op.has-hp:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 26px 70px 34px 58px}\n#pm-del .dcap .w{display:none}#pm-del .dcap .n{display:inline}#pm-del .hp{width:24px}#pm-del .dk i{margin:0 3px}}\n@container (max-width:330px){#pm-del .dal,#pm-del .dband .sep{display:none}}\n/* With an operator and a health column the band is short of room first: the team's K/D/A goes before its name does. */\n@container (max-width:600px){#pm-del .dteams.has-op.has-hp .dkt{display:none}}\n#pm-del .dchip.live{color:#3fb950;background:#12331fcc;border-color:#1f5c36}\n#pm-del .tabs{align-items:center}#pm-del .tabs .sp{flex:1}\n\n/* ---------- operators without a picture ---------- */\n#pm-del .opini{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:4px;background:#30363d;color:#e6edf3;font-size:10px;font-weight:700;letter-spacing:.02em;cursor:help}\n#pm-del .drow.dead .opini{opacity:.45}\n\n/* ---------- stream ---------- */\n#pm-r6 .blk-stream{border-color:#9146ff;background:#130d1f}\n#pm-r6 .blk-stream .bt{background:#9146ff;color:#fff}\n#pm-stream-box{width:100%;aspect-ratio:16/9;background:#000;border-radius:4px}\n#pm-r6 .blk-stream.sized #pm-stream-box{aspect-ratio:auto;height:100%}\n#pm-stream-msg:empty{display:none}\n\n/* ---------- section size grips ---------- */\n#pm-r6 .blk{position:relative}\n#pm-r6 .rsz{position:absolute;left:0;right:0;bottom:-6px;height:8px;cursor:ns-resize;z-index:3}\n#pm-r6 .rsz:hover,#pm-r6 .rsz:active{background:linear-gradient(transparent 3px,#58a6ff 3px,#58a6ff 5px,transparent 5px)}\n#pm-r6 .blk.collapsed .rsz{display:none}\n#pm-r6 .blk.sized>.bb{overflow:auto}\nbody.resizing-y,body.resizing-y *{cursor:ns-resize!important;user-select:none}\nbody.resizing-x,body.resizing-x *{cursor:ew-resize!important;user-select:none}\n\n/* ---------- side by side ---------- */\n#pm-r6.lay-h{height:100vh;min-height:0}\nbody:has(#pm-r6.lay-h){overflow:hidden}\n#pm-r6.lay-h #pm-blocks{flex:1;min-height:0;display:flex;flex-direction:row;align-items:stretch;overflow-x:auto;overflow-y:hidden}\n#pm-r6.lay-h .blk{flex:none;width:380px;display:flex;flex-direction:column;min-height:0}\n#pm-r6.lay-h .blk>.bb{flex:1;min-height:0;overflow:auto;height:auto!important}\n#pm-r6.lay-h .blk-ph{flex:none}\n#pm-r6.lay-h .blk.dragging{top:0;bottom:0;right:auto}\n#pm-r6.lay-h .rsz{left:auto;top:0;bottom:0;right:-6px;width:8px;height:auto;cursor:ew-resize}\n#pm-r6.lay-h .rsz:hover,#pm-r6.lay-h .rsz:active{background:linear-gradient(90deg,transparent 3px,#58a6ff 3px,#58a6ff 5px,transparent 5px)}\n/* Folded side by side: a narrow strip with the title written downwards. */\n#pm-r6.lay-h .blk.collapsed{width:30px!important}\n#pm-r6.lay-h .blk.collapsed>.bt{flex:1;writing-mode:vertical-rl;justify-content:flex-start;padding:8px 3px}\n#pm-r6.lay-h .blk.collapsed>.bt>span:last-child{display:none}\n#pm-r6.lay-h .blk-stream.sized #pm-stream-box,#pm-r6.lay-h .blk-stream #pm-stream-box{aspect-ratio:16/9;height:auto}\n/* A section with a size of its own scrolls inside: the map picture then stays within it. */\n#pm-r6 .blk.sized>#pm-del .mapbg,#pm-r6.lay-h #pm-del .mapbg{inset:0}\n#pm-r6.lay-h .blk:not(.collapsed)>.bt>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}\n#pm-r6.lay-h .blk:not(.collapsed)>.bt>span:last-child{flex:none;max-width:45%;margin-left:8px}\n\n/* ---------- veto · maps ---------- */\n#pm-r6 .blk-log{border-color:#3fb9a0;background:#0d1a18}#pm-r6 .blk-log .bt{background:#2a9d87;color:#fff}\n#pm-veto{font-family:ui-sans-serif,\"Inter\",\"Segoe UI\",system-ui,sans-serif;container-type:inline-size}\n#pm-r6 .tbadge{width:18px;height:18px;object-fit:contain;flex:none;vertical-align:middle}\n#pm-r6 .tbadge.sm{width:16px;height:16px}#pm-r6 .tbadge.xs{width:14px;height:14px}\n#pm-r6 .tbadge.ini{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:color-mix(in srgb,var(--tc) 35%,#0d1117);border:1px solid color-mix(in srgb,var(--tc) 70%,transparent);color:#f0f6fc;font:700 7.5px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:-.02em;cursor:help}\n#pm-r6 .tbadge.ini.dec{--tc:#8b949e;font-size:10px}\n.vt-steps{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:5px}\n.vt-card{position:relative;display:flex;align-items:center;gap:6px;height:42px;padding:0 8px 0 6px;border-radius:5px;overflow:hidden;background:#161b22;border:1px solid #30363d}\n.vt-card::before{content:\"\";position:absolute;inset:0;background:var(--bg) center/cover;opacity:.55}\n.vt-card::after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,rgba(13,17,23,.92),rgba(13,17,23,.45))}\n.vt-card>*{position:relative;z-index:1}\n.vt-card.ban::before{filter:grayscale(1) brightness(.75)}.vt-card.ban{border-color:#3d2a2a}\n.vt-card.pick{border-color:#2ea04399;box-shadow:inset 0 0 0 1px #2ea04355}.vt-card.decider{border-color:#d2992299;box-shadow:inset 0 0 0 1px #d2992255}\n.vt-n{font:700 10px/1 ui-monospace,Consolas,monospace;color:#8b949e;width:12px;text-align:right}\n.vt-txt{display:flex;flex-direction:column;line-height:1.1;min-width:0}\n.vt-txt b{font-size:12px;letter-spacing:.06em}.vt-card.ban .vt-txt b{color:#ff7b72}.vt-card.pick .vt-txt b{color:#3fb950}.vt-card.decider .vt-txt b{color:#e3b341}\n.vt-txt span{font-size:11.5px;color:#e6edf3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vt-card.ban .vt-txt span{color:#9aa7b6}\n.vt-maps{display:flex;flex-direction:column;gap:5px;margin-top:8px}\n.vt-map{position:relative;border-radius:6px;overflow:hidden;border:1px solid #30363d;background:#161b22}\n.vt-map::before{content:\"\";position:absolute;inset:0;background:var(--bg) center/cover;opacity:.5}\n.vt-map::after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,rgba(13,17,23,.9),rgba(13,17,23,.55) 60%,rgba(13,17,23,.8))}\n.vt-map>*{position:relative;z-index:1}\n.vt-map.is-live{border-color:#3fb950;box-shadow:0 0 0 1px #3fb95055}\n.vt-mh{display:flex;align-items:center;gap:7px;padding:5px 8px 2px}.vt-mh .sp{flex:1}\n.vt-seq{font:700 10px/1 ui-monospace,Consolas,monospace;color:#8b949e}\n.vt-mn{font-size:14px;color:#f0f6fc;letter-spacing:.02em}\n.vt-st{font-size:9.5px;font-weight:700;letter-spacing:.06em;padding:1px 5px;border-radius:3px;background:#30363d;color:#c9d1d9}\n.vt-st.live{background:#da3633;color:#fff}.vt-st.fin{background:#21262d;color:#8b949e}\n.vt-score{display:inline-flex;align-items:center;gap:5px;font:800 15px/1 ui-sans-serif,system-ui,sans-serif}.vt-score i{font-style:normal;color:#6e7681}\n.vt-score b.w{color:#3fb950}.vt-score b.l{color:#ff7b72}\n.vt-ml{display:flex;align-items:center;flex-wrap:wrap;gap:5px;padding:2px 8px 6px;font-size:11.5px;color:#c9d1d9}\n.vt-lbl{font-size:9.5px;font-weight:700;letter-spacing:.08em;color:#8b949e;text-transform:uppercase}\n.vt-gap{width:8px}\n#pm-veto .side{margin:0}\n#pm-veto .veto-sid{margin:8px 0 0;font-family:ui-monospace,Consolas,monospace;font-size:11px;color:#8b949e}\n\n/* ---------- live log: rounds ---------- */\n#pm-log{font-family:ui-sans-serif,\"Inter\",\"Segoe UI\",system-ui,sans-serif;font-size:12px}\n.lbar{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:6px;margin:2px 0 8px}\n.lbar .lbn{font:700 12px/1 ui-monospace,Consolas,monospace}\n.lbar .lbt{display:flex;height:7px;border-radius:4px;overflow:hidden;background:#21262d}.lbar .lbt i{display:block;height:100%}\n.lbar .lbl{grid-column:1/-1;text-align:center;font-size:10px;color:#8b949e;margin-top:-2px}\n.lmap{margin:8px 0 4px;font-size:10.5px;font-weight:700;letter-spacing:.08em;color:#8b949e;border-bottom:1px solid #30363d;padding-bottom:2px}\n.lrd{margin:3px 0;border-radius:5px;border:1px solid #30363d;border-left:3px solid var(--wc);background:#0d1117;overflow:hidden}\n.lrh{display:flex;align-items:center;gap:7px;padding:3px 7px;cursor:pointer;user-select:none;background:color-mix(in srgb,var(--wc) 12%,transparent)}\n.lrh .sp{flex:1}.lrh .chev{width:10px;color:#8b949e}\n.lrh b{font-size:11px;letter-spacing:.06em;color:#e6edf3}\n.lw{font-weight:700}.lw i{font-style:normal;font-size:9.5px;opacity:.85}\n.lhow{color:#9aa7b6;font-size:11px}\n.lsc{font:700 12px/1 ui-monospace,Consolas,monospace;color:#e6edf3}\n.llive{font-size:9.5px;font-weight:700;letter-spacing:.06em;color:#fff;background:#da3633;border-radius:3px;padding:1px 5px}\n.lev{padding:2px 0 3px}\n.le{display:flex;align-items:center;gap:6px;padding:2px 8px;min-height:20px;flex-wrap:wrap}\n.le .sp{flex:1}\n.le .lt{font:11px ui-monospace,Consolas,monospace;color:#6e7681;width:34px;flex:none}\n.lp{font-weight:600;color:var(--pc)}.lp i{font-style:normal;font-size:9px;opacity:.7;margin-left:3px}\n.lx{display:inline-flex;align-items:center}.lx .dskull{fill:#f85149;width:13px;height:12px}\n.ltk{font-size:9.5px;color:#fff;background:#8957e5;border-radius:3px;padding:0 4px}\n.lal{font:700 11px/1 ui-monospace,Consolas,monospace;color:#9aa7b6;background:#21262d;border-radius:3px;padding:2px 5px}\n.le.lbomb{background:#da363322}.le.lbomb span:not(.lt){color:#ffb4ae}\n.le.ldef{background:#1f6feb22}.le.ldef span:not(.lt){color:#a5c8ff}\n.le.down{opacity:.75}.le.down .lx{font-size:11px}\n.le.site b{color:#e6edf3;font-weight:600}\n.le.phase span:not(.lt),.le.note span:not(.lt){color:#6e7681;font-size:11px}\n.lops{display:flex;flex-wrap:wrap;gap:3px}\n.lop{display:inline-flex;align-items:center;gap:3px;font-size:10.5px;padding:1px 5px 1px 2px;border-radius:3px;background:#21262d;color:#c9d1d9}\n.lop img{width:16px;height:16px;object-fit:contain}\n.le.ops.ban .lop{background:#3d1d1d;color:#ffb4ae;text-decoration:line-through;text-decoration-color:#f8514999}\n.lb{width:16px;text-align:center}\n\n/* ---------- forfeits ---------- */\n.vt-map.is-ff::before,.vt-map.is-off::before{filter:grayscale(1) brightness(.7)}\n.vt-map.is-ff{border-color:#484f58}.vt-map.is-off{opacity:.6}\n.vt-st.ff{background:#484f58;color:#f0f6fc}\n.vt-score.ff b{font-size:12px;letter-spacing:.04em}\n.vt-over{display:flex;align-items:center;gap:6px;margin:0 0 6px;padding:5px 8px;border-radius:5px;background:#12331f;border:1px solid #1f5c36;font-size:12px;color:#c9d1d9}\n.vt-over b{color:#f0f6fc}.vt-over.ff{background:#21262d;border-color:#484f58}.vt-over span{color:#8b949e}\n.le.lff{background:#484f5833}.le.lff span:not(.lt){color:#c9d1d9}\n.le.lwin{background:#1f5c3633}.le.lwin span:not(.lt){color:#7ee2a8}\n.lffm{font-size:10px;letter-spacing:.04em;color:#f0f6fc;background:#484f58;border-radius:3px;padding:0 5px;margin-left:4px}\n\n/* ---------- rows (the default layout) ---------- */\n#pm-r6:not(.lay-h) .rsz{display:none}\n#pm-r6 .vrow{display:flex;align-items:stretch;position:relative;flex-wrap:wrap}\n#pm-r6 .vrow>.blk{min-width:200px;display:flex;flex-direction:column}\n#pm-r6 .vrow.multi>.blk>.bb{flex:1;min-height:0;overflow:auto}\n#pm-r6 .vrow>.blk.collapsed{align-self:flex-start}\n#pm-r6 .vrow.sized>.blk>.bb{overflow:auto}\n#pm-r6 .vrow .csz{flex:none;width:0;position:relative;z-index:4}\n#pm-r6 .vrow .csz::before{content:\"\";position:absolute;top:8px;bottom:8px;left:-5px;width:10px;cursor:ew-resize;border-radius:3px}\n#pm-r6 .vrow .csz:hover::before{background:linear-gradient(90deg,transparent 4px,#58a6ff 4px,#58a6ff 6px,transparent 6px)}\n#pm-r6 .vrow .rrsz{position:absolute;left:0;right:0;bottom:-4px;height:8px;cursor:ns-resize;z-index:3}\n#pm-r6 .vrow .rrsz:hover{background:linear-gradient(transparent 3px,#58a6ff 3px,#58a6ff 5px,transparent 5px)}\n#pm-r6:not(.lay-h) .blk.dragging{right:auto;position:absolute;z-index:6}\n#pm-r6 .dropmark{position:absolute;display:none;background:#58a6ff;border-radius:2px;box-shadow:0 0 8px #58a6ffaa;z-index:7;pointer-events:none}\n#pm-r6 .vrow.sized .blk-stream #pm-stream-box{aspect-ratio:auto;height:100%}\n#pm-r6 .vrow.multi .blk-stream .bb{display:flex;flex-direction:column}\n#pm-r6 .vrow.multi .blk-stream #pm-stream-box{flex:1;min-height:0}\n#pm-r6 .vrow.multi:not(.sized) .blk-stream #pm-stream-box{flex:none}\n#pm-r6 .vrow.sized>.blk>#pm-del .mapbg{inset:0}\n\n/* ---------- veto: picks stand out, bans step back ---------- */\n.vt-steps{align-items:center}\n.vt-card.pick,.vt-card.decider{height:48px;border-color:var(--tcol);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tcol) 45%,transparent),0 0 10px color-mix(in srgb,var(--tcol) 25%,transparent)}\n.vt-card.pick::before,.vt-card.decider::before{opacity:.85}\n.vt-card.pick::after,.vt-card.decider::after{background:linear-gradient(90deg,rgba(13,17,23,.85),rgba(13,17,23,.2))}\n.vt-card.pick .vt-txt span,.vt-card.decider .vt-txt span{font-size:13px;font-weight:600}\n.vt-card.decider{--tcol:#d29922}\n.vt-card.ban{height:34px;opacity:.45;border-color:#30363d}\n.vt-card.ban::before{opacity:.25}\n.vt-card.ban .vt-txt b{font-size:10.5px}\n.vt-card.ban .vt-txt span{text-decoration:line-through;text-decoration-color:#ff7b7299}\n.vt-card.ban:hover{opacity:.8}\n#pm-r6 .vrow.sized>.blk>.bb{flex:none}\n.vt-card.pick::after,.vt-card.decider::after{background:linear-gradient(90deg,rgba(13,17,23,.9),rgba(13,17,23,.55) 70%,rgba(13,17,23,.35))}\n\n/* Dota 2: a dead hero greys out until it respawns; a respawn flashes green, a buyback gold */\n#pm-del .drow.dead .opi{filter:grayscale(1) brightness(.75)}\n#pm-del .dres{font:600 10.5px/1 ui-monospace,Consolas,monospace;color:#8b949e;margin-right:5px;font-variant-numeric:tabular-nums;cursor:help}\n#pm-del .drow.revived{animation:dRev 6s ease-out both}\n#pm-del .drow.bought{animation:dBought 6s ease-out both}\n@keyframes dRev{0%{background:#3fb95055;box-shadow:inset 3px 0 0 #3fb950}100%{background:transparent;box-shadow:inset 3px 0 0 transparent}}\n@keyframes dBought{0%{background:#e3b34160;box-shadow:inset 3px 0 0 #e3b341}100%{background:transparent;box-shadow:inset 3px 0 0 transparent}}\n#pm-del .dback{font-size:9px;font-weight:800;letter-spacing:.06em;padding:1px 4px;border-radius:3px;color:#3fb950;background:#12331f;border:1px solid #1f5c36}\n#pm-del .dback.bb{color:#e3b341;background:#3a2a05;border-color:#6b4e0a}\n#pm-del .dbb{display:inline-block;margin-left:5px;padding:0 3px;border-radius:3px;font-size:8.5px;font-weight:800;letter-spacing:.04em;line-height:13px;color:#e3b341;border:1px solid #6b4e0a;background:#3a2a0588;vertical-align:1px;cursor:help}\n/* games without rounds have no kill cards: their column goes to the respawn time */\n#pm-del .dteams.has-life:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 0 84px 0 78px}\n#pm-del .dteams.has-life.has-op:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 62px 84px 0 78px}\n#pm-del .dteams.has-life .dst{gap:2px}\n@container (max-width:470px){\n#pm-del .dteams.has-life:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 0 70px 0 70px}\n#pm-del .dteams.has-life.has-op:not(.is-lo) .drow{grid-template-columns:minmax(0,1fr) 26px 70px 0 70px}\n#pm-del .dteams.has-life .dback{font-size:8px;padding:1px 3px}\n}\n\n/* ---------------------------------------------------------------- real-time (0.4.1) */\n#pm-live{container-type:inline-size;font-family:ui-sans-serif,\"Inter\",\"Segoe UI\",system-ui,sans-serif;font-variant-numeric:tabular-nums;padding:2px 2px 4px}\n#pm-r6 .blk-live{background:#0c1110}\n#pm-live .sp{flex:1}\n#pm-live .rt-wait{color:#8b949e;padding:10px 4px}\n#pm-live .rt-top{display:flex;align-items:center;gap:8px;padding:4px 4px 0;font-size:12px;color:#8592a3}\n#pm-live .rt-top b{color:#eef2f7;font-weight:700}\n#pm-live .rt-st{display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:800;letter-spacing:.08em;padding:4px 7px;border-radius:5px;color:#c9d1d9;background:#ffffff12}\n#pm-live .rt-st.live{color:#fff;background:#e5484d;box-shadow:0 0 14px #e5484d55}\n#pm-live .rt-st.live::before{content:\"\";width:6px;height:6px;border-radius:50%;background:#fff;animation:rtPulse 1.6s ease-in-out infinite}\n#pm-live .rt-st.fin{color:#0c1110;background:#c9d1d9}\n@keyframes rtPulse{50%{opacity:.35}}\n#pm-live .rt-g{font-weight:600}\n#pm-live .rt-bo{font-size:11.5px;font-weight:900;letter-spacing:.08em;color:#fff;padding:3px 8px;border-radius:6px;border:1px solid #ffffff55;background:linear-gradient(#ffffff22,#ffffff0a);box-shadow:inset 0 1px 0 #ffffff22;cursor:help}\n#pm-live .rt-rc{white-space:nowrap}\n#pm-live .rt-head{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px;padding:12px 4px 6px}\n#pm-live .rt-team{display:flex;align-items:center;gap:10px;min-width:0}\n#pm-live .rt-team.r{flex-direction:row-reverse;text-align:right}\n#pm-live .tbadge.rt{width:38px;height:38px;border-radius:11px;object-fit:contain;padding:4px;background:color-mix(in srgb,var(--tc) 22%,#0d1117);box-shadow:0 6px 18px color-mix(in srgb,var(--tc) 30%,transparent);border:1px solid color-mix(in srgb,var(--tc) 45%,transparent)}\n#pm-live .tbadge.rt.ini{border-radius:11px;font-size:13px;font-weight:800;color:#fff;background:linear-gradient(135deg,var(--tc),color-mix(in srgb,var(--tc) 55%,#000));padding:0}\n#pm-live .rt-tn{min-width:0}\n#pm-live .rt-tn .nm{font-weight:800;font-size:16px;line-height:1.15;color:#eef2f7;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#pm-live .rt-tn .nm.long{font-size:14px}#pm-live .rt-tn .nm.xlong{font-size:12.5px}\n#pm-live .rt-tn .sub{font-size:10px;font-weight:700;letter-spacing:.1em;color:#8592a3;margin-top:4px;white-space:nowrap}\n#pm-live .rt-sc{text-align:center}\n#pm-live .rt-sc .n{display:flex;align-items:center;gap:10px;font-size:44px;font-weight:800;line-height:1;color:#fff}\n#pm-live .rt-sc .n .tr{color:#ffffff80}\n#pm-live .rt-sc .n i{font-style:normal;font-size:22px;color:#ffffff40}\n#pm-live .rt-sc .n.vs{font-size:18px;color:#8592a3;font-weight:700;letter-spacing:.1em}\n#pm-live .rt-sc .u{font-size:9px;font-weight:800;letter-spacing:.2em;color:#8592a3;margin-top:3px}\n#pm-live .rt-maps{display:flex;justify-content:center;flex-wrap:wrap;gap:5px;padding:2px 0 10px}\n#pm-live .rt-map{font-size:11px;font-weight:700;padding:4px 9px;border-radius:6px;border:1px solid #ffffff17;color:#8592a3;white-space:nowrap}\n#pm-live .rt-map.done{color:#fff;border-color:color-mix(in srgb,var(--mc) 55%,transparent);background:color-mix(in srgb,var(--mc) 16%,transparent)}\n#pm-live .rt-map.now{color:#fff;border-color:#4ade80;background:#4ade801a;box-shadow:0 0 10px #4ade8044}\n#pm-live .rt-map.skip{opacity:.5}\n#pm-live .rt-mkt{padding:12px 14px;border-radius:12px;background:linear-gradient(#141b22,#10161c);border:1px solid #ffffff12}\n#pm-live .rt-mrow{display:flex;align-items:center;gap:6px;margin-bottom:10px}\n#pm-live .rt-seg{display:inline-flex;padding:3px;border-radius:8px;background:#0007;border:1px solid #ffffff12;flex-wrap:wrap}\n#pm-live .rt-seg button{background:none;border:0;padding:5px 11px;border-radius:6px;font:700 11px/1 ui-sans-serif,\"Inter\",\"Segoe UI\",sans-serif;color:#8592a3;cursor:pointer}\n#pm-live .rt-seg button:hover{color:#eef2f7}\n#pm-live .rt-seg button.on{background:#ffffff16;color:#fff}\n#pm-live .rt-mk{font-size:11px;font-weight:700;color:#c9d1d9}\n#pm-live .rt-pill{font-size:10.5px;font-weight:700;padding:5px 8px;border-radius:6px;white-space:nowrap;cursor:help}\n#pm-live .rt-pill.ok{color:#4ade80;background:#4ade8014;border:1px solid #4ade8040}\n#pm-live .rt-pill.bad{color:#ff7b72;background:#ff7b7214;border:1px solid #ff7b7240}\n#pm-live .rt-pill.n{color:#8592a3;border:1px solid #ffffff17}\n#pm-live .rt-ends{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:7px;gap:8px}\n#pm-live .rt-end{display:flex;align-items:baseline;gap:6px;min-width:0}\n#pm-live .rt-end .p{font-size:28px;font-weight:800;line-height:1}\n#pm-live .rt-end.l .p{color:var(--ca,#5aa9ff)}#pm-live .rt-end.r .p{color:var(--cb,#ffb454)}\n#pm-live .rt-end .o{font-size:14px;font-weight:700;color:#fff;cursor:help}\n#pm-live .rt-end.off .p,#pm-live .rt-end.off .o{color:#5d6773}\n#pm-live .rt-end .up{color:#4ade80;font-size:11px}#pm-live .rt-end .dn{color:#ff6b6b;font-size:11px}\n#pm-live .rt-bar{position:relative;height:14px;border-radius:8px;overflow:hidden;display:flex;background:#0008}\n#pm-live .rt-bar .a{background:linear-gradient(90deg,color-mix(in srgb,var(--ca) 70%,#000),var(--ca));transition:width .6s ease}\n#pm-live .rt-bar .b{flex:1;background:linear-gradient(90deg,var(--cb),color-mix(in srgb,var(--cb) 70%,#000))}\n#pm-live .rt-bar.off .b{background:repeating-linear-gradient(-45deg,#ffffff10 0 6px,transparent 6px 12px)}\n#pm-live .rt-bar .spr{position:absolute;top:0;bottom:0;min-width:2px;background:repeating-linear-gradient(-45deg,#fff 0 2px,#fff0 2px 4px);opacity:.9}\n#pm-live .rt-bar .ghost{position:absolute;top:-2px;bottom:-2px;width:2px;margin-left:-1px;background:#ffffffaa;box-shadow:0 0 6px #fff}\n#pm-live .rt-spark{position:relative;height:38px;margin-top:8px}\n#pm-live .rt-spark svg{display:block;width:100%;height:34px}\n#pm-live .rt-spark .lbl{position:absolute;left:2px;top:0;font-size:9.5px;color:#8592a3}\n#pm-live .rt-spark.empty{height:22px;font-size:10.5px;color:#5d6773;display:flex;align-items:center}\n#pm-live .rt-rows{display:grid;grid-template-columns:1fr 1fr;gap:3px 18px;margin-top:4px;font-size:11.5px;color:#8592a3}\n#pm-live .rt-rows div{display:flex;justify-content:space-between;gap:8px}\n#pm-live .rt-rows b{color:#eef2f7;font-weight:700}\n#pm-live .rt-foot{display:flex;align-items:center;gap:8px;padding:10px 0 2px;font-size:11px;color:#8592a3;flex-wrap:wrap}\n#pm-live .rt-foot b{color:#eef2f7}\n#pm-live .rt-pm{padding:5px 8px;border-radius:6px;background:#ffffff08;border:1px solid #ffffff12;cursor:help}\n#pm-live .rt-pm .warn{color:#ffcc66;font-weight:700}#pm-live .rt-pm .ok{color:#4ade80;font-weight:700}\n#pm-live .rt-last{white-space:nowrap}\n#pm-live .rt-ev{max-height:54px;font-size:11px;margin-top:6px}\n@container (max-width:430px){\n  #pm-live .rt-sc .n{font-size:34px;gap:7px}\n  #pm-live .tbadge.rt{width:30px;height:30px}\n  #pm-live .rt-tn .nm{font-size:13.5px}\n  #pm-live .rt-end .p{font-size:22px}\n  #pm-live .rt-rows{gap:2px 10px;font-size:10.5px}\n  #pm-live .rt-g{display:none}\n}\n\n/* ---------- HLTV (CS2 only): electric blue, a colour no other section has ---------- */\n#pm-r6 .blk-hltv{border-color:#1e6bff;background:#0a1226}\n#pm-r6 .blk-hltv .bt{background:linear-gradient(90deg,#1e6bff,#3d8bff);color:#fff}\n#pm-r6 .blk-hltv .bb{display:flex;flex-direction:column}\n#pm-r6 .hltv-bar{display:flex;align-items:center;gap:5px;padding:2px 0 6px;font-size:12px;min-width:0}\n#pm-r6 .hltv-bar .hst{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-sans-serif,\"Inter\",\"Segoe UI\",sans-serif}\n#pm-r6 .hltv-bar .hst b{color:#cfe0ff}\n#pm-r6 .hltv-bar .warn{color:#ffcc66;font-weight:700}\n#pm-r6 .hltv-bar .sp{flex:1}\n#pm-hltv-box{width:100%;height:560px;background:#0b0d12;border-radius:4px;border:1px solid #1e6bff33}\n#pm-r6 .blk-hltv.sized #pm-hltv-box,#pm-r6 .vrow.sized .blk-hltv #pm-hltv-box,#pm-r6 .vrow.multi .blk-hltv #pm-hltv-box{flex:1;height:auto;min-height:120px}\n\n/* ---- source: Polymarket or BetBoom (0.4.3) */\n#pm-r6 .hd b.src{font-size:10.5px;font-weight:800;letter-spacing:.06em;padding:2px 7px;border-radius:5px;cursor:help}\n#pm-r6 .hd b.src.pm{color:#fff;background:linear-gradient(135deg,#2e5cff,#1a3fd6);box-shadow:0 0 0 1px #5b7cff55}\n#pm-r6 .hd b.src.bb{color:#111;background:linear-gradient(135deg,#ffd43b,#f5a524);box-shadow:0 0 0 1px #ffd43b55}\n#pm-r6 .dd button.sub{padding-left:22px;font-size:11.5px;color:#8b949e}\n#pm-r6 .dd button.sub.on{color:#79c0ff;background:#1f6feb1a}\n#pm-r6 .dd button:disabled{opacity:.4;cursor:default}\n/* BetBoom's market: a suspended market keeps its last odds, greyed, under an amber mark */\n#pm-live .rt-pill.sus{color:#ffb020;background:#ffb02018;border:1px solid #ffb02055;letter-spacing:.06em;animation:rtSus 1.6s ease-in-out infinite}\n@keyframes rtSus{0%,100%{box-shadow:0 0 0 0 #ffb02000}50%{box-shadow:0 0 0 4px #ffb02022}}\n@media (prefers-reduced-motion:reduce){#pm-live .rt-pill.sus{animation:none}}\n#pm-live .rt-mkt.sus{border-color:#ffb02040;background:repeating-linear-gradient(135deg,#141b22 0 12px,#161c23 12px 24px)}\n#pm-live .rt-mkt.sus .rt-end .p,#pm-live .rt-mkt.sus .rt-end .o{color:#6e7681}\n#pm-live .rt-bar.sus .a{filter:grayscale(.85) brightness(.7)}#pm-live .rt-bar.sus .b{filter:grayscale(.85) brightness(.7)}\n#pm-live .rt-pm.bb{color:#ffd43b;border-color:#ffd43b33;background:#ffd43b0d}\n#pm-live .rt-pill.sus .pz{display:inline-block;width:7px;height:9px;margin-right:6px;vertical-align:-1px;border-left:2.5px solid currentColor;border-right:2.5px solid currentColor;box-sizing:border-box}\n\n/* ---------- stream: which one (the event's, BetBoom's, or yours) ---------- */\n#pm-r6 .sbar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:2px 0 7px;font:12px ui-sans-serif,\"Inter\",\"Segoe UI\",sans-serif}\n#pm-r6 .sbar:empty{display:none}\n#pm-r6 .sbar .sch{display:inline-flex;align-items:center;gap:6px;max-width:220px;height:24px;padding:0 10px 0 4px;border-radius:12px;border:1px solid #30363d;background:#161b22;color:#c9d1d9;cursor:pointer;transition:background .15s,border-color .15s,box-shadow .15s}\n#pm-r6 .sbar .sch:hover{border-color:#8957e5;background:#1c1830}\n#pm-r6 .sbar .sch.on{border-color:#a371f7;background:linear-gradient(90deg,#2b1f4a,#1c1830);box-shadow:0 0 0 1px #a371f755,0 0 12px #8957e533;color:#f0e8ff}\n#pm-r6 .sbar .sch .ic{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;font:800 9px/1 ui-sans-serif,system-ui,sans-serif;color:#fff;flex:none}\n#pm-r6 .sbar .ic.twitch{background:#9146ff}.sbar .ic.kick{background:#53fc18;color:#0d1117}.sbar .ic.youtube{background:#ff0033}\n#pm-r6 .sbar .sch .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#pm-r6 .sbar .sch .fr{font-size:9.5px;letter-spacing:.05em;text-transform:uppercase;color:#8b949e}\n#pm-r6 .sbar .sch.on .fr{color:#c9b3ff}\n#pm-r6 .sbar .sch .x{margin-left:2px;color:#8b949e;font-size:13px;line-height:1}\n#pm-r6 .sbar .sch .x:hover{color:#ff7b72}\n#pm-r6 .sbar .sadd{height:24px;padding:0 10px;border-radius:12px;border:1px dashed #484f58;background:none;color:#8b949e;cursor:pointer;font:inherit}\n#pm-r6 .sbar .sadd:hover{border-color:#a371f7;color:#e2d4ff}\n#pm-r6 .sbar form{display:flex;align-items:center;gap:5px;flex:1 1 260px;min-width:0}\n#pm-r6 .sbar input{flex:1;min-width:0;height:24px;border-radius:12px;border:1px solid #a371f7;background:#0d1117;color:#e6edf3;padding:0 11px;font:inherit;outline:none;box-shadow:0 0 0 3px #a371f722}\n#pm-r6 .sbar input.bad{border-color:#f85149;box-shadow:0 0 0 3px #f8514922}\n#pm-r6 .sbar form button{height:24px;padding:0 11px;border-radius:12px;border:0;background:#8957e5;color:#fff;font:600 12px ui-sans-serif,system-ui,sans-serif;cursor:pointer}\n#pm-r6 .sbar form button.ghost{background:none;color:#8b949e;padding:0 6px}\n#pm-r6 .sbar .shint{flex-basis:100%;color:#8b949e;font-size:11px;padding-left:4px}\n#pm-r6 .blk-stream.sized .bb{display:flex;flex-direction:column}\n#pm-r6 .blk-stream.sized #pm-stream-box{flex:1;min-height:0;height:auto}\n\n/* GRID series given by the person (0.4.4) */\n.veto-sid .vsrc { display: inline-block; font-size: 9.5px; font-weight: 700; letter-spacing: .04em; padding: 1px 5px; border-radius: 4px; vertical-align: 1px; }\n.veto-sid .vsrc.mine { color: #d2a8ff; background: #2a1a4a; border: 1px solid #6e40c9; }\n.veto-sid .vsrc.conf { color: #ffcc66; background: #3a2a05; border: 1px solid #9e6a03; }\n\n/* ---------- host extras (0.4.4): the userscript's buttons, the player as a frame, a GRID series by hand */\n#pm-r6 .hd .hostb{padding:1px 6px}\n#pm-stream-box iframe{display:block;width:100%;height:100%;border:0;border-radius:4px}\nbody.resizing-x iframe,body.resizing-y iframe,#pm-r6 .blk.dragging iframe{pointer-events:none}\n#pm-r6 .vt-empty{display:flex;gap:10px;align-items:center;padding:10px 12px;margin:2px 0 8px;border-radius:10px;background:linear-gradient(135deg,#db3d7214,#a371f70f);border:1px solid #db3d7240}\n#pm-r6 .vt-empty .vt-ei{font-size:20px;filter:saturate(1.2)}\n#pm-r6 .vt-empty b{display:block;color:#f0f6fc;font:600 12.5px/1.3 ui-sans-serif,\"Inter\",\"Segoe UI\",system-ui,sans-serif}\n#pm-r6 .vt-empty span{display:block;color:#9aa7b6;font:11.5px/1.35 ui-sans-serif,\"Inter\",\"Segoe UI\",system-ui,sans-serif;margin-top:2px}\n#pm-r6 .sid-form{display:flex;gap:6px;align-items:center;margin:6px 0 2px;padding:6px 8px;border-radius:9px;background:#0d1117cc;border:1px solid #6e40c9aa;box-shadow:0 0 0 3px #a371f714}\n#pm-r6 .sid-form .sid-lbl{font-size:10px;font-weight:800;letter-spacing:.08em;color:#d2a8ff;white-space:nowrap}\n#pm-r6 .sid-form input{flex:1;min-width:0;padding:4px 8px;border-radius:6px;font-size:12px}\n#pm-r6 .sid-form input:focus{outline:none;border-color:#a371f7}\n#pm-r6 .sid-form button.go{background:linear-gradient(135deg,#8957e5,#6e40c9);border-color:#8957e5;color:#fff;font-weight:700}\n#pm-r6 .sid-form button.ghost{background:transparent}\n#pm-r6 .sid-hint{font-size:10.5px;color:#8b949e;margin:2px 2px 6px}#pm-r6 .sid-hint.bad{color:#ffcc66}\n";
  const PANEL_HTML = "<div id=\"pm-r6\">\n  <div class=\"hd\"><b id=\"pm-src\" class=\"src pm\">PM</b><span id=\"pm-sum\">no match open</span><span class=\"sp\"></span>\n    <span id=\"build-label\"></span>\n    <button id=\"pm-stream-open\" title=\"Open the match's stream in your browser\">▶</button>\n    <button id=\"pm-layout\" title=\"Sections one under the other, or side by side\">⇅</button>\n    <button id=\"pm-swap\" title=\"Swap the two teams (left ↔ right) in REAL-TIME and GRID — remembered for this match\">⇄</button>\n    <span class=\"menu\"><button id=\"pm-menu\">☰</button><div class=\"dd\" id=\"pm-dd\">\n      <button id=\"pm-snd-live\" class=\"on\">🔊 sounds on</button>\n      <button id=\"pm-snd-rounds\" class=\"sub on\" title=\"A round starting, a round ending, a map ending\">· rounds</button>\n      <button id=\"pm-snd-kills\" class=\"sub on\" title=\"Bright and rising: the team on the left · low and dull: the team on the right\">· kills</button>\n      <button id=\"pm-snd-bomb\" class=\"sub on\" title=\"The bomb planted (CS2)\">· bomb</button>\n      <button id=\"pm-ontop\">📌 keep this window on top</button>\n      <button id=\"pm-export\">⬇ Export JSON (everything)</button>\n      <button id=\"pm-reset\">↺ Reset sections (order, folded, sizes)</button></div></span></div>\n  <div id=\"pm-blocks\">\n    <div class=\"blk blk-live\" data-blk=\"live\"><div class=\"bt\"><span><span class=\"grip\" title=\"Drag to move this section\">⠿</span><span class=\"chev\"></span>⚡ REAL-TIME</span><span id=\"pm-live-t\"></span></div><div class=\"bb\" id=\"pm-live\"><div class=\"dim\">Open a match in the Dibu Poly window.</div></div></div>\n    <div class=\"blk blk-del\" data-blk=\"del\"><div class=\"bt\"><span><span class=\"grip\" title=\"Drag to move this section\">⠿</span><span class=\"chev\"></span>⏳ GRID — live score · delayed players</span><span id=\"pm-del-t\"></span></div><div class=\"bb\" id=\"pm-del\"><div class=\"mapbg\" id=\"pm-mapbg\"></div><div class=\"mapveil\"></div><div id=\"pm-del-head\"></div><div id=\"pm-del-meta\"></div><div id=\"pm-del-tabs\"></div><div id=\"pm-del-table\"></div></div></div>\n    <div class=\"blk blk-stream\" data-blk=\"stream\"><div class=\"bt\"><span><span class=\"grip\" title=\"Drag to move this section\">⠿</span><span class=\"chev\"></span>📺 STREAM</span><span id=\"pm-stream-t\"></span></div><div class=\"bb\"><div class=\"sbar\" id=\"pm-sbar\"></div><div id=\"pm-stream-box\" style=\"display:none\"></div><div id=\"pm-stream-msg\" class=\"dim\">Open a match in the Dibu Poly window.</div></div></div>\n    <div class=\"blk blk-hltv\" data-blk=\"hltv\"><div class=\"bt\"><span><span class=\"grip\" title=\"Drag to move this section\">⠿</span><span class=\"chev\"></span>🏆 HLTV</span><span id=\"pm-hltv-t\"></span></div><div class=\"bb\"><div class=\"hltv-bar\"><span id=\"pm-hltv-st\" class=\"hst\"></span><span class=\"sp\"></span><button class=\"sm\" data-hltv=\"find\" title=\"Look for this match in HLTV's list again\">↻ Find</button><button class=\"sm\" data-hltv=\"matches\" title=\"HLTV's match list, to pick one yourself\">Matches</button><button class=\"sm\" data-hltv=\"browser\" title=\"Open this page in your browser\">↗</button></div><div id=\"pm-hltv-box\"></div></div></div>\n    <div class=\"blk blk-veto\" data-blk=\"veto\"><div class=\"bt\"><span><span class=\"grip\" title=\"Drag to move this section\">⠿</span><span class=\"chev\"></span>🗳 VETO · MAPS — GRID</span><span id=\"pm-veto-t\"></span></div><div class=\"bb\"><div id=\"pm-veto\"></div></div></div>\n    <div class=\"blk blk-log\" data-blk=\"log\"><div class=\"bt\"><span><span class=\"grip\" title=\"Drag to move this section\">⠿</span><span class=\"chev\"></span>📜 LIVE LOG — GRID</span><span id=\"pm-log-t\"></span></div><div class=\"bb\"><div class=\"tabs\" id=\"pm-ltabs\"></div><div id=\"pm-log\"></div></div></div>\n  </div>\n</div>";
  // Hidden by hand: for this tab only (a reload, or a new tab, shows it again).
  const hiddenNow = () => { try { return W.sessionStorage.getItem('dp_hidden') === '1'; } catch { return false; } };
  const P = { where: null, frame: null, host: null, win: null, doc: null, sub: null, hidden: hiddenNow(), assetsSent: false };
  if (hostPrefs.hidden) { delete hostPrefs.hidden; saveHost(); }

  function copyText(t, win) {
    const w = win || W;
    const fb = () => { try { const d = w.document; const ta = d.createElement('textarea'); ta.value = t; d.body.appendChild(ta); ta.select(); d.execCommand('copy'); ta.remove(); } catch { /* nothing to do */ } };
    try { w.navigator.clipboard.writeText(t).catch(fb); } catch { fb(); }
  }
  function download(name, text) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

  function push(full) {
    if (!P.sub) return;
    dirty = false; lastPush = now();
    const withLog = full || S.logV !== logSent; logSent = S.logV;
    try {
      P.sub({ build: { label: `v${VERSION}`, channel: 'stable', version: VERSION, packaged: true }, onTop: false, hltv: null,
        assets: full || !P.assetsSent ? ASSETS : undefined, state: engine.snapshot(withLog) });
      P.assetsSent = true;
    } catch (e) { console.warn(TAG, 'panel', e); }
  }

  function shim(win) {
    const buttons = P.where === 'pop'
      ? [{ id: 'dp-dock', text: '⤓', title: 'Back into the page', onClick: () => dock() }]
      : [{ id: 'dp-pop', text: '⧉', title: 'Pop out: a window of its own (another monitor)', onClick: () => popOut() },
        { id: 'dp-min', text: hostPrefs.min ? '▢' : '–', title: 'Minimise / restore', onClick: (b) => { toggleMin(); b.textContent = hostPrefs.min ? '▢' : '–'; } },
        { id: 'dp-hide', text: '×', title: 'Hide (Ctrl+Shift+R, or the Tampermonkey menu, brings it back)', onClick: () => setHidden(true) }];
    return {
      onState: (fn) => { P.sub = fn; },
      ready: () => { logSent = -1; push(true); },
      copy: (t) => copyText(String(t), win),
      exportJson: () => download(`dibupoly_${S.seriesId || 'series'}_${new Date().toISOString().replace(/[:.]/g, '-')}.json`, JSON.stringify({ ...engine.exportData(), page: location.href, version: VERSION })),
      set: () => {},
      canOnTop: false,
      openStream: () => { const st = S.stream ? PolyShared.streamOf(S.stream) : null; W.open(st ? st.url : location.href, '_blank', 'noopener'); },
      setStream: (url) => ({ ok: engine.setStream(url) }),
      forgetStream: (url) => ({ ok: engine.forgetStream(url) }),
      streamEmbed: { parent: location.hostname },
      idleText: 'Open an esports match on Polymarket.',
      assetUrl,
      setSeries: (text) => setManualSeries(text),
      headerButtons: buttons,
      streamOpen: true,
      defaultRows: [['del', 'live', 'log'], ['veto', 'stream']],
      note: (t) => console.warn(TAG, t),
    };
  }
  function writePanel(doc, title) {
    doc.open(); doc.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title></head><body></body></html>`); doc.close();
    const st = doc.createElement('style'); st.textContent = PANEL_CSS; doc.head.appendChild(st);
    doc.body.innerHTML = PANEL_HTML;
  }
  function mountIn(doc, win) {
    P.doc = doc; P.win = win; P.sub = null; P.assetsSent = false;
    writePanel(doc, 'Scoreboard — DibuPoly');
    try { mountPanel(doc, win, shim(win)); } catch (e) { console.error(TAG, 'panel', e); }
    startClock(P.where === 'pop' ? win : W);
  }

  // ---------------------------------------------------------------- floating, over the page
  const FLOAT_CSS = `#dp-float{position:fixed;z-index:2147483646;border-radius:10px;overflow:hidden;background:#0d1117;border:1px solid #30363d;box-shadow:0 12px 40px #000c,0 0 0 1px #ffffff08}
    #dp-float iframe{display:block;width:100%;height:100%;border:0;background:#0d1117}
    #dp-float.min{height:31px!important}
    #dp-float .dp-rz{position:absolute;z-index:2}
    #dp-float .dp-rz.e{top:0;right:0;width:6px;height:100%;cursor:ew-resize}#dp-float .dp-rz.s{left:0;bottom:0;height:6px;width:100%;cursor:ns-resize}
    #dp-float .dp-rz.w{top:0;left:0;width:6px;height:100%;cursor:ew-resize}
    #dp-float .dp-rz.se{right:0;bottom:0;width:14px;height:14px;cursor:nwse-resize;background:linear-gradient(135deg,transparent 55%,#58a6ff88 55%,#58a6ff88 62%,transparent 62%,transparent 72%,#58a6ff88 72%,#58a6ff88 79%,transparent 79%)}
    #dp-float.min .dp-rz{display:none}#dp-float.busy iframe{pointer-events:none}
    #dp-float .dp-grip{position:absolute;left:0;top:0;z-index:3;cursor:move;touch-action:none}#dp-float.moving{box-shadow:0 18px 50px #000e,0 0 0 1px #58a6ff66}`;
  function placeFloat() {
    const f = P.host; if (!f) return;
    const w = Math.min(Math.max(380, hostPrefs.w || Math.min(1360, innerWidth - 32)), innerWidth - 8), h = Math.min(Math.max(160, hostPrefs.h || Math.min(780, innerHeight - 32)), innerHeight - 8);
    const x = Math.min(Math.max(0, hostPrefs.x != null ? hostPrefs.x : innerWidth - w - 16), Math.max(0, innerWidth - 120));
    const y = Math.min(Math.max(0, hostPrefs.y != null ? hostPrefs.y : innerHeight - h - 16), Math.max(0, innerHeight - 40));
    Object.assign(f.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
    f.classList.toggle('min', !!hostPrefs.min);
  }
  function buildFloat() {
    if (P.host || !document.body) return;
    if (!document.getElementById('dp-float-css')) { const st = document.createElement('style'); st.id = 'dp-float-css'; st.textContent = FLOAT_CSS; (document.head || document.documentElement).appendChild(st); }
    const f = document.createElement('div'); f.id = 'dp-float';
    const fr = document.createElement('iframe'); fr.title = 'DibuPoly scoreboard'; fr.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; clipboard-write');
    f.appendChild(fr);
    for (const k of ['e', 's', 'w', 'se']) { const g = document.createElement('div'); g.className = 'dp-rz ' + k; g.dataset.rz = k; f.appendChild(g); }
    document.body.appendChild(f);
    P.host = f; P.frame = fr; P.where = 'float';
    placeFloat();
    console.log(TAG, 'scoreboard shown on the page');
    mountIn(fr.contentDocument, fr.contentWindow);
    // Moved by a grip laid over the free part of the panel's header (its title), in this page
    // itself: dragged from inside the frame, every move shifted the frame under the pointer and
    // the next position was read against the old place, so the panel shook. Here the pointer
    // stays in the page and the frame only follows. A double click minimises.
    const grip = document.createElement('div'); grip.className = 'dp-grip'; grip.title = 'Drag to move · double click: minimise'; f.appendChild(grip);
    const fitGrip = () => {
      try {
        const d = fr.contentDocument; const hd = d && d.querySelector('#pm-r6 .hd'); if (!hd) return;
        const stop = d.getElementById('build-label') || hd.querySelector('button');
        const h = Math.round(hd.getBoundingClientRect().height) || 30;
        const w = stop ? Math.max(60, Math.round(stop.getBoundingClientRect().left) - 6) : 200;
        grip.style.height = h + 'px'; grip.style.width = w + 'px';
      } catch { /* the frame is being rebuilt */ }
    };
    fitGrip(); f._fit = setInterval(fitGrip, 500);
    grip.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return; e.preventDefault(); grip.setPointerCapture(e.pointerId);
      const x0 = e.clientX, y0 = e.clientY, r = f.getBoundingClientRect(); f.classList.add('busy', 'moving');
      let raf = 0, nx = r.left, ny = r.top;
      const apply = () => { raf = 0; f.style.left = nx + 'px'; f.style.top = ny + 'px'; };
      const move = (ev) => {
        nx = Math.round(Math.min(Math.max(0, r.left + ev.clientX - x0), innerWidth - 120));
        ny = Math.round(Math.min(Math.max(0, r.top + ev.clientY - y0), innerHeight - 31));
        if (!raf) raf = requestAnimationFrame(apply);
      };
      const up = () => { grip.removeEventListener('pointermove', move); grip.removeEventListener('pointerup', up); grip.removeEventListener('pointercancel', up); if (raf) { cancelAnimationFrame(raf); apply(); } f.classList.remove('busy', 'moving'); hostPrefs.x = nx; hostPrefs.y = ny; saveHost(); };
      grip.addEventListener('pointermove', move); grip.addEventListener('pointerup', up); grip.addEventListener('pointercancel', up);
    });
    grip.addEventListener('dblclick', () => toggleMin());
    f.addEventListener('pointerdown', (e) => {
      const g = e.target.closest('.dp-rz'); if (!g || e.button > 0) return; e.preventDefault(); g.setPointerCapture(e.pointerId);
      const k = g.dataset.rz, x0 = e.clientX, y0 = e.clientY, r = f.getBoundingClientRect(); f.classList.add('busy');
      const move = (ev) => {
        const dx = ev.clientX - x0, dy = ev.clientY - y0;
        if (k === 'e' || k === 'se') hostPrefs.w = Math.round(Math.max(380, r.width + dx));
        if (k === 's' || k === 'se') hostPrefs.h = Math.round(Math.max(160, r.height + dy));
        if (k === 'w') { const w = Math.max(380, r.width - dx); hostPrefs.w = Math.round(w); hostPrefs.x = Math.round(r.right - w); }
        placeFloat();
      };
      const up = () => { g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); f.classList.remove('busy'); saveHost(); };
      g.addEventListener('pointermove', move); g.addEventListener('pointerup', up);
    });
  }
  function removeFloat() { if (P.host) { clearInterval(P.host._fit); try { P.host.remove(); } catch { /* gone */ } } P.host = null; P.frame = null; }
  function toggleMin() { hostPrefs.min = !hostPrefs.min; saveHost(); placeFloat(); }
  W.addEventListener('resize', () => placeFloat());

  // ---------------------------------------------------------------- a window of its own
  function popOut() {
    const w = hostPrefs.pw || Math.round(hostPrefs.w || 1000), h = hostPrefs.ph || Math.round(hostPrefs.h || 700);
    const win = W.open('', 'dibupoly-scoreboard', `popup=yes,width=${w},height=${h}`);
    if (!win) { W.alert('DibuPoly: the browser blocked the window. Allow pop-ups for polymarket.com and try again.'); return; }
    removeFloat();
    P.where = 'pop'; hostPrefs.pop = true; saveHost();
    mountIn(win.document, win);
    try { win.focus(); } catch { /* fine */ }
    win.addEventListener('resize', () => { hostPrefs.pw = win.outerWidth; hostPrefs.ph = win.outerHeight; saveHost(); });
    win.addEventListener('keydown', (e) => { if (e.ctrlKey && e.shiftKey && e.code === 'KeyG') { e.preventDefault(); askSeries(); } });
  }
  function dock() {
    const win = P.where === 'pop' ? P.win : null;
    P.where = null; P.sub = null; hostPrefs.pop = false; saveHost();
    try { if (win && !win.closed) win.close(); } catch { /* gone */ }
    if (!P.hidden) buildFloat(); else startClock(W);
  }

  // ---------------------------------------------------------------- show, hide
  // Shown on a match; out of the way elsewhere. Hidden by hand, it stays hidden until it is
  // brought back (Ctrl+Shift+R or the Tampermonkey menu).
  function showForMatch() {
    if (P.hidden || P.where === 'pop') return;
    if (!P.host) buildFloat(); else P.host.style.display = '';
  }
  function setHidden(h) {
    P.hidden = !!h; try { if (P.hidden) W.sessionStorage.setItem('dp_hidden', '1'); else W.sessionStorage.removeItem('dp_hidden'); } catch { /* blocked */ }
    if (P.hidden) { if (P.where === 'pop') dock(); removeFloat(); P.where = null; P.sub = null; startClock(W); }
    else showForMatch();
  }
  // The popped-out window closed by hand: the panel comes back into the page, and the clock
  // (which ran on that window) back to the page's.
  setInterval(() => {
    if (P.where === 'pop' && (!P.win || P.win.closed)) dock();
    else if (clockWin && clockWin !== W && clockWin.closed) startClock(W);
  }, 1000);
  // Off a match page the floating panel goes away; a popped-out window stays (it says so).
  // Polymarket's page is a React app: when it redraws the whole document (a hydration that
  // went wrong, a full re-render) whatever was added to it goes too. The panel and its style
  // are put back.
  setInterval(() => {
    if (P.host && !P.host.isConnected) { console.warn(TAG, 'the page removed the panel: put back'); clearInterval(P.host._fit); P.host = null; P.frame = null; P.sub = null; P.where = null; if (M.slug && !P.hidden) buildFloat(); }
    if (P.host && !document.getElementById('dp-float-css')) { const st = document.createElement('style'); st.id = 'dp-float-css'; st.textContent = FLOAT_CSS; (document.head || document.documentElement).appendChild(st); }
    if (P.host) P.host.style.display = M.slug ? '' : 'none';
    else if (M.slug && !P.hidden && P.where !== 'pop' && document.body) buildFloat();
  }, 500);

  try {
    GM_registerMenuCommand('Show / hide the scoreboard (Ctrl+Shift+R)', () => setHidden(!P.hidden));
    GM_registerMenuCommand('Set GRID series id for this event… (Ctrl+Shift+G)', askSeries);
    GM_registerMenuCommand('Remove my GRID series id for this event', () => setManualSeries(''));
    GM_registerMenuCommand('Reset the panel\'s place and size', () => { ['x', 'y', 'w', 'h', 'min', 'pw', 'ph'].forEach((k) => delete hostPrefs[k]); saveHost(); placeFloat(); });
  } catch { /* no menu */ }
  W.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyR') { e.preventDefault(); setHidden(!P.hidden); }
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyG') { e.preventDefault(); askSeries(); }
  }, true);

  function onReady() {
    startClock(W);
    try { for (const k of ['pushState', 'replaceState']) { const orig = W.history[k]; W.history[k] = function () { const r = orig.apply(this, arguments); setTimeout(checkPage, 0); return r; }; } W.addEventListener('popstate', () => setTimeout(checkPage, 0)); } catch { /* fine */ }
    checkPage();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady); else onReady();
  W.__dibuPoly = { version: VERSION, state: S, setSeries: setManualSeries, export: () => engine.exportData(),
    // What it is doing, for a bug report: paste the result of __dibuPoly.debug() in the console.
    debug: () => ({ version: VERSION, url: location.href, slug: M.slug, lookup: M.lookup, notMatch: [...notMatch], seriesId: S.seriesId, where: P.where, hidden: P.hidden, panel: !!(P.host && P.host.isConnected), grid: M.grid ? Object.keys(M.grid) : null, frames: Object.keys(M.frames), gridLastMsg: S.gridLastMsg, liveT: S.liveT }) };
  console.log(TAG, `v${VERSION} ready (Ctrl+Shift+R shows or hides the scoreboard · Ctrl+Shift+G sets a GRID series id)`);
})();
