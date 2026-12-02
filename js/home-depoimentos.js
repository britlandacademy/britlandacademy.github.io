/* Home: "O que dizem nossos alunos". Lê os depoimentos aprovados (função public_reviews do Supabase);
   a seção fica escondida enquanto não houver nenhum. */
(function(){
'use strict';
var SB='https://isrvmwebubjcvzxkorpf.supabase.co',KEY='sb_publishable_cIRcz6EVh4m_rfv_e5hrEg_1-4Y92FL';
function el(t,a,c){var n=document.createElement(t);if(a)Object.keys(a).forEach(function(k){n.setAttribute(k,a[k]);});
  (Array.isArray(c)?c:[c]).forEach(function(x){if(x!=null)n.append(x.nodeType?x:document.createTextNode(String(x)));});return n;}
var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/></svg>';
function stars(n){var s=el('div',{class:'dp-st','aria-label':n+' de 5 estrelas'});for(var i=0;i<5;i++){var b=el('span',{class:i<n?'on':''});b.innerHTML=STAR;s.append(b);}return s;}
function start(){
  var sec=document.getElementById('depoimentos'),box=document.getElementById('dpbox');if(!sec||!box)return;
  fetch(SB+'/rest/v1/rpc/public_reviews',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:'{}'})
    .then(function(r){return r.ok?r.json():null;}).then(function(d){
      var it=d&&d.items||[];if(!it.length)return;
      it.slice(0,6).forEach(function(x){
        var meta=[x.course==='spanish'||x.course==='espanol'?'Espanhol':'Inglês',x.stage?'Stage '+x.stage:null].filter(Boolean).join(' · ');
        box.append(el('figure',{class:'dp'},[stars(+x.rating||5),el('blockquote',{},'“'+x.text+'”'),
          el('figcaption',{},[el('b',{},x.who||'Aluno da Britland'),el('span',{},meta)])]));});
      if(d.count>1&&d.avg)sec.querySelector('.sub').textContent='Nota média '+String(Math.round(d.avg*10)/10).replace('.',',')+' de 5, em '+d.count+' avaliações.';
      sec.hidden=false;
    }).catch(function(){});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
