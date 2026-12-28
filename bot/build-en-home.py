#!/usr/bin/env python3
"""Builds en/index.html from the Hebrew homepage (index.html): same CSS and markup, LTR, English copy.
Run after any change to index.html:  python3 bot/build-en-home.py
"""
import re, json, urllib.parse, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / "index.html").read_text(encoding="utf-8")
WA = "972502843811"
def wa(msg): return f"https://wa.me/{WA}?text={urllib.parse.quote(msg + chr(10) + 'I\'m located in (US state / Canadian province): ')}"

# ---------- text nodes / attributes: Hebrew -> English ----------
T = {
 "The Gray Dome – שחזור חשבונות פייסבוק, אינסטגרם ווואטסאפ": "The Gray Dome – Facebook, Instagram & WhatsApp Account Recovery Help",
 "שירות עצמאי": "Independent service",
 "שירותי שחזור": "Recovery services",
 "אודות": "About",
 "איך זה עובד": "How it works",
 "מדריכים": "Guides",
 "בדיקת זכאות חינם": "Free case review",
 "נציגי שירות זמינים עכשיו - מענה תוך דקות": "Real people on WhatsApp – fast replies",
 "החשבון שלך נחסם או הושבת?": "Account hacked, banned or disabled?",
 "אנחנו": "Let's",
 "נחזיר אותו": "get it back",
 "צוות המומחים שלנו מתמחה בשחזור חשבונות אינסטגרם, פייסבוק ווואטסאפ שנחסמו, הושבתו או נפרצו. אנחנו מלווים אותך צעד אחר צעד בתהליכי השחזור והערעור הרשמיים של Meta – במהירות ובדיסקרטיות מלאה.":
   "We specialize in Instagram, Facebook and WhatsApp accounts that were hacked, banned or disabled. We guide you step by step through Meta's official recovery and appeal processes – quickly, privately, and without ever asking for your password.",
 "דברו איתנו עכשיו - בדיקה ללא עלות": "Talk to us now – free case review",
 "ראו את השירותים שלנו ↓": "See our services ↓",
 "פייסבוק · אינסטגרם · וואטסאפ": "Facebook · Instagram · WhatsApp",
 "פרטיות מלאה - ללא צורך בסיסמאות": "Full privacy – no passwords needed",
 "ליווי בתהליכים הרשמיים": "Guidance through the official processes",
 "3 פלטפורמות": "3 platforms",
 "מחיר מראש": "Price up front",
 "בלי הפתעות": "No surprises",
 "0 סיסמאות": "0 passwords",
 "לא מבקשים סיסמה או קוד": "We never ask for a password or code",
 "עסקים": "Businesses",
 "ביזנס מנג'ר וחשבונות מודעות": "Business Manager & ad accounts",
 "שירותי שחזור מקצועיים": "Professional recovery services",
 "פתרונות מותאמים לכל סוג בעיה": "A solution for every kind of problem",
 "לא משנה מה קרה לחשבון שלך - אנחנו יודעים איך להחזיר אותו. הנה הפתרונות שלנו:": "Whatever happened to your account, there's usually an official path back. Here's how we help:",
 "שחזור מהשבתות וחסימות": "Disabled & banned accounts",
 "החשבון הושבת? נחסם? קיבלת הודעה שהחשבון הופסק? אנחנו מתמחים בשחרור חשבונות שנחסמו על ידי המערכת האוטומטית של Meta - גם כשהערעור שלך נדחה.":
   "Account disabled, suspended or banned? We prepare and guide appeals for accounts flagged by Meta's automated systems – including after a first appeal was rejected.",
 "בדיקת היתכנות ללא עלות": "Free eligibility check",
 "שחרור חשבונות שנחסמו או הושבתו על ידי המערכת": "Appeals for accounts disabled or suspended by automated systems",
 'טיפול בערעורים שנדחו ע"י הבוט האוטומטי': "Second-round appeals after an automated rejection",
 "העברת המקרה לבדיקה ידנית של נציג אנושי": "A documented case that requests a manual review",
 "מעקב צמוד עד לשחרור מלא של החשבון": "Close follow-up until there's a final answer",
 "דברו עם נציג שירות": "Talk to us",
 "ניתוק פורצים ושחזור גישה": "Hacked accounts & lost access",
 "מישהו פרץ לחשבון שלך, החליף מייל וסיסמה ואת/ה לא מצליח/ה להיכנס? אנחנו ננתק את הפורץ ונחזיר לך את השליטה המלאה על החשבון.":
   "Someone hacked your account, changed the email and password, and you can't log in? We guide you through the official routes to lock the hacker out and take back full control.",
 "ניתוק מיידי של פרטי גישה זרים מהחשבון": "Removing unknown logins, devices and contact details",
 "הסרת אימות דו-שלבי שהפורץ הגדיר, דרך מסלולי האימות הרשמיים": "Removing hacker-enabled 2FA through official verification routes",
 "השבת פרטי הגישה המקוריים שלך": "Restoring your own email, phone and password",
 "הקשחת אבטחה למניעת פריצות עתידיות": "Security hardening to prevent the next hack",
 "שחזור נכסים עסקיים ומנהלי מודעות": "Business assets & ad accounts",
 "חשבון המודעות הוגבל? הגישה ל-Business Manager ננעלה? הבעלות על הנכס הדיגיטלי נחטפה? אנחנו נחזיר לך את השליטה המלאה.":
   "Ad account restricted? Locked out of Business Manager? Page taken over? We help you regain control of your business assets.",
 "שחרור חשבונות מודעות מוגבלים ומושבתים": "Restricted and disabled ad accounts",
 "פתרון בעיות אימות זהות עסקי (Business Verification)": "Business Verification problems",
 "החזרת שליטה על דפים עסקיים ונכסי פרסום": "Regaining control of business Pages and ad assets",
 "ייעוץ למניעת חסימות עתידיות": "Advice to prevent future restrictions",
 "למה דווקא אנחנו": "Why us",
 "ניסיון מוכח בשחזור חשבונות מול Meta": "Hands-on experience with Meta account recovery",
 "כשהכלים הרגילים לא עובדים והמענה האוטומטי דוחה אותך שוב ושוב, אנחנו יודעים בדיוק איך להגיע לנציג אנושי ולפתור את הבעיה.":
   "When the standard tools don't work and automated replies keep rejecting you, what matters is knowing which official route to use, what to submit and how to word it.",
 "היכרות עמוקה עם מסלולי התמיכה": "Deep knowledge of the support routes",
 "אנחנו מכירים את כל מסלולי השחזור והערעור הרשמיים של Meta – גם אלה שקשה למצוא – ומכינים תיק מסודר, עם הוכחות וניסוח נכון, שמגדיל את הסיכוי לתשובה חיובית.":
   "We know Meta's official recovery and appeal routes – including the hard-to-find ones – and prepare an organized case with proof and the right wording to improve your chances.",
 "מענה אנושי - לא בוט": "A real person, not a bot",
 "הבעיה המרכזית שלך היא שאתה תקוע מול מערכת אוטומטית. אנחנו מעבירים את המקרה שלך לנציג אנושי שבאמת יכול לעזור.":
   "You're stuck in front of automated systems. On our side you talk to a real person from the first message to the final answer.",
 "דיסקרטיות ואבטחת מידע מלאה": "Full discretion & data security",
 "אנחנו לא מבקשים ולא צריכים את הסיסמה שלך. כל התהליך מתנהל דרך מנגנוני אימות רשמיים של Meta.": "We don't ask for or need your password. Everything runs through Meta's official verification mechanisms.",
 "פרוטוקול עבודה מאובטח": "Secure work protocol",
 "כל פעולות השחזור נעשות לפי ההנחיות הרשמיות של Meta, מהמכשיר שלך, כדי להחזיר את החשבון עם התוכן והעוקבים.":
   "Every recovery step follows Meta's official guidance, from your own device, to bring the account back with its content and followers.",
 "שירות עצמאי – לא קשור ל-Meta": "Independent – not affiliated with Meta",
 "הסיפור שלנו": "Our story",
 "בר ליאון": "Bar Leon",
 "מנכ״ל ומייסד The Gray Dome": "CEO & Founder, The Gray Dome",
 "בר ליאון מקדיש את שנותיו האחרונות לשיפור ולהעלאת איכות שירותי השחזור והתמיכה מול פלטפורמות Meta. מתוך הבנה עמוקה של הכאב שחווים בעלי עסקים ויוצרי תוכן שמאבדים גישה לחשבון - הוא הקים את The Gray Dome עם מטרה אחת ברורה: לתת מענה מקצועי, מהיר ואמין.":
   "Bar Leon has spent recent years raising the standard of recovery and support services around Meta's platforms. Having seen how much business owners and creators lose when they're locked out, he founded The Gray Dome with one clear goal: professional, fast and reliable help.",
 "לאורך השנים, בר פיתח קשרים מקצועיים עם ערוצי תמיכה בכירים, בנה צוות מומחים מנוסה, והוביל את שחזורם של אלפי חשבונות שהושבתו, נחסמו או נפרצו. הגישה שלו מבוססת על שקיפות מלאה, עבודה לפי פרוטוקול מוסדר, ודיסקרטיות מוחלטת.":
   "His approach is built on full transparency, a clear working protocol and complete discretion – including telling clients honestly when a case can't be fixed, before they pay.",
 '"ראיתי מקרוב כמה אנשים נפגעים כשהחשבון שלהם נעלם מיום ליום. זו לא רק פלטפורמה - זו פרנסה, קהילה, ושנים של עבודה. המשימה שלנו היא לתת את הפתרון הכי מקצועי שאפשר, בזמן הכי קצר שאפשר."':
   '"I\'ve seen up close how much people lose when an account disappears overnight. It\'s not just a platform – it\'s income, community and years of work. Our job is to give the most professional solution possible, as fast as possible."',
 "דברו עם הצוות שלנו": "Talk to our team",
 "תהליך העבודה": "How it works",
 "3 שלבים פשוטים להחזרת החשבון": "3 simple steps to get your account back",
 "התהליך שלנו מהיר, מסודר ושקוף. ככה זה עובד:": "Our process is fast, organized and transparent:",
 "שלחו לנו הודעה בוואטסאפ": "Message us on WhatsApp",
 "ספרו לנו מה קרה ושלחו צילום מסך של ההודעה שקיבלתם. נבדוק את המקרה שלכם ללא כל עלות.": "Tell us what happened and send a screenshot of the notice you received. We'll review your case free of charge.",
 "אנחנו מכינים ומלווים": "We prepare and guide",
 "הצוות שלנו מכין את התיק ומלווה אותך בהגשה דרך ערוצי התמיכה הרשמיים של Meta, ועוקב איתך אחרי הטיפול עד הסוף.": "You get a fixed quote in USD. We prepare your case and guide you through submitting it via Meta's official routes, following up with you to the end.",
 "החשבון חוזר אליכם": "You get your account back",
 "החשבון משוחרר ומוחזר אליכם עם כל התוכן, העוקבים והנתונים. אנחנו גם מקשיחים את האבטחה.": "Once access is restored, we help you lock the account down so it doesn't happen again.",
 "מה עושים כשהחשבון נפרץ, נחסם או הושבת": "What to do when your account is hacked, banned or disabled",
 "מדריכים מעשיים בעברית – כולל מה אפשר לעשות לבד, לפני שמשלמים למישהו.": "Practical guides – including what you can do yourself before paying anyone.",
 "שחזור חשבון אינסטגרם": "Instagram account recovery",
 "פריצה, אימות דו-שלבי של הפורץ, סלפי והשבתה": "Hacks, hacker-enabled 2FA, video selfie, disabled accounts",
 "שחזור חשבון פייסבוק ועסקי": "Facebook & business account recovery",
 "פריצה, השבתה, עמוד עסקי וחשבון מודעות": "Hacks, disabled accounts, business Pages and ad accounts",
 "פרצו לי לוואטסאפ / וואטסאפ ביזנס נחסם": "WhatsApp hacked / WhatsApp Business banned",
 "השתלטות, חסימה קבועה ווואטסאפ ביזנס": "Takeovers, permanent bans and WhatsApp Business",
 "פרצו לי לאינסטגרם – מה עושים": "Instagram hacked – what to do",
 "מהקישור במייל ועד אימות סלפי": "From the email link to the video selfie",
 "פרצו לי לפייסבוק": "Facebook hacked",
 "שחזור, עמוד עסקי וחיובים לא מוכרים": "Recovery, business Pages and unknown charges",
 "שחזור חשבון וואטסאפ – המדריך המלא": "WhatsApp account recovery – the complete guide",
 "טלפון חדש, גיבוי, PIN ופריצה": "New phone, backups, PIN and hacks",
 "נחסם לי הוואטסאפ": "WhatsApp banned",
 "חסימה זמנית, קבועה או פריצה": "Temporary ban, permanent ban or a hack",
 "חשבון הושבת – איך מערערים": "Account disabled – how to appeal",
 "כולל נוסח ערעור באנגלית": "Including a sample appeal",
 "ביזנס מנג'ר / חשבון מודעות נחסם": "Business Manager / ad account restricted",
 "אבחון ובקשת בדיקה נכונה": "Diagnosis and the right way to request a review",
 '"העמוד שלך ייחסם" – הונאת Meta Support': '"Your Page will be disabled" – the Meta Support scam',
 "איך מזהים ומה עושים אם לחצתם": "How to spot it and what to do if you clicked",
 "שירות לקוחות פייסבוק בישראל – יש טלפון?": "Facebook customer service – is there a phone number?",
 "הדרכים האמיתיות לפנות למטא": "The real ways to reach Meta",
 "מישהו מתחזה אליי": "Someone is impersonating me",
 "דיווח על חשבון מתחזה": "Reporting an impersonation account",
 "קיבלתי קוד אימות שלא ביקשתי": "Got a verification code you didn't request?",
 "מה זה אומר ואיך עוצרים פריצה": "What it means and how to stop a takeover",
 "שחזור חשבון שנמחק": "Recovering a deleted account",
 "מה אפשר להחזיר ועד מתי": "What you can get back, and until when",
 "לכל המדריכים ←": "All guides →",
 "שאלות ותשובות": "Questions & answers",
 "שאלות שלקוחות שואלים אותנו": "Questions clients ask us",
 "האם אתם צריכים את הסיסמה שלי?": "Do you need my password?",
 "לא. אנחנו לא מבקשים ולא צריכים את הסיסמה שלך. כל תהליך השחזור מתבצע דרך מנגנוני אימות רשמיים של Meta. הפרטיות שלך מוגנת לחלוטין.":
   "No. We never ask for or need your password. The whole process runs through Meta's official verification mechanisms, and your privacy stays protected.",
 "כמה זמן לוקח לשחזר חשבון?": "How long does recovery take?",
 "תלוי בסוג המקרה. פריצות נפתרות בדרך כלל תוך שעות בודדות עד 24 שעות. חסימות והשבתות מורכבות יותר עשויות לקחת בין 24 שעות ל-5 ימי עסקים, בהתאם לזמני התגובה של Meta.":
   "It depends on the case. When you still control the email or phone, often within hours. Identity checks and appeals typically take from a day to several business days, depending on Meta's response times.",
 "כמה עולה השירות?": "How much does it cost?",
 "בדיקת ההיתכנות הראשונית היא חינם וללא התחייבות. אחרי שנבדוק את המקרה שלך ונאשר שאפשר לפתור אותו, תקבלו הצעת מחיר ברורה ומסודרת מראש. ללא הפתעות.":
   "The initial review is free with no obligation. Once we've reviewed your case and see a realistic path, you get a clear, fixed quote in USD up front. No surprises.",
 "מה אם Meta כתבו לי שההחלטה סופית?": "What if Meta said the decision is final?",
 'ברוב המקרים, הודעות "סופיות" אלו נשלחות אוטומטית ע"י המערכת. הערוצים המקצועיים שלנו מאפשרים להעביר את המקרה שלך לבדיקה אנושית אמיתית - שם אפשר לבטל את ההחלטה ולהחזיר את החשבון.':
   '"Final" notices are often generated automatically. Depending on the case, there may still be a route to another review – we\'ll tell you honestly whether yours has one.',
 "האם התוכן והעוקבים שלי יישמרו?": "Will my content and followers be kept?",
 "כן. בתהליך השחזור שלנו, כל התוכן, העוקבים, ההודעות והנתונים נשמרים במלואם. החשבון חוזר בדיוק כפי שהיה לפני החסימה או ההשבתה.":
   "When an account is restored, it normally comes back with its content, followers and messages. A permanently deleted account can't be restored – if that's your situation, we'll say so.",
 "כל שעה שעוברת מגדילה את הסיכון לאובדן תוכן": "Every hour that passes can make recovery harder",
 "אל תחכו - דברו איתנו עכשיו": "Don't wait – talk to us now",
 "שלחו לנו הודעה בוואטסאפ ותוך דקות נציג שירות יבדוק את המקרה שלכם - בחינם וללא כל התחייבות.": "Send us a WhatsApp message and a real person will review your case – free and with no obligation.",
 "שלחו הודעה בוואטסאפ - בדיקה חינם": "Message us on WhatsApp – free review",
 "🛡️ בדיקה ללא התחייבות": "🛡️ No-obligation review",
 "⚡ מענה תוך דקות": "⚡ Fast replies",
 "🔒 דיסקרטיות מלאה": "🔒 Full discretion",
 "המרכז המקצועי לשחזור חשבונות מדיה חברתית. מומחיות, דיסקרטיות ותוצאות מוכחות.": "Professional help with hacked, banned and disabled social media accounts. Expertise, discretion and honest answers.",
 "* הבהרה: שירות זה הינו עצמאי ואינו מטעם, ממומן או מאושר על ידי חברת מטא (Meta Platforms, Inc), אינסטגרם או פייסבוק.":
   "* Disclaimer: This is an independent service. It is not operated, sponsored or endorsed by Meta Platforms, Inc., Instagram, Facebook or WhatsApp. No outcome is guaranteed.",
 "שירותים": "Services",
 "שחזור מפריצות": "Hacked account recovery",
 "שחזור נכסים עסקיים": "Business asset recovery",
 "מידע וניווט": "Information",
 "שאלות נפוצות": "FAQ",
 "שחזור חשבון פייסבוק": "Facebook account recovery",
 "פרצו לי לוואטסאפ": "WhatsApp hacked",
 "יצירת קשר": "Contact",
 "וואטסאפ מהיר": "WhatsApp us",
 "&copy; 2026 The Gray Dome. כל הזכויות שמורות.": "&copy; 2026 The Gray Dome. All rights reserved.",
 "מדיניות פרטיות": "Privacy policy",
 "תנאי שימוש": "Client agreement",
 "050-284-3811": "+972-50-284-3811",
 "פרצו לך לחשבון, הוא נחסם או הושבת? ליווי מקצועי בשחזור חשבונות פייסבוק, אינסטגרם ווואטסאפ, כולל עסקיים. בלי סיסמאות, מחיר ברור מראש.":
   "Hacked, banned or disabled on Facebook, Instagram or WhatsApp? Independent, guided recovery through the official processes – including business accounts. Free case review, price in USD up front, no passwords.",
 "פרצו לך לחשבון, הוא נחסם או הושבת? ליווי מקצועי בשחזור, בלי סיסמאות ומחיר ברור מראש.":
   "Hacked, banned or disabled? Independent, guided account recovery – no passwords, price up front.",
 "בר ליאון - מנכ״ל ומייסד The Gray Dome": "Bar Leon – CEO & Founder of The Gray Dome",
}

