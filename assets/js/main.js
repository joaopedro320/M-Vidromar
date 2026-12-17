/* Vidromar | LP padrão QH4 — UI (menu, hero, reveal, abas, galeria, lightbox, processo, form → WhatsApp) */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = '5599984707269';

  /* ---------- Topo: borda ao rolar, some ao descer, volta ao subir ---------- */
  var topo = doc.getElementById('topo'), barra = doc.querySelector('.progresso');
  var ultimo = 0, flut = doc.querySelector('.wpp-flut'), hero = doc.querySelector('.hero');
  function aoRolar() {
    var y = scrollY;
    topo.classList.toggle('is-rolado', y > 8);
    if (!root.classList.contains('menu-aberto')) topo.classList.toggle('is-oculto', y > 420 && y > ultimo);
    ultimo = y;
    var h = doc.body.scrollHeight - innerHeight;
    if (barra) barra.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    if (flut && hero && y > hero.offsetHeight * 0.6) flut.classList.remove('espera');
    linhaProcesso();
  }
  addEventListener('scroll', function () { requestAnimationFrame(aoRolar); }, { passive: true });

  /* ---------- Menu mobile ---------- */
  var menuBtn = doc.querySelector('.menu-btn');
  menuBtn.addEventListener('click', function () {
    var aberto = root.classList.toggle('menu-aberto');
    menuBtn.setAttribute('aria-expanded', aberto);
    menuBtn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  doc.querySelectorAll('#nav a').forEach(function (a) {
    a.addEventListener('click', function () { root.classList.remove('menu-aberto'); menuBtn.setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- Entrada do hero (único momento orquestrado) ---------- */
  requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('is-on'); }); });

  /* ---------- Revelação no scroll ---------- */
  var revs = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduz) {
    var obsRev = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); obsRev.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revs.forEach(function (el) { obsRev.observe(el); });
  } else { revs.forEach(function (el) { el.classList.add('is-in'); }); }

  /* ---------- Abas genéricas (role=tablist) ---------- */
  function abas(lista, aoTrocar) {
    var tabs = Array.prototype.slice.call(lista.querySelectorAll('[role="tab"]'));
    function ativa(t, foco) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        var p = doc.getElementById(x.getAttribute('aria-controls'));
        if (p) { p.hidden = !on; if (on && aoTrocar) aoTrocar(p); }
      });
      if (foco) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { ativa(t); });
      t.addEventListener('keydown', function (ev) {
        var n = ev.key === 'ArrowDown' || ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowUp' || ev.key === 'ArrowLeft' ? -1 : 0;
        if (n) { ev.preventDefault(); ativa(tabs[(i + n + tabs.length) % tabs.length], true); }
      });
    });
    return ativa;
  }
  var listaServ = doc.querySelector('.abas-lista');
  if (listaServ) {
    var ativaServ = abas(listaServ, function (p) { p.classList.remove('troca'); void p.offsetWidth; p.classList.add('troca'); });
    if (matchMedia('(hover: hover)').matches) {
      listaServ.querySelectorAll('[role="tab"]').forEach(function (t) {
        var timer; t.addEventListener('mouseenter', function () { timer = setTimeout(function () { if (t.getAttribute('aria-selected') !== 'true') ativaServ(t); }, 140); });
        t.addEventListener('mouseleave', function () { clearTimeout(timer); });
      });
    }
  }
  var listaMat = doc.querySelector('.mat-abas');
  if (listaMat) abas(listaMat);

  /* ---------- Linha do processo preenchendo com o scroll ---------- */
  var passos = doc.querySelector('.passos');
  function linhaProcesso() {
    if (!passos) return;
    var r = passos.getBoundingClientRect(), vh = innerHeight;
    var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    passos.style.setProperty('--p', p.toFixed(3));
  }

  /* ---------- Galeria + lightbox ---------- */
  var itens = Array.prototype.slice.call(doc.querySelectorAll('.galeria button'));
  var lb = doc.getElementById('lightbox'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('p');
  var atual = 0, voltaFoco = null;
  function mostra(i) {
    atual = (i + itens.length) % itens.length;
    var b = itens[atual], img = b.querySelector('img');
    lbImg.src = b.dataset.full; lbImg.alt = img.alt; lbCap.textContent = b.dataset.cap + '  ·  ' + (atual + 1) + '/' + itens.length;
  }
  function abre(i) { voltaFoco = doc.activeElement; mostra(i); lb.classList.add('is-aberto'); doc.body.style.overflow = 'hidden'; lb.querySelector('.lb-fechar').focus(); }
  function fecha() { lb.classList.remove('is-aberto'); doc.body.style.overflow = ''; if (voltaFoco) voltaFoco.focus(); }
  itens.forEach(function (b, i) { b.addEventListener('click', function () { abre(i); }); });
  lb.querySelector('.lb-fechar').addEventListener('click', fecha);
  lb.querySelector('.lb-ant').addEventListener('click', function () { mostra(atual - 1); });
  lb.querySelector('.lb-prox').addEventListener('click', function () { mostra(atual + 1); });
  lb.addEventListener('click', function (ev) { if (ev.target === lb) fecha(); });
  doc.addEventListener('keydown', function (ev) {
    if (!lb.classList.contains('is-aberto')) return;
    if (ev.key === 'Escape') fecha();
    if (ev.key === 'ArrowLeft') mostra(atual - 1);
    if (ev.key === 'ArrowRight') mostra(atual + 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (ev) { if (x0 === null) return; var dx = ev.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) mostra(atual + (dx < 0 ? 1 : -1)); x0 = null; });

  /* ---------- Formulário → WhatsApp ---------- */
  var form = doc.getElementById('form-orc');
  if (form) {
    var enviar = doc.getElementById('f-enviar'), aviso = doc.getElementById('f-aviso'), tel = doc.getElementById('f-tel');
    var params = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'].forEach(function (k) {
      var v = params.get(k); if (v && form.elements[k]) form.elements[k].value = v;
    });
    form.elements.page_url.value = location.href.split('#')[0];
    form.elements.referrer.value = doc.referrer;

    tel.addEventListener('input', function () {
      var d = tel.value.replace(/\D/g, '').slice(0, 11), o = d;
      if (d.length > 2) o = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length > 7) o = '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
      tel.value = o;
    });

    function valido() {
      var f = form.elements;
      return f.nome.value.trim().length > 1 && tel.value.replace(/\D/g, '').length >= 10 &&
        f.cidade.value.trim().length > 1 && f.material.value && f.fase.value &&
        form.querySelectorAll('input[name="servicos"]:checked').length > 0;
    }
    function confere() {
      var ok = valido();
      enviar.disabled = !ok;
      aviso.textContent = ok ? 'Tudo certo. A mensagem abre pronta no WhatsApp.' : 'Preencha os campos para liberar o envio.';
      aviso.classList.toggle('ok', ok);
    }
    form.addEventListener('input', confere);
    form.addEventListener('change', confere);

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!valido() || form.elements.empresa.value) return;
      var f = form.elements;
      var servs = Array.prototype.map.call(form.querySelectorAll('input[name="servicos"]:checked'), function (c) { return c.value; }).join(', ');
      var msg = 'Olá, vim pelo site e quero um orçamento.\n\n' +
        '*Nome:* ' + f.nome.value.trim() + '\n' +
        '*WhatsApp:* ' + tel.value + '\n' +
        '*Cidade/bairro da obra:* ' + f.cidade.value.trim() + '\n' +
        '*Preciso de:* ' + servs + '\n' +
        '*Material:* ' + f.material.value + '\n' +
        '*Fase:* ' + f.fase.value +
        (f.detalhes.value.trim() ? '\n*Detalhes:* ' + f.detalhes.value.trim() : '');
      var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
      if (window.VidromarTrack) window.VidromarTrack.lead({ origem: 'formulario', servicos: servs, material: f.material.value, cidade: f.cidade.value.trim() });
      try { sessionStorage.setItem('vidromar_lead', '1'); } catch (e) {}
      var w = window.open(url, '_blank');
      if (w) { setTimeout(function () { location.href = 'obrigado.html?origem=formulario'; }, 400); }
      else { location.href = url; }
    });
  }

  aoRolar();
})();
