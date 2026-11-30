/**
 * ads.js — carga y coloca los anuncios de Adsterra en todo el sitio.
 * La configuración está en js/ads-config.js. No necesitas editar este archivo.
 *
 * - Cada anuncio vive dentro de su propio <iframe srcdoc>, así los códigos de
 *   Adsterra (que usan document.write) funcionan aunque se inserten con JS.
 * - Se cargan solo cuando están cerca de la pantalla (mejor velocidad y mejor
 *   porcentaje de anuncios realmente vistos).
 * - Reservan su espacio desde el inicio para no mover la página.
 */
(function () {
  'use strict';
  var C = window.ADS_CONFIG || {};
  if (C.activo === false) return;

  var TEST = /[?&]ads=test/.test(location.search);
  var MQ_MOVIL = window.matchMedia('(max-width:767px)');
  var Z = C.zonas || (C.zonas = {});

  function sinCodigo(v) { return !v || !v.codigo || !String(v.codigo).trim(); }
  // Si solo configuraste una columna lateral, se repite en la otra.
  if (sinCodigo(Z.railIzq && Z.railIzq.desktop) && !sinCodigo(Z.railDer && Z.railDer.desktop)) Z.railIzq = Z.railDer;
  if (sinCodigo(Z.railDer && Z.railDer.desktop) && !sinCodigo(Z.railIzq && Z.railIzq.desktop)) Z.railDer = Z.railIzq;

  function tipoPagina() {
    var p = location.pathname;
    if (p.indexOf('/diseno/') === 0) return 'diseno';
    if (p.indexOf('/modelo/') === 0) return 'modelo';
    return 'home';
  }
  function px(n) { return typeof n === 'number' ? n + 'px' : (n || '100%'); }

  function variante(zona) {
    var z = Z[zona];
    if (!z) return null;
    var v = MQ_MOVIL.matches ? z.movil : z.desktop;
    if (!v) return null;
    if (sinCodigo(v)) return TEST ? v : null;
    return v;
  }

  function montar(el) {
    if (el.getAttribute('data-listo')) return;
    el.setAttribute('data-listo', '1');
    var v = variante(el.getAttribute('data-zona'));
    if (!v) return;

    if (sinCodigo(v)) { // modo prueba (?ads=test)
      var ph = document.createElement('div');
      ph.className = 'ad-ph';
      ph.style.width = px(v.w);
      ph.style.height = v.h ? v.h + 'px' : '100px';
      ph.textContent = el.getAttribute('data-zona') + ' · ' + (v.w || '100%') + (v.h ? 'x' + v.h : ' auto');
      el.appendChild(ph);
      return;
    }
    var f = document.createElement('iframe');
    f.title = 'Publicidad';
    f.setAttribute('scrolling', 'no');
    f.setAttribute('frameborder', '0');
    f.style.width = px(v.w);
    f.style.height = v.h ? v.h + 'px' : '0';
    f.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><base target="_blank">' +
      '<style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}</style></head><body>' +
      v.codigo + '</body></html>';
    el.appendChild(f);
    if (!v.h) autoAltura(f);
  }

  function autoAltura(f) {
    var n = 0;
    var iv = setInterval(function () {
      try {
        var d = f.contentDocument;
        if (d && d.body) {
          var h = d.documentElement.scrollHeight || d.body.scrollHeight;
          if (h && h !== parseInt(f.style.height, 10)) f.style.height = h + 'px';
        }
      } catch (e) {}
      if (++n > 40) clearInterval(iv);
    }, 500);
  }

  var io = ('IntersectionObserver' in window)
    ? new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { io.unobserve(e.target); montar(e.target); }
        });
      }, { rootMargin: '400px 0px' })
    : null;

  function crearSlot(zona, extra) {
    var v = variante(zona);
    if (!v) return null;
    var el = document.createElement('div');
    el.className = 'ad-slot ad-' + zona + (extra ? ' ' + extra : '');
    el.setAttribute('data-zona', zona);
    el.style.minHeight = (v.h ? v.h + 22 : 120) + 'px';
    if (io) io.observe(el); else setTimeout(function () { montar(el); }, 0);
    return el;
  }

  // Dentro de listados se alternan "medio" (300x250) y "nativo".
  function slotGrid(n) {
    var orden = (n % 2 === 0) ? ['medio', 'nativo'] : ['nativo', 'medio'];
    return crearSlot(orden[0], 'ad-grid') || crearSlot(orden[1], 'ad-grid');
  }

  function despues(ref, el) { if (ref && el) ref.parentNode.insertBefore(el, ref.nextSibling); }
  function antes(ref, el) { if (ref && el) ref.parentNode.insertBefore(el, ref); }

  function cargarScript(s) {
    if (!s || !String(s).trim()) return;
    var m = String(s).match(/src=["']([^"']+)["']/);
    var url = m ? m[1] : String(s).trim();
    if (url.indexOf('//') === 0) url = 'https:' + url;
    var sc = document.createElement('script');
    sc.async = true;
    sc.setAttribute('data-cfasync', 'false');
    sc.src = url;
    document.body.appendChild(sc);
  }

  function decorar() {
    var pag = tipoPagina();
    var usa = function (n) { return ((C.paginas || {})[pag] || []).indexOf(n) > -1; };

    // Columnas laterales
    if (usa('rails') && window.innerWidth >= 1300) {
      ['railIzq', 'railDer'].forEach(function (z) {
        var s = crearSlot(z);
        if (!s) return;
        var a = document.createElement('aside');
        a.className = 'ad-rail ' + (z === 'railIzq' ? 'izq' : 'der');
        a.setAttribute('aria-label', 'Publicidad');
        a.appendChild(s);
        document.body.appendChild(a);
        document.body.classList.add('ads-rails');
      });
    }

    // Banner superior: bajo el hero (home) o bajo la introducción (modelo)
    if (usa('top')) {
      var refTop = pag === 'home' ? document.querySelector('.hero') : document.querySelector('.modelo-intro');
      if (refTop) despues(refTop, crearSlot('top'));
    }

    // Bajo la ficha de un diseño
    if (usa('medio')) {
      var ficha = document.querySelector('.ficha');
      if (ficha) despues(ficha, crearSlot('medio'));
    }

    // Entre tarjetas (páginas estáticas; en la home lo hace ui.js)
    if (pag !== 'home' && usa('grid')) {
      var cada = C.cadaTarjetas || 12, max = C.maxEnGrid || 4;
      document.querySelectorAll('main .grid').forEach(function (grid) {
        var cards = grid.querySelectorAll(':scope > a.card');
        var n = 0;
        for (var i = cada - 1; i < cards.length - 1 && n < max; i += cada) {
          var s = slotGrid(n);
          if (!s) break;
          despues(cards[i], s);
          n++;
        }
      });
    }

    // Antes del pie de página
    if (usa('abajo')) antes(document.querySelector('footer.site-footer'), crearSlot('abajo'));

    // Social Bar / Popunder: después de cargar la página para no frenar el LCP
    window.addEventListener('load', function () {
      setTimeout(function () { cargarScript(C.socialBar); cargarScript(C.popunder); }, 800);
    });
  }

  window.Ads = { crearSlot: crearSlot, slotGrid: slotGrid, cada: C.cadaTarjetas || 12, usa: function (n) { return ((C.paginas || {})[tipoPagina()] || []).indexOf(n) > -1; } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', decorar);
  else decorar();
})();
