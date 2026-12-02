/* Britland: convite de presente. Com ?ref=CODIGO (valido) a home mostra uma faixa dourada "Você recebeu um convite" (sem o nome de quem indicou),
   com 10% na 1ª mensalidade, escolha de idioma, os passos do metodo e o botao da semana experimental no WhatsApp com o codigo.
   O codigo fica guardado para a hora de pagar. */
(function () {
  'use strict';
  try {
    var q = new URLSearchParams(location.search), c = (q.get('ref') || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 20);
    if (c) { try { localStorage.setItem('bl_ref', c); } catch (e) { } } else { try { c = localStorage.getItem('bl_ref') || ''; } catch (e) { } }
    if (!c) return;
    var SB = 'https://isrvmwebubjcvzxkorpf.supabase.co', KEY = 'sb_publishable_cIRcz6EVh4m_rfv_e5hrEg_1-4Y92FL', NUM = '5511914881274';
    fetch(SB + '/rest/v1/rpc/ref_check', { method: 'POST', headers: { 'content-type': 'application/json', apikey: KEY, authorization: 'Bearer ' + KEY }, body: JSON.stringify({ p_code: c }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.ok) { try { localStorage.removeItem('bl_ref'); } catch (e) { } return; }
        var tour = document.getElementById('tour');
        if (!tour || document.getElementById('convite')) return;
        var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
        var disc = Math.round(j.disc) || 10;
        var wa = function (txt) { return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(txt); };

        var st = document.createElement('style');
        st.textContent =
          '#convite{background:#10224a;border-top:1px solid #c9a13b;border-bottom:1px solid #c9a13b;padding:clamp(22px,4vw,36px) max(18px,env(safe-area-inset-left));position:relative;z-index:2}' +
          '#convite .cv{max-width:1080px;margin:0 auto}' +
          '#convite .cvh{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}' +
          '#convite h2{font:700 clamp(22px,3vw,30px) BLSerif,Georgia,serif;color:#e4c06a;margin:0 0 4px}' +
          '#convite p{margin:0;color:#c3cde2;font-size:clamp(14px,1.6vw,16px);max-width:560px}' +
          '#convite .cvl{display:flex;gap:10px;flex-wrap:wrap}' +
          '#convite .cvl button{font:700 14px BLSans,Arial,sans-serif;color:#f2f5fa;background:rgba(16,34,74,.85);border:1px solid #27407a;border-radius:999px;padding:10px 20px;cursor:pointer;transition:border-color .3s,color .3s}' +
          '#convite .cvl button:hover{border-color:#e4c06a;color:#e4c06a}' +
          '#convite .cvs{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:18px}' +
          '#convite .cvs div{background:rgba(11,23,51,.6);border:1px solid #27407a;border-radius:18px;padding:12px 14px;font-size:13px;color:#c3cde2}' +
          '#convite .cvs b{display:block;font:700 15px BLSerif,Georgia,serif;color:#e4c06a;margin-bottom:2px}' +
          '#convite .cvc{text-align:center;margin-top:18px}' +
          '@media(max-width:700px){#convite .cvs{grid-template-columns:1fr 1fr}}';
        document.head.appendChild(st);

        var band = document.createElement('section');
        band.id = 'convite';
        band.setAttribute('aria-label', 'Convite');
        band.innerHTML =
          '<div class="cv"><div class="cvh"><div><h2>Você recebeu um convite</h2><p>' + disc + '% de desconto na 1ª mensalidade. Escolha o idioma e comece com 2 aulas grátis.</p></div>' +
          '<div class="cvl"><button type="button" data-go="0">English</button><button type="button" data-go="1">Español</button></div></div>' +
          '<div class="cvs"><div><b>Conversa</b>desde o minuto 1</div><div><b>Correção</b>na hora, a cada erro</div><div><b>Turmas</b>de até 4 alunos</div><div><b>Etapas</b>com certificado</div></div>' +
          '<div class="cvc"><a class="cta" target="_blank" rel="noopener" href="' + wa('Olá! Fui convidado com o código ' + c + ' e quero a semana experimental (2 aulas grátis) na Britland Academy.') + '">Quero minha semana experimental grátis <b>→</b></a></div></div>';
        tour.parentNode.insertBefore(band, tour);

        [].forEach.call(band.querySelectorAll('.cvl button'), function (b) {
          b.addEventListener('click', function () {
            var idx = +b.dataset.go, top = tour.offsetTop, tot = tour.offsetHeight - innerHeight;
            window.scrollTo({ top: RM ? top : top + tot * (idx ? .62 : .12), behavior: RM ? 'auto' : 'smooth' });
          });
        });

        /* os outros botoes de WhatsApp da pagina tambem levam o codigo */
        [].forEach.call(document.querySelectorAll('a.wa'), function (a) {
          try {
            var u = new URL(a.href), t = u.searchParams.get('text') || '';
            if (t.indexOf('Olá! ') === 0 && t.indexOf(c) < 0) { a.href = u.origin + u.pathname + '?text=' + encodeURIComponent('Olá! Fui convidado com o código ' + c + '. ' + t.slice(5)); }
          } catch (e) { }
        });

        /* desce sozinho ate a faixa, uma vez por visita, se a pessoa ainda nao rolou */
        var done = false;
        var stop = function () { done = true; };
        ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) { addEventListener(ev, stop, { passive: true, once: true }); });
        var seen = false; try { seen = sessionStorage.getItem('bl_inv_go') === '1'; } catch (e) { }
        if (!RM && !seen) setTimeout(function () {
          if (done || scrollY > 40) return;
          try { sessionStorage.setItem('bl_inv_go', '1'); } catch (e) { }
          window.scrollTo({ top: Math.max(0, band.getBoundingClientRect().top + scrollY - 70), behavior: 'smooth' });
        }, 1400);
      }).catch(function () { });
  } catch (e) { }
})();
