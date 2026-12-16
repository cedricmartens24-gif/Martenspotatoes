/*
  Cookie-toestemming, Google Analytics en Google-kaart.

  Google Analytics instellen: vul hieronder het meet-ID in (begint met G-).
  Zolang GA_ID leeg is, wordt er niets naar Google Analytics gestuurd.
  Er wordt pas iets van Google geladen nadat de bezoeker op "Accepteren" klikt.
*/
(function () {
  var GA_ID = 'G-XN11FZTW0S';   // bv. 'G-ABCD123456'

  var KEY = 'mp-cookie-consent';
  var bar = document.getElementById('cookiebar');
  var box = document.querySelector('.mapbox');
  var frame = box && box.querySelector('iframe');
  var gaOn = false;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function put(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (!GA_ID || gaOn) return;
    gaOn = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function loadMap() {
    if (frame && !frame.getAttribute('src')) frame.setAttribute('src', frame.getAttribute('data-src'));
    if (box) box.classList.remove('blocked');
  }

  function clearGoogleCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        ['', host, '.' + host].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  function apply(v) {
    if (v === 'granted') { loadGA(); loadMap(); }
    else if (box) box.classList.add('blocked');
  }

  function show() { if (bar) bar.hidden = false; }
  function hide() { if (bar) bar.hidden = true; }

  var stored = get();
  if (stored === 'granted' || stored === 'denied') apply(stored);
  else { apply('denied'); show(); }

  if (bar) {
    [].forEach.call(bar.querySelectorAll('[data-consent]'), function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-consent');
        var before = get();
        put(v);
        hide();
        if (v === 'denied' && before === 'granted') { clearGoogleCookies(); location.reload(); return; }
        apply(v);
      });
    });
  }
  var again = document.getElementById('cookie-settings');
  if (again) again.addEventListener('click', show);

  // Klikken tellen (alleen als de bezoeker heeft geaccepteerd)
  document.addEventListener('click', function (e) {
    if (!gaOn || !window.gtag) return;
    var a = e.target.closest && e.target.closest('a,button');
    if (!a) return;
    var h = a.getAttribute('href') || '', n = null;
    if (h.indexOf('tel:') === 0) n = 'klik_telefoon';
    else if (h.indexOf('mailto:') === 0) n = 'klik_email';
    else if (h.indexOf('facebook.com') > -1) n = 'klik_facebook';
    else if (h.indexOf('google.com/maps') > -1) n = 'klik_google_maps';
    else if (a.closest('.lang') && a.getAttribute('data-l')) n = 'taal_' + a.getAttribute('data-l');
    else if (a.classList.contains('btn')) n = 'klik_knop';
    if (n) window.gtag('event', n);
  });
})();
