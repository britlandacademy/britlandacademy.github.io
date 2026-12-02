/* Britland Academy: planos da home. Precos, descontos e promocao vem da tabela pricing (Supabase, leitura publica),
   editada no painel do professor. Se a leitura falhar, usa os valores abaixo. */
(function(){
'use strict';
var SB='https://isrvmwebubjcvzxkorpf.supabase.co',KEY='sb_publishable_cIRcz6EVh4m_rfv_e5hrEg_1-4Y92FL',NUM='5511914881274';
var FALL={plans:{'essential':{nome:'Essential',BRL:260,EUR:55,xfer:5},'fluency-club':{nome:'Fluency Club',BRL:790,EUR:180,xfer:12},'vip-intensive':{nome:'VIP Intensive',BRL:1800,EUR:390,xfer:30}},
  disc:{cartao6_BRL:5,cartao6_EUR:10,avista3:5,avista6:10},promo:{until:'2026-12-01T03:00:00Z',cartao6_BRL:20,avista6:30}};
var TXT={'essential':{tag:'Até 4 alunos',sub:'Ritmo leve, turma pequena',li:['1 aula ao vivo por semana (50 min)','1 conversação em grupo por mês','App completo: lições, áudios e revisão','1 estágio completo em cerca de 6 meses']},
 'fluency-club':{tag:'Até 2 alunos',sub:'Para falar com confiança',li:['2 aulas ao vivo por semana (50 min)','2 conversações em grupo por mês','App completo e correção dos seus erros','1 estágio completo em cerca de 3 meses']},
 'vip-intensive':{tag:'Individual',sub:'Para quem tem prazo',li:['3 aulas particulares por semana (50 min)','Conversações do seu nível à vontade','Plano por estágio e suporte prioritário','1 estágio completo em cerca de 2 meses']}};
var PER={mensal:'Mês a mês',cartao6:'Plano 6 meses no cartão',avista3:'Plano trimestral',avista6:'Plano semestral'};
var MONTHS={mensal:0,cartao6:6,avista3:3,avista6:6},SPAN={cartao6:'em 6 meses',avista3:'no trimestre',avista6:'no semestre'};
var NOTE={mensal:'Sem compromisso, cancele quando quiser',cartao6:'Desconto sem pagar tudo de uma vez, cobrado todo mês no cartão, com compromisso de 6 meses'};
function note(k){return NOTE[k]||('Pagamento único'+(cur==='BRL'?' por Pix ou Wise':' por Wise, Revolut ou transferência (IBAN)')+(k==='avista6'?', a maior economia':''));}
var D=FALL,cur='BRL',per='avista6',host;
function money(c,v){var s=(Math.round(v*100)/100).toFixed(2),i=s.split('.')[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.'),d=s.split('.')[1];return (c==='BRL'?'R$ ':'€ ')+i+(d==='00'?'':','+d);}
function el(t,a,c){var n=document.createElement(t);if(a)Object.keys(a).forEach(function(k){if(a[k]!=null)n.setAttribute(k,a[k]);});
  (Array.isArray(c)?c:[c]).forEach(function(x){if(x==null||x===false)return;n.append(x.nodeType?x:document.createTextNode(String(x)));});return n;}
function promoOn(){return Date.now()<Date.parse(D.promo.until);}
function periods(){var d=D.disc,p=promoOn();
  return [{k:'mensal',off:0},{k:'cartao6',off:cur==='BRL'?(p?D.promo.cartao6_BRL:d.cartao6_BRL):d.cartao6_EUR,promo:cur==='BRL'&&p&&D.promo.cartao6_BRL>d.cartao6_BRL},
    {k:'avista3',off:d.avista3},{k:'avista6',off:p?D.promo.avista6:d.avista6,promo:p&&D.promo.avista6>d.avista6}];}
function until(){var t=new Date(Date.parse(D.promo.until)-4*3600e3);return ('0'+t.getUTCDate()).slice(-2)+'/'+('0'+(t.getUTCMonth()+1)).slice(-2);}
function render(){
  if(!host)return;host.textContent='';
  var P=periods();if(!P.some(function(x){return x.k===per;}))per='mensal';
  var pp=P.filter(function(x){return x.k===per;})[0],cardP=(per==='mensal'||per==='cartao6');
  var cs=el('div',{class:'hp-sel',role:'group','aria-label':'Moeda'});
  [['BRL','R$'],['EUR','€']].forEach(function(x){var b=el('button',{type:'button','aria-pressed':cur===x[0]?'true':'false'},x[1]);b.addEventListener('click',function(){cur=x[0];render();});cs.append(b);});
  var ps=el('div',{class:'hp-sel hp-per',role:'group','aria-label':'Forma de pagamento'});
  P.forEach(function(x){var b=el('button',{type:'button','aria-pressed':x.k===per?'true':'false'},PER[x.k]);
    if(x.off)b.append(' ',el('span',{class:'hp-save'},'−'+x.off+'%'));
    if(x.promo)b.append(' ',el('span',{class:'hp-save hp-pr'},'até '+until()));
    else if(x.k==='avista6')b.append(' ',el('span',{class:'hp-save hp-pr'},'Melhor custo-benefício'));
    b.addEventListener('click',function(){per=x.k;render();});ps.append(b);});
  host.append(el('div',{class:'hp-row'},cs),el('div',{class:'hp-row'},ps));
  var g=el('div',{class:'plans'});
  Object.keys(D.plans).forEach(function(k){var p=D.plans[k],T=TXT[k]||{li:[]};
    var base=cur==='BRL'?p.BRL:(cardP?p.EUR:p.EUR-p.xfer),val=base*(1-pp.off/100);
    var msg='Olá! Quero fazer a semana experimental (2 aulas grátis) no plano '+p.nome+' ('+PER[per]+') da Britland Academy.';
    var c=el('div',{class:'pcard'+(k==='fluency-club'?' vip':'')});
    if(k==='fluency-club')c.append(el('span',{class:'badge'},'Mais escolhido'));
    var ref=cur==='BRL'?p.BRL:p.EUR,sv=(ref-val)*MONTHS[per];
    c.append(el('h3',{},p.nome),el('div',{class:'pr'},[money(cur,val),el('small',{},' /mês')]),
      el('div',{class:'per'},val<ref-0.004?[el('s',{},money(cur,ref)),' ',T.tag]:T.tag),
      el('div',{class:'per hp-sv'},sv>0.004?'Economize '+money(cur,sv)+' '+SPAN[per]:''),
      el('div',{class:'per',style:'margin-top:4px'},T.sub),
      el('ul',{},T.li.map(function(x){return el('li',{},x);})),
      el('a',{class:'cta'+(k==='fluency-club'?'':' ghost'),href:'https://wa.me/'+NUM+'?text='+encodeURIComponent(msg),target:'_blank',rel:'noopener'},'Começar com 2 aulas grátis'));
    g.append(c);});
  host.append(g);
  var n=note(per)+'. A cobrança começa na 3ª aula, a primeira regular. As 2 aulas de teste são grátis.';
  host.append(el('p',{class:'note hp-n'},'Os descontos não acumulam: aplicamos sempre o maior. No Fluency Club, a dupla ganha 10% enquanto os dois estiverem ativos.'));
  if(cur==='EUR'){var x=Object.keys(D.plans).map(function(k){return '€'+D.plans[k].xfer+' ('+D.plans[k].nome+')';}).join(', ');
    host.append(el('p',{class:'note hp-n'},'Em euros, o preço riscado é o do cartão, mês a mês. Pagando por Wise, Revolut ou transferência (IBAN), você ganha por mês: '+x+'. Os planos trimestral e semestral são pagos só por transferência.'));}
  host.append(el('p',{class:'note hp-n'},n));
}
function start(){host=document.getElementById('planbox');if(!host)return;render();
  fetch(SB+'/rest/v1/pricing?id=eq.1&select=data',{headers:{apikey:KEY,Authorization:'Bearer '+KEY}}).then(function(r){return r.ok?r.json():null;})
    .then(function(j){if(j&&j[0]&&j[0].data&&j[0].data.plans){D=j[0].data;render();}}).catch(function(){});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
