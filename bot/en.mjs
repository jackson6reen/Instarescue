// Builds the English (US) version of the site under /en/ and the geo-routing middleware.
// Usage: node bot/en.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ANALYTICS } from "./analytics.mjs";
import ARTICLES from "./articles-en.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://thegraydome.com";
const WA = "972502843811";
const AUTHOR = "The Gray Dome Team";
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, "bot/posts.json"), "utf8"));
const dateOf = (slug) => ARTICLES.find((a) => a.slug === slug)?.date || posts.find((p) => p.slug === slug)?.date || "2026-12-02";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const wa = (m) => `https://wa.me/${WA}?text=${encodeURIComponent((m || "Hi, I need help with my account") + "\nI'm located in (US state / Canadian province): ")}`;
const AREA = [{ "@type": "Country", name: "United States" }, { "@type": "Country", name: "Canada" }];
const enDate = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
const setLang = (l) => `document.cookie='tgd_lang=${l};path=/;max-age=31536000;SameSite=Lax'`;

const CSS = `:root{--bg:#f7f8fa;--card:#fff;--text:#1c1e21;--muted:#5f6368;--accent:#2b59c3;--wa:#1faa59;--border:#e3e6ea}
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--bg);color:var(--text);line-height:1.7;font-size:18px}
a{color:var(--accent)}header.top{background:#fff;border-bottom:1px solid var(--border)}header.top .in{max-width:960px;margin:auto;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;gap:16px}
header.top .logo{font-weight:800;text-decoration:none;color:var(--text)}header.top nav{display:flex;gap:18px;font-size:16px;flex-wrap:wrap}header.top nav a{text-decoration:none}
main{max-width:860px;margin:auto;padding:24px 20px 80px}main.wide{max-width:960px}
h1{font-size:clamp(28px,4vw,42px);line-height:1.25;margin:.4em 0}h2{font-size:26px;margin-top:1.8em;line-height:1.3}
table{width:100%;border-collapse:collapse;margin:1em 0;font-size:16px}th,td{border:1px solid var(--border);padding:8px 10px;text-align:left;vertical-align:top}th{background:#f0f3f8}
blockquote{background:#fff;border-left:4px solid var(--accent);margin:1em 0;padding:12px 18px;font-size:16px}
.crumbs{font-size:14px;color:var(--muted)}.meta{color:var(--muted);font-size:15px}
.cta{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:24px;margin:32px 0;text-align:center}
.btn-wa{display:inline-block;background:var(--wa);color:#fff;text-decoration:none;font-weight:700;padding:14px 28px;border-radius:999px}
.trust{background:#fff8e6;border:1px solid #f1dca7;border-radius:12px;padding:14px 18px;margin:24px 0;font-size:16px}
details{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:12px 16px;margin:10px 0}summary{font-weight:700;cursor:pointer}
.note{font-size:14px;color:var(--muted);border-top:1px solid var(--border);padding-top:16px;margin-top:40px}
.grid{display:grid;gap:16px}.grid.three{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:18px 20px;text-decoration:none;color:var(--text);display:block}.card h2,.card h3{font-size:20px;margin:0 0 6px}.card p{margin:0;color:var(--muted);font-size:16px}
.hero{padding:40px 0 10px}.hero p.lead{font-size:20px;color:var(--muted);max-width:680px}
.pill{display:inline-block;background:#eef3ff;color:var(--accent);border-radius:999px;padding:4px 12px;font-size:14px;font-weight:700}
.steps{counter-reset:s;list-style:none;padding:0}.steps li{counter-increment:s;background:#fff;border:1px solid var(--border);border-radius:12px;padding:14px 18px 14px 56px;margin:10px 0;position:relative}
.steps li:before{content:counter(s);position:absolute;left:16px;top:14px;width:28px;height:28px;border-radius:50%;background:var(--accent);color:#fff;font-weight:700;text-align:center;line-height:28px;font-size:15px}
.wa-float{position:fixed;bottom:18px;right:18px;background:var(--wa);color:#fff;border-radius:999px;padding:12px 18px;font-weight:700;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.18)}`;

const DISCLAIMER_LINK = ' <a href="/en/agreement/">Client agreement &amp; privacy policy</a>.';
const DISCLAIMER = "The Gray Dome is an independent service and is not affiliated with, endorsed by, or acting on behalf of Meta, Facebook, Instagram or WhatsApp. We never ask for your password or verification codes, and no outcome is guaranteed.";

