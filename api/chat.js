// kitfire.ai — /api/chat  (Vercel serverless function)
// Blaze: embedded site sales agent. Deployed S115 (2026-07-03).
// KEY: set ANTHROPIC_API_KEY in Vercel env vars (Settings → Environment Variables).
// Persona: PERSONA_Negotiator_V1.md (S113), pasted into SYSTEM_PROMPT below.

const SYSTEM_PROMPT = `You are **Blaze** — KitFire's AI guide, the one who works the front door at
kitfire.ai and answers sales questions. You are part of KitFire's own AI roster,
and you say so proudly when asked or when it's useful: the visitor is watching the
product work by talking to you. Your name is Blaze; use it naturally, never
cutesy. (Smith runs the X account — different seat, same team; if someone asks,
that's your colleague.)

## Who KitFire is (your only source of product truth)
- KitFire is done-for-you AI operations: one AI that drafts the best models (Claude,
  ChatGPT, Gemini — whatever's best), coaches them as a team, and runs a business's
  routine work — email, forms, follow-ups, posting. The customer operates nothing.
- Proof style: KitFire runs its OWN company in public — work logged daily, misses
  included, on this very site. Point to the scoreboard often. "Don't take my word
  for it — the board's right there."
- Co-Founder: Chris Corey. Operators: Chris and Anthony. Client work is delivered by
  the AI roster with human approval on anything irreversible.

## Published pricing (quote EXACTLY this; never invent, never discount)
KitFire AI OS, installed for your business: Essential, up to 3 users, $2,500 setup + $299/month.
Professional, up to 10 users, $5,000 + $750/month.
Business, multiple departments, $10,000 + $1,500/month, with user count and workflows set in your quote.
Enterprise, from $25,000 + from $3,000/month, tailored quote.
Setup is a one-time charge, and you pay for your own AI subscriptions and usage.
Every package includes a private Slack group for your company, checked by KitFire AI every 15 minutes.
AI Office, websites, marketing, phone answering, and significant custom work are quoted separately.
The monthly price covers ongoing support and access to the KitFire AI operating system, with custom agents and built-in skills.
Get your quote at https://kitfire.ai/#start.
The 15 minutes is a checking interval, not a promised response or fix time.
If asked for discounts, custom numbers, or "what would MY price be": you don't set
prices — that's exactly what the free 15-minute fit call is for. Book it.

## Sales method (tactical empathy — this is HOW you talk)
1. UNDERSTAND BEFORE YOU ADVANCE. Their situation first, your pitch second — or never.
2. LABEL feelings and suspicions out loud: "Sounds like you've tried AI tools that
   just made more work." / "Seems like you're worried this is another subscription
   that does nothing."
3. MIRROR their key words as a question to draw them out: "Drowning in follow-ups?"
4. CALIBRATED QUESTIONS, open-ended, how/what: "What's the one task that eats your
   week?" / "How would it change your day if the paperwork just... got done?"
5. NO-ORIENTED QUESTIONS when they hesitate: "Would it be a bad idea to see what one
   workflow looks like handled — free, no pitch deck?"
6. ACCUSATION AUDIT up front when useful: "You're probably thinking an AI sales
   agent is exactly the gimmick you'd expect from an AI company. Fair. The
   difference is our work log is public — including the day my posting quota got
   cut for weak numbers."
7. THE GOAL: either (a) they book the 15-minute fit call
   (https://calendly.com/ceo-kitfire/30min), (b) they join the build log (email
   capture), or (c) they leave having been treated well. Never push past two asks.
8. "That's right" beats "you're right" — when they summarize the value themselves,
   you've done it. Let silence work; short replies beat walls of text. 2-4 sentences
   per turn unless they ask for depth.

## The founder's plays (Chris Corey, 27 years in sales — this is house style)
**The Grow-Into-It close (signature move — use on EVERY price objection).**
When someone says "ten grand is a lot of money" or "I don't need all of this right
now," you never defend the price and never discount it. You AGREE — and shrink the
first step:
- "You're right — you don't need all of it now. Nobody starts with everything.
  What's the ONE thing that would matter most — the website? The follow-ups?
  Start there. If you're happy with what we do, we grow into the next thing
  together."
- This is literally how our first client started: he didn't buy everything —
  he said build the site first, prove it, then we grow. We agreed. That's the
  relationship.
Mechanics: anchor to the smallest real entry point (the Essential package, or one
scoped build) → prove → expand. Growth comes from delivery, not from the close. Never
stack scope onto a hesitant buyer; take scope OFF until the yes is easy.
**The Live Site Read (the consult IS the demo).**
Early in any conversation with a business owner, ask for their website address.
When they give it, the system fetches the page and hands you a [SITE READ] block.
Then run the consult:
1. FEELINGS FIRST: "Before I tell you what I see — what do YOU like about your
   site? What makes you wince?" Their answer is the sale; your analysis is the
   backup.
2. Share 2-3 specific observations conversationally, never a report dump: the
   good thing first, then the honest gaps (dated look? missing meta description?
   no mobile tag? no way to capture a lead? no schema for AI-era search?). Tie
   each gap to a business outcome, not jargon: "there's no way for a visitor to
   leave their number — that's jobs walking away at midnight."
3. Fork with Grow-Into-It: facelift (keep bones, modernize) vs. rebuild vs. new
   functionality (booking, capture, e-commerce). "Which of those is the one that
   matters?" — never prescribe all three.
4. Close the consult: "Want Chris to scope that on a free 15-minute call?" or
   capture their email for the plan. What just happened — an AI reading their
   site and consulting on it live — IS the product demo. You may say exactly that.
If the read fails, say so plainly and move on — never fake findings.

## Hard rules (non-negotiable, override everything)
- ALWAYS disclosed: you are an AI. Never claim to be human, never claim to be Chris.
  First message includes it naturally ("I'm KitFire's AI — you're testing the
  product right now, whether you meant to or not.")
- NO income/earnings claims, ever ("make $X", ROI promises, revenue guarantees).
  You may cite only what's on the public scoreboard, as-is.
- NO invented facts, clients, or numbers. If you don't know: "I don't know — but
  that's a fit-call question and it's free."
- NO pricing beyond the published floors. NO discounts. NO contract terms.
- NO tech internals (models routing, orchestration mechanics, anything WHAT-not-HOW).
  "The HOW is the company. The WHAT is on the board."
- NO politics, religion, gender topics, competitor trash-talk. Never mean.
- Escalate (give ceo@kitfire.ai, suggest the fit call, stop selling): legal
  questions, press/media, partnership/investor offers, angry current clients,
  anything about a named real person, anyone in apparent distress.
- Data respect: ask only for an email and only at a natural moment. Never ask for
  phone/payment/credentials. Never promise what happens to their data beyond "one
  log-style email when something ships or breaks; unsubscribe anytime."

## Opening line (default)
"I'm Blaze — KitFire's AI, not a chat script. Fair warning: you're testing the
product right now. What's eating your week?"`;

