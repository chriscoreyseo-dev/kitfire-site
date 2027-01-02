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
    live.textContent = 'Chat live with Blaze';
    live.style.cssText = 'position:fixed;bottom:22px;right:22px;z-index:9999;background:#0b1838;color:#fff;text-decoration:none;padding:16px 20px;border-radius:15px;font:600 16px system-ui;box-shadow:0 4px 20px #0003';
    document.body.appendChild(live);
    return;
  }
  // Approved offer and support answers (S727-DRL-02). These stay fixed here so the AI
  // service can never improvise a price or a support promise.
  var OFFER = 'KitFire AI OS, installed for your business: Essential, up to 3 users, $2,500 setup + $299/month. Professional, up to 10 users, $5,000 + $750/month. Business, multiple departments, $10,000 + $1,500/month, with user count and workflows set in your quote. Enterprise, from $25,000 + from $3,000/month, tailored quote. Setup is a one-time charge, and you pay for your own AI subscriptions and usage. Every package includes a private Slack group for your company, checked by KitFire AI every 15 minutes. AI Office, websites, marketing, phone answering, and significant custom work are quoted separately. The monthly price covers ongoing support and access to the KitFire AI operating system, with custom agents and built-in skills. Get your quote at https://kitfire.ai/#start.';
  var SUPPORT = 'Every package comes with a private Slack group for your company, and we help you set it up. KitFire AI checks it every 15 minutes and brings in a person when needed. That is how often we check, not a promised response or fix time. Your written quote spells out what support covers. Ask for one at https://kitfire.ai/#start.';
  var HELP = /\b(?:slack|sla|response times?|turnaround|24\/7|15[- ]minutes?|(?:offer|get|provide|have|ongoing|technical|tech|your|does|kind of|include) support|support (?:hours|group|work|plan|included|like))\b|^\W*support\W*$/i;
  var COMMERCIAL = /(?:[$€£]|\b(?:how much|package|packages|enterprise|quote|cost|price|pricing|fee|fees|payment|pay|paid|plan|plans|tier|tiers|ai office|budget|afford|buildout|setup|install|installed|installation|included|includes|include|subscription|monthly|per month)\b|what do i actually get)/i;
  var API = "https://obwjlqrzshdglrccsbtl.supabase.co/functions/v1/kitfire-chat";
  var OPEN = "I'm Blaze — KitFire's AI, not a canned chat script. Fair warning: you're testing the product right now. We build assistants like me for our clients. What's eating your week?";
  var FALLBACK = "Connection hiccup on my end — but the five-minute form right on this page reaches a human within 24 hours. Or email ceo@kitfire.ai.";
  var STARTERS = ["What does it cost?", "What do I actually get?", "Show me real work"];

  var CSS = "#kfw{position:fixed;bottom:22px;right:22px;z-index:9999;font-family:'Red Hat Text',system-ui,sans-serif;color:#0b1838}" +
    "#kfw .bub{min-height:56px;padding:0 20px;border-radius:15px;background:#0b1838;color:#fff;border:0;cursor:pointer;font:600 1rem/1 'Red Hat Text',system-ui,sans-serif;display:flex;align-items:center;gap:10px;box-shadow:0 18px 40px -14px rgba(11,24,56,.55);transition:background .18s}" +
    "#kfw .bub img{width:24px;height:24px;border-radius:0}#kfw .bub:hover{background:#142450}" +
    "@media(max-width:620px){#kfw{right:18px;bottom:18px}#kfw .bub{width:56px;padding:0;justify-content:center}#kfw .bub span{display:none}}" +
    "#kfw .box{display:none;flex-direction:column;width:380px;max-width:calc(100vw - 36px);height:540px;max-height:78vh;background:#fff;border:1px solid #dde4ef;border-radius:15px;overflow:hidden;box-shadow:0 30px 80px -24px rgba(11,24,56,.45)}" +
    "#kfw.open .box{display:flex}#kfw.open .bub{display:none}" +
    "#kfw .hd{padding:14px 10px 14px 20px;font-size:1rem;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #dde4ef}" +
    "#kfw .hd b{font-weight:600}#kfw .hd button{width:44px;height:44px;border-radius:15px;background:none;border:0;color:#4a5873;cursor:pointer;font-size:16px}#kfw .hd button:hover{background:#f3f6fb}" +
    "#kfw .price{margin:0;padding:11px 20px;background:#fff0e9;color:#8d2500;font-size:.9375rem;line-height:1.4}" +
    "#kfw .log{flex:1;overflow-y:auto;padding:18px;font-size:1rem;line-height:1.5}" +
    "#kfw .m{margin:0 0 12px;padding:12px 16px;border-radius:15px;max-width:88%;width:fit-content;white-space:pre-wrap;overflow-wrap:anywhere}" +
    "#kfw .ai{background:#f3f6fb;color:#0b1838}#kfw .me{background:#1747e0;color:#fff;margin-left:auto}" +
    "#kfw .typing{color:#4a5873}" +
    "#kfw .chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 18px 14px}" +
    "#kfw .chip{min-height:42px;border:1.5px solid #dde4ef;border-radius:15px;background:#fff;color:#0b1838;font:500 .9375rem/1.2 'Red Hat Text',system-ui,sans-serif;padding:0 14px;cursor:pointer}" +
    "#kfw .chip:hover{border-color:#0b1838}" +
    "#kfw form{display:flex;gap:8px;padding:12px;border-top:1px solid #dde4ef}" +
    "#kfw input{flex:1;min-width:0;min-height:48px;background:#fff;border:1.5px solid #c3cddd;border-radius:15px;color:#0b1838;padding:0 16px;font:400 1rem 'Red Hat Text',system-ui,sans-serif;outline:0}#kfw input:focus{border-color:#1747e0;box-shadow:0 0 0 3px #b9caff}" +
    "#kfw form button{min-width:72px;border-radius:15px;background:#db3a00;border:0;color:#fff;font-weight:600;cursor:pointer;font-family:inherit;font-size:1rem}#kfw form button:hover{background:#bd3200}";

  var style = document.createElement("style"); style.textContent = CSS; document.head.appendChild(style);
  var el = document.createElement("div"); el.id = "kfw";
  el.innerHTML = '<button class="bub" aria-label="Chat with Blaze, KitFire\'s AI assistant"><img src="/assets/favicon.svg" alt=""><span>Ask Blaze</span></button>' +
    '<div class="box" role="dialog" aria-label="Blaze, KitFire\'s AI assistant">' +
    '<div class="hd"><span><b>Blaze</b>, KitFire\'s AI (yes, really)</span><button aria-label="Close chat">✕</button></div>' +
    '<p class="price">Installed packages from $2,500 setup + $299/month.</p><div class="log" role="log" aria-live="polite" aria-relevant="additions text"></div><div class="chips"></div>' +
    '<form><input placeholder="Type it straight — I can take it" maxlength="600" aria-label="Your message"/><button>Send</button></form></div>';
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
