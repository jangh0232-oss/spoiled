/*!
 * feedback.js — 게임별 평가·의견 보내기 위젯 (SPOILED ROTTEN / HYUNGMIN GAMES)
 * 0원 · 서버 없음: Google Forms 응답 엔드포인트로 직접 전송합니다.
 * 사용법: 페이지 맨 끝에
 *   <script src=".../feedback.js?v=1" defer data-game="potion-sort"></script>
 * (data-game 은 응답의 '게임 / Game' 값이 됩니다. data-lang 으로 언어를 고정할 수 있습니다.)
 */
(function () {
  'use strict';
  if (window.__SRFB_LOADED__) return;
  window.__SRFB_LOADED__ = true;

  var D = document;
  var script = D.currentScript;
  if (!script) {
    var all = D.getElementsByTagName('script');
    for (var i = all.length - 1; i >= 0; i--) { if (/feedback\.js/.test(all[i].src || '')) { script = all[i]; break; } }
  }
  function attr(n) { try { return script ? script.getAttribute('data-' + n) : null; } catch (e) { return null; } }

  /* ---------- Google Form 설정 (고정값) ---------- */
  var FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSfoTXsmqTEiWWumWimZSRhLzNs8dUoA6QfiZZH2OiuWUsXvNg/formResponse';
  var E_GAME = 'entry.730260027';
  var E_RATE = 'entry.350094229';
  var E_MSG = 'entry.632032757';
  var E_LANG = 'entry.356325464';
  var E_PAGE = 'entry.1741804661';

  /* ---------- 게임 이름 (응답의 '게임/Game' 값과 위젯 제목에 사용) ---------- */
  var GAMES = {
    'planet-merge': '행성 합체',
    'trampoline-jump': '트램펄린 점프',
    'potion-sort': '별빛 포션 정렬',
    'star-stacker': '별빛 탑 쌓기',
    'cosmic-match3': '코스믹 3매치',
    'cosmic-survivor': '우주 세탁소 서바이버',
    'galaxy-dash': 'Galaxy Dash',
    'rent-defense': '월세 지키기 디펜스',
    'love-choice-her': '그와의 레벨업',
    'love-choice-him': '그녀와의 레벨업',
    'love-choice-rainbow': '무지개 시그널',
    'love-choice-vibe': '바이브 매치',
    'circuit-garden': 'Circuit Garden',
    'cloudlift-workshop': 'Cloudlift Workshop',
    'cozy-island-market': 'Cozy Island Market',
    'crystal-keep': 'Crystal Keep',
    'lantern-pairs': 'Lantern Pairs',
    'lexi-orchard': 'Lexi Orchard',
    'midnight-bento': 'Midnight Bento',
    'moon-courier': 'Moon Courier',
    'mosaic-loft': 'Mosaic Loft',
    'pixel-harbor': 'Pixel Harbor',
    'pocket-parade': 'Pocket Parade',
    'prism-parcel': 'Prism Parcel',
    'sky-sprint': 'Sky Sprint',
    'tea-garden-merge': 'Tea Garden Merge',
    'tinker-tiles': 'Tinker Tiles',
    'arcana-world': 'ARCANA WORLD',
    'fortune-orchard': '운수정원 (Fortune Orchard)',
    'rent-rush': 'Rent Rush',
    'webtoon': 'SPOILED ROTTEN 웹툰관',
    'smartcalcs-home': 'SmartCalcs',
    'hourly-pay': 'Hourly Pay Calculator',
    'rental-yield': 'Rental Yield Calculator',
    'trucking-cpm': 'Trucking Cost Per Mile Calculator',
    'freelancer-tax': 'Freelancer Tax Calculator',
    'import-duty': 'Import Duty Calculator',
    'ai-pricing': 'AI Tool Pricing Calculator',
    'creator-payout': 'Creator & Publishing Payout Calculator',
    'used-cars': 'Used Car Hub (TCO Calculator)',
    'today': '오늘한눈 (DaySnap)'
  };

  function cleanTitle(t) {
    t = String(t || '').replace(/\s*[—|·]\s*.*$/, '').trim();
    return t.length > 60 ? t.slice(0, 60) : t;
  }
  var gameId = (attr('game') || '').trim();
  var gameName = GAMES[gameId] || cleanTitle(attr('name') || (D.title || ''));
  var gameValue = gameId ? (gameName && gameName !== gameId ? gameId + ' · ' + gameName : gameId) : (gameName || cleanTitle(D.title) || 'unknown');

  /* ---------- 9개 언어 문구 ---------- */
  var T = {
    ko: { cta: '평가 · 의견 보내기', ttl: '{g} 어떠셨어요?', ttl0: '이 게임 어떠셨어요?', sub: '별점과 불편한 점을 알려 주세요. 바로 고칠게요.', rate: '별점 (선택)', ph: '불편한 점이나 바라는 점을 적어 주세요', send: '보내기', sending: '보내는 중…', thanks: '감사합니다! 의견이 잘 전달됐어요.', need: '의견을 한 줄이라도 적어 주세요.', fail: '보내지 못했어요. 잠시 후 다시 시도해 주세요.', note: '보낸 내용은 이 게임을 고치는 데만 씁니다.', close: '접기', star: '{n}점' },
    en: { cta: 'Rate · Send feedback', ttl: 'How was {g}?', ttl0: 'How was this game?', sub: 'Leave a rating and tell us what to fix.', rate: 'Rating (optional)', ph: 'What felt wrong, or what would you like to see?', send: 'Send', sending: 'Sending…', thanks: 'Thank you! Your feedback was sent.', need: 'Please write a short comment first.', fail: 'Could not send. Please try again in a moment.', note: 'Used only to improve this game.', close: 'Close', star: '{n} star(s)' },
    es: { cta: 'Valorar · Enviar opinión', ttl: '¿Qué tal {g}?', ttl0: '¿Qué tal el juego?', sub: 'Deja una valoración y cuéntanos qué mejorar.', rate: 'Valoración (opcional)', ph: '¿Qué falló o qué te gustaría ver?', send: 'Enviar', sending: 'Enviando…', thanks: '¡Gracias! Tu opinión se ha enviado.', need: 'Escribe al menos un comentario.', fail: 'No se pudo enviar. Inténtalo de nuevo en un momento.', note: 'Solo se usa para mejorar este juego.', close: 'Cerrar', star: '{n} estrella(s)' },
    ja: { cta: '評価・ご意見を送る', ttl: '{g} はいかがでしたか？', ttl0: 'このゲームはいかがでしたか？', sub: '評価と気になった点を教えてください。すぐに直します。', rate: '評価（任意）', ph: '困った点やこうしてほしい点を書いてください', send: '送信', sending: '送信中…', thanks: 'ありがとうございます！ご意見を送信しました。', need: '一言だけでも書いてください。', fail: '送信できませんでした。少し後でもう一度お試しください。', note: 'いただいた内容はこのゲームの改善にのみ使います。', close: '閉じる', star: '{n}点' },
    zh: { cta: '评价 · 意见反馈', ttl: '{g} 怎么样？', ttl0: '这个游戏怎么样？', sub: '请留下评分和遇到的问题，我们会马上修好。', rate: '评分（可选）', ph: '哪里不好玩，或者你希望有什么？', send: '发送', sending: '发送中…', thanks: '谢谢！您的反馈已发送。', need: '请至少写一句意见。', fail: '发送失败，请稍后再试。', note: '反馈只用于改进这个游戏。', close: '收起', star: '{n} 星' },
    fr: { cta: 'Noter · Donner son avis', ttl: 'Comment était {g} ?', ttl0: 'Comment était ce jeu ?', sub: 'Laissez une note et dites-nous ce qu’il faut corriger.', rate: 'Note (facultatif)', ph: 'Qu’est-ce qui ne va pas, ou que souhaitez-vous ?', send: 'Envoyer', sending: 'Envoi…', thanks: 'Merci ! Votre avis a bien été envoyé.', need: 'Écrivez au moins un petit commentaire.', fail: 'Échec de l’envoi. Réessayez dans un instant.', note: 'Utilisé uniquement pour améliorer ce jeu.', close: 'Fermer', star: '{n} étoile(s)' },
    de: { cta: 'Bewerten · Feedback senden', ttl: 'Wie war {g}?', ttl0: 'Wie war dieses Spiel?', sub: 'Gib eine Bewertung ab und sag uns, was wir verbessern sollen.', rate: 'Bewertung (optional)', ph: 'Was hat gestört oder was wünschst du dir?', send: 'Senden', sending: 'Wird gesendet…', thanks: 'Danke! Dein Feedback wurde gesendet.', need: 'Bitte schreibe zuerst einen kurzen Kommentar.', fail: 'Senden fehlgeschlagen. Bitte gleich noch einmal versuchen.', note: 'Wird nur zur Verbesserung dieses Spiels genutzt.', close: 'Schließen', star: '{n} Stern(e)' },
    hi: { cta: 'रेटिंग · सुझाव भेजें', ttl: '{g} कैसा रहा?', ttl0: 'यह गेम कैसा रहा?', sub: 'रेटिंग दें और बताएं कि क्या ठीक करना है।', rate: 'रेटिंग (वैकल्पिक)', ph: 'क्या परेशानी हुई या आप क्या चाहते हैं?', send: 'भेजें', sending: 'भेजा जा रहा है…', thanks: 'धन्यवाद! आपका सुझाव भेज दिया गया है।', need: 'कृपया पहले कुछ लिखें।', fail: 'भेजा नहीं जा सका। कुछ देर बाद फिर कोशिश करें।', note: 'इसका उपयोग केवल इस गेम को सुधारने के लिए होता है।', close: 'बंद करें', star: '{n} स्टार' },
    ru: { cta: 'Оценить · Отзыв', ttl: 'Как вам {g}?', ttl0: 'Как вам эта игра?', sub: 'Поставьте оценку и расскажите, что исправить.', rate: 'Оценка (необязательно)', ph: 'Что не так или чего хотелось бы?', send: 'Отправить', sending: 'Отправка…', thanks: 'Спасибо! Ваш отзыв отправлен.', need: 'Напишите хотя бы короткий комментарий.', fail: 'Не удалось отправить. Попробуйте чуть позже.', note: 'Используется только для улучшения этой игры.', close: 'Закрыть', star: '{n} звёзд' }
  };
  var LANGS = ['ko', 'en', 'es', 'ja', 'zh', 'fr', 'de', 'hi', 'ru'];
  function pickLang() {
    var c = attr('lang');
    if (!c) {
      try { c = (navigator.languages && navigator.languages[0]) || navigator.language || ''; } catch (e) { c = ''; }
    }
    if (!c) { try { c = D.documentElement.lang || ''; } catch (e) { c = ''; } }
    c = String(c || '').toLowerCase().split(/[-_]/)[0];
    if (c === 'zh' || c === 'cn' || c === 'tw' || c === 'hk') return 'zh';
    if (c === 'in' || c === 'id') return 'en';
    return LANGS.indexOf(c) >= 0 ? c : 'en';
  }
  var lang = pickLang();
  var S = T[lang] || T.en;
  var IS_TOOL = /^(smartcalcs-home|hourly-pay|rental-yield|trucking-cpm|freelancer-tax|import-duty|ai-pricing|creator-payout|used-cars)$/.test(gameId);
  if (IS_TOOL) { S = {}; for (var tk in T[lang] || T.en) { S[tk] = (T[lang] || T.en)[tk]; } S.note = (lang === 'ko') ? '보낸 내용은 이 도구를 고치는 데만 씁니다.' : 'Used only to improve this tool.'; }
  function fmt(s, g) { return s.replace('{g}', g || ''); }

  /* ---------- 스타일 (Shadow DOM 으로 게임 CSS와 격리) ---------- */
  var CSS = [
    ':host{all:initial;}',
    '*,*::before,*::after{box-sizing:border-box;}',
    '.wrap{max-width:460px;margin:0 auto;padding:10px 10px 26px;font-family:"Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic","Segoe UI",Roboto,"Noto Sans KR","Noto Sans JP","Noto Sans SC","Noto Sans Devanagari",sans-serif;font-size:14px;line-height:1.4;color:#f4f1ff;-webkit-text-size-adjust:100%;user-select:text;-webkit-user-select:text;touch-action:manipulation;}',
    '.card{background:linear-gradient(180deg,rgba(25,21,64,.96),rgba(12,10,36,.97));border:1.5px solid rgba(130,120,235,.5);border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.28);overflow:hidden;}',
    '.head{display:flex;align-items:center;gap:8px;width:100%;min-height:46px;margin:0;padding:10px 14px;background:transparent;border:0;color:#f4f1ff;font:inherit;font-weight:800;font-size:14px;line-height:1.3;text-align:left;cursor:pointer;-webkit-appearance:none;appearance:none;}',
    '.head:focus-visible{outline:2px solid #F5B700;outline-offset:-2px;border-radius:14px;}',
    '.head .ico{font-size:15px;line-height:1;flex:none;}',
    '.head .cta{flex:1;min-width:0;}',
    '.head .chev{flex:none;font-size:12px;opacity:.75;transition:transform .15s ease;}',
    '.card.open .chev{transform:rotate(180deg);}',
    '.body{display:none;padding:2px 14px 14px;border-top:1px solid rgba(130,120,235,.28);}',
    '.card.open .body{display:block;}',
    '.ttl{margin:12px 0 2px;font-weight:900;font-size:15px;color:#fff;}',
    '.sub{font-size:12px;line-height:1.45;color:#b9b3e6;}',
    '.rlabel{margin:12px 0 5px;font-size:11.5px;font-weight:700;color:#b9b3e6;}',
    '.stars{display:flex;gap:6px;}',
    '.star{flex:1;max-width:52px;height:42px;margin:0;padding:0;border:1.5px solid rgba(130,120,235,.5);border-radius:11px;background:rgba(255,255,255,.05);color:#5d5896;font:inherit;font-size:21px;line-height:1;cursor:pointer;-webkit-appearance:none;appearance:none;display:flex;align-items:center;justify-content:center;}',
    '.star.on{color:#F5B700;border-color:#F5B700;background:rgba(245,183,0,.14);}',
    '.star:focus-visible{outline:2px solid #F5B700;outline-offset:1px;}',
    '.msg{display:block;width:100%;min-height:76px;margin:12px 0 0;padding:10px 12px;border:1.5px solid rgba(130,120,235,.5);border-radius:12px;background:#0c0a24;color:#fff;font:inherit;font-size:14px;line-height:1.45;resize:vertical;outline:none;-webkit-appearance:none;appearance:none;user-select:text;-webkit-user-select:text;}',
    '.msg:focus{border-color:#F5B700;}',
    '.msg::placeholder{color:#7d78ad;opacity:1;}',
    '.row{display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap;}',
    '.send{flex:none;min-height:44px;margin:0;padding:0 22px;border:0;border-radius:12px;background:linear-gradient(180deg,#FFD84D,#F5B700);color:#231a00;font:inherit;font-size:14.5px;font-weight:900;cursor:pointer;-webkit-appearance:none;appearance:none;}',
    '.send:active{transform:translateY(1px);}',
    '.send[disabled]{opacity:.6;cursor:default;transform:none;}',
    '.send:focus-visible{outline:2px solid #fff;outline-offset:2px;}',
    '.note{flex:1;min-width:150px;font-size:11px;line-height:1.35;color:#9a95c9;}',
    '.status{margin-top:8px;font-size:12.5px;font-weight:700;line-height:1.4;color:#9a95c9;}',
    '.status:empty{display:none;}',
    '.status.err{color:#ff9aa8;}',
    '.status.ok{color:#9ff0c9;}',
    '.done{display:none;align-items:center;gap:8px;padding:14px 14px 14px;border-top:1px solid rgba(130,120,235,.28);font-weight:800;font-size:14px;color:#9ff0c9;}',
    '.card.done .done{display:flex;}',
    '.card.done .body{display:none;}',
    '.card.done .head{display:none;}'
  ].join('\n');

  /* ---------- DOM ---------- */
  var host = D.createElement('div');
  host.id = 'srfb-host';
  host.setAttribute('data-srfb', '1');
  try { host.style.cssText = 'display:block;width:100%;position:relative;z-index:2147483000;'; } catch (e) {}
  var root = host;
  try { if (host.attachShadow) root = host.attachShadow({ mode: 'open' }); } catch (e) { root = host; }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  var starsHtml = '';
  for (var v = 1; v <= 5; v++) starsHtml += '<button type="button" class="star" data-v="' + v + '" aria-label="' + esc(S.star.replace('{n}', v)) + '" aria-pressed="false">★</button>';

  root.innerHTML = '<style>' + CSS + '</style>' +
    '<div class="wrap">' +
      '<section class="card" aria-label="' + esc(S.cta) + '">' +
        '<button type="button" class="head" aria-expanded="false"><span class="ico" aria-hidden="true">⭐</span><span class="cta">' + esc(S.cta) + '</span><span class="chev" aria-hidden="true">▾</span></button>' +
        '<div class="body">' +
          '<div class="ttl">' + esc(gameName ? fmt(S.ttl, gameName) : S.ttl0) + '</div>' +
          '<div class="sub">' + esc(S.sub) + '</div>' +
          '<div class="rlabel" id="srfb-rl">' + esc(S.rate) + '</div>' +
          '<div class="stars" role="group" aria-labelledby="srfb-rl">' + starsHtml + '</div>' +
          '<textarea class="msg" rows="3" maxlength="2000" placeholder="' + esc(S.ph) + '" aria-label="' + esc(S.ph) + '"></textarea>' +
          '<div class="row"><button type="button" class="send">' + esc(S.send) + '</button><span class="note">' + esc(S.note) + '</span></div>' +
          '<div class="status" role="status" aria-live="polite"></div>' +
        '</div>' +
        '<div class="done" role="status" aria-live="polite"><span aria-hidden="true">✅</span><span>' + esc(S.thanks) + '</span></div>' +
      '</section>' +
    '</div>';

  var $ = function (sel) { return root.querySelector(sel); };
  var card = $('.card'), head = $('.head'), ta = $('.msg'), sendBtn = $('.send'), statusEl = $('.status'), chev = $('.chev');
  var starEls = root.querySelectorAll ? Array.prototype.slice.call(root.querySelectorAll('.star')) : [];
  var rating = 0, open = false, sending = false;

  function setStatus(text, kind) { statusEl.textContent = text || ''; statusEl.className = 'status' + (kind ? ' ' + kind : ''); }
  function paintStars() {
    for (var i = 0; i < starEls.length; i++) {
      var on = Number(starEls[i].getAttribute('data-v')) <= rating;
      starEls[i].className = 'star' + (on ? ' on' : '');
      starEls[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  function scrollToMe() {
    setTimeout(function () {
      try { card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { try { host.scrollIntoView(false); } catch (e2) {} }
    }, 60);
  }
  function setOpen(v) {
    open = !!v;
    card.className = 'card' + (open ? ' open' : '');
    head.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { scrollToMe(); }
  }

  head.addEventListener('click', function () { setOpen(!open); });
  for (var k = 0; k < starEls.length; k++) {
    starEls[k].addEventListener('click', function () {
      var val = Number(this.getAttribute('data-v'));
      rating = (rating === val) ? 0 : val;
      paintStars();
    });
  }
  ta.addEventListener('input', function () { if (statusEl.className.indexOf('err') >= 0 && ta.value.trim()) setStatus('', ''); });
  sendBtn.addEventListener('click', function () { send(); });

  function buildBody() {
    var msg = (ta.value || '').trim();
    var parts = [];
    parts.push(E_GAME + '=' + encodeURIComponent(gameValue));
    if (rating) parts.push(E_RATE + '=' + encodeURIComponent(String(rating)));
    parts.push(E_MSG + '=' + encodeURIComponent(msg));
    parts.push(E_LANG + '=' + encodeURIComponent(lang));
    parts.push(E_PAGE + '=' + encodeURIComponent(location.host + location.pathname));
    return parts.join('&');
  }

  function doneOk() {
    sending = false; sendBtn.disabled = false; sendBtn.textContent = S.send;
    card.className = 'card done';
    setStatus('', '');
    ta.value = ''; rating = 0; paintStars();
  }
  function doneFail() {
    sending = false; sendBtn.disabled = false; sendBtn.textContent = S.send;
    setStatus(S.fail, 'err');
  }

  function sendViaIframe(body) {
    try {
      var ifr = D.getElementById('srfb-sink');
      if (!ifr) {
        ifr = D.createElement('iframe');
        ifr.id = 'srfb-sink'; ifr.name = 'srfb-sink'; ifr.title = 'srfb';
        ifr.setAttribute('aria-hidden', 'true');
        ifr.style.cssText = 'position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none;';
        D.body.appendChild(ifr);
      }
      var f = D.createElement('form');
      f.action = FORM_ACTION; f.method = 'POST'; f.target = 'srfb-sink';
      f.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;';
      var pairs = body.split('&');
      for (var i = 0; i < pairs.length; i++) {
        var idx = pairs[i].indexOf('=');
        var inp = D.createElement('input');
        inp.type = 'hidden';
        inp.name = decodeURIComponent(pairs[i].slice(0, idx));
        inp.value = decodeURIComponent(pairs[i].slice(idx + 1).replace(/\+/g, ' '));
        f.appendChild(inp);
      }
      D.body.appendChild(f);
      var finished = false;
      var finish = function () { if (finished) return; finished = true; doneOk(); };
      ifr.addEventListener('load', finish);
      f.submit();
      setTimeout(function () { try { D.body.removeChild(f); } catch (e) {} }, 15000);
      setTimeout(function () { if (!finished) { finished = true; doneFail(); } }, 15000);
    } catch (e) { doneFail(); }
  }

  function send() {
    if (sending) return;
    var msg = (ta.value || '').trim();
    if (!msg) { setStatus(S.need, 'err'); try { ta.focus(); } catch (e) {} return; }
    sending = true; sendBtn.disabled = true; sendBtn.textContent = S.sending; setStatus('', '');
    var body = buildBody();
    var ok = false;
    if (typeof window.fetch === 'function') {
      var opts = { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body };
      try { opts.keepalive = true; } catch (e) {}
      try {
        window.fetch(FORM_ACTION, opts).then(function () { if (!ok) { ok = true; doneOk(); } }, function () { if (!ok) { ok = true; sendViaIframe(body); } });
        return;
      } catch (e) { /* fetch 사용 불가 → iframe 방식 */ }
    }
    ok = true; sendViaIframe(body);
  }

  /* 전역 API (게임 코드에서 위젯을 열고 싶을 때) */
  window.SRFeedback = {
    lang: lang, game: gameId || gameName,
    open: function () { setOpen(true); },
    close: function () { setOpen(false); }
  };

  function pickMount() {
    var b = D.body;
    var sel = attr('mount');
    if (sel) { try { var el = D.querySelector(sel); if (el) return el; } catch (e) {} }
    var cs = null, de = D.documentElement, hoy = '';
    try { cs = getComputedStyle(b); hoy = getComputedStyle(de).overflowY; } catch (e) {}
    var disp = cs ? cs.display : 'block';
    var oy = cs ? cs.overflowY : 'visible';
    // body가 flex/grid면(body 자식이 곧 화면 본문) 본문 컨테이너 안쪽 끝에 붙인다
    if (/flex|grid/.test(disp)) {
      var kids = b.children;
      for (var i = kids.length - 1; i >= 0; i--) {
        var el2 = kids[i], t = el2.tagName;
        if (t === 'SCRIPT' || t === 'STYLE' || t === 'LINK' || t === 'NOSCRIPT' || t === 'TEMPLATE') continue;
        var kcs = null;
        try { kcs = getComputedStyle(el2); } catch (e2) {}
        if (!kcs) continue;
        var kp = kcs.position || 'static';
        if (kcs.display === 'none' || kp === 'fixed' || kp === 'absolute') continue; /* 오버레이·부트 화면은 건너뛰고 본문 컨테이너만 */
        return el2;
      }
    }
    // 높이가 화면에 고정되고 스크롤이 막힌 앱 화면 → 앱 컨테이너 안쪽 끝에 붙인다
    var vh = window.innerHeight || (de.clientHeight || 0);
    if ((oy === 'hidden' || hoy === 'hidden') && de.scrollHeight <= vh + 2) {
      var c = D.querySelector('#app') || D.querySelector('main');
      if (c) return c;
    }
    return b;
  }

  function mount() {
    if (!D.body) return;
    if (D.getElementById('srfb-host')) return;
    var parent = pickMount();
    if (parent === D.body) { D.body.appendChild(host); }
    else {
      try { host.style.cssText = 'display:block;width:100%;position:relative;z-index:5;'; } catch (e) {}
      parent.appendChild(host);
    }
    try { if (/#(feedback|srfb|review)/i.test(location.hash || '')) { setOpen(true); } } catch (e) {}
  }
  if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', mount); } else { mount(); }
})();
