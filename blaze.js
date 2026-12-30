/* KitFire site assistant — Blaze v2 (S160, 2026-07-12)
   Marcus v2 pattern: live AI free-text via Supabase edge function kitfire-chat,
   graceful static fallback if the endpoint is down. Disclosed AI by design.
   Include before </body>: <script src="/sales_agent/widget.js" defer></script>
   v1 (S113) talked to /api/chat on Vercel — dead since the GitHub Pages move. */
(function () {
  if (document.getElementById('kfw')) return;
  if (!['https://kitfire.ai', 'https://www.kitfire.ai'].includes(window.location.origin)) {
    var live = document.createElement('a');
    live.href = 'https://kitfire.ai/#blaze-chat';
    live.textContent = 'Chat live with Blaze ↗';
    live.style.cssText = 'position:fixed;bottom:22px;right:22px;z-index:9999;background:#ff8a1e;color:#171719;padding:14px 20px;border-radius:30px;font:700 14px system-ui;box-shadow:0 4px 20px #0003';
    document.body.appendChild(live);
    return;
  }
  // Approved offer and support answers (S727-DRL-02). These stay fixed here so the AI
  // service can never improvise a price or a support promise.
  var OFFER = 'KitFire AI OS, installed for your business: Essential, up to 3 users, $2,500 setup + $300/month. Professional, up to 10 users, $5,000 + $750/month. Business, multiple departments, $10,000 + $1,500/month, with user count and workflows set in your quote. Enterprise, from $25,000 + from $3,000/month, tailored quote. Setup is a one-time charge, and you pay for your own AI subscriptions and usage. Every package includes a private Slack group for your company, checked by KitFire AI every 15 minutes. AI Office, websites, marketing, phone answering, and significant custom work are quoted separately. Only want our automations and a private Slack group? That plan is $299/month, and installation is a separate one-time $2,500. Get your quote at https://kitfire.ai/#start.';
  var SUPPORT = 'Every plan, including the $299/month plan, comes with a private Slack group for your company, and we help you set it up. KitFire AI checks it every 15 minutes and brings in a person when needed. That is how often we check, not a promised response or fix time. Your written quote spells out what support covers. Ask for one at https://kitfire.ai/#start.';
  var HELP = /\b(?:slack|sla|response times?|turnaround|24\/7|15[- ]minutes?|(?:offer|get|provide|have|ongoing|technical|tech|your|does|kind of|include) support|support (?:hours|group|work|plan|included|like))\b|^\W*support\W*$/i;
  var COMMERCIAL = /(?:[$€£]|\b(?:how much|package|packages|enterprise|quote|cost|price|pricing|fee|fees|payment|pay|paid|plan|plans|tier|tiers|ai office|budget|afford|buildout|setup|install|installed|installation|included|includes|include|subscription|monthly|per month)\b|what do i actually get)/i;
  var API = "https://obwjlqrzshdglrccsbtl.supabase.co/functions/v1/kitfire-chat";
  var OPEN = "I'm Blaze — KitFire's AI, not a canned chat script. Fair warning: you're testing the product right now. We build assistants like me for our clients. What's eating your week?";
  var FALLBACK = "Connection hiccup on my end — but the five-minute form right on this page reaches a human within 24 hours. Or email ceo@kitfire.ai.";
  var STARTERS = ["What does it cost?", "What do I actually get?", "Show me real work"];

  var CSS = "#kfw{position:fixed;bottom:22px;right:22px;z-index:9999;font-family:'Inter',-apple-system,'Segoe UI',sans-serif}" +
    "#kfw .bub{width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#ff8a1e,#ff3d2e);border:none;cursor:pointer;box-shadow:0 6px 24px rgba(255,110,30,.45);font-size:26px;transition:transform .2s}" +
    "#kfw .bub:hover{transform:scale(1.08)}" +
    "#kfw .box{display:none;flex-direction:column;width:350px;max-width:92vw;height:480px;max-height:76vh;background:#111116;border:1px solid rgba(255,255,255,.12);border-radius:16px;overflow:hidden;box-shadow:0 12px 48px rgba(0,0,0,.55)}" +
    "#kfw.open .box{display:flex}#kfw.open .bub{display:none}" +
    "#kfw .hd{padding:12px 14px;background:#1b1b24;font-size:.85rem;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,.08)}" +
    "#kfw .hd b{color:#ff8a1e}#kfw .hd button{background:none;border:none;color:#a7a3ad;cursor:pointer;font-size:16px}" +
    "#kfw .log{flex:1;overflow-y:auto;padding:12px;font-size:.9rem;line-height:1.5;color:#f4f1ee}" +
    "#kfw .m{margin:0 0 10px;padding:9px 12px;border-radius:12px;max-width:88%;white-space:pre-wrap}" +
    "#kfw .ai{background:#1e1e26;color:#f4f1ee}#kfw .me{background:#2a1608;color:#ffd9b8;margin-left:auto}" +
    "#kfw .typing{color:#a7a3ad;font-style:italic}" +
    "#kfw .chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 12px 10px}" +
    "#kfw .chip{border:1px solid rgba(255,138,30,.45);border-radius:999px;background:transparent;color:#ffb27a;font:inherit;font-size:.82rem;padding:7px 14px;cursor:pointer;transition:background .2s}" +
    "#kfw .chip:hover{background:rgba(255,138,30,.14)}" +
    "#kfw form{display:flex;border-top:1px solid rgba(255,255,255,.1)}" +
    "#kfw input{flex:1;min-width:0;width:auto;background:#15151c;border:none;color:#f4f1ee;padding:12px;font-size:.9rem;outline:none;font-family:inherit}" +
    "#kfw form button{background:linear-gradient(135deg,#ff8a1e,#ff3d2e);border:none;color:#fff;font-weight:700;padding:0 16px;cursor:pointer;font-family:inherit}";

  var style = document.createElement("style"); style.textContent = CSS; document.head.appendChild(style);
  var el = document.createElement("div"); el.id = "kfw";
  el.innerHTML = '<button class="bub" aria-label="Chat with Blaze, KitFire\'s AI assistant">🔥</button>' +
    '<div class="box" role="dialog" aria-label="Blaze, KitFire\'s AI assistant">' +
    '<div class="hd"><span><b>Blaze</b> · KitFire\'s AI (yes, really)</span><button aria-label="Close chat">✕</button></div>' +
    '<p style="margin:0;padding:9px 14px;background:#241a12;color:#ffd9b8;font-size:12px;line-height:1.4">Installed packages from $2,500 setup + $300/month. Automation access plus a Slack group: $299/month, installation $2,500.</p><div class="log" role="log" aria-live="polite" aria-relevant="additions text"></div><div class="chips"></div>' +
    '<form><input placeholder="Type it straight — I can take it" maxlength="600" aria-label="Your message"/><button aria-label="Send">→</button></form></div>';
  document.body.appendChild(el);

  var log = el.querySelector(".log"), form = el.querySelector("form"),
      inp = el.querySelector("input"), chips = el.querySelector(".chips");
  var hist = [];

  function add(t, cls) {
    var d = document.createElement("div"); d.className = "m " + cls; d.textContent = t;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }

  function renderChips() {
    chips.innerHTML = "";
    STARTERS.forEach(function (q) {
      var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = q;
      b.onclick = function () { send(q); };
      chips.appendChild(b);
    });
  }

  function send(v) {
    if (inp.disabled) return;
    chips.innerHTML = "";
    add(v, "me"); hist.push({ role: "user", content: v });
    inp.value = "";
    if (HELP.test(v) && !COMMERCIAL.test(v)) { add(SUPPORT, 'ai'); hist.push({role:'assistant',content:SUPPORT}); return; }
    if (COMMERCIAL.test(v)) { add('Approved pricing FAQ — ' + OFFER, 'ai'); hist.push({role:'assistant',content:OFFER}); return; }
    inp.disabled = true;
    var t = add("Blaze is typing…", "ai typing");
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 20000) : null;
    fetch(API, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: hist.slice(-12) }),
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        if (timer) clearTimeout(timer);
        t.remove();
        if (!d.reply) throw new Error("empty");
        d.reply = d.reply.replace(/510([\s.\-]*)2601/g, '510$12801'); // the AI service still knows a wrong number
        if (COMMERCIAL.test(d.reply)) d.reply = 'Approved pricing FAQ — ' + OFFER;
        else if (/\b(?:slack|sla|response times?|24\/7|15[- ]minutes?)\b/i.test(d.reply)) d.reply = SUPPORT;
        hist.push({ role: "assistant", content: d.reply });
        add(d.reply, "ai");
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        t.remove();
        add(FALLBACK, "ai");
      })
      .then(function () { inp.disabled = false; inp.focus(); });
  }

  el.querySelector(".bub").onclick = function () {
    el.classList.add("open");
    if (!hist.length) { add(OPEN, "ai"); hist.push({ role: "assistant", content: OPEN }); renderChips(); }
    inp.focus();
  };
  el.querySelector(".hd button").onclick = function () { el.classList.remove("open"); el.querySelector(".bub").focus(); };
  el.addEventListener('keydown', function(e) { if(e.key === 'Escape') el.querySelector('.hd button').click(); });
  if (window.location.hash === '#blaze-chat') el.querySelector('.bub').click();
  form.onsubmit = function (e) {
    e.preventDefault(); var v = inp.value.trim(); if (!v) return;
    send(v);
  };
})();
