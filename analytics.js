(() => {
  const measurementId = 'G-TMP9E6JXSN';
  const productionHosts = ['cmclaurinarchitect.com', 'www.cmclaurinarchitect.com'];
  const isProduction = location.protocol === 'https:' && productionHosts.includes(location.hostname);

  if (!isProduction) {
    document.documentElement.dataset.analytics = 'preview';
    return;
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', measurementId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);
})();
