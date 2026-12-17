/* Vidromar | LP padrão QH4 — tracking
   Envia ao dataLayer (GTM): whatsapp_click, form_start, generate_lead.
   Se fbq/gtag existirem (SLOT 3/4), dispara também: fbq Contact/Lead e gtag event. */
(function () {
  'use strict';
  window.dataLayer = window.dataLayer || [];
  function push(ev, dados) {
    var o = { event: ev, lp: 'lp-vidromar' };
    for (var k in dados) o[k] = dados[k];
    window.dataLayer.push(o);
    if (typeof window.gtag === 'function') window.gtag('event', ev, dados || {});
  }

  /* Clique em qualquer link de WhatsApp com origem */
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href*="wa.me"]');
    if (!a) return;
    var origem = a.getAttribute('data-wa') || 'sem-origem';
    push('whatsapp_click', { origem: origem, link_url: a.href });
    if (typeof window.fbq === 'function') window.fbq('track', 'Contact', { content_name: origem });
  }, true);

  /* Primeiro toque no formulário */
  var iniciou = false;
  document.addEventListener('focusin', function (ev) {
    if (iniciou || !ev.target.closest || !ev.target.closest('#form-orc')) return;
    iniciou = true;
    push('form_start', { form: 'orcamento' });
  });

  /* Lead do formulário (chamado pelo main.js antes de abrir o WhatsApp) */
  window.VidromarTrack = {
    lead: function (dados) {
      push('generate_lead', dados);
      if (typeof window.fbq === 'function') window.fbq('track', 'Lead', { content_name: dados && dados.origem });
    }
  };
})();