NA_SECTION = """<!-- US & CANADA -->
<section style="padding:64px 24px;background:#fff">
  <div style="max-width:1100px;margin:0 auto">
    <h2 style="font-size:clamp(26px,3.4vw,38px);margin:0 0 10px;text-align:center">Serving clients in the United States &amp; Canada</h2>
    <p style="text-align:center;color:var(--text-secondary);max-width:720px;margin:0 auto 32px;font-size:18px">Free case review on WhatsApp, replies across North American time zones, a fixed price in USD and a written client agreement before anything is charged. Accepted cases are paid upfront; if a recovery fails, you receive a partial refund according to the work done.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px">
      <a href="/en/account-recovery-usa/" style="display:block;border:1px solid var(--border);border-radius:16px;padding:22px;text-decoration:none;color:var(--text-primary)"><strong style="font-size:20px">Account recovery in the USA →</strong><p style="margin:8px 0 0;color:var(--text-secondary)">Hacked or disabled Instagram, Facebook, Marketplace, business Pages and ad accounts.</p></a>
      <a href="/en/account-recovery-canada/" style="display:block;border:1px solid var(--border);border-radius:16px;padding:22px;text-decoration:none;color:var(--text-primary)"><strong style="font-size:20px">Account recovery in Canada →</strong><p style="margin:8px 0 0;color:var(--text-secondary)">Including what Meta's Dec 2026 commitments to the Privacy Commissioner mean for you.</p></a>
      <a href="/en/blog/account-recovery-service-legit-or-scam/" style="display:block;border:1px solid var(--border);border-radius:16px;padding:22px;text-decoration:none;color:var(--text-primary)"><strong style="font-size:20px">Legit service or scam? →</strong><p style="margin:8px 0 0;color:var(--text-secondary)">The 7 questions to ask any recovery service before paying – including us.</p></a>
    </div>
  </div>
</section>
"""

