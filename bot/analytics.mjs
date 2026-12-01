// Google Analytics 4 + מעקב המרות (לחיצות וואטסאפ וחיוג). משותף לכל הדפים.
export const GA_ID = "G-4KCVSVBS2B";
export const ADS_ID = "AW-11225967209";
export const ADS_CONVERSION = "AW-11225967209/1bBACJba17EaEOnU-ugp"; // Clicks on button (WhatsApp / phone)
export const ANALYTICS = `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${GA_ID}');
  gtag('config', '${ADS_ID}');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var type = /wa\\.me|api\\.whatsapp\\.com|whatsapp:/i.test(h) ? 'whatsapp' : (/^tel:/i.test(h) ? 'phone' : '');
    if (!type) return;
    gtag('event', type === 'whatsapp' ? 'whatsapp_click' : 'phone_click', { link_url: h, page_path: location.pathname, transport_type: 'beacon' });
    gtag('event', 'generate_lead', { method: type, page_path: location.pathname, transport_type: 'beacon' });
    gtag('event', 'conversion', { send_to: '${ADS_CONVERSION}', transport_type: 'beacon' });
  }, true);
</script>`;
