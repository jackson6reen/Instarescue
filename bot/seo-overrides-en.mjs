// CTR / ranking overrides for English guides, based on Search Console queries (28 days to 2026-12-26).
// Each entry can replace seo_title / meta_description, insert sections before the closing "help" H2 (extra_html),
// and add FAQ items. `updated` sets dateModified.
const UPDATED = "2026-12-28";

export const OVERRIDES = {
  "verification-code-not-requested": {
    // pos 8.7, 756 impressions, CTR 0.7%
    seo_title: "Verification Code You Didn't Request? What It Means & What to Do",
    meta_description: "Got an Instagram, Facebook, WhatsApp or Meta code you didn't ask for? Someone typed your number or email. Don't share it. What to do in 5 minutes – and what \"Enter the code displayed in the app\" means.",
    extra_html: `
<h2>"Enter the code displayed in the app or on the device you're signing in to" – what this screen means</h2>
<p>This message appears during a Meta login (Facebook, Instagram, Messenger or Meta accounts) when a login needs to be approved. It also warns: <em>never use a code sent by someone else</em>. Here's how to read it:</p>
<ul>
<li><strong>You're the one logging in:</strong> the code is shown on a device where you're already signed in, or sent to you. Type it on the new device and carry on.</li>
<li><strong>You're <em>not</em> logging in, but someone sends you a code or asks you for one:</strong> it's a takeover attempt. The "code" lets <em>their</em> device into <em>your</em> account.</li>
<li><strong>You see a login request you didn't make:</strong> choose "This wasn't me" if it's offered, then change your password.</li>
</ul>
<h2>Other messages people search for</h2>
<table>
<tr><th>Message</th><th>What it usually means</th></tr>
<tr><td>"A message with a verification code has been sent to your other devices"</td><td>Someone (maybe you) is logging in on a new device; the code went to a device already signed in.</td></tr>
<tr><td>"We sent you a security code" / "We sent a code to your phone number"</td><td>A login or password reset was started with your email or number.</td></tr>
<tr><td>"Your Messenger verification code is…"</td><td>A Messenger or Facebook login with your number – if it wasn't you, don't share it.</td></tr>
<tr><td>"Incorrect verification code"</td><td>The code expired or was mistyped. Request a new one only if you're the one logging in.</td></tr>
</table>
<h2>Codes from other services (Google, Shop, Square, banks)</h2>
<p>The same rule applies to every service: a code you didn't request means someone entered your phone number or email – sometimes a typo, sometimes an attack. Don't reply, don't share it, and if it's an account you use, change its password and turn on two-factor authentication. If you keep getting codes from a service you don't use, someone may be using your number by mistake; it usually stops on its own.</p>`,
    extra_faq: [
      { q: "Why do I keep getting verification codes I didn't ask for?", a: "Someone keeps entering your phone number or email – by mistake or as a takeover attempt. As long as you don't share the codes, they can't get in. Turn on two-factor authentication and use a strong, unique password." },
      { q: "Can someone hack me just by sending me a code?", a: "No. The code only helps them if you give it to them or type it into a page they send you." },
    ],
  },

  "recover-deleted-instagram-facebook-account": {
    // pos 9.3, 137 impressions
    seo_title: "Recover a Deleted Instagram or Facebook Account – The 30-Day Rule",
    meta_description: "How long after deleting Instagram or Facebook can you get it back? 30 days. How to cancel a deletion, what to do if \"cancellation of deletion request failed\", and what happens after the 30 days.",
    extra_html: `
<h2>"Cancellation of deletion request failed" – what to do</h2>
<ol class="steps">
<li><strong>Update the app</strong> or try from a browser (instagram.com / facebook.com) instead of the app.</li>
<li><strong>Log in with the username</strong> rather than the email or phone number.</li>
<li><strong>Forgot the password?</strong> Reset it first, then log in – the cancellation option appears after a successful login.</li>
<li><strong>Wait a few hours and try once more.</strong> Repeated attempts in a short time can trigger a temporary block.</li>
<li><strong>Still failing and the 30 days are running out?</strong> Use the Help Center's login help from the login screen, and keep screenshots of the error with dates.</li>
</ol>
<h2>How long after deleting can you get it back?</h2>
<table>
<tr><th>Action</th><th>Can you get it back?</th></tr>
<tr><td>Deactivated (temporarily)</td><td>Yes, any time – just log in.</td></tr>
<tr><td>Deletion requested, under 30 days</td><td>Yes – log in and cancel the deletion.</td></tr>
<tr><td>Deletion requested, over 30 days</td><td>No. The account and its content are permanently removed.</td></tr>
<tr><td>Disabled for violations ("we disabled your account")</td><td>That's not a deletion – appeal within the time shown on the notice.</td></tr>
</table>`,
    extra_faq: [
      { q: "How long after deleting Instagram can you get it back?", a: "You have 30 days from the deletion request to log in and cancel it. After that, the account is permanently deleted." },
      { q: "Why does cancelling my deletion request fail?", a: "Usually an outdated app, a login problem or too many attempts. Update the app or use a browser, reset the password if needed, and try again a few hours later." },
    ],
  },

  "whatsapp-account-recovery-guide": {
    // pos 9.2, 217 impressions
    seo_title: "How to Recover a WhatsApp Account (Banned, Hacked or New Phone) 2026",
    meta_description: "How to get your WhatsApp account back: new or lost phone, forgotten PIN, hacked, or banned and \"in review\". When WhatsApp restores an account after review, and what to do while you wait.",
    extra_html: `
<h2>Account "in review": when will WhatsApp be restored?</h2>
<p>If you requested a review of a ban, WhatsApp shows that the review is in progress. There's no official fixed timeline – some people get an answer within hours, others after several days. While you wait:</p>
<ul>
<li><strong>Don't uninstall and reinstall</strong> again and again, and don't register the number on another phone. It doesn't speed anything up.</li>
<li><strong>Check the app and your SMS</strong> – the answer arrives there.</li>
<li><strong>A temporary ban with a timer</strong> ends on its own when the timer runs out. A review won't make it faster.</li>
<li><strong>WhatsApp Business:</strong> if your business depends on the number, prepare a short, factual explanation of how you use WhatsApp with customers (opt-in, no bulk messages to people who didn't ask).</li>
</ul>
<h2>Quick answers: "how do I get back my WhatsApp account?"</h2>
<table>
<tr><th>Situation</th><th>What to do</th></tr>
<tr><td>Same number, new phone</td><td>Install WhatsApp, verify the number by SMS, restore the backup.</td></tr>
<tr><td>Phone lost or stolen</td><td>Get a replacement SIM with the same number from your carrier, then verify on a new phone.</td></tr>
<tr><td>Asked for a PIN you don't know</td><td>Use "Forgot PIN" – with a recovery email it resets right away, without one after a waiting period.</td></tr>
<tr><td>Someone else is using your account</td><td>Verify your number again by SMS – that logs them out.</td></tr>
<tr><td>"This account is not allowed to use WhatsApp"</td><td>Request a review from the ban screen and wait for the answer.</td></tr>
</table>`,
    extra_faq: [
      { q: "When will my WhatsApp be restored after a review?", a: "There's no fixed timeline. Many reviews are answered within hours to a few days. Don't reinstall repeatedly while you wait." },
      { q: "Can I get my WhatsApp account back after deleting it?", a: "You can register the same number again, but chats come back only from a backup you made before deleting." },
    ],
  },

  "business-manager-ad-account-blocked": {
    // pos 27, 251 impressions: "business manager restricted", "facebook business manager disabled", "ad account disabled", "disabled ineligible"
    title: "Facebook Business Manager Restricted or Ad Account Disabled? How to Fix It",
    seo_title: "Facebook Business Manager Restricted or Disabled? How to Fix It (2026)",
    meta_description: "Business Manager (Business portfolio) restricted, ad account disabled, or 'disabled – ineligible for review'? Where to see the exact reason, how to request a review that works, sample wording and timelines.",
    extra_html: `
<h2>Business Manager restricted vs. ad account disabled vs. profile restricted</h2>
<p>These look similar but are fixed in different places. Check which one you have before doing anything:</p>
<table>
<tr><th>What you see</th><th>What's restricted</th><th>Where to act</th></tr>
<tr><td>"Your business portfolio is restricted from advertising" / Business Manager restricted</td><td>The whole Business portfolio: all its ad accounts stop</td><td>Business Support Home → the business → Request review</td></tr>
<tr><td>"Ad account disabled" / "Your ad account has been restricted"</td><td>One ad account</td><td>Business Support Home → the ad account → Request review</td></tr>
<tr><td>"You're restricted from advertising" on your personal profile</td><td>You as a person – every business you manage is affected</td><td>Business Support Home → your profile → Request review (identity confirmation is common)</td></tr>
<tr><td>Facebook Page restricted</td><td>The Page, not necessarily the ads</td><td>Page quality / Business Support Home → the Page</td></tr>
</table>
<p>A restricted <em>profile</em> is the most common hidden cause of a "Business Manager disabled" problem: until the admin's own profile is cleared, reviews of the business or its ad accounts often fail. Start with the person, then the business, then the ad accounts.</p>

<h2>"Disabled – ineligible for review": what it means</h2>
<p>When Business Support Home shows that an asset is disabled and the review option is gone or marked as not eligible, it usually means the decision was already reviewed or the time to request one has passed. You can't submit another standard review from that screen. What's still worth checking:</p>
<ul>
<li><strong>Other assets in the chain.</strong> Is the admin's profile restricted? Is another admin able to see a review option you can't?</li>
<li><strong>Support channels for advertisers.</strong> Active advertisers and Meta Verified for Business subscribers may have access to support chat, where an agent can explain the status.</li>
<li><strong>A hack behind the restriction.</strong> If the account was restricted because a hacker ran ads, say so clearly and document the dates and charges.</li>
</ul>
<p>What not to do: open a new Business portfolio with the same people and payment methods to get around it. Meta can link them, and the new one may be restricted too.</p>

<h2>How long does a Business Manager review take?</h2>
<p>Meta doesn't publish a fixed time. Many reviews are answered within a day or two; some take longer, especially when identity confirmation is involved. Submit once, check Business Support Home and your email daily, and don't send duplicate requests.</p>

<h2>US and Canadian businesses: if a hacker ran ads on your card</h2>
<p>Call your bank or card issuer first and dispute the unauthorized charges – there are time limits. Then remove unknown people, partners and payment methods from the Business portfolio once you have access. <a href="/en/blog/hacked-account-report-ftc-ic3-canadian-anti-fraud-centre/">Where to report it (FTC, IC3, Canadian Anti-Fraud Centre)</a>.</p>`,
    extra_faq: [
      { q: "What does 'disabled – ineligible' mean on my ad account?", a: "Usually that the decision was already reviewed or the review window has closed, so a standard review isn't available from that screen. Check whether the admin's profile is restricted and whether you have access to advertiser support." },
      { q: "Why is my Business Manager restricted when I didn't run any ads?", a: "Often because an admin's personal profile is restricted, the business was flagged by automated checks, or a hacker gained access. Check Business Support Home for the asset and the reason." },
      { q: "How long does a Business Manager review take?", a: "There's no fixed time. Many are answered within a day or two; some take longer. Submit once and don't send duplicate requests." },
    ],
  },

  "impersonation-instagram-facebook": {
    // pos 17, 120 impressions: "instagram impersonation form", "report instagram impersonation", "someone impersonating me on instagram"
    seo_title: "Someone Impersonating You on Instagram or Facebook? Report Form & Steps",
    meta_description: "Fake account using your name, photos or business? How to report impersonation on Instagram and Facebook – in the app or with the official impersonation form if you have no account – what ID is needed, and how long removal takes.",
    extra_html: `
<h2>Where to find the official impersonation report forms</h2>
<ul>
<li><strong>Instagram:</strong> in the Instagram Help Center, search "Report an impersonation account". The form lets you report even without an Instagram account, and asks whether the fake account is pretending to be you, someone you represent, or a celebrity/brand.</li>
<li><strong>Facebook:</strong> in the Facebook Help Center, search "Report an impostor account" (also available if you don't have Facebook or can't log in).</li>
<li><strong>In the app (fastest if you have an account):</strong> open the fake profile → ⋯ → Report → "Pretending to be someone" → "Me".</li>
</ul>
<p>You'll usually be asked for a photo of a government-issued ID. Upload it only through these official forms – never send it to someone who contacts you offering to "remove the fake account".</p>
<h2>How long does removal take?</h2>
<p>Often a few days, sometimes longer. You'll get a notification or an email with the decision. If the report is rejected, check that you chose "Me" (not "someone I know"), that your ID matches the name on your account, and report once more from a different route (form instead of app, or the reverse).</p>`,
    extra_faq: [
      { q: "Where is the Instagram impersonation form?", a: "In the Instagram Help Center: search 'Report an impersonation account'. You can use it even without an Instagram account." },
      { q: "How long does it take Instagram to remove an impersonation account?", a: "Often a few days, sometimes longer. You'll receive the decision by notification or email." },
    ],
  },

  "instagram-hacked-what-to-do": {
    // pos 79 – broad, competitive queries: title aligned with "my instagram was hacked", "email changed", "password changed"
    seo_title: "My Instagram Was Hacked: How to Get It Back (Email or Password Changed)",
    meta_description: "Instagram hacked and the email or password changed? The first 30 minutes, the 'reverse this change' email, instagram.com/hacked, video selfie, hacker-enabled 2FA, and the recovery scams to avoid.",
  },

  "disabled-account-appeal": {
    seo_title: "Instagram or Facebook Account Disabled? How to Appeal (Sample Wording)",
    meta_description: "Account disabled or suspended on Instagram or Facebook? Where the appeal form is, how long you have, sample appeal wording that works, and what to do if the appeal is rejected or a hack caused it.",
  },

  "meta-support-phishing-page-disabled": {
    seo_title: "\"Your Page Will Be Disabled\" Message From Meta Support? It's a Scam",
  },
};

export function applyOverrides(articles) {
  return articles.map((a) => {
    const o = OVERRIDES[a.slug];
    if (!o) return a;
    let body = a.body_html;
    if (o.extra_html) {
      // insert before the last H2 (the closing "help" section)
      const i = body.lastIndexOf("<h2");
      body = i > 0 ? body.slice(0, i) + o.extra_html + "\n" + body.slice(i) : body + o.extra_html;
    }
    return { ...a, title: o.title || a.title, seo_title: o.seo_title || a.seo_title, meta_description: o.meta_description || a.meta_description,
      body_html: body, faq: [...a.faq, ...(o.extra_faq || [])], updated: UPDATED };
  });
}
