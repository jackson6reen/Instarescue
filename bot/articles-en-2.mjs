// English (US/international) versions of series 3. Merged into articles-en.mjs.
export default [
{
  slug: "facebook-login-code-another-device",
  title: "\"Enter the Code Displayed in the App or on the Device You're Signing In To\" – What to Do",
  seo_title: "Facebook Asking for a Code From Another Device? How to Get In",
  meta_description: "Facebook or Instagram wants a code from your authentication app or another device, and you don't have it? Where the code comes from, how to log in without your old phone, and why you should never use a code someone sends you.",
  excerpt: "The code screen that blocks your login: where the code is supposed to come from, what to do without your old phone, and how to spot the scam.",
  wa_message: "Hi, Facebook is asking for a code from another device and I can't get it",
  body_html: `
<p><strong>Short answer:</strong> When Facebook or Instagram says "Enter the code displayed in the app or on the device you're signing in to", you're at the two-factor authentication step. The code comes from one of four places: an authentication app (like Google Authenticator), a text message, a login approval on another device that's already signed in, or backup codes you saved. If you have none of them, tap "Try another way" on the code screen. And never use a code someone else sent you.</p>

<h2>Where the code is supposed to come from</h2>
<table>
<thead><tr><th>Source</th><th>Where to find it</th></tr></thead>
<tbody>
<tr><td>Authentication app</td><td>Google Authenticator, Microsoft Authenticator, Duo, etc. – a 6-digit code that changes every 30 seconds</td></tr>
<tr><td>Text message</td><td>Sent to the phone number on the account</td></tr>
<tr><td>Another signed-in device</td><td>A "Was this you?" notification in Facebook or Instagram on a phone or computer that's still logged in</td></tr>
<tr><td>Backup codes</td><td>Saved when you turned on 2FA – printed, screenshotted or in a password manager</td></tr>
</tbody></table>

<h2>"Never use a code sent by someone else" – why that warning is there</h2>
<p>It exists because of a common scam: someone asks you to forward "a code sent to you by mistake", or sends you a code and asks you to enter it. Either way, they're trying to get into an account – yours or someone else's. A verification code is a key. It never passes between people, not even friends. More in our guide on <a href="/en/blog/verification-code-not-requested/">verification codes you didn't request</a>.</p>

<h2>You switched phones and the authenticator stayed on the old one</h2>
<ol>
<li><strong>Still have the old phone?</strong> Turn it on – even without a SIM. Authenticator apps work offline, and the code will be there. If Facebook is still logged in on it, approve the login from there.</li>
<li><strong>Another signed-in device:</strong> a home computer or tablet logged in to Facebook can approve the login. Look for the login notification.</li>
<li><strong>Backup codes:</strong> check your photos, password manager or email.</li>
<li><strong>Text message:</strong> tap "Try another way" and see whether a text code to the number on the account is offered.</li>
<li><strong>Identity confirmation:</strong> if nothing else is available, the same screen usually offers to confirm your identity with a video selfie or ID.</li>
</ol>

<h2>The text message never arrives</h2>
<ul>
<li>Make sure the number on the account is really your current number.</li>
<li>Wait a few minutes before requesting another code – many requests in a row can temporarily block code delivery.</li>
<li>Check that a spam or unknown-sender filter isn't hiding it.</li>
<li>If you're traveling, make sure SMS roaming is on.</li>
</ul>

<h2>You never set up two-factor authentication</h2>
<p>If Facebook asks for a code from an authentication app and you're sure you never set one up, someone else probably did – meaning the account was hacked. Go to facebook.com/hacked (or instagram.com/hacked). See <a href="/en/blog/facebook-hacked-recovery/">Facebook hacked</a> and <a href="/en/blog/instagram-hacked-what-to-do/">Instagram hacked</a>.</p>

<h2>Once you're in: don't get stuck again</h2>
<ul>
<li>In Accounts Center, add more than one 2FA method – an app and a phone number.</li>
<li>Download fresh backup codes and keep them off your phone.</li>
<li>Before resetting an old phone, move your authenticator app – most have an export or cloud backup option.</li>
<li>Keep one extra device logged in, like a home computer.</li>
</ul>

<h2>When to get help</h2>
<p>If you've tried every option, identity confirmation failed, or it looks like someone else set up the 2FA, we'll review your case for free and tell you honestly what your chances are. We never ask for passwords or codes. See <a href="/en/facebook-recovery/">Facebook recovery help</a> and <a href="/en/instagram-recovery/">Instagram recovery help</a>.</p>`,
  faq: [
    { q: "Where does the code Facebook asks for come from?", a: "An authentication app, a text to the number on the account, a login approval on another signed-in device, or your saved backup codes." },
    { q: "I got a new phone and lost my authenticator app. What now?", a: "Turn on the old phone even without a SIM, approve from another signed-in device, or tap 'Try another way' on the code screen." },
    { q: "Someone sent me a code and asked me to enter it. Is that OK?", a: "No. That's a common scam. Verification codes never pass between people." },
    { q: "Facebook wants a code from an app I never set up. What does that mean?", a: "Someone else probably set it up and the account was hacked. Start at facebook.com/hacked." },
    { q: "The text code doesn't arrive. What should I do?", a: "Check the number on the account, wait a few minutes between requests, and check message filters and roaming." }
  ]
},
{
  slug: "instagram-email-changed-by-hacker",
  title: "Instagram Hacked and Email Changed? How to Get Your Account Back",
  seo_title: "Instagram Email Changed by Hacker? How to Recover Your Account",
  meta_description: "A hacker changed the email on your Instagram? The email Instagram sends about the change is your fastest way back. How to use it, and what to do if it never arrived or the link stopped working.",
  excerpt: "The email-change notice is the fastest route back – if you act quickly. And what to do when it doesn't work.",
  wa_message: "Hi, my Instagram was hacked and the email was changed. I'd like a case review",
  body_html: `
<p><strong>Short answer:</strong> When someone changes the email on your Instagram, Instagram sends a message to the previous address – yours – with a link to reverse the change and secure the account. Find it now, including in spam, and use the link right away. If it never arrived or the link no longer works, go to instagram.com/hacked from a device you've logged in on before.</p>

<h2>Step 1: find the email from Instagram</h2>
<ul>
<li>Search your inbox for "Instagram" and "email", including spam, promotions and updates folders.</li>
<li>The message comes from Instagram's mail.instagram.com domain. A message from any other address asking for your password is phishing.</li>
<li>It contains a link along the lines of "If you didn't make this change, secure your account". Tap it.</li>
<li>It leads to a password reset and restores your original address. Choose a new password you've never used anywhere else.</li>
</ul>

<h2>Step 2: if the email never arrived or the link doesn't work</h2>
<ol>
<li>Go to <strong>instagram.com/hacked</strong> from a familiar device, ideally on the same network.</li>
<li>Choose "My account was hacked" and enter your username.</li>
<li>If the phone number on the account is still yours, request a text code. That's the easy path.</li>
<li>If the phone was changed too, you'll be asked to confirm your identity, usually with a video selfie. <a href="/en/blog/instagram-hacked-what-to-do/">See the full guide</a>.</li>
<li>If you're asked for a code from an authentication app, the hacker turned on their own 2FA. On the code screen, choose "Try another way" and ask to confirm your identity.</li>
</ol>

<h2>Check your email account first</h2>
<p>Often the hacker didn't break into Instagram directly – they got in through your email. If they're inside your inbox, they can delete Instagram's message before you see it and receive every recovery link. Before you start:</p>
<ul>
<li>Change your email password.</li>
<li>In your email's security settings, sign out unknown devices.</li>
<li>Check for forwarding rules or filters the hacker added – a common trick to hide messages.</li>
<li>Turn on two-factor authentication for your email too.</li>
</ul>

<h2>What else the hacker probably changed</h2>
<table>
<thead><tr><th>What</th><th>Where to check once you're back in</th></tr></thead>
<tbody>
<tr><td>Phone number</td><td>Accounts Center → Personal details</td></tr>
<tr><td>Two-factor authentication</td><td>Accounts Center → Password and security</td></tr>
<tr><td>Logged-in devices</td><td>Password and security → Where you're logged in</td></tr>
<tr><td>Username and bio</td><td>Edit profile</td></tr>
<tr><td>Connected apps</td><td>Settings → Apps and websites</td></tr>
<tr><td>Messages sent in your name</td><td>Your inbox – warn anyone who got money requests</td></tr>
</tbody></table>

<h2>Common mistakes</h2>
<ul>
<li><strong>Waiting.</strong> The longer it takes, the more the hacker changes – and the email link may stop working.</li>
<li><strong>Opening a new account</strong> before trying to recover the old one.</li>
<li><strong>Answering "recovery experts" in your DMs</strong> who offer to get it back in an hour – the second scam that follows almost every hack.</li>
<li><strong>Paying the hacker.</strong> Sometimes they offer to return the account for money. In most cases the money is gone and the account isn't returned. Scams can be reported to the FTC at ReportFraud.ftc.gov.</li>
</ul>

<h2>When to get help</h2>
<p>If the email link didn't work, the hacker also changed the phone and turned on 2FA, or the account has no photos of you for the selfie check, guided help saves wasted attempts. Free case review, a clear price in USD before we start, and no passwords. See <a href="/en/instagram-recovery/">Instagram recovery help</a>.</p>`,
  faq: [
    { q: "My Instagram was hacked and the email changed. What's the first step?", a: "Search your original inbox, including spam, for Instagram's email about the change, and use its link to secure the account." },
    { q: "I never got an email from Instagram about the change. Why?", a: "The hacker may be inside your email and deleted it, or it went to another folder. Secure your email and go to instagram.com/hacked." },
    { q: "The link in the email no longer works. What now?", a: "Use instagram.com/hacked from a familiar device: a text code if the phone is still yours, identity confirmation if not." },
    { q: "The hacker wants money to give the account back. Should I pay?", a: "No. In most cases the money is lost and the account isn't returned. Use the official processes." },
    { q: "How do I know the email is really from Instagram?", a: "It comes from the mail.instagram.com domain and never asks for your password inside the message." }
  ]
},
{
  slug: "business-portfolio-restricted",
  title: "Business Portfolio (Business Manager) Restricted: What It Means and How to Request a Review",
  seo_title: "Business Manager Restricted? How to Get Your Business Portfolio Reviewed",
  meta_description: "Got a notice that your Business Manager or business portfolio is restricted? What the restriction blocks, why it happens, how to request a proper review, and what not to do while you wait.",
  excerpt: "A business portfolio restriction hits every asset in it at once. How to diagnose, fix and request a review.",
  wa_message: "Hi, my Business Manager / business portfolio was restricted and I'd like a review",
  body_html: `
<p><strong>Short answer:</strong> When your business portfolio (Business Manager) is restricted, the restriction applies to the whole business: usually none of its ad accounts can run ads, and sometimes you can't add people or assets. Start in Business Support Home, see what was restricted and why, fix what you can, and only then request a review. Only a full admin of the portfolio can submit it.</p>

<h2>How it differs from a disabled ad account</h2>
<table>
<thead><tr><th>What's restricted</th><th>Impact</th></tr></thead>
<tbody>
<tr><td>One ad account</td><td>Only that account stops; other ad accounts in the portfolio keep running</td></tr>
<tr><td>The whole business portfolio</td><td>All its ad accounts may stop, and adding people, Pages or accounts may be blocked</td></tr>
<tr><td>An admin's personal profile</td><td>That person can't run or manage ads in any business</td></tr>
</tbody></table>
<p>If only one ad account is affected, see <a href="/en/blog/business-manager-ad-account-blocked/">ad account disabled</a>.</p>

<h2>Common reasons a portfolio gets restricted</h2>
<ul>
<li><strong>A compromised admin.</strong> A hacker using an admin's profile to run suspicious ads can get the whole business restricted.</li>
<li><strong>Repeated restrictions</strong> on ad accounts in the same portfolio.</li>
<li><strong>Business verification</strong> rejected, incomplete, or with details that don't match the documents.</li>
<li><strong>Activity that looks suspicious:</strong> a new portfolio adding many accounts quickly, or frequent changes of people and payment methods.</li>
<li><strong>Links to previously restricted assets</strong> – the same admin, payment method or domain.</li>
</ul>

<h2>Requesting a review, step by step</h2>
<ol>
<li><strong>Diagnose:</strong> Meta Business Suite → All tools → Business Support Home. Select the portfolio and read the reason and the options offered.</li>
<li><strong>Clean up security:</strong> make sure you recognize every admin and that all of them use app-based 2FA. Remove unknown people and partners.</li>
<li><strong>Fix:</strong> remove or fix any problematic ad or landing page before requesting review.</li>
<li><strong>Verify:</strong> if business verification is requested, complete it with documents whose details match the portfolio exactly – name, address and phone.</li>
<li><strong>Submit:</strong> request review from Business Support Home. If there's a text field, keep it short and factual: what the business is, what you fixed, and why the restriction is likely a mistake.</li>
<li><strong>Wait:</strong> avoid unnecessary changes during the review.</li>
</ol>

<h2>What not to do</h2>
<ul>
<li><strong>Don't immediately open a new portfolio</strong> with the same people and card. Meta may treat it as evading the restriction – a fast route to a wider one.</li>
<li><strong>Don't buy or "rent" ad accounts</strong> from unofficial sources.</li>
<li><strong>Don't resubmit without changing anything.</strong> Each rejection makes the next request harder.</li>
<li><strong>Don't click "appeal" links</strong> sent via Messenger or email – that's phishing. <a href="/en/blog/meta-support-phishing-page-disabled/">Details here</a>.</li>
</ul>

<h2>Preventing the next restriction</h2>
<ul>
<li>At least two full admins, all with app-based 2FA.</li>
<li>Freelancers and agencies get access as partners, not as admins on their personal profiles.</li>
<li>Complete business verification, with identical details on your website, invoices and portfolio.</li>
<li>A stable payment method without frequent card changes.</li>
<li>A monthly check of people, partners and connected apps.</li>
</ul>

<h2>While you wait</h2>
<p>Organic posting on your Page usually continues. If clients depend on your campaigns, tell them about a possible delay up front, and keep a log of everything you changed and when.</p>

<h2>Help for businesses</h2>
<p>We work with Meta business portfolios and ad accounts every day. If your portfolio was restricted, the review was rejected, or your business is stuck, send us your case. See <a href="/en/facebook-recovery/">Facebook &amp; business account recovery</a>.</p>`,
  faq: [
    { q: "What's the difference between a restricted Business Manager and a disabled ad account?", a: "A disabled ad account affects only itself. A restricted business portfolio can stop every ad account in it." },
    { q: "Where can I see why my portfolio was restricted?", a: "In Business Support Home, through Meta Business Suite." },
    { q: "Who can request a review?", a: "A full admin of the business portfolio." },
    { q: "Should I open a new Business Manager?", a: "Not as a first step. It can be treated as evading the restriction and lead to a wider one." },
    { q: "How long does the review take?", a: "There's no fixed time – sometimes a day, sometimes weeks. Avoid unnecessary changes while you wait." }
  ]
},
{
  slug: "facebook-confirm-identity-id",
  title: "Facebook Asking You to Confirm Your Identity (ID or Video Selfie)? Here's What to Do",
  seo_title: "Facebook \"Confirm Your Identity\" – ID or Video Selfie, How to Pass",
  meta_description: "Facebook locked your account and wants you to confirm your identity with an ID or video selfie? Why it happens, how to photograph your ID correctly, why requests get rejected, and how to spot a fake request.",
  excerpt: "A lock that requires identity confirmation: how to pass it the first time, and why the name on your profile matters so much.",
  wa_message: "Hi, Facebook is asking me to confirm my identity and I'm stuck",
  body_html: `
<p><strong>Short answer:</strong> When Facebook asks you to "confirm it's you", your account is temporarily locked until you prove ownership – usually with a video selfie or a photo of your ID. What decides it: you submit only inside the official app or facebook.com, the photo is sharp and complete, and the name on the ID matches the name on your profile. A name mismatch is the most common reason for rejection.</p>

<h2>Why Facebook asks you to confirm your identity</h2>
<ul>
<li>A login from an unusual device or location that looks like a hacking attempt.</li>
<li>Activity that looks automated: many friend requests, messages or posts in a short time.</li>
<li>Suspicion that the account impersonates someone or isn't a real person.</li>
<li>An account that ran ads or managed a Page that raised flags.</li>
<li>After a hack, as part of recovery.</li>
</ul>

<h2>Real request or fake?</h2>
<p>A real identity check appears only when you try to log in, inside the app or on facebook.com. If you got a Messenger message, email or text with a link to "verify your identity", it's almost always a scam trying to steal your ID or login details. Facebook doesn't ask for your ID in a private message.</p>

<h2>Video selfie: how to pass</h2>
<ol>
<li>Good light from the front, no window behind you.</li>
<li>No sunglasses, hat, mask or filters.</li>
<li>Slow movements, following the on-screen prompts.</li>
<li>The video is compared with photos on your profile. If there are no photos of you, you'll likely be asked for an ID instead.</li>
</ol>

<h2>ID photo: how to get it right</h2>
<ul>
<li><strong>A valid ID:</strong> driver's license, passport or national ID card.</li>
<li><strong>The whole card:</strong> all four corners visible, no fingers over details.</li>
<li><strong>Sharp:</strong> no blur, no flash glare on the laminate. Shoot on a dark surface in daylight.</li>
<li><strong>Original color photo:</strong> not a photo of a photocopy, not a black-and-white scan.</li>
</ul>

<h2>Why requests get rejected</h2>
<table>
<thead><tr><th>Reason</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Profile name doesn't match the ID (nickname, different last name)</td><td>If you can attach a second document linking the names, do it. In the future, use your legal name on the profile</td></tr>
<tr><td>Blurry or cropped photo</td><td>Retake it in good conditions</td></tr>
<tr><td>Expired ID</td><td>Use another valid ID</td></tr>
<tr><td>Birthday on the profile differs from the ID</td><td>There's no easy fix – another reason to keep profile details accurate</td></tr>
<tr><td>Many submissions in a row</td><td>Wait before trying again</td></tr>
</tbody></table>

<h2>Preventing another lock</h2>
<ul>
<li>Profile name and birthday that match your ID.</li>
<li>Photos where your face is visible, so a selfie check can pass.</li>
<li>App-based two-factor authentication, so unusual logins are stopped before Facebook locks the account.</li>
<li>No automation apps acting on your behalf.</li>
</ul>

<h2>After you submit</h2>
<p>An answer usually comes within hours to a few days, by email or at your next login attempt. Don't open a new profile with the same details meanwhile. If you're shown a disabled-account notice instead, see <a href="/en/blog/disabled-account-appeal/">how to appeal</a>.</p>

<h2>When to get help</h2>
<p>If your submission was rejected, your profile name doesn't match your ID, or the account manages a business Page or ad account, we'll go through what's still possible before you submit again – without asking for passwords or your ID. See <a href="/en/facebook-recovery/">Facebook recovery help</a>.</p>`,
  faq: [
    { q: "Why is Facebook asking for my ID?", a: "To confirm you own the account after an unusual login, automated-looking activity or suspected impersonation." },
    { q: "I got a message with a link to verify my identity. Is it real?", a: "Almost never. A real request appears only when you log in inside the app or on facebook.com." },
    { q: "My profile name is different from my ID. Will it be rejected?", a: "That's the most common reason for rejection. If you can attach a second document linking the names, do so." },
    { q: "How long does it take to get an answer?", a: "Usually from a few hours to a few days." },
    { q: "Which IDs are accepted?", a: "Generally an official, valid ID with your name and photo, such as a passport, driver's license or national ID card." }
  ]
}
];