out = src
# 1. remove testimonials section (Hebrew chats aren't reproduced in English) and its links
out = re.sub(r'\s*<!-- SOCIAL PROOF[^>]*-->\s*<section class="social-proof"[\s\S]*?</section>', "", out)
out = re.sub(r'\s*<li><a href="#testimonials">[^<]*</a></li>', "", out)

# 2. JSON-LD -> English
ld = {"@context": "https://schema.org", "@type": "ProfessionalService", "name": "The Gray Dome", "url": "https://thegraydome.com/en/",
      "description": "Independent guided recovery for hacked, banned and disabled Facebook, Instagram and WhatsApp accounts, including ad accounts and Business Manager. Not affiliated with Meta.",
      "telephone": "+972502843811", "areaServed": [{"@type": "Country", "name": "United States"}, {"@type": "Country", "name": "Canada"}], "inLanguage": "en-US",
      "knowsAbout": ["Instagram account recovery", "Facebook account recovery", "WhatsApp account recovery", "Business Manager", "Disabled ad account"],
      "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Services", "itemListElement": [
        {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Instagram account recovery", "url": "https://thegraydome.com/en/instagram-recovery/"}},
        {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Facebook & business account recovery", "url": "https://thegraydome.com/en/facebook-recovery/"}},
        {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "WhatsApp & WhatsApp Business recovery", "url": "https://thegraydome.com/en/whatsapp-recovery/"}}]}}