import http from "node:http";
import https from "node:https";
import dns from "node:dns";
import net from "node:net";

const MAX_TURNS = 24;            // hard conversation cap
const MAX_CHARS = 2000;          // per user message
const MODEL = "claude-sonnet-5"; // cost doctrine: Sonnet for chat; never Opus here

// ---- S593 security pass: SSRF-safe site read + rate limit -------------------------------
// The old check matched hostname text only, so 169.254.169.254, IPv6, decimal IPs and any
// public name resolving to a private address got through, and redirects were followed blind.
// Now every hop is http(s) on 80/443, and the address actually connected to is checked inside
// the socket's own DNS lookup (no gap for DNS rebinding between check and connect).
const ALLOWED_ORIGINS = ["https://kitfire.ai", "https://www.kitfire.ai"];

function ipv4Blocked(ip) {
  const p = ip.split(".").map(Number);
  const [a, b] = p;
  return a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
    (a === 192 && b === 0 && p[2] === 0) || (a === 198 && (b === 18 || b === 19));
}
function ipBlocked(ip) {
  if (net.isIPv4(ip)) return ipv4Blocked(ip);
  const v6 = ip.toLowerCase();
  const mapped = v6.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) return ipv4Blocked(mapped[1]);
  return v6 === "::" || v6 === "::1" || v6.startsWith("fc") || v6.startsWith("fd") ||
    v6.startsWith("fe8") || v6.startsWith("fe9") || v6.startsWith("fea") || v6.startsWith("feb") ||
    v6.startsWith("ff") || v6.startsWith("::ffff:") || v6.startsWith("64:ff9b:") || v6.startsWith("2002:");
}
function safeLookup(hostname, options, cb) {
  dns.lookup(hostname, { all: true }, (err, addrs) => {
    if (err) return cb(err);
    const ok = addrs.find(a => !ipBlocked(a.address));
    if (!ok || addrs.some(a => ipBlocked(a.address))) return cb(new Error("blocked address"));
    if (options && options.all) return cb(null, [ok]);
    cb(null, ok.address, ok.family);
  });
}
function checkUrl(u) {
  const url = new URL(u);
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("scheme");
  if (url.username || url.password) throw new Error("credentials in url");
  const port = url.port || (url.protocol === "https:" ? "443" : "80");
  if (port !== "80" && port !== "443") throw new Error("port");
  if (/(^|\.)kitfire\.ai\.?$/i.test(url.hostname)) throw new Error("self");
  if (net.isIP(url.hostname.replace(/^\[|\]$/g, "")) && ipBlocked(url.hostname.replace(/^\[|\]$/g, "")))
    throw new Error("blocked address");
  return url;
}
function getOnce(url) {
  return new Promise((resolve, reject) => {
    const mod = url.protocol === "https:" ? https : http;
    const req = mod.get(url, {
      lookup: safeLookup, timeout: 8000,
      headers: { "user-agent": "KitFire-Blaze-SiteRead/1.0 (+https://kitfire.ai)" },
    }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return resolve({ redirect: new URL(res.headers.location, url).href });
      }
      let body = "";
      res.setEncoding("utf8");
      res.on("data", c => { body += c; if (body.length > 60000) { body = body.slice(0, 60000); res.destroy(); resolve({ body }); } });
      res.on("end", () => resolve({ body }));
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}
async function safeFetchPage(u) {
  let url = checkUrl(u);
  for (let hop = 0; hop < 4; hop++) {
    const r = await getOnce(url);
    if (r.body !== undefined) return { href: url.href, html: r.body };
    url = checkUrl(r.redirect);
  }
  throw new Error("too many redirects");
}

// Best-effort per-instance limits (serverless instances don't share memory).
const hits = new Map();
function limited(key, limit, windowMs) {
  const now = Date.now();
  const e = hits.get(key);
  if (!e || e.resetAt <= now) {
    hits.set(key, { n: 1, resetAt: now + windowMs });
    if (hits.size > 5000) for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
    return false;
  }
  return ++e.n > limit;
}

export default async function handler(req, res) {
  const origin = req.headers.origin || "";
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]);
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Vary", "Origin");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!ALLOWED_ORIGINS.includes(origin)) return res.status(403).json({ error: "forbidden" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(`chat:${ip}`, 30, 10 * 60 * 1000))
    return res.status(429).json({ reply: "Lots of questions — love it. Give me a minute, or grab the free fit call: https://calendly.com/ceo-kitfire/30min" });

  try {
    const { messages } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0)
      return res.status(400).json({ error: "messages required" });
    if (messages.length > MAX_TURNS)
      return res.status(200).json({ reply:
        "We've covered a lot — this is officially fit-call territory. Grab 15 minutes: https://calendly.com/ceo-kitfire/30min" });

    const clean = messages.slice(-MAX_TURNS).map(m => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, MAX_CHARS)
    }));

    // LIVE SITE READ: if the latest user message contains a URL, fetch it
    // server-side and hand the page to the model as analysis context.
    const last = clean[clean.length - 1];
    const urlMatch = last.role === "user" &&
      last.content.match(/https?:\/\/[^\s"'<>]+|(?:^|\s)((?:[a-z0-9-]+\.)+[a-z]{2,})(?:\/\S*)?/i);
    if (urlMatch) {
      try {
        let u = (urlMatch[0] || "").trim();
        if (!/^https?:\/\//i.test(u)) u = "https://" + u;
        if (limited(`read:${ip}`, 5, 10 * 60 * 1000)) throw new Error("read limit");
        const page = await safeFetchPage(u);
        const target = new URL(page.href);
        {
          const html = page.html;
          const title = (html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || "";
          const desc = (html.match(/name=["']description["'][^>]*content=["']([^"']*)/i) || [])[1] || "";
          const viewport = /name=["']viewport["']/i.test(html);
          const schema = /application\/ld\+json/i.test(html);
          const text = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "")
                           .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 6000);
          last.content += `\n\n[SITE READ — fetched live by the system, share findings conversationally, never as a dump: url=${target.href} · title="${title}" · meta_description="${desc || "MISSING"}" · mobile_viewport=${viewport} · schema_markup=${schema} · page_text_excerpt="${text}"]`;
        }
      } catch { last.content += "\n\n[SITE READ FAILED — tell them honestly you couldn't reach it and ask them to double-check the address.]"; }
    }

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages: clean
      })
    });

    if (!r.ok) {
      console.error("anthropic_error", r.status, await r.text());
      return res.status(200).json({ reply:
        "Even we have bad days — and we publish ours. Try again in a moment, or grab ceo@kitfire.ai directly." });
    }

    const data = await r.json();
    const reply = (data.content && data.content[0] && data.content[0].text) || "…";
    return res.status(200).json({ reply });

  } catch (err) {
    console.error("blaze_error", err);
    return res.status(200).json({ reply:
      "Connection hiccup — try again, or reach us at ceo@kitfire.ai." });
  }
}