function head({ title, desc, url, heUrl, schema, type = "website" }) {
  return `<!DOCTYPE html>
<html lang="en" dir="ltr"><head><meta charset="UTF-8">
${ANALYTICS}<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en-US" href="${url}"><link rel="alternate" hreflang="en-CA" href="${url}">${heUrl ? `<link rel="alternate" hreflang="en" href="${url}"><link rel="alternate" hreflang="he" href="${heUrl}"><link rel="alternate" hreflang="x-default" href="${url}">` : ""}
<meta property="og:type" content="${type}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="en_CA"><meta property="og:site_name" content="The Gray Dome">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&display=swap" rel="stylesheet">
<style>${CSS}</style>
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n")}
</head><body>
<header class="top"><div class="in"><a class="logo" href="/en/">The Gray Dome</a><nav><a href="/en/instagram-recovery/">Instagram</a><a href="/en/facebook-recovery/">Facebook</a><a href="/en/whatsapp-recovery/">WhatsApp</a><a href="/en/account-recovery-usa/">USA</a><a href="/en/account-recovery-canada/">Canada</a><a href="/en/blog/">Guides</a><a href="${heUrl ? new URL(heUrl).pathname : "/blog/"}" hreflang="he" lang="he" onclick="${setLang("he")}">עברית</a></nav></div></header>`;
}

const foot = (msg) => `<a class="wa-float" href="${wa(msg)}" target="_blank" rel="noopener">💬 WhatsApp us</a></body></html>\n`;

const cta = (msg, title = "Want us to look at your case?", text = "Message us on WhatsApp with what happened. We'll reply with an honest assessment and a price in USD – before you pay anything.", label = "Free case review on WhatsApp") =>
  `<div class="cta"><p><strong>${title}</strong></p><p>${text}</p><a class="btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">${label}</a><p style="font-size:14px;color:#5f6368;margin-top:10px">We serve clients in the United States and Canada. We usually reply within a few hours, across Eastern, Central, Mountain and Pacific time.</p></div>`;

const PRICING = `<h2>Pricing</h2>
<p>Every case is different – a hacked personal profile is not the same job as a disabled Business Manager with three ad accounts. So we don't publish a one-size-fits-all price:</p>
<ol class="steps">
<li><strong>Free case review.</strong> Tell us on WhatsApp what happened and send screenshots of what you see.</li>
<li><strong>Honest answer + quote in USD.</strong> If you can fix it yourself, we'll tell you how – free. If it needs our help, you get a fixed price and the scope in writing.</li>
<li><strong>You decide.</strong> Nothing is charged until you've accepted the quote and the written terms. Accepted cases are paid upfront, in USD.</li>
</ol>
<p>If a recovery doesn't succeed, you receive a partial refund according to the work actually done on your case. Full terms: <a href="/en/agreement/">client service agreement</a>.</p>`;

const TRUST = `<div class="trust"><strong>How we work:</strong> we never ask for your password or 2FA codes, we never "hack back" or bypass security, and we only use the platforms' official recovery and appeal processes – you take the actions from your own device while we guide you. No one can honestly guarantee a recovery, and we won't either.</div>`;

const org = { "@type": "Organization", name: "The Gray Dome", url: SITE + "/en/" };

