// English (US) versions of the guides. Same slugs as the Hebrew articles, served under /en/blog/<slug>/.
// Built by: node bot/en.mjs
import EN2 from "./articles-en-2.mjs";
import ENONLY from "./articles-en-only.mjs";
import ENUS from "./articles-en-us.mjs";
import { applyOverrides } from "./seo-overrides-en.mjs";
export default applyOverrides([...ENUS, ...ENONLY, ...EN2,
{
  slug: "instagram-hacked-what-to-do",
  title: "Instagram Hacked? What to Do Right Now – Step-by-Step Recovery Guide",
  seo_title: "Instagram Account Hacked? How to Recover It (2026 Guide)",
  meta_description: "Your Instagram was hacked? What to do in the first 30 minutes, how video selfie verification works, what to do if the hacker turned on 2FA, and how to spot recovery scams.",
  excerpt: "From the email reversal link to instagram.com/hacked and video selfie verification – plus how to lock the account down afterwards.",
  wa_message: "Hi, my Instagram account was hacked and I need help recovering it",
  body_html: `
<p><strong>Short answer:</strong> If your Instagram was hacked, first look for an email from Instagram about a change to your account and use the link in it to reverse the change. If that doesn't work, go to instagram.com/hacked from a device you've logged in on before and follow the steps. If the hacker changed your email, phone number and turned on two-factor authentication, Instagram may offer a video selfie check – which only works if your account has photos of you.</p>

<h2>How to tell your account was actually hacked</h2>
<ul>
<li>You got an email from Instagram saying your email, phone number or username changed – and you didn't do it.</li>
<li>Your password suddenly stops working.</li>
<li>Friends tell you they got strange messages from you – money requests, crypto "investments", or a request to send a code.</li>
<li>Posts, stories or bio changes appear that you didn't make.</li>
<li>You received a login code by text that you didn't request – someone is trying to log in right now.</li>
</ul>

<h2>What to do in the first 30 minutes</h2>
<ol>
<li><strong>Check your email (including spam).</strong> When the email on an account changes, Instagram sends a message to the previous address with an option to revert it. If it's there, use it immediately.</li>
<li><strong>Go to instagram.com/hacked.</strong> This is the official recovery page. Choose that your account was hacked, enter your username, email or phone, and request a login link or code.</li>
<li><strong>Use a familiar device.</strong> Try from the phone or computer you normally use, on the same network. The recovery system takes this into account.</li>
<li><strong>Change your email password.</strong> If the hacker got into Instagram, they may also know your email password. Secure the email first, or you'll get hacked again right after recovering.</li>
<li><strong>Warn your followers</strong> through another account or a friend's story: "My account was hacked – don't send money or codes."</li>
</ol>

<h2>The hacker changed your email and phone – video selfie verification</h2>
<p>When all contact details were replaced, the main path is identity verification. Instagram may ask you to record a short video of your face while turning your head in different directions, and compares it to photos on the account.</p>
<ul>
<li><strong>It only works if the account has photos of you.</strong> A business account with only product photos can't pass this check and needs a different route.</li>
<li>Record in good light, without sunglasses, hats or filters.</li>
<li>If it fails you can try again – but not dozens of times in a row.</li>
<li>Review usually takes anywhere from hours to a few days.</li>
</ul>

<h2>The hacker turned on their own two-factor authentication</h2>
<p>This is where most people get stuck: you get a login link, and then Instagram asks for a code from the hacker's authenticator app.</p>
<ol>
<li>On the code screen, look for "Try another way" or "Need more help".</li>
<li>Choose to confirm your identity – this usually leads to the video selfie.</li>
<li>Don't guess codes, and never ask anyone to "bypass" 2FA. Anyone offering to do it unofficially is trying to scam you.</li>
</ol>

<h2>Your account was disabled after the hack</h2>
<p>Sometimes the hacker posts prohibited content or runs scams, and Instagram disables the account. Then it's not just a hacked-account recovery but an appeal. In the appeal, explain that the account was hacked, when it happened and what changed. Full details: <a href="/en/blog/disabled-account-appeal/">Instagram or Facebook account disabled – how to appeal</a>.</p>

<h2>Which situation, which fix</h2>
<table>
<thead><tr><th>Situation</th><th>What to do</th><th>Chance of fixing it yourself</th></tr></thead>
<tbody>
<tr><td>Password changed, email still yours</td><td>Reversal link in the email or password reset</td><td>High</td></tr>
<tr><td>Email changed, phone still yours</td><td>instagram.com/hacked with a text code</td><td>High</td></tr>
<tr><td>Email and phone changed, photos of you on the account</td><td>Video selfie verification</td><td>Medium</td></tr>
<tr><td>Email, phone and 2FA changed, no photos of you</td><td>Complex verification route – submit carefully</td><td>Low – this is where help pays off</td></tr>
<tr><td>Account disabled after the hack</td><td>Appeal explaining the hack</td><td>Depends on the case</td></tr>
</tbody></table>

<h2>Watch out for "account recovery" scams</h2>
<p>After a hack, many people get DMs and comments from "recovery experts" claiming they can get the account back within an hour. Most are scammers. Simple rules:</p>
<ul>
<li>Instagram doesn't DM you about account security.</li>
<li>Never give anyone your password, a text code or backup codes – no legitimate service needs them.</li>
<li>Anyone asking for payment in crypto or gift cards is a scammer.</li>
<li>A real service tells you what you can do yourself, quotes a price before starting, and works through the official processes.</li>
</ul>

<h2>After you're back in: lock it down</h2>
<ol>
<li>Turn on two-factor authentication with an authenticator app (not just SMS) and store the backup codes safely.</li>
<li>In Meta Accounts Center, review logged-in devices and remove anything you don't recognize.</li>
<li>Check which third-party apps are connected and remove what you don't need.</li>
<li>Make sure the email and phone on the account are yours, and that your email has 2FA too.</li>
<li>For a business account: add a trusted second admin so there's always a way back in.</li>
</ol>

<h2>When to get professional help</h2>
<p>If you've tried the official routes and they didn't work – the hacker changed everything, there are no photos of you, or the account is your income and you can't wait – guided help can save days of trial and error. We review your case, tell you honestly whether there's a realistic chance, and walk you through the official processes from your own device, without ever asking for your password. Facebook hacked too? See our <a href="/en/blog/facebook-hacked-recovery/">Facebook hacked recovery guide</a>.</p>`,
  faq: [
    { q: "How long does it take to recover a hacked Instagram account?", a: "If you still control the email or phone, usually minutes to hours. Video selfie verification typically takes hours to a few days. Cases where the hacker changed everything can take longer." },
    { q: "Can I recover my Instagram without access to my email or phone?", a: "Sometimes, through video selfie identity verification – as long as the account has photos of you. Without photos the options are more limited." },
    { q: "What if the hacker turned on two-factor authentication?", a: "On the code screen choose 'Try another way' and ask to confirm your identity. Don't guess codes and don't use anyone who offers to bypass 2FA." },
    { q: "Will Instagram DM me about my account?", a: "No. DMs about account security are almost always scams." },
    { q: "Should I just open a new account?", a: "Only after you've exhausted recovery. A new account doesn't bring back followers or content, and can sometimes complicate an appeal on the original." }
  ]
},
{
  slug: "facebook-hacked-recovery",
  title: "Facebook Hacked? How to Recover a Hacked Facebook Account, Step by Step",
  seo_title: "Facebook Account Hacked? How to Recover It (2026)",
  meta_description: "Facebook account hacked? What to do immediately, how to use facebook.com/hacked, what happens when the email and phone were changed, and how to protect your business Page and ad account.",
  excerpt: "What to do when your Facebook is hacked – including when the hacker gets to your business Page and your credit card.",
  wa_message: "Hi, my Facebook account was hacked and I need help recovering it",
  body_html: `
<p><strong>Short answer:</strong> If your Facebook was hacked, go to facebook.com/hacked right away from a device you've logged in on before, and check your email for a message from Facebook about changed details – it includes a link to reverse the change. If you have a business Page or ad account, also call your card issuer to block charges, because hackers use these accounts to run ads.</p>

<h2>Signs your account was hacked</h2>
<ul>
<li>An email from Facebook about a password, email or phone change you didn't make.</li>
<li>Messenger messages sent in your name – usually money requests or links.</li>
<li>Your name, profile photo or birthday changed.</li>
<li>Unrecognized charges from Meta on your card – someone is running ads through your account.</li>
<li>An unknown admin added to your Page or Business Manager.</li>
</ul>

<h2>Step by step: recovering a hacked Facebook account</h2>
<ol>
<li><strong>The reversal link.</strong> Search your email (and spam) for a message from Facebook about changed details. If it has "This wasn't me" or "Secure your account", that's the fastest route.</li>
<li><strong>facebook.com/hacked.</strong> The official recovery page for compromised accounts. Pick the matching reason and follow the instructions.</li>
<li><strong>Familiar device and network.</strong> Facebook recognizes devices that have logged in before.</li>
<li><strong>Identity verification.</strong> Without access to your email and phone, Facebook may ask for a video selfie or an ID, depending on what you're shown.</li>
<li><strong>Don't hammer it.</strong> If an attempt fails, don't retry dozens of times – repeated attempts can temporarily block the option.</li>
</ol>

<h2>Recovering Facebook without email or phone access</h2>
<p>This is the hardest – and most common – situation, because professional hackers change contact details first. Your options:</p>
<ul>
<li><strong>Recover the email first.</strong> If your Gmail or Outlook was hacked too, recover it before Facebook. Whoever controls the email controls the account.</li>
<li><strong>A device that's still logged in.</strong> An old tablet or a home computer may still be signed in, and you can change details from there.</li>
<li><strong>Identity verification.</strong> When offered, do it carefully, with a clear ID that matches the name on the profile.</li>
</ul>

<h2>The hacker took over your business Page or ad account</h2>
<ol>
<li><strong>Block the card or ask your card issuer to block charges from Meta.</strong> This is the most urgent step.</li>
<li>If you still have Business Manager access, remove unknown admins and check who's assigned to your ad accounts.</li>
<li>If you were removed as admin, there's an official route to recover a hacked Page and Business Manager – submit it with proof of ownership: Meta invoices, business documents, domain ownership.</li>
<li>Document everything: screenshots of charges, emails from Facebook, dates. This helps with the appeal and with your card issuer.</li>
</ol>
<p>If the ad account got restricted because of the hack, see <a href="/en/blog/business-manager-ad-account-blocked/">Business Manager or ad account disabled</a>.</p>

<h2>Account disabled after the hack</h2>
<p>Hackers sometimes post content that breaks the rules, and Facebook disables the account. According to Facebook's Help Center, you can appeal a suspension within 180 days (this varies by region). If you don't appeal in time or the appeal is rejected, the account is permanently disabled – so don't wait. Details: <a href="/en/blog/disabled-account-appeal/">how to appeal a disabled account</a>.</p>

<h2>Common scams after a hack</h2>
<ul>
<li><strong>"Your Page will be disabled within 24 hours."</strong> These Messenger or email messages with an "appeal" link are usually phishing – and that's how many hackers got in in the first place. See <a href="/en/blog/meta-support-phishing-page-disabled/">the Meta Support phishing scam</a>.</li>
<li><strong>"Account recovery experts" asking for your password or a code.</strong> No legitimate service needs your password.</li>
<li><strong>Anyone asking for upfront payment in crypto or gift cards</strong> – don't pay.</li>
</ul>

<h2>After recovery: what to close</h2>
<ol>
<li>Two-factor authentication with an authenticator app, and backup codes saved.</li>
<li>In Accounts Center: log out every device you don't recognize.</li>
<li>Review admins on your Pages and Business Manager, and add a trusted backup admin.</li>
<li>Set up trusted contacts if that option is available for your account.</li>
<li>Download a copy of your information – in case you lose access again.</li>
</ol>

<h2>When to get help</h2>
<p>If the hacker changed all your contact details, if it's a business Page or ad account, or if an appeal was already rejected – that's where experience in preparing a case makes a difference. See how we work on our <a href="/en/facebook-recovery/">Facebook account recovery page</a>, and send us your case for a free initial review. Instagram too? Read <a href="/en/blog/instagram-hacked-what-to-do/">Instagram hacked – what to do</a>.</p>`,
  faq: [
    { q: "How do I recover a hacked Facebook account?", a: "Use the reversal link in the email from Facebook, or go to facebook.com/hacked from a familiar device. Without email and phone access, Facebook may ask you to verify your identity." },
    { q: "The hacker is running ads on my card. What do I do?", a: "First, block the card or ask your card issuer to block charges from Meta. Then recover access and remove unknown admins." },
    { q: "How long do I have to appeal a disabled Facebook account?", a: "According to Facebook's Help Center, usually 180 days, varying by region. After that, or if the appeal is rejected, the account is permanently disabled." },
    { q: "I got a message that my Page will be disabled. Is it real?", a: "Almost never. Check your account status only inside the Facebook app or Business Support Home, never through links in messages." },
    { q: "Do you need my password?", a: "No. We guide you through the official processes and you take the actions from your own device." }
  ]
},
{
  slug: "whatsapp-account-recovery-guide",
  title: "WhatsApp Account Recovery: The Complete 2026 Guide",
  seo_title: "WhatsApp Account Recovery – The Complete 2026 Guide",
  meta_description: "How to recover a WhatsApp account: lost or stolen phone, new phone, restoring chats from backup, a forgotten PIN or one set by a hacker, hacks and bans. Every situation, step by step.",
  excerpt: "Every situation in one place: lost phone, new device, restoring from backup, PIN, hacks and bans.",
  wa_message: "Hi, I need help recovering my WhatsApp account",
  body_html: `
<p><strong>Short answer:</strong> A WhatsApp account is tied to your phone number, not your device. In most cases you recover it by installing WhatsApp and verifying the same number with the SMS code. Chats come back from backup – as long as you use the same number and the same Google account (Android) or Apple ID (iPhone) the backup was made with. The hard cases are a two-step verification PIN you don't know, hacks and bans.</p>

<h2>First: which situation are you in?</h2>
<table>
<thead><tr><th>Situation</th><th>Fix in short</th><th>Difficulty</th></tr></thead>
<tbody>
<tr><td>New phone, same number</td><td>Install, verify the number, restore from backup</td><td>Easy</td></tr>
<tr><td>Phone lost or stolen</td><td>Block the SIM, get a replacement SIM with the same number, verify</td><td>Easy–medium</td></tr>
<tr><td>Deleted the app or reset the phone</td><td>Reinstall and restore from backup</td><td>Easy, if you have a backup</td></tr>
<tr><td>Forgot the PIN</td><td>Reset by email, or wait 7 days</td><td>Medium</td></tr>
<tr><td>Hacked / someone else controls it</td><td>Re-verify with the SMS code to kick them out</td><td>Medium–hard</td></tr>
<tr><td>Account banned</td><td>Request a review in the app</td><td>Depends on the ban</td></tr>
</tbody></table>

<h2>New phone: moving your account and chats</h2>
<ol>
<li><strong>On the old phone, before switching:</strong> Settings > Chats > Chat backup, and back up now. Note which Google or iCloud account it saves to.</li>
<li><strong>On the new phone:</strong> sign in to the same Google account (Android) or Apple ID (iPhone).</li>
<li><strong>Install WhatsApp</strong> and verify the same phone number by SMS.</li>
<li>When prompted, tap <strong>Restore</strong> and wait until it finishes – preferably on Wi-Fi.</li>
</ol>
<p>Two things to know: according to Google, you can't merge chat history from the new phone with the old one – restoring replaces anything created on the new phone. And Android backups live in Google Drive while iPhone backups live in iCloud, so moving between Android and iPhone requires WhatsApp's transfer tool, not the cloud backup.</p>

<h2>Phone lost or stolen</h2>
<p>WhatsApp runs on one primary phone per number at a time, so the fastest way to cut off the lost phone is to verify on another device:</p>
<ol>
<li><strong>Call your carrier</strong>, block the SIM and request a replacement SIM with the same number.</li>
<li><strong>Put the new SIM in a phone</strong> and verify WhatsApp with your number. Verifying logs out the lost device.</li>
<li><strong>Restore your chats</strong> from backup.</li>
<li><strong>Check Linked devices</strong> in Settings and log out computers or tablets you don't recognize.</li>
</ol>
<p>If you can't get a replacement SIM right away, WhatsApp lets you request deactivation by email with the phrase "Lost/Stolen: Please deactivate my account" and your number in international format (for example +1...). A deactivated account stays that way for 30 days and is then deleted, unless you reactivate it during that time by simply verifying your number again. Messages sent to you while deactivated stay pending for up to 30 days.</p>

<h2>Deleted WhatsApp or reset your phone</h2>
<p>Deleting the app doesn't delete the account. Reinstall, verify the number and restore. If the backup doesn't show up, check the usual causes:</p>
<ul>
<li><strong>Different number:</strong> the backup is tied to the number it was created with.</li>
<li><strong>Different Google account or Apple ID</strong> from the one the backup was saved to.</li>
<li><strong>No recent backup</strong> – a newer backup overwrites the previous one.</li>
<li><strong>You deleted the account</strong> from WhatsApp settings (not just the app) – according to Samsung, that also deletes the Google Drive backup.</li>
</ul>

<h2>Forgot your two-step verification PIN</h2>
<ol>
<li>On the PIN screen, tap <strong>Forgot PIN?</strong></li>
<li><strong>If you added a recovery email</strong> – choose Send email, tap the link and confirm. This turns off the PIN so you can get in.</li>
<li><strong>If you didn't add an email</strong> – you have to wait 7 days, after which the option to reset the account appears.</li>
</ol>
<p><strong>Before you reset:</strong> messages pending during the wait may be lost. And if the account hasn't been used for a very long time, the reset may create a new account instead of the old one. So if you have a backup, make sure you're signed in to the same Google account or Apple ID to restore afterwards.</p>

<h2>WhatsApp hacked: recover it and kick the hacker out</h2>
<p>The most common takeover: a message from a friend (whose account was already hacked) – "I sent you a code by mistake, can you forward it?" Forwarding the code hands over your account.</p>
<ol>
<li><strong>Reinstall and verify your number with the SMS code.</strong> This logs out whoever is signed in elsewhere.</li>
<li><strong>Asked for a PIN you never set?</strong> The hacker set it. Don't guess – after 7 days you can reset. During that time the hacker can't log back in without a new SMS code either.</li>
<li><strong>Warn your contacts</strong> by phone or another app: don't send money or codes.</li>
<li><strong>Once you're back:</strong> set your own PIN, add a recovery email, and review linked devices.</li>
</ol>
<p>If the hacker sent spam from the account, WhatsApp may temporarily restrict it even after you're back in – you just wait it out. More in <a href="/en/blog/whatsapp-blocked-what-to-do/">WhatsApp banned – what to do</a>.</p>

<h2>Account banned</h2>
<p>A temporary ban (with a timer) ends on its own and is usually caused by unofficial apps like GB WhatsApp. For a permanent ban you request a review from inside the app. Only WhatsApp can lift a ban – no outside party "unbans" accounts. Full details, including WhatsApp Business bans, in our <a href="/en/blog/whatsapp-blocked-what-to-do/">bans guide</a>.</p>

<h2>Make sure you never need this again</h2>
<ul>
<li><strong>Automatic daily or weekly backup</strong> to a Google or iCloud account you control.</li>
<li><strong>Two-step verification with a PIN and recovery email</strong> – without the email, a forgotten PIN means a week's wait.</li>
<li><strong>Never forward a 6-digit code</strong>, even to a close friend. Nobody sends you a code "by mistake".</li>
<li><strong>A SIM PIN</strong>, so a thief can't use your SIM.</li>
<li><strong>Review linked devices</strong> regularly.</li>
</ul>

<h2>When to get help</h2>
<p>Most cases are solvable on your own with this guide. Help makes sense when the hacker still controls the account after you've tried, when it's a WhatsApp Business account your business depends on, or when a review was rejected. We review the case, tell you honestly if you can fix it yourself, and quote a price in USD before starting – no codes requested. Details on our <a href="/en/whatsapp-recovery/">WhatsApp recovery page</a>.</p>`,
  faq: [
    { q: "How do I recover my WhatsApp account on a new phone?", a: "Install WhatsApp, verify the same number by SMS, and restore from backup – signed in to the same Google account (Android) or Apple ID (iPhone) where the backup was saved." },
    { q: "Can I restore WhatsApp chats with a different number?", a: "Not through the normal backup restore – the backup is tied to its number. If you're changing numbers, use Change number in Settings before switching." },
    { q: "My phone was stolen. How do I stop others using my WhatsApp?", a: "Block the SIM with your carrier and verify WhatsApp with a replacement SIM on the same number. You can also ask WhatsApp by email to deactivate the account." },
    { q: "I forgot my WhatsApp PIN and have no recovery email. What now?", a: "You have to wait 7 days, then the option to reset the account appears. Messages pending during that time may be lost." },
    { q: "How long can I recover a WhatsApp account deactivated after losing my phone?", a: "An account deactivated through a lost/stolen request stays deactivated for 30 days. Verify again within that time to get it back; after that it's deleted." }
  ]
},
{
  slug: "whatsapp-blocked-what-to-do",
  title: "WhatsApp Banned? Temporary Bans, Permanent Bans and Hacks Explained",
  seo_title: "WhatsApp Account Banned? What to Do (2026 Guide)",
  meta_description: "WhatsApp banned your number? How to tell a temporary ban from a permanent ban or a hack, how to request a review, what to do if WhatsApp was hacked, and who to avoid.",
  excerpt: "Three different situations, three different fixes – and why you shouldn't pay anyone who promises to 'unban' you.",
  wa_message: "Hi, I have a problem with my WhatsApp and would like a review",
  body_html: `
<p><strong>Short answer:</strong> If WhatsApp is blocked, first figure out what kind of block it is. A temporary ban comes with a timer and is usually caused by unofficial apps like GB WhatsApp – uninstall them and wait. For a permanent ban, tap "Request a review" in the app. And if WhatsApp logged you out and someone else is messaging from your number – that's a hack, and it's fixable.</p>

<h2>Three situations – identify yours first</h2>
<table>
<thead><tr><th>What you see</th><th>What it is</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>"Temporarily banned" with a timer</td><td>Temporary ban</td><td>Remove unofficial apps, install the official WhatsApp, wait for the timer</td></tr>
<tr><td>"This account is not allowed to use WhatsApp" / "banned"</td><td>Permanent ban</td><td>Tap "Request a review" in the app</td></tr>
<tr><td>WhatsApp logged you out and contacts get messages you didn't send</td><td>Takeover (hack)</td><td>Re-verify with the SMS code – details below</td></tr>
</tbody></table>

<h2>Temporary ban: why it happens and what to do</h2>
<p>According to WhatsApp's Help Center, temporary bans are usually linked to using an unofficial version of the app – such as GB WhatsApp, WhatsApp Plus or FM WhatsApp – or to automated data collection.</p>
<ol>
<li>Back up your chats if the app lets you.</li>
<li>Uninstall the unofficial app.</li>
<li>Install the official WhatsApp from the app store.</li>
<li>Wait until the timer runs out. There's no way to shorten it, and no one can "unban" you.</li>
</ol>
<p>If you keep using an unofficial app, the next ban may be permanent.</p>

<h2>Permanent ban: how to request a review</h2>
<ul>
<li><strong>Submit quickly.</strong> Old cases are harder.</li>
<li><strong>Keep it short and factual:</strong> what you use the number for, that you don't send spam or use unofficial apps, and what may have looked suspicious (for example, you switched phones and messaged many contacts).</li>
<li>WhatsApp reviews one phone number per appeal.</li>
<li>While banned, you can't access your chat backup either.</li>
</ul>
<p><strong>Important:</strong> only WhatsApp can lift a ban. No outside party "unbans" accounts. What help can offer is correct wording and submission – especially for WhatsApp Business – not a shortcut.</p>

<h2>Why WhatsApp bans accounts</h2>
<ul>
<li>Sending lots of messages to people who haven't saved your number.</li>
<li>Adding people to groups without their permission.</li>
<li>Many reports or blocks from recipients.</li>
<li>Unofficial apps or automated messaging tools.</li>
<li>Suspicious links or content that violates the terms.</li>
</ul>

<h2>WhatsApp hacked – what to do</h2>
<p>Takeovers almost always happen the same way: someone (sometimes from a friend's already-hacked account) asks for "a 6-digit code I sent you by mistake". Once you share it, they're in.</p>
<ol>
<li><strong>Reinstall WhatsApp and verify your number.</strong> The SMS code comes to you, and entering it logs the hacker out.</li>
<li><strong>Asked for a PIN you didn't set?</strong> The hacker enabled two-step verification. Don't guess. If an email was set, reset through it; otherwise, according to WhatsApp, you wait 7 days and then choose Forgot PIN and reset the account.</li>
<li><strong>Warn your contacts</strong> by phone or another app: don't send money or codes.</li>
<li><strong>Check linked devices:</strong> Settings > Linked devices, log out anything unfamiliar.</li>
</ol>

<h2>WhatsApp Business banned</h2>
<ul>
<li>Request a review in the app, explaining your business and how you use WhatsApp.</li>
<li>If you use the WhatsApp Business API through a provider, the appeal goes through Meta Business, and account status shows in your business tools.</li>
<li>Until it's resolved, publish an alternative phone number on your website and Google listing.</li>
<li>Once you're back: only message people who opted in, and use official tools only.</li>
</ul>

<h2>Who to avoid</h2>
<p>There are plenty of "WhatsApp unban services" that take money and do nothing. The rules: never share codes, never pay anyone who promises a guaranteed unban, and never install "unban" apps. Someone who knows the field will tell you honestly when the only option is to wait.</p>

<h2>When to contact us</h2>
<p>For a hack that isn't resolved within an hour, and for a banned WhatsApp Business account – we can help. For a regular temporary ban we'll simply tell you to wait, free of charge. Details on our <a href="/en/whatsapp-recovery/">WhatsApp recovery page</a>.</p>`,
  faq: [
    { q: "How long does a temporary WhatsApp ban last?", a: "The time is shown in the timer on screen. You can't shorten it – remove unofficial apps and wait." },
    { q: "Can someone unban my WhatsApp for a fee?", a: "No. Only WhatsApp can lift a ban. Help can improve how the review is worded and submitted, but can't bypass it." },
    { q: "The hacker set a two-step verification PIN. What do I do?", a: "Re-verify with the SMS code. If a PIN is required and there's no recovery email, WhatsApp says to wait 7 days and then reset the account." },
    { q: "Will I lose my chats if my account is banned?", a: "While the account is banned you can't access the backup. If it's unbanned, you can restore from backup." },
    { q: "Why was my WhatsApp banned for no reason?", a: "Common causes are unofficial apps, messaging many people who haven't saved your number, adding people to groups, or reports. If it's a mistake, request a review." }
  ]
},
{
  slug: "disabled-account-appeal",
  title: "Instagram or Facebook Account Disabled? How to Appeal the Right Way",
  seo_title: "Instagram / Facebook Account Disabled – How to Appeal",
  meta_description: "Your account was disabled or suspended? The difference between suspension, disabling and restrictions, how long you have to appeal, how to word it, and what to do if a hack caused it.",
  excerpt: "Suspended, disabled or restricted – how to understand what happened and write an appeal that has a chance.",
  wa_message: "Hi, my account was disabled and I want to appeal",
  body_html: `
<p><strong>Short answer:</strong> If your Instagram or Facebook account was disabled, log in through the official app and follow the appeal instructions on screen. According to Facebook's Help Center, you can appeal a suspension within 180 days (varies by region); after that, or if the appeal is rejected, the account is permanently disabled. So appeal quickly and carefully.</p>

<h2>Suspended, disabled, restricted – what's the difference?</h2>
<table>
<thead><tr><th>Status</th><th>What it means</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Restricted (temporary block)</td><td>The account works, but some actions are blocked – posting, commenting, following, messaging</td><td>Wait it out; if it's a mistake, report it from the app</td></tr>
<tr><td>Suspended</td><td>You can't use the account, but you can appeal</td><td>Appeal within the time shown on screen</td></tr>
<tr><td>Permanently disabled</td><td>The appeal was rejected or time ran out</td><td>Options are very limited</td></tr>
</tbody></table>

<h2>Why accounts get disabled</h2>
<ul>
<li>Content that violates Community Standards – sometimes an automated system's mistake.</li>
<li><strong>A hack:</strong> the hacker posted scams or prohibited content in your name. One of the most common causes.</li>
<li>Impersonation – an account that looks like it's pretending to be a person or brand.</li>
<li>Activity that looks automated: lots of follows, likes or messages in a short time.</li>
<li>Many reports from other users – including fake copyright reports sometimes used for extortion.</li>
</ul>

<h2>How to appeal – step by step</h2>
<ol>
<li><strong>Use the official app or website</strong> – never a link from a message or suspicious email.</li>
<li><strong>Read the stated reason.</strong> Your appeal should address it.</li>
<li><strong>Follow the steps:</strong> you'll usually be asked to confirm your identity – a code to your email or phone, a video selfie or an ID.</li>
<li><strong>If there's room to explain, keep it short and factual:</strong> what the account is, why it matters, and why the decision is likely wrong.</li>
<li><strong>Keep records:</strong> screenshots of the notice, dates and emails.</li>
</ol>

<h2>How to write an appeal that has a chance</h2>
<ul>
<li><strong>Plain English, facts not emotions.</strong> "This account has promoted my small business since 2019" beats "This is unfair."</li>
<li><strong>If there was a hack, say so explicitly</strong>, with when it happened and what changed (email, phone, content posted), and that you've since secured the account.</li>
<li><strong>Don't admit to a violation you didn't commit</strong>, and don't promise "not to do it again" for something you never did.</li>
<li><strong>One well-prepared appeal</strong> beats ten rushed ones.</li>
</ul>

<h2>Sample appeal wording</h2>
<p>If you have a free-text field, you can build on this structure and adapt it. Don't copy it word for word – identical appeals look automated:</p>
<blockquote>Hello, my account [username] was disabled on [date]. I believe this was a mistake. On [date] my account was compromised: the email and phone number were changed and content I did not create was posted. I have since secured my email and devices. The account is used for [my small business / personal use since year]. I would appreciate a manual review. Thank you.</blockquote>

<h2>Checklist before you hit Submit</h2>
<ul>
<li>You're in the official app or website, not a link from a message.</li>
<li>The email and phone you enter are yours and accessible now.</li>
<li>The name on your ID matches the profile (or you're ready to explain the difference).</li>
<li>You saved a screenshot of the notice and the reason.</li>
<li>Your email is secured, so you don't lose the account again right after it's restored.</li>
</ul>

<h2>Disabled after a hack</h2>
<p>This is a double problem: you need to prove the account is yours and explain the violation wasn't you. Facebook and Instagram have separate routes for hacked accounts, and sometimes you need to start there. See <a href="/en/blog/instagram-hacked-what-to-do/">Instagram hacked</a> and <a href="/en/blog/facebook-hacked-recovery/">Facebook hacked</a>.</p>

<h2>Does Meta Verified help?</h2>
<p>A Meta Verified subscription gives access to support chat. Some people it helped; plenty of others report support couldn't restore a disabled account. It's not a guaranteed fix – but for an important business account that's still active, it's worth considering in advance.</p>

<h2>Appeal rejected – now what?</h2>
<ul>
<li>Check whether another review option is still shown. Sometimes there is.</li>
<li>For accounts with significant business value, some attorneys handle account disputes with Meta. It's a longer, more expensive route, mostly for larger business accounts.</li>
<li>Don't immediately open a new account with the same details – it can be treated as evading the restriction and get that one disabled too.</li>
</ul>

<h2>When to get help</h2>
<p>When the account is a source of income, when the disabling was caused by a hack, or when you've already been rejected once – correct wording and an organized case make a difference. We review your case, tell you honestly what the chances are, and prepare the appeal with you. See our <a href="/en/facebook-recovery/">account recovery service</a>.</p>`,
  faq: [
    { q: "How long do I have to appeal a disabled Facebook or Instagram account?", a: "According to Facebook's Help Center, usually 180 days, varying by region. Appeal right away." },
    { q: "What's the difference between a restricted and a disabled account?", a: "A restricted account exists but some actions are blocked. A suspended account can't be used, but you can appeal. Permanent disabling comes after a rejected appeal or missed deadline." },
    { q: "My account was disabled because I was hacked. What do I do?", a: "Appeal and explicitly explain the hack – when, and what changed. Sometimes you need to start with the hacked-account recovery route." },
    { q: "Should I open a new account?", a: "Not right away. Opening a new account while restricted can be treated as evasion and lead to that account being disabled too." },
    { q: "Will Meta Verified get my account back?", a: "Not necessarily. It gives access to support, but there's no guaranteed outcome for disabled accounts." }
  ]
},
{
  slug: "business-manager-ad-account-blocked",
  title: "Business Manager or Ad Account Disabled? A Guide for Advertisers and Business Owners",
  seo_title: "Facebook Ad Account / Business Manager Disabled – What to Do",
  meta_description: "Your Facebook ad account was disabled or Business Manager restricted? How to check Business Support Home for what was restricted, how to request a review, and what not to do.",
  excerpt: "A media buyer's guide: how to diagnose an ad account or Business Manager restriction and request a proper review.",
  wa_message: "Hi, my ad account / Business Manager was restricted and I'd like a review",
  body_html: `
<p><strong>Short answer:</strong> If your ad account or Business Manager was restricted, don't click "Request review" right away. Go to Business Support Home (formerly Account Quality) first, see exactly which asset was restricted and why, fix what you can, and only then submit an organized review request. Only an admin of the account can submit it.</p>

<h2>First: what exactly was restricted?</h2>
<table>
<thead><tr><th>Asset</th><th>What it means</th><th>Impact</th></tr></thead>
<tbody>
<tr><td>Ad account</td><td>You can't run ads from this account</td><td>Other assets usually keep working</td></tr>
<tr><td>Business Manager (Business Portfolio)</td><td>A restriction on the whole business</td><td>Every ad account under it may be affected</td></tr>
<tr><td>The admin's personal profile</td><td>Restricted from advertising</td><td>Can't manage ads in any business</td></tr>
<tr><td>Facebook Page</td><td>Page restricted from advertising</td><td>Organic posting usually continues</td></tr>
</tbody></table>
<p>To see this: Meta Business Suite > All tools > Business Support Home, or facebook.com/accountquality. It shows which assets are restricted, the reason, and available actions.</p>

<h2>Common reasons ad accounts get restricted</h2>
<ul>
<li><strong>A hacked admin.</strong> One compromised admin profile can get the whole business restricted.</li>
<li><strong>Repeatedly rejected ads</strong> – especially in sensitive categories: health, finance, result promises, before/after.</li>
<li><strong>Payment issues:</strong> declined card, unpaid balance, card changed many times.</li>
<li><strong>Suspicious activity:</strong> a new account spending fast, frequent detail changes, logins from different countries.</li>
<li><strong>Business verification</strong> failed or incomplete.</li>
<li><strong>A landing page</strong> that violates policy – even if the ad itself is fine.</li>
</ul>

<h2>The right way to request a review</h2>
<ol>
<li><strong>Diagnose.</strong> In Business Support Home, open the restricted asset and read the reason and "What you can do".</li>
<li><strong>Fix before appealing.</strong> Delete problematic ads, fix the landing page, settle payment, remove unknown admins and turn on 2FA for all admins.</li>
<li><strong>Verify.</strong> If asked for identity or business verification, complete it with documents that exactly match your business details.</li>
<li><strong>Request review</strong> from within the asset. If there's a text field, keep it short and factual: what the business is, what you fixed, and why the restriction is likely a mistake.</li>
<li><strong>Wait without extra "fixes".</strong> Many changes during review can look suspicious.</li>
</ol>

<h2>Sample review request</h2>
<blockquote>Hello, our ad account [ID] under business [name, ID] was restricted on [date]. We are a [type of business] advertising [products/services]. We reviewed our recent ads and landing page, removed [what you changed], enabled two-factor authentication for all admins, and verified our payment method. We believe the restriction was applied in error and kindly request a manual review. Thank you.</blockquote>
<p>Adapt it to what actually happened and what you actually fixed. A generic request that ignores the reason Meta gave gets rejected faster.</p>

<h2>How long does a review take?</h2>
<p>There's no fixed time – some are answered within a day, others take weeks. Meanwhile you can keep posting organically, and if you have another healthy ad account in the same business you can usually keep using it. Don't move the same campaigns to another account to "get around" the restriction.</p>

<h2>What not to do</h2>
<ul>
<li><strong>Don't immediately open a new Business Manager and ad account.</strong> Meta may see it as evading the restriction – a fast route to permanent disabling of everything.</li>
<li><strong>Don't buy or "rent" ad accounts</strong> from unofficial sources.</li>
<li><strong>Don't submit before fixing</strong> – review requests are limited, and each rejection makes the next one harder.</li>
<li><strong>Don't ignore it.</strong> Ad accounts left restricted for months are harder to recover.</li>
</ul>

<h2>A hacker took over your Business Manager</h2>
<p>A common scenario: a business owner clicks a "your Page will be disabled" message, the hacker gets in, adds themselves as admin and runs ads on the card.</p>
<ol>
<li>Block charges from Meta with your card issuer – immediately.</li>
<li>Recover the hacked admin's personal profile (see <a href="/en/blog/facebook-hacked-recovery/">Facebook hacked</a>).</li>
<li>Remove unknown admins, check connected partners and agencies, and replace the payment method.</li>
<li>If you were removed – there's an official route to recover a Business Manager; prove ownership with Meta invoices, business documents and domain ownership.</li>
</ol>

<h2>Preventing the next one</h2>
<ul>
<li>At least two admins per asset, both with app-based 2FA.</li>
<li>Complete business verification, with identical details everywhere.</li>
<li>External managers (freelancers, agencies) as partners – not full admins.</li>
<li>A monthly review of people, accounts and apps connected.</li>
<li>Never click "appeal" links in messages. Check status only in Business Support Home.</li>
</ul>

<h2>Help for businesses</h2>
<p>We work with Meta ad accounts day to day and know the common restriction causes and the fixes to make before requesting review. If your ad account or Business Manager is restricted, send us your case – see our <a href="/en/facebook-recovery/">Facebook and business account recovery page</a>.</p>`,
  faq: [
    { q: "Where can I see why my ad account was restricted?", a: "In Business Support Home (formerly Account Quality) – through Meta Business Suite or facebook.com/accountquality. It shows the restricted asset, the reason and available actions." },
    { q: "Who can request a review for a disabled ad account?", a: "Only an admin of the ad account." },
    { q: "Should I open a new ad account?", a: "Not as a first step. Opening new accounts while restricted can be treated as evasion and lead to a wider shutdown." },
    { q: "A hacker is running ads on my card. What first?", a: "Block the charges with your card issuer. Then recover access and remove unknown admins." },
    { q: "Does organic posting continue when the ad account is restricted?", a: "In most cases yes. An advertising restriction doesn't block organic posting unless the whole business was disabled." }
  ]
},
{
  slug: "meta-support-contact-israel",
  title: "Facebook, Instagram and WhatsApp Customer Service: Is There a Phone Number?",
  seo_title: "Facebook & Instagram Customer Service – Is There a Phone Number?",
  meta_description: "Looking for a Facebook, Instagram or WhatsApp customer service phone number? There isn't one – and numbers claiming to be Meta support may be scams. Here are the real ways to reach Meta.",
  excerpt: "Why there's no Facebook phone number, what actually works – Help Center, chat, Meta Verified and advertiser support – and how not to fall for scammers.",
  wa_message: "Hi, I tried to reach Facebook/Instagram support and need help with my account",
  body_html: `
<p><strong>Short answer:</strong> Meta – Facebook, Instagram and WhatsApp – doesn't have a general public customer service phone number. According to Meta itself, phone numbers presented as "Meta support" may be scams. You reach them through the Help Center and the recovery flows inside the apps, and Meta Verified subscribers and advertisers also get chat with an agent.</p>

<h2>Why is there no Facebook phone number?</h2>
<p>Meta's platforms have billions of users, and support is built around automated tools, forms and in-app recovery flows. Meta says it has no general public phone number for customer service, and that specialized phone support may exist only for certain products or regions. In other words: if you found a "Facebook support number" on Google – don't call it.</p>

<h2>The real ways to contact Meta</h2>
<table>
<thead><tr><th>Channel</th><th>Who it's for</th><th>How to get there</th></tr></thead>
<tbody>
<tr><td>Help Center</td><td>Everyone</td><td>App menu: Help & Support > Help Center</td></tr>
<tr><td>Recovery flows</td><td>Hacked accounts or lost access</td><td>facebook.com/hacked, instagram.com/hacked, or "Forgot password?" on the login screen</td></tr>
<tr><td>AI support assistant</td><td>Some users</td><td>Shown in the Help Center when available for your account</td></tr>
<tr><td>Support Inbox</td><td>Anyone who reported or appealed</td><td>Help & Support > Support Inbox – that's where replies arrive</td></tr>
<tr><td>Meta Verified</td><td>Paid subscribers</td><td>Chat and email support, from account settings</td></tr>
<tr><td>Business and advertiser support</td><td>Accounts with active advertising</td><td>Meta Business Suite > Help, or Business Support Home</td></tr>
</tbody></table>

<h2>What to do by problem</h2>
<ul>
<li><strong>Hacked account:</strong> you don't need to "talk to someone" – you need the recovery flow. See <a href="/en/blog/facebook-hacked-recovery/">Facebook hacked</a> and <a href="/en/blog/instagram-hacked-what-to-do/">Instagram hacked</a>.</li>
<li><strong>Account disabled:</strong> the appeal is submitted from the disabled-account screen itself. See our <a href="/en/blog/disabled-account-appeal/">appeal guide</a>.</li>
<li><strong>Ad account or Business Manager:</strong> this is where chat with an agent is usually available. See <a href="/en/blog/business-manager-ad-account-blocked/">Business Manager restricted</a>.</li>
<li><strong>WhatsApp:</strong> in the app – Settings > Help > Contact us. For bans – "Request a review" on the ban screen. See <a href="/en/blog/whatsapp-account-recovery-guide/">WhatsApp account recovery</a>.</li>
</ul>

<h2>How to write a support request that gets an answer</h2>
<ul>
<li><strong>One focused request.</strong> Ten requests about the same issue don't speed anything up.</li>
<li><strong>Username, account URL or ad account ID</strong> – in the first line.</li>
<li><strong>What happened and when:</strong> approximate date and time, what changed (email, phone, content posted).</li>
<li><strong>What you've already tried:</strong> password reset, facebook.com/hacked, selfie verification – so they don't send you back to the same place.</li>
<li><strong>Screenshots</strong> of error messages, if you can attach them.</li>
</ul>

<h2>Meta Verified – worth paying to talk to an agent?</h2>
<p>The subscription gives access to support chat and email. For an active, important business account it can be useful insurance – before something happens. But there's no guaranteed outcome: plenty of subscribers report support couldn't restore a disabled account. And on an account that's already hacked or disabled, you usually can't subscribe at all.</p>

<h2>How to spot fake "Facebook support"</h2>
<ul>
<li><strong>A phone number</strong> presented as Facebook/Instagram/WhatsApp customer service – almost certainly fake.</li>
<li><strong>Someone DMing you</strong> as "Meta Support" or "the security team" – Meta doesn't reach out like that.</li>
<li><strong>Requests for your password, a verification code</strong> or to install a remote-access app.</li>
<li><strong>Payment in crypto, gift cards or wire transfer</strong> to "unlock" an account.</li>
<li><strong>Comments under posts</strong> recommending an "expert who got my account back in an hour".</li>
</ul>
<p>If you were scammed, you can report it to the FTC at ReportFraud.ftc.gov.</p>

<h2>What about services like ours?</h2>
<p>We're not Meta and don't pretend to be – we're an independent service that knows the official routes and guides you through them, from your own device. We never ask for your password or a code, and we quote a price before starting. If you've tried the channels above and got stuck, <a href="/en/">send us your case</a> for a review. If it's simple, we'll tell you to do it yourself.</p>`,
  faq: [
    { q: "Does Facebook have a customer service phone number?", a: "No. According to Meta, it has no general public customer service phone number, and numbers presented as such may be scams." },
    { q: "How do I talk to an Instagram agent?", a: "Usually only through Meta Verified (paid) or, for advertisers, through business support. Other users go through the Help Center and recovery flows." },
    { q: "Is there WhatsApp customer service?", a: "There's in-app contact: Settings > Help > Contact us. There's no customer service phone number." },
    { q: "Someone contacted me as Meta Support. Is it real?", a: "Almost never. Meta doesn't DM users asking for details or threatening to disable accounts. Check your status only inside the app." },
    { q: "Where do I see replies to my report or appeal?", a: "In the Support Inbox under Help & Support." }
  ]
},
{
  slug: "impersonation-instagram-facebook",
  title: "Someone Is Impersonating You on Instagram or Facebook? How to Report and Remove the Fake Account",
  seo_title: "Someone Impersonating You on Instagram / Facebook – What to Do",
  meta_description: "Someone created a fake account using your name or your business? How to report impersonation on Instagram and Facebook – even without an account – what documents you need, and how to protect your followers.",
  excerpt: "Reporting an impersonator from the app or by form, what Meta asks for to verify you, and what to do in the meantime.",
  wa_message: "Hi, someone is impersonating me / my business on social media and I need help",
  body_html: `
<p><strong>Short answer:</strong> If someone is impersonating you on Instagram or Facebook, report the account from the app and choose "Pretending to be me". If you don't have an account or can't access yours, there's an impersonation report form in the Help Center – you'll be asked to verify your identity, usually with an ID. Reports are anonymous: the impersonator won't see who reported them.</p>

<h2>Impersonation or hack? Check first</h2>
<table>
<thead><tr><th>What's happening</th><th>What it is</th><th>Where to go</th></tr></thead>
<tbody>
<tr><td>A new account with your photos and name, while your own account is still yours</td><td>Impersonation</td><td>This guide</td></tr>
<tr><td>You can't access your account and someone is posting on it</td><td>Hack</td><td><a href="/en/blog/instagram-hacked-what-to-do/">Instagram hacked</a> / <a href="/en/blog/facebook-hacked-recovery/">Facebook hacked</a></td></tr>
</tbody></table>

<h2>Reporting impersonation on Instagram</h2>
<ol>
<li>Go to the impersonator's profile, tap the three dots > Report.</li>
<li>Choose that the account is pretending to be someone, then who: you, someone you follow, a public figure or a business.</li>
<li>Follow the on-screen instructions.</li>
</ol>
<p><strong>No account, or the impersonator blocked you?</strong> According to Instagram's Help Center, you can use the "Report an Impersonation Account on Instagram or Threads" form, where you'll be asked to upload an ID. Instagram says the ID is stored securely and deleted within 30 days. If someone is impersonating a person you're authorized to represent – such as your child – use the same form.</p>

<h2>Reporting impersonation on Facebook</h2>
<ol>
<li>On the impersonator's profile: three dots > Find support or report.</li>
<li>Choose "Pretending to be someone", then "Me" (or a friend, public figure, business).</li>
<li>Without a Facebook account, or if you lost access – the Help Center has a form to report an impostor account.</li>
<li>Track the status in your Support Inbox, under reports about others.</li>
</ol>

<h2>Someone is impersonating your business</h2>
<p>Common pattern: a fake page with your logo offering a "sale", taking payment and disappearing.</p>
<ul>
<li><strong>Report business impersonation</strong> through the same routes, with proof you own the business (website, business registration).</li>
<li><strong>If they use your logo or photos</strong> – you can also file a trademark or copyright report. Unlike a regular impersonation report, these aren't anonymous.</li>
<li><strong>Post on your real account</strong> a story or pinned post: "This is our only account – we'll never ask for payment by DM."</li>
<li><strong>If customers paid the impersonator</strong> – they should report it to their card issuer and to the FTC (ReportFraud.ftc.gov), and keep screenshots.</li>
</ul>

<h2>How to file a report that gets accepted</h2>
<ul>
<li><strong>A clear, valid ID</strong> whose name matches your real account.</li>
<li><strong>The exact link to the fake account</strong> – not just the username, since impersonators change names.</li>
<li><strong>A separate report for each fake account</strong>, if there are several.</li>
<li><strong>If the impersonator is also asking people for money</strong>, say so – impersonation used for fraud is treated more seriously.</li>
<li><strong>Patience:</strong> review usually takes a few days. Check the status in the Support Inbox rather than reporting again.</li>
</ul>

<h2>What to do while the report is under review</h2>
<ul>
<li><strong>Don't contact the impersonator</strong> or threaten them. It doesn't help and can escalate.</li>
<li><strong>Ask friends to report too</strong> – but not en masse with identical text; real reports from people who know you work better.</li>
<li><strong>Document:</strong> username, link, screenshots of messages sent in your name.</li>
<li><strong>Strengthen your real account:</strong> complete bio, link to your website, and for a business, Meta business verification – so it's easy to tell them apart.</li>
</ul>

<h2>When help makes sense</h2>
<p>If the report was rejected, the impersonator keeps opening new accounts, or it's hurting your business – we help build a well-documented report with the right evidence and lock down your real accounts. <a href="/en/">Send us your case</a>.</p>`,
  faq: [
    { q: "Can I report impersonation on Instagram without an account?", a: "Yes. Instagram's Help Center has an impersonation report form, which also works if the impersonator blocked you." },
    { q: "Will the impersonator know I reported them?", a: "No. Impersonation reports are anonymous. Intellectual property reports, however, are not." },
    { q: "What documents are required?", a: "Usually an ID. According to Instagram, it's stored securely and deleted within 30 days." },
    { q: "Someone is impersonating my child. Can I report it?", a: "Yes. A parent or authorized representative can report through the impersonation form." },
    { q: "Someone is impersonating my business and taking customers' money. What do I do?", a: "Report business impersonation, post a warning on your real account, and affected customers should contact their card issuer and report to the FTC." }
  ]
},
{
  slug: "verification-code-not-requested",
  title: "Got a Verification Code You Didn't Request? What It Means and What to Do Now",
  seo_title: "Got a Verification Code You Didn't Request? What to Do",
  meta_description: "Received a WhatsApp, Instagram or Facebook verification code you didn't request? Someone is trying to get into your account. What to do in the next five minutes to stop them.",
  excerpt: "An SMS code you didn't ask for is an early warning. What it means, what not to do, and how to close the door before a hack.",
  wa_message: "Hi, I received a verification code I didn't request and want to make sure my account is safe",
  body_html: `
<p><strong>Short answer:</strong> A verification code you didn't request usually means someone entered your phone number or account details and is trying to log in – sometimes by mistake, often on purpose. <strong>Never share the code with anyone</strong>, not even a friend. Change your password, turn on two-factor authentication, and check who's logged in. As long as the code stays with you, they don't get in.</p>

<h2>Why you get a code you didn't request</h2>
<ul>
<li><strong>A takeover attempt:</strong> someone is trying to log in to your account from another device. The most common reason, especially on WhatsApp.</li>
<li><strong>Someone knows your password:</strong> on Instagram and Facebook with SMS two-factor authentication, a code is only sent after someone enters the correct password. That means your password has leaked.</li>
<li><strong>A typo:</strong> someone mistyped your number. It happens – but if it keeps happening, it's not a typo.</li>
<li><strong>A recycled number:</strong> if your number used to belong to someone else, codes may arrive for their accounts.</li>
</ul>

<h2>What to do now – by app</h2>
<table>
<thead><tr><th>Where the code came from</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>WhatsApp</td><td>Don't share it. Turn on two-step verification with a PIN and recovery email (Settings > Account). Check Linked devices.</td></tr>
<tr><td>Instagram</td><td>Change your password in the app, turn on 2FA with an authenticator app, and check in Accounts Center which devices logged in.</td></tr>
<tr><td>Facebook</td><td>Same: new password, 2FA, and review "Where you're logged in" – log out any unfamiliar device.</td></tr>
</tbody></table>
<p>If your email is also used to log in, change it and turn on 2FA there too. Whoever controls your email can reset almost any account.</p>

<h2>The classic scam: "I sent you a code by mistake"</h2>
<p>Right after the code arrives, a message follows – often from a friend or relative whose account was already hacked: "I sent you a code by mistake, can you forward it?" Once you forward it, the hacker is in your account, and uses it to try the same trick on all your contacts. The rule is simple: <strong>verification codes are never shared. Ever. With anyone.</strong> No real service, including Meta, will ask for one.</p>

<h2>Already shared the code?</h2>
<ol>
<li><strong>WhatsApp:</strong> reinstall and verify your number – the new SMS code logs the hacker out. If asked for a PIN you didn't set, see <a href="/en/blog/whatsapp-account-recovery-guide/">WhatsApp account recovery</a>.</li>
<li><strong>Instagram / Facebook:</strong> try to change your password immediately. If you've already lost access – <a href="/en/blog/instagram-hacked-what-to-do/">Instagram hacked</a> or <a href="/en/blog/facebook-hacked-recovery/">Facebook hacked</a>.</li>
<li><strong>Warn your contacts</strong> by phone or another app: no money, no codes.</li>
</ol>

<h2>How to check who's logged in to your accounts</h2>
<ul>
<li><strong>WhatsApp:</strong> Settings > Linked devices. Log out any computer or tablet you don't recognize.</li>
<li><strong>Instagram and Facebook:</strong> Accounts Center > Password and security > Where you're logged in. You'll see device, approximate location and time. Unknown device – log it out.</li>
<li><strong>Your email:</strong> Gmail and Outlook show recent activity and devices. Check there too, since email can reset everything.</li>
<li><strong>Login alerts:</strong> turn on alerts for logins from new devices so you know immediately next time.</li>
</ul>

<h2>Preventing the next time</h2>
<ul>
<li>Two-factor authentication on every app – on Instagram and Facebook, an authenticator app beats SMS.</li>
<li>A unique password for each account, and a password manager.</li>
<li>A carrier PIN or SIM lock to protect against SIM swapping.</li>
<li>A monthly check of logged-in devices on every account.</li>
</ul>

<h2>Want us to check for you?</h2>
<p>If codes keep coming, or you're not sure whether someone's already in – we go through your accounts with you and lock them down, without asking for passwords. <a href="/en/">Talk to us</a>.</p>`,
  faq: [
    { q: "I got a WhatsApp code I didn't request. Was I hacked?", a: "Not yet – as long as you didn't share the code. It means someone is trying to log in with your number. Don't share it and turn on two-step verification." },
    { q: "I got an Instagram code without trying to log in. What does it mean?", a: "If you use SMS two-factor authentication, someone probably entered your correct password. Change it immediately." },
    { q: "A friend asked me to forward a code sent to me by mistake. What do I do?", a: "Don't forward it. It's a common scam, and your friend's account was probably hacked. Call them to check." },
    { q: "I shared the code. What now?", a: "On WhatsApp – re-verify your number to log the hacker out. On Instagram and Facebook – change your password, and if you've lost access, go to the recovery flow." },
    { q: "Codes keep arriving every day. Is it dangerous?", a: "Yes, it means someone keeps trying. Two-step verification with a PIN or authenticator app blocks them even if they have your number or password." }
  ]
},
{
  slug: "meta-support-phishing-page-disabled",
  title: "Got a \"Your Page Will Be Disabled\" Message? This Is the Meta Support Scam Targeting Businesses",
  seo_title: "\"Your Page Will Be Disabled\" – The Meta Support Phishing Scam",
  meta_description: "A message from 'Meta Support' saying your business Page will be disabled in 24 hours? It's almost always phishing. How to spot it, what to do if you clicked, and how to protect your Page.",
  excerpt: "The scam behind most business Page takeovers: how it works, how to spot it, and what to do if you fell for it.",
  wa_message: "Hi, I clicked a Meta Support message and my business Page is at risk / was hacked",
  body_html: `
<p><strong>Short answer:</strong> A message from "Meta Business Support" or "Meta Page Support" claiming your Page will be disabled within 24 hours and asking you to click an "appeal" link is almost always phishing. The link leads to a fake page that steals your password and 2FA code, and then the hackers take over your Page and run ads on your card. Don't click. Check your Page status only from inside Facebook.</p>

<h2>How the scam works</h2>
<ol>
<li><strong>A message arrives</strong> in Messenger, as a comment on a post or by email, from an official-sounding name: Meta Business Support, Page Support, Compliance Team.</li>
<li><strong>It threatens and pressures:</strong> "Your Page violated copyright", "This is a final warning", "You have 24 hours".</li>
<li><strong>There's an appeal link</strong> – to a page that looks just like Meta's, with the logo, colors and even a padlock in the address bar.</li>
<li><strong>The page asks for</strong> your password, then your two-factor code.</li>
<li><strong>Within minutes:</strong> they log in, change the password, remove you as admin, rename the Page and run ads on your payment method.</li>
</ol>

<h2>How to tell it's fake</h2>
<table>
<thead><tr><th>Sign</th><th>Why it's suspicious</th></tr></thead>
<tbody>
<tr><td>It came from a Page or profile, not a Facebook notification</td><td>Real Page status alerts appear in Business Support Home and notifications, not in chat</td></tr>
<tr><td>Time pressure ("24 hours", "final warning")</td><td>Urgency is phishing's main tool</td></tr>
<tr><td>A shortened link or an address that isn't facebook.com / meta.com</td><td>Phishing pages sit on foreign domains or link shorteners</td></tr>
<tr><td>A request for a verification code</td><td>No real appeal process asks you to type a code on an outside site</td></tr>
<tr><td>A PDF "with the violation details"</td><td>A newer version of the same scam</td></tr>
</tbody></table>

<h2>What names these messages use</h2>
<p>The scam keeps changing, but the names repeat: Meta Business Support, Meta Page Support, Compliance Department, Compliance Implementation Team, Brand Content, "Meta Security Team". Sometimes the name has a small typo, or a Meta logo as the profile picture. The claims repeat too: copyright violation, trademark violation, "repeated reports on your Page", or an offer to "verify your Page and get a blue badge". What they all share: urgency, a threat and a link.</p>

<h2>How to check whether your Page really has a problem</h2>
<p>Not through the link. Go yourself to Meta Business Suite > Business Support Home (or facebook.com/accountquality). If there's a real restriction, it shows there, with the reason and options. If everything's fine there – the message is fake. Delete it and report it.</p>

<h2>Already clicked and entered your details?</h2>
<ol>
<li><strong>If you still have access:</strong> change your password immediately, log out all devices (in Accounts Center), and turn on app-based 2FA.</li>
<li><strong>Check admins:</strong> in Business Manager and Page settings, remove anyone or any partner you didn't add.</li>
<li><strong>Block charges:</strong> call your card issuer and replace the payment method on the ad account.</li>
<li><strong>If you've lost access:</strong> go to the hacked-account recovery route – <a href="/en/blog/facebook-hacked-recovery/">Facebook hacked</a> – and to Page and Business Manager recovery – <a href="/en/blog/business-manager-ad-account-blocked/">Business Manager restricted</a>.</li>
<li><strong>Document everything:</strong> a screenshot of the message, the link, login time, charges.</li>
</ol>

<h2>Protecting your business Page in advance</h2>
<ul>
<li><strong>At least two admins</strong>, both with app-based 2FA (not SMS).</li>
<li><strong>Freelancers and agencies as partners</strong> through Business Manager, not full admins on their personal profiles.</li>
<li><strong>A spending limit</strong> on the ad account, and a payment method with alerts.</li>
<li><strong>A team rule:</strong> nobody clicks "appeal" links from messages. Status is checked only in Business Support Home.</li>
</ul>

<h2>Need help now?</h2>
<p>If the hackers already took the Page or are running ads, every hour costs money. We work with Meta business accounts day to day and help recover Pages, Business Managers and ad accounts. <a href="/en/facebook-recovery/">Details and contact</a>.</p>`,
  faq: [
    { q: "I got a message from Meta Business Support saying my Page will be disabled. Is it real?", a: "Almost never. Check your Page status only in Business Support Home inside Facebook. If there's no restriction there, the message is fake." },
    { q: "How does Facebook actually notify you about a Page violation?", a: "Through notifications inside Facebook and Business Support Home – not through a chat message asking you to click a link and type your password." },
    { q: "I clicked the link but didn't enter anything. Am I at risk?", a: "The risk is lower, but change your password, make sure 2FA is on, and check logged-in devices." },
    { q: "The hackers are running ads on my card. What first?", a: "Block the charges with your card issuer. Then recover access and remove unknown admins." },
    { q: "How do I prevent this in a business with several employees?", a: "Two admins with 2FA, outside workers as partners only, and a rule that nobody clicks appeal links from messages." }
  ]
},
{
  slug: "recover-deleted-instagram-facebook-account",
  title: "Recovering a Deleted Instagram or Facebook Account – What You Can Get Back and Until When",
  seo_title: "Recover a Deleted Instagram / Facebook Account – Time Limits",
  meta_description: "Deleted your Instagram or Facebook account, or it was deleted? You have 30 days to cancel a deletion you requested. Deletion vs. deactivation vs. disabled for violations – and what to do in each case.",
  excerpt: "The 30 days in which you can cancel a deletion, what happens after, and what to do when someone else deleted your account.",
  wa_message: "Hi, my account was deleted and I want to check if it can be recovered",
  body_html: `
<p><strong>Short answer:</strong> If you requested deletion of your Instagram or Facebook account, you have 30 days to cancel: just log in and choose to keep the account. According to Instagram's Help Center, after 30 days the account and all your information are permanently deleted and can't be retrieved. If the account was "deleted" for breaking the rules, it's actually disabled – and there's a separate appeal route.</p>

<h2>First: what exactly happened to the account?</h2>
<table>
<thead><tr><th>Status</th><th>What it means</th><th>Can you get it back?</th></tr></thead>
<tbody>
<tr><td>Temporarily deactivated by you</td><td>Hidden, not deleted</td><td>Yes, any time – just log in</td></tr>
<tr><td>Deletion requested, under 30 days</td><td>Scheduled for deletion</td><td>Yes – log in and cancel</td></tr>
<tr><td>Deletion requested, over 30 days</td><td>Permanently deleted</td><td>Almost never</td></tr>
<tr><td>Disabled for violations</td><td>Suspended or disabled</td><td>Through an appeal, within the time allowed</td></tr>
<tr><td>A hacker deleted the account</td><td>A deletion request you didn't make</td><td>Yes if still within 30 days – but you need to regain access first</td></tr>
</tbody></table>

<h2>How to cancel a deletion within 30 days</h2>
<ol>
<li>Open the app or website and log in with the account's username and password.</li>
<li>You'll see a notice that the account is scheduled for deletion. Choose to keep the account.</li>
<li>The account, photos and followers come back as they were.</li>
</ol>
<p>Note: according to Meta, you can't cancel a deletion that was scheduled because of violations. And on Instagram, after deletion the username may be freed up for someone else to take.</p>

<h2>What happens during the 30 days</h2>
<ul>
<li><strong>The account is hidden:</strong> others can't see the profile, posts or comments.</li>
<li><strong>Nothing is deleted yet:</strong> cancel in time and photos, followers and messages come back.</li>
<li><strong>Subscriptions and payments</strong> tied to the account may keep charging, so check them separately.</li>
<li><strong>Business accounts:</strong> if a Page or ad account is managed only through the deleted profile, it may be left without an admin – another reason to keep a backup admin.</li>
</ul>

<h2>Don't remember the password for an account scheduled for deletion</h2>
<p>Reset it as usual on the login screen ("Forgot password?") via the email or phone on the account, then log in and cancel. Just do it before the 30 days are up.</p>

<h2>A hacker deleted your account</h2>
<p>Some hackers request deletion after taking over. If 30 days haven't passed, the account still exists – but you need to regain access through the hacked-account route first, and only then cancel the deletion. Time is critical here. See <a href="/en/blog/instagram-hacked-what-to-do/">Instagram hacked</a> and <a href="/en/blog/facebook-hacked-recovery/">Facebook hacked</a>.</p>

<h2>"Deleted" but you got a violation notice</h2>
<p>That's not a regular deletion but disabling. You appeal from the disabled-account screen, within a time limit. If the appeal is rejected or time runs out, it's permanent. Full details in our <a href="/en/blog/disabled-account-appeal/">disabled account appeal guide</a>.</p>

<h2>More than 30 days have passed – anything to do?</h2>
<ul>
<li>The account itself almost certainly won't come back.</li>
<li>If you downloaded a copy of your information in the past, your photos are saved.</li>
<li>Photos you posted are often still in your phone gallery, Google Photos or iCloud.</li>
<li>If you open a new account, check whether your old username is still available.</li>
<li>Beware of anyone promising to "restore an account deleted months ago" – it's a promise no one can keep.</li>
</ul>

<h2>How not to end up here again</h2>
<ul>
<li>If you want a break – deactivate, don't delete.</li>
<li>Download a copy of your information every few months, especially for a business account.</li>
<li>Two-factor authentication, so a hacker can't get in and delete it.</li>
</ul>

<h2>Not sure what state your account is in?</h2>
<p>If you don't know whether the account was deleted, disabled or hacked – send us a screenshot of what you see, and we'll tell you honestly whether there's anything to do and what you can do yourself. <a href="/en/">Contact us on WhatsApp</a>.</p>`,
  faq: [
    { q: "Can I recover an Instagram account I deleted?", a: "Yes, within 30 days of the deletion request – log in and choose to keep the account. After 30 days it's permanently deleted." },
    { q: "Can I recover a permanently deleted Facebook account?", a: "Almost never. After the cancellation window, the account and information are deleted." },
    { q: "What's the difference between deactivating and deleting?", a: "Deactivating only hides the account and you can return any time. Deleting becomes final after 30 days." },
    { q: "A hacker deleted my account. What do I do?", a: "If 30 days haven't passed, regain access through the hacked-account route and then cancel the deletion. Act fast." },
    { q: "My account was deleted for a violation. Can I cancel it?", a: "Not through a regular deletion cancellation. That's disabling, and you appeal it from the disabled-account screen." }
  ]
}
]);
