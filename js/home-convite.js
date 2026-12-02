/* Britland: convite de presente. Com ?ref=CODIGO a home mostra "Convite de Maria" e guarda o codigo para a hora de pagar. */
(function () {
  'use strict';
  try {
    var q = new URLSearchParams(location.search), c = (q.get('ref') || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 20);
    if (c) { try { localStorage.setItem('bl_ref', c); } catch (e) { } } else { try { c = localStorage.getItem('bl_ref') || ''; } catch (e) { } }
    if (!c) return;
    var SB = 'https://isrvmwebubjcvzxkorpf.supabase.co', KEY = 'sb_publishable_cIRcz6EVh4m_rfv_e5hrEg_1-4Y92FL';
    fetch(SB + '/rest/v1/rpc/ref_check', { method: 'POST', headers: { 'content-type': 'application/json', apikey: KEY, authorization: 'Bearer ' + KEY }, body: JSON.stringify({ p_code: c }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.ok) { try { localStorage.removeItem('bl_ref'); } catch (e) { } return; }
        var d = document.createElement('div');
        d.setAttribute('role', 'status');
        d.style.cssText = 'position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:80;max-width:min(92vw,460px);background:#10224a;border:1px solid #c9a13b;color:#f2f5fa;border-radius:18px;padding:12px 16px;font:500 15px/1.4 BLSans,Arial,sans-serif;text-align:center';
        d.textContent = 'Convite de ' + j.who + '. Bem-vindo à Britland: você ganha ' + Math.round(j.disc) + '% de desconto na 1ª mensalidade.';
        document.body.appendChild(d); setTimeout(function () { d.style.transition = 'opacity .6s'; d.style.opacity = '0'; }, 9000); setTimeout(function () { d.remove(); }, 9700);
      }).catch(function () { });
  } catch (e) { }
})();