// ---------- Service pages ----------
const SERVICES = [
  {
    slug: "facebook-recovery",
    title: "Facebook & Instagram Account Recovery Help",
    seo: "Facebook & Instagram Account Recovery Help | The Gray Dome",
    desc: "Hacked, disabled or locked out of Facebook or Instagram? Guided recovery through the official processes – personal accounts, business Pages, ad accounts and Business Manager. Free case review, price in USD.",
    msg: "Hi, I need help recovering my Facebook / Instagram account",
    body: `<p class="lead"><strong>Locked out of Facebook or Instagram?</strong> We help people and businesses get through Meta's official recovery and appeal processes – correctly, the first time. Free initial review, a clear price in USD, and no passwords requested.</p>
<h2>What we help with</h2>
<div class="grid three">
<div class="card"><h3>Hacked accounts</h3><p>Email, phone and 2FA changed by the hacker. Video selfie and ID verification routes.</p></div>
<div class="card"><h3>Disabled &amp; suspended</h3><p>Appeals for accounts disabled after a hack, an automated mistake or false reports.</p></div>
<div class="card"><h3>Business Pages</h3><p>Admin removed, Page taken over after a "Meta Support" phishing message.</p></div>
<div class="card"><h3>Ad accounts &amp; Business Manager</h3><p>Restrictions, review requests, unauthorized ad spend on your card.</p></div>
<div class="card"><h3>Impersonation</h3><p>Fake accounts using your name, photos or brand – documented reports.</p></div>
<div class="card"><h3>Lock-down</h3><p>After recovery: 2FA, admins, devices and connected apps – so it doesn't happen again.</p></div>
</div>
<h2>Why get help instead of trying alone?</h2>
<ul>
<li><strong>Attempts are limited.</strong> Failed verifications and rushed appeals can lock options for days, and a rejected appeal can make the disabling permanent.</li>
<li><strong>The right route matters.</strong> A hacked-then-disabled account often needs the hacked-account flow first, then the appeal – not the other way around.</li>
<li><strong>Business assets are complex.</strong> Business Manager, Pages and ad accounts each have their own status and review path.</li>
</ul>
<h2>Free guides</h2>
<ul>
<li><a href="/en/blog/facebook-account-disabled-how-to-get-it-back/">My Facebook account was disabled – how do I get it back?</a></li>
<li><a href="/en/blog/facebook-hacked-recovery/">Facebook hacked – step-by-step recovery</a></li>
<li><a href="/en/blog/facebook-confirm-identity-id/">Facebook asking you to confirm your identity</a></li>
<li><a href="/en/blog/business-portfolio-restricted/">Business portfolio (Business Manager) restricted</a></li>
<li><a href="/en/blog/meta-support-phishing-page-disabled/">The "Meta Support" phishing scam</a></li>
</ul>`,
    faq: [
      ["Do you work with Meta?", "No. We're an independent service, not affiliated with Meta. We know the official processes and guide you through them."],
      ["Do you need my password?", "No. You take every action from your own device; we tell you exactly what to do and what to write."],
      ["How much does it cost?", "It depends on the case. After a free review we give you a fixed price in USD. Nothing is charged before you accept it."],
      ["Can you guarantee my account back?", "No – and you should be wary of anyone who does. Only Meta can restore an account. We maximize your chances by doing it correctly."],
      ["Do you work with clients in the US and Canada?", "Yes – that's who we mainly serve. Everything happens on WhatsApp, and we reply across North American time zones."],
    ],
  },
  {
    slug: "instagram-recovery",
    title: "Instagram Account Recovery Help – Hacked, Locked or Disabled",
    seo: "Instagram Account Recovery Help | Hacked or Disabled | The Gray Dome",
    desc: "Instagram hacked, email changed, hacker-enabled 2FA, failed video selfie or disabled account? Independent guided recovery through Instagram's official processes. Free case review, price in USD, no passwords.",
    msg: "Hi, I need help recovering my Instagram account",
    body: `<p class="lead"><strong>Locked out of Instagram?</strong> Whether the hacker changed your email and phone, turned on their own two-factor authentication, or the account was disabled, we guide you through Instagram's official recovery and appeal processes. Free initial review, a clear price in USD, and we never ask for your password.</p>
<h2>Do this first (the first 30 minutes)</h2>
<ol class="steps">
<li>Search your inbox, including spam, for Instagram's email about the email change. Its "secure your account" link is the fastest way back.</li>
<li>Go to instagram.com/hacked from a phone or computer you've used before, on the same network if possible.</li>
<li>Asked for an authenticator code you don't have? Tap "Try another way" and confirm your identity.</li>
<li>Video selfie: good light, no sunglasses or filters, and don't retry it ten times in a row.</li>
<li>Secure your email account – if they got into Instagram, they may have your email password too.</li>
</ol>
<h2>When guided help is worth it</h2>
<div class="grid three">
<div class="card"><h3>Everything was changed</h3><p>Email, phone and 2FA replaced by the hacker, and the selfie check keeps failing.</p></div>
<div class="card"><h3>No photos of you</h3><p>Business, brand or product accounts where a selfie check can't pass.</p></div>
<div class="card"><h3>Disabled after the hack</h3><p>Appeals that explain the compromise – before the deadline runs out.</p></div>
</div>
<h2>Free guides</h2>
<ul>
<li><a href="/en/blog/instagram-hacked-no-email-or-phone/">Instagram hacked with no email or phone number</a></li>
<li><a href="/en/blog/instagram-account-suspended-appeal/">Instagram suspended my account – how to appeal</a></li>
<li><a href="/en/blog/instagram-hacked-what-to-do/">Instagram hacked – what to do right now</a></li>
<li><a href="/en/blog/instagram-email-changed-by-hacker/">Instagram email changed by the hacker</a></li>
<li><a href="/en/blog/facebook-login-code-another-device/">Asked for a code from another device</a></li>
<li><a href="/en/blog/disabled-account-appeal/">Account disabled – how to appeal</a></li>
<li><a href="/en/blog/recover-deleted-instagram-facebook-account/">Recovering a deleted account</a></li>
</ul>`,
    faq: [
      ["How long does it take to recover a hacked Instagram account?", "If you still control the email or phone, usually minutes to hours. A video selfie review typically takes hours to a few days. Cases where everything was changed can take longer."],
      ["Can you recover Instagram without access to the email and phone?", "Sometimes – through a video selfie if the account has photos of you, via a linked Facebook profile, or from a device that's still logged in."],
      ["The hacker turned on two-factor authentication. Is there still a chance?", "Yes. On the code screen choose 'Try another way' and ask to confirm your identity. Don't pay anyone offering to bypass 2FA – there's no legitimate way to do that."],
      ["Do you need my password?", "No. We never ask for passwords or codes. You take every action from your own device while we guide you."],
      ["Are you part of Instagram or Meta?", "No. We're an independent service. Only Instagram can restore an account; we help you through the official process correctly."],
    ],
  },
  {
    slug: "whatsapp-recovery",
    title: "WhatsApp Account Recovery Help – Hacked or Banned",
    seo: "WhatsApp Hacked or Banned? Recovery Help | The Gray Dome",
    desc: "WhatsApp hacked, taken over or banned – including WhatsApp Business? Guided recovery and ban reviews through WhatsApp's official processes. Free case review, price in USD.",
    msg: "Hi, I need help with my WhatsApp account (hacked / banned)",
    body: `<p class="lead"><strong>Someone took over your WhatsApp, or your number was banned?</strong> We guide you through WhatsApp's official recovery and review processes – including WhatsApp Business. Free initial review, a clear price in USD, and we never ask for your codes.</p>
<h2>What we help with</h2>
<div class="grid three">
<div class="card"><h3>Hacked / taken over</h3><p>Someone got your 6-digit code, set their own PIN, or is messaging your contacts.</p></div>
<div class="card"><h3>Permanent bans</h3><p>Well-prepared review requests – especially for WhatsApp Business numbers your business depends on.</p></div>
<div class="card"><h3>PIN &amp; restore issues</h3><p>Unknown two-step PIN, missing backups, moving to a new phone without losing chats.</p></div>
</div>
<h2>When we'll tell you not to pay us</h2>
<p>A temporary ban with a timer ends on its own – we'll tell you to wait, free of charge. Many restore and new-phone issues are solvable in minutes with our <a href="/en/blog/whatsapp-account-recovery-guide/">free guide</a>. We only charge when there's real work to do.</p>`,
    faq: [
      ["Can you unban my WhatsApp?", "Only WhatsApp can lift a ban. We help you submit a correct, well-worded review – that's what improves your chances."],
      ["Do you need my verification code?", "Never. Anyone asking for your 6-digit code is trying to take over your account."],
      ["The hacker set a PIN. Is my account lost?", "Usually not. Re-verifying with SMS logs them out, and WhatsApp's PIN waiting period lets you reset it. We walk you through it."],
      ["How much does it cost?", "After a free review you get a fixed price in USD. Simple cases we'll explain for free."],
      ["Can you help with WhatsApp Business API numbers?", "Yes – those reviews go through Meta Business tools, and we help you prepare them."],
    ],
  },
  {
    slug: "account-recovery-usa",
    enOnly: true,
    title: "Instagram & Facebook Account Recovery Service in the USA",
    seo: "Instagram & Facebook Account Recovery Service USA – Hacked or Disabled | The Gray Dome",
    desc: "Hacked, disabled or locked out of Instagram or Facebook in the US? Independent account recovery service using Meta's official processes. Free case review, fixed price in USD, written agreement, no passwords.",
    msg: "Hi, I'm in the US and need help recovering my account",
    body: `<p class="lead"><strong>Locked out of Instagram or Facebook in the United States?</strong> We're an independent account recovery service for people, creators and small businesses across the US. We guide you through Meta's official recovery and appeal processes – correctly, the first time – with a free case review, a fixed price in USD and a written client agreement. We never ask for your password or codes.</p>
<h2>Cases we handle for US clients</h2>
<div class="grid three">
<div class="card"><h3>Hacked Instagram</h3><p>Email, phone and 2FA changed by the hacker; failed video selfie; brand accounts with no photos of a person.</p></div>
<div class="card"><h3>Disabled or suspended</h3><p>Appeals for Facebook and Instagram accounts disabled after a hack, a false report or an automated mistake.</p></div>
<div class="card"><h3>Business Pages &amp; ads</h3><p>Pages taken over, ad accounts running on your card, Business portfolio restrictions.</p></div>
<div class="card"><h3>Marketplace</h3><p>Marketplace access removed or account disabled after listings.</p></div>
<div class="card"><h3>WhatsApp</h3><p>Takeovers, unknown PIN, bans of WhatsApp Business numbers.</p></div>
<div class="card"><h3>Lock-down</h3><p>2FA, admins, devices and partners secured after recovery.</p></div>
</div>
<h2>Why US clients choose guided help</h2>
<ul>
<li><strong>There's no phone line.</strong> Meta has no customer-service number for hacked or disabled accounts – numbers you find online are usually scams. <a href="/en/blog/facebook-instagram-support-phone-number/">How to really reach Meta</a>.</li>
<li><strong>Attempts are limited.</strong> Failed verifications and rushed appeals can close options. A disabled-account appeal is often one shot.</li>
<li><strong>Money is involved.</strong> Unauthorized ad spend, scam posts to your followers, a store that stopped selling. <a href="/en/blog/hacked-account-report-ftc-ic3-canadian-anti-fraud-centre/">Where to report it (FTC, IC3)</a>.</li>
</ul>
<h2>How we're different from "recovery hackers"</h2>
<p>No passwords, no codes, no "inside contacts at Meta", no guarantees and no crypto payments. Read <a href="/en/blog/account-recovery-service-legit-or-scam/">how to tell a legitimate recovery service from a scam</a> – and hold us to the same standard.</p>
<h2>Free guides for US users</h2>
<ul>
<li><a href="/en/blog/instagram-account-recovery-cost/">How much does account recovery cost?</a></li>
<li><a href="/en/blog/instagram-hacked-no-email-or-phone/">Instagram hacked with no email or phone number</a></li>
<li><a href="/en/blog/instagram-business-account-hacked-small-business/">Business Instagram hacked – small business checklist</a></li>
<li><a href="/en/blog/facebook-account-disabled-how-to-get-it-back/">Facebook account disabled – how to get it back</a></li>
<li><a href="/en/blog/facebook-marketplace-access-disabled-appeal/">Facebook Marketplace access removed</a></li>
<li><a href="/en/blog/business-manager-ad-account-blocked/">Business Manager restricted or ad account disabled</a></li>
<li><a href="/en/blog/instagram-hacked-what-to-do/">My Instagram was hacked – how to get it back</a></li>
</ul>`,
    faq: [
      ["Do you serve clients across the US?", "Yes – all 50 states. Everything happens on WhatsApp, and we reply across Eastern, Central, Mountain and Pacific time."],
      ["Are you affiliated with Meta?", "No. We're an independent service. Only Meta can restore an account; we help you through the official process correctly."],
      ["How much does it cost?", "After a free review we quote a fixed price in USD, paid upfront once you accept the written agreement. If the recovery fails, you get a partial refund according to the work done."],
      ["Do you need my password?", "Never. You take every action from your own device while we guide you."],
      ["Can you guarantee recovery?", "No, and nobody honest can. We'll tell you your realistic chances before you pay."],
    ],
  },
  {
    slug: "account-recovery-canada",
    enOnly: true,
    title: "Instagram & Facebook Account Recovery Service in Canada",
    seo: "Instagram & Facebook Account Recovery Service Canada – Hacked or Disabled | The Gray Dome",
    desc: "Hacked, disabled or locked out of Instagram or Facebook in Canada? Independent recovery service using Meta's official processes. Free case review, fixed price in USD, written agreement, no passwords.",
    msg: "Hi, I'm in Canada and need help recovering my account",
    body: `<p class="lead"><strong>Locked out of Instagram or Facebook in Canada?</strong> We help people, creators and small businesses across Canada get through Meta's official recovery and appeal processes. Free case review, a fixed price in USD, a written client agreement – and we never ask for your password or codes.</p>
<h2>What's new for Canadians</h2>
<p>In December 2026, Canada's Privacy Commissioner announced that Meta had signed an undertaking to improve recovery for hacked and suspended accounts, communicate better with locked-out users and simplify appeals. <a href="/en/blog/canada-meta-account-recovery-privacy-commissioner/">What it means for you</a>. Until those changes are visible, the regular flows still apply – and preparation still makes the difference.</p>
<h2>Cases we handle for Canadian clients</h2>
<div class="grid three">
<div class="card"><h3>Hacked accounts</h3><p>Email, phone and 2FA changed; identity confirmation with video selfie or ID.</p></div>
<div class="card"><h3>Disabled &amp; suspended</h3><p>Well-prepared appeals, especially after the hacker's activity got the account disabled.</p></div>
<div class="card"><h3>Businesses</h3><p>Pages, ad accounts, Business portfolio, WhatsApp Business numbers.</p></div>
</div>
<h2>If money was involved</h2>
<p>Call your bank about unauthorized charges and report fraud to the Canadian Anti-Fraud Centre. <a href="/en/blog/hacked-account-report-ftc-ic3-canadian-anti-fraud-centre/">Full reporting guide</a>.</p>
<h2>Free guides</h2>
<ul>
<li><a href="/en/blog/account-recovery-service-legit-or-scam/">Is a paid recovery service legit?</a></li>
<li><a href="/en/blog/facebook-instagram-support-phone-number/">Is there a Facebook or Instagram phone number in Canada?</a></li>
<li><a href="/en/blog/instagram-account-suspended-appeal/">Instagram suspended my account – how to appeal</a></li>
<li><a href="/en/blog/instagram-business-account-hacked-small-business/">Business Instagram hacked – checklist</a></li>
<li><a href="/en/blog/business-manager-ad-account-blocked/">Business Manager restricted or ad account disabled</a></li>
<li><a href="/en/blog/whatsapp-account-recovery-guide/">How to recover a WhatsApp account</a></li>
</ul>`,
    faq: [
      ["Do you serve all provinces?", "Yes. We work with clients across Canada on WhatsApp, in English."],
      ["Do you charge in Canadian dollars?", "Quotes are in USD. You'll see the exact amount in writing before you decide."],
      ["Are you affiliated with Meta?", "No. We're independent and only use the platforms' official processes."],
      ["Do you need my password?", "Never. You stay in control and take every action from your own device."],
      ["Can you guarantee recovery?", "No. Only Meta can restore an account. We tell you your realistic chances before you pay."],
    ],
  },
];

