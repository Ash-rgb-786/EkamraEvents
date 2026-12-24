// Set by the Pages deployment workflow when GA_MEASUREMENT_ID is configured.
const measurementId = 'GA_MEASUREMENT_ID_PLACEHOLDER';
if (/^G-[A-Z0-9]+$/.test(measurementId)) {
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', measurementId);
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(script);
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (link && /^(https:\/\/wa\.me\/|tel:)/.test(link.href)) {
      gtag('event', 'contact', {method: link.href.startsWith('tel:') ? 'phone' : 'whatsapp'});
    }
  });
}