web = {"@context": "https://schema.org", "@type": "WebSite", "name": "The Gray Dome", "url": "https://thegraydome.com/en/", "inLanguage": "en"}
blocks = re.findall(r'<script type="application/ld\+json">[\s\S]*?</script>', out)
for i, b in enumerate(blocks):
    out = out.replace(b, f'<script type="application/ld+json">{json.dumps(ld if i == 0 else web, ensure_ascii=False)}</script>' if i < 2 else "", 1)

# 3. WhatsApp links: Hebrew prefilled messages -> English
msgs = {
 "שלום, אני צריך עזרה בשחזור חשבון": "Hi, I need help recovering an account",
 "שלום, אני צריך עזרה בשחזור החשבון שלי": "Hi, I need help recovering my account",
 "שלום, החשבון שלי נחסם או הושבת ואני צריך עזרה": "Hi, my account was banned or disabled and I need help",
 "שלום, החשבון שלי נפרץ ואני צריך עזרה": "Hi, my account was hacked and I need help",
 "שלום, אני צריך עזרה בשחזור נכסים עסקיים": "Hi, I need help recovering business assets (Business Manager / ad account)",
 "שלום, אני רוצה לשמוע על השירות שלכם": "Hi, I'd like to hear about your service",
}
def fix_wa(m):
    txt = urllib.parse.unquote(m.group(1))
    return wa(msgs.get(txt, "Hi, I need help recovering my account"))