function renderService(p) {
  const url = `${SITE}/en/${p.slug}/`;
  const schema = [
    { "@context": "https://schema.org", "@type": "Service", name: p.title, serviceType: "Account recovery guidance", areaServed: AREA, inLanguage: "en-US", provider: org, url },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return `${head({ title: p.seo, desc: p.desc, url, heUrl: p.enOnly ? null : `${SITE}/${p.slug}/`, schema })}
<main><span class="pill">Independent service · Free case review</span><h1>${esc(p.title)}</h1>
${p.body}
${cta(p.msg)}
${PRICING}
${TRUST}
<h2>Frequently asked questions</h2>
${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
${cta(p.msg, "Send us your case", "A short description and a screenshot are enough to start.", "Message us on WhatsApp")}
<p class="note">${DISCLAIMER}${DISCLAIMER_LINK}</p>
</main>${foot(p.msg)}`;
}

// ---------- Articles ----------
function renderArticle(a, related) {
  const url = `${SITE}/en/blog/${a.slug}/`;
  const date = dateOf(a.slug);
  const schema = [
    { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.meta_description, datePublished: date, dateModified: a.updated || date, inLanguage: "en-US",
      mainEntityOfPage: url, author: { "@type": "Organization", name: AUTHOR }, publisher: org },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/en/" },
      { "@type": "ListItem", position: 2, name: "Guides", item: SITE + "/en/blog/" },
      { "@type": "ListItem", position: 3, name: a.title, item: url }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  let n = 0;
  const mid = cta(a.wa_message, "Is your case more complicated?", "Message us on WhatsApp with what happened. We'll tell you honestly whether it can be fixed – and what you can do yourself.", "Send your case on WhatsApp");
  const body = a.body_html.replace(/<h2/gi, (m) => (++n === 3 ? mid + m : m));
  return `${head({ title: a.seo_title, desc: a.meta_description, url, heUrl: a.enOnly ? null : `${SITE}/blog/${a.slug}/`, schema, type: "article" })}
<main><nav class="crumbs"><a href="/en/">Home</a> › <a href="/en/blog/">Guides</a></nav>
<article><h1>${esc(a.title)}</h1><div class="meta">By ${AUTHOR} · Updated ${enDate(a.updated || date)}</div>
${body}
<section><h2>Frequently asked questions</h2>${a.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</section>
</article>
${cta(a.wa_message, "Want someone to look at your case?", "Free initial review on WhatsApp – no passwords, no codes, price in USD before anything is charged.", "Talk to us on WhatsApp")}
<section><h2>More guides</h2><div class="grid">${related.map((p) => `<a class="card" href="/en/blog/${p.slug}/"><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p></a>`).join("")}</div></section>
<p class="note">${DISCLAIMER} This guide is general information, accurate at the time of writing; platform interfaces change from time to time.</p>
</main>${foot(a.wa_message)}`;
}

function renderBlogIndex() {
  const url = `${SITE}/en/blog/`;
  const schema = [{ "@context": "https://schema.org", "@type": "Blog", name: "Account Recovery & Security Guides | The Gray Dome", url, inLanguage: "en-US" }];
  return `${head({ title: "Facebook, Instagram & WhatsApp Recovery Guides | The Gray Dome", desc: "Practical, step-by-step guides: what to do when your Facebook, Instagram or WhatsApp is hacked, banned or disabled.", url, heUrl: `${SITE}/blog/`, schema })}
<main><h1>Account Recovery &amp; Security Guides</h1><p class="meta">What to do when you're hacked, banned or disabled – in plain English.</p>
<div class="grid">${ARTICLES.map((a) => `<a class="card" href="/en/blog/${a.slug}/"><h2>${esc(a.title)}</h2><p>${esc(a.excerpt)}</p></a>`).join("")}</div>
</main>${foot()}`;
}

// ---------- Homepage ----------
function renderHome() {
  const url = `${SITE}/en/`;
  const msg = "Hi, I need help recovering my account";
  const faq = [
    ["Are you part of Meta, Facebook or WhatsApp?", "No. The Gray Dome is an independent service. We guide you through the platforms' official processes; only Meta and WhatsApp can restore an account."],
    ["Do you need my password or codes?", "Never. You stay in control and take every action from your own device."],
    ["How much does it cost?", "We review your case for free and then quote a fixed price in USD. Nothing is charged until you accept the quote and the written terms."],
    ["How long does recovery take?", "Simple cases can be resolved the same day. Identity verification and appeals typically take days, sometimes longer – it depends on the platform's review."],
    ["What if my case can't be fixed?", "We'll tell you before you pay. If there's no realistic path, we say so."],
  ];
  const schema = [
    { "@context": "https://schema.org", "@type": "ProfessionalService", name: "The Gray Dome", url, description: "Independent account recovery guidance for hacked, banned and disabled Facebook, Instagram and WhatsApp accounts.", areaServed: AREA, inLanguage: "en-US",
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", telephone: "+" + WA, availableLanguage: ["English", "Hebrew"] } },
    { "@context": "https://schema.org", "@type": "WebSite", name: "The Gray Dome", url, inLanguage: "en-US" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  const guides = ARTICLES.slice(0, 6);
  return `${head({ title: "Facebook, Instagram & WhatsApp Account Recovery Help | The Gray Dome", desc: "Hacked, banned or disabled on Facebook, Instagram or WhatsApp? Independent, guided recovery through the official processes. Free case review, price quoted in USD, no passwords.", url, heUrl: `${SITE}/`, schema })}
<main class="wide">
<section class="hero"><span class="pill">Independent service · Not affiliated with Meta</span>
<h1>Hacked, banned or locked out? Let's get your account back – the right way.</h1>
<p class="lead">Guided recovery for Facebook, Instagram and WhatsApp – personal accounts, business Pages, ad accounts and WhatsApp Business. Free case review, a clear price in USD, and we never ask for your password.</p>
<p><a class="btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">Get a free case review on WhatsApp</a></p></section>

<h2>What we help with</h2>
<div class="grid three">
<a class="card" href="/en/facebook-recovery/"><h3>Facebook</h3><p>Hacked, disabled, business Page taken over, ad account or Business Manager restricted.</p></a>
<a class="card" href="/en/instagram-recovery/"><h3>Instagram</h3><p>Hacked with email, phone and 2FA changed; disabled accounts; impersonation.</p></a>
<a class="card" href="/en/whatsapp-recovery/"><h3>WhatsApp</h3><p>Takeovers, unknown PIN, permanent bans, WhatsApp Business numbers.</p></a>
</div>

<h2>How it works</h2>
<ol class="steps">
<li><strong>Tell us what happened</strong> on WhatsApp – a short description and screenshots.</li>
<li><strong>Get an honest assessment.</strong> If you can fix it yourself, we'll point you to the steps for free. If not, you get a fixed price in USD.</li>
<li><strong>We guide you step by step</strong> through the official recovery or appeal – you act from your own device, we prepare what to submit and what to write.</li>
<li><strong>Lock it down.</strong> Once you're back in, we secure 2FA, admins and devices so it doesn't happen again.</li>
</ol>

${TRUST}
${PRICING}

<h2>Free guides</h2>
<div class="grid three">${guides.map((a) => `<a class="card" href="/en/blog/${a.slug}/"><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p></a>`).join("")}</div>
<p><a href="/en/blog/"><strong>All guides →</strong></a></p>

<h2>Frequently asked questions</h2>
${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
${cta(msg)}
<p class="note">${DISCLAIMER}${DISCLAIMER_LINK}</p>
</main>${foot(msg)}`;
}

// ---------- Middleware (geo routing) ----------
function renderMiddleware() {
  const slugs = ARTICLES.filter((a) => !a.enOnly).map((a) => a.slug);
  return `// Generated by bot/en.mjs – do not edit by hand.
// Visitors from Israel see Hebrew; visitors from any other country see the English site (/en/...).
// An explicit choice in the language switcher (cookie tgd_lang) always wins. Search engines and AI crawlers are never redirected.
const EN_BLOG = new Set(${JSON.stringify(slugs)});
const SERVICES = new Set(["facebook-recovery", "instagram-recovery", "whatsapp-recovery"]);
const BOTS = /bot|crawl|spider|slurp|bing|google|yandex|baidu|duckduck|facebookexternalhit|meta-externalagent|whatsapp|twitterbot|linkedin|gptbot|chatgpt|oai-searchbot|claudebot|claude-user|claude-searchbot|anthropic-ai|perplexity|applebot|semrush|ahrefs|lighthouse|pagespeed|preview/i;

export const config = { matcher: ["/", "/facebook-recovery/:path*", "/whatsapp-recovery/:path*", "/blog/:path*", "/en/:path*"] };

function heToEn(p) {
  if (p === "/") return "/en/";
  const parts = p.split("/").filter(Boolean);
  if (parts.length === 1 && (SERVICES.has(parts[0]) || parts[0] === "blog")) return "/en/" + parts[0] + "/";
  if (parts.length === 2 && parts[0] === "blog" && EN_BLOG.has(parts[1])) return "/en/blog/" + parts[1] + "/";
  return null;
}
function enToHe(p) {
  const rest = p.replace(/^\\/en(\\/|$)/, "/");
  // Only pages that have a Hebrew twin are switched; English-only pages are never redirected.
  return rest === "/" || heToEn(rest) ? (rest.endsWith("/") ? rest : rest + "/") : null;
}

export default function middleware(request) {
  const ua = request.headers.get("user-agent") || "";
  if (!ua || BOTS.test(ua)) return;
  const url = new URL(request.url);
  const cookie = (request.headers.get("cookie") || "").match(/(?:^|;\\s*)tgd_lang=(en|he)/);
  const country = (request.headers.get("x-vercel-ip-country") || "").toUpperCase();
  const want = cookie ? cookie[1] : country === "IL" ? "he" : country ? "en" : null;
  if (!want) return;
  const isEn = url.pathname === "/en" || url.pathname.startsWith("/en/");
  let target = null;
  if (want === "en" && !isEn) target = heToEn(url.pathname);
  if (want === "he" && isEn) target = enToHe(url.pathname);
  if (!target || target === url.pathname) return;
  url.pathname = target;
  return new Response(null, { status: 307, headers: { Location: url.toString(), "Cache-Control": "no-store", Vary: "Cookie" } });
}
`;
}

// ---------- Write ----------
const write = (rel, html) => {
  const f = path.join(ROOT, rel, "index.html");
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  console.log("built:", "/" + rel + (rel ? "/" : ""));
};
// /en/ homepage is built from the Hebrew template by bot/build-en-home.py
for (const s of SERVICES) write(`en/${s.slug}`, renderService(s));
write("en/blog", renderBlogIndex());
ARTICLES.forEach((a, i) => {
  const related = ARTICLES.filter((x) => x.slug !== a.slug).slice(i % 8, (i % 8) + 3);
  write(`en/blog/${a.slug}`, renderArticle(a, related.length === 3 ? related : ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3)));
});
fs.writeFileSync(path.join(ROOT, "middleware.js"), renderMiddleware());
console.log("built: middleware.js");

export const EN_SLUGS = ARTICLES.map((a) => a.slug);