out = re.sub(r'https://wa\.me/972502843811\?text=([^"&]+)', fix_wa, out)

# 4. translate text nodes and attribute values
heb = re.compile(r"[\u0590-\u05FF]")
def tr_text(m):
    t = m.group(1); s = t.strip()
    return ">" + t.replace(s, T[s]) + "<" if s in T else m.group(0)
out = re.sub(r">([^<>]+)<", tr_text, out)
def tr_attr(m):
    v = m.group(2)
    return f'{m.group(1)}="{T.get(v, v)}"'
out = re.sub(r'(content|alt|title|aria-label)="([^"]*)"', tr_attr, out)

# 5. head, direction, links
out = out.replace('<html lang="he" dir="rtl">', '<html lang="en" dir="ltr">')
out = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="https://thegraydome.com/en/">', out)
out = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="https://thegraydome.com/en/">', out)
out = out.replace('content="he_IL"', 'content="en_US"')
out = re.sub(r'<link rel="alternate" hreflang="x-default" href="[^"]*">', '<link rel="alternate" hreflang="x-default" href="https://thegraydome.com/en/"><link rel="alternate" hreflang="en-US" href="https://thegraydome.com/en/"><link rel="alternate" hreflang="en-CA" href="https://thegraydome.com/en/">', out)
out = out.replace('<meta property="og:locale" content="en_US">', '<meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="en_CA">')
out = out.replace('<!-- HOW IT WORKS -->', NA_SECTION + '\n<!-- HOW IT WORKS -->', 1)
out = out.replace('<li><a href="/en/" hreflang="en" lang="en" onclick="document.cookie=\'tgd_lang=en;path=/;max-age=31536000;SameSite=Lax\'">English</a></li>',
                  '<li><a href="/" hreflang="he" lang="he" onclick="document.cookie=\'tgd_lang=he;path=/;max-age=31536000;SameSite=Lax\'">עברית</a></li>')
for a, b in [("/instagram-recovery/", "/en/instagram-recovery/"), ("/facebook-recovery/", "/en/facebook-recovery/"),
             ("/whatsapp-recovery/", "/en/whatsapp-recovery/")]:
    out = out.replace(f'href="{a}"', f'href="{b}"')
out = re.sub(r'href="/blog/([^"]*)"', r'href="/en/blog/\1"', out)
out = out.replace('href="/contract#privacy"', 'href="/en/agreement/#privacy"').replace('href="/contract"', 'href="/en/agreement/"')
out = out.replace('<a href="#" class="logo-container">', '<a href="/en/" class="logo-container">')
out = out.replace('src="bar-leon.jpg"', 'src="/bar-leon.jpg"')
out = out.replace('href="tel:+972502843811"', 'href="tel:+972502843811"')

# 6. CSS: mirror the RTL-specific rules
css_fixes = [
 ("font-family: 'Heebo', 'Inter',", "font-family: 'Inter', 'Heebo',"),
 ('content: "השירות הכי מבוקש";\n    position: absolute;\n    top: 16px;\n    left: 16px;', 'content: "Most requested";\n    position: absolute;\n    top: 16px;\n    right: 16px;'),
 ("text-align: right;\n    direction: rtl;", "text-align: left;\n    direction: ltr;"),
 (".founder-content {\n    text-align: right;", ".founder-content {\n    text-align: left;"),
 ("border-right: 3px solid var(--meta-blue);\n    padding-right: 20px;", "border-left: 3px solid var(--meta-blue);\n    padding-left: 20px;"),
 (".footer-bottom a {\n    color: var(--text-secondary);\n    text-decoration: none;\n    margin-right: 16px;", ".footer-bottom a {\n    color: var(--text-secondary);\n    text-decoration: none;\n    margin-left: 16px;"),
 ("bottom: 24px;\n    left: 24px;\n    width: 60px;", "bottom: 24px;\n    right: 24px;\n    width: 60px;"),
]
for a, b in css_fixes:
    if a not in out: print("CSS rule not found:", a[:50], file=sys.stderr)
    out = out.replace(a, b)

# English labels are longer than Hebrew: keep nav items on one line
out = out.replace("</style>", "  nav ul a, .logo-text, .partner-badge, .nav-cta { white-space: nowrap; }\n  nav ul { gap: 24px; }\n  @media (max-width: 1180px) { .partner-badge { display: none; } nav { padding: 16px 32px; } }\n</style>", 1)

left = sorted(set(m.strip() for m in re.findall(r">([^<>]*[\u0590-\u05FF][^<>]*)<", out) if m.strip() not in ("עברית",)))
if left: print("UNTRANSLATED:", *left, sep="\n  ", file=sys.stderr)
(ROOT / "en").mkdir(exist_ok=True)
(ROOT / "en" / "index.html").write_text(out, encoding="utf-8")
print("built: /en/ (", len(out), "bytes )")
