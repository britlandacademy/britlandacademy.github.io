/* Britland Academy: planos da home. Precos, descontos e promocao vem da tabela pricing (Supabase, leitura publica),
   editada no painel do professor. Moeda e idioma automaticos (pais do visitante) com troca manual. Mesmos textos do app. */
(function(){
'use strict';
var SB='https://isrvmwebubjcvzxkorpf.supabase.co',KEY='sb_publishable_cIRcz6EVh4m_rfv_e5hrEg_1-4Y92FL',NUM='5511914881274';
var ORDER=['fluency-club','vip-intensive'];
var FALL={plans:{'essential':{nome:'Essential',BRL:239,EUR:55,xfer:3.1},'fluency-club':{nome:'Fluency Club',BRL:760,EUR:159,xfer:9.1,per:['mensal','avista6','avista12']},'vip-intensive':{nome:'VIP Intensive',BRL:1290,EUR:279,xfer:14.1}},
  disc:{cartao6_BRL:6,cartao6_EUR:6,cartao12_BRL:10,cartao12_EUR:10,avista6:12,avista12:15},promo:{until:'2026-12-01T03:00:00Z',cartao6_BRL:20,avista6:30},
  dupla:{BRL:441,EUR:105,xfer:5.1},ref:{disc:10}};
var D=FALL,FX=null,lang='pt',cur='BRL',basis='',per='mensal',sel='fluency-club',two=true,SEATS=[],tOpen=false,host;

/* ---------- textos (PT, ES, EN) ---------- */
var T={
 pt:{title:'Escolha o plano ideal para a sua rotina',subt:'Aulas ao vivo de 50 minutos pelo método direto, com acompanhamento individual e acesso completo ao aplicativo.',
  g:['Quer constância leve?','Busca falar com confiança no dia a dia?','Tem entrevista, prova ou mudança marcada?'],
  free:'Todo aluno novo faz 2 aulas de teste grátis. A cobrança começa apenas na 3ª aula.',
  main:'Mais escolhido',p1:'1 pessoa',p2:'2 pessoas',p1s:'A aula é só sua',p2s:'Por pessoa, com um colega',tq:'Prefere uma turma?',tv:function(n){return n+(n>1?' horários com vaga':' horário com vaga');},th:'Horários com vaga (no seu fuso)',stg:'Estágio ',tcta:'Pedir uma vaga',nper:'Mês a mês',mo:'/mês',best:'Melhor custo-benefício',save:'Economize ',cta:'Começar com 2 aulas grátis',
  per:{mensal:'Mês a mês',cartao6:'Plano 6 meses no cartão',cartao12:'Plano 12 meses no cartão',avista6:'Plano semestral',avista12:'Plano anual'},
  span:{cartao6:'em 6 meses',cartao12:'em 12 meses',avista6:'no semestre',avista12:'no ano'},
  note:{mensal:'Sem compromisso, cancele quando quiser',cartao6:'Compromisso de 6 meses, cobrado todo mês no cartão',cartao12:'Compromisso de 12 meses, cobrado todo mês no cartão'},
  once:'Pagamento único',via:{BRL:' por Pix ou Wise',EUR:' por Wise, Revolut ou IBAN',X:' por transferência Wise'},
  xs:'Economize cerca de ',xs2:'% pagando por transferência em euros',until:'Até ',
  cur:'Moeda',lng:'Idioma',per_h:'Forma de pagamento',
  dupla:'Dupla e indicação',
  dupla1:function(a){return 'Fluency Club em dupla: cada aluno paga '+a+' enquanto ambos estiverem ativos na dupla criada pelo professor.';},
  ref:function(g){return 'Quem entra com um código ganha desconto na primeira mensalidade, e quem indica recebe crédito'+(g?' de '+g:'')+'.';},
  nostack:'Os descontos não acumulam: aplicamos sempre o maior.',
  legal0:'Você pode desistir sem custo em até 7 dias corridos (Brasil) ou 14 dias corridos (outros países).',
  legal1:'Ao assinar um plano com fidelidade no cartão (6 ou 12 meses), o valor da sua mensalidade fica congelado durante todo o compromisso. Se cancelar antes do fim, há multa de 20% sobre as mensalidades restantes.',
  loc:function(n){return 'Preços em '+n+'. Pagamento por transferência Wise.';},
  faqH:'Perguntas frequentes',
  wa:function(n,p){return 'Olá! Quero fazer a semana experimental (2 aulas grátis) no plano '+n+' ('+p+') da Britland Academy.';},
  plans:{'essential':{tag:'Até 4 alunos',sub:'1 aula por semana, ritmo leve',li:['1 aula ao vivo por semana (50 min), em grupo de até 4 alunos do seu nível','1 sessão de conversação em grupo por mês','Acesso completo ao app: lições, áudios, revisão inteligente e progresso'],pace:'1 estágio completo (25 aulas) em cerca de 6 meses'},
   'fluency-club':{tag:'1 ou 2 alunos',sub:'2 aulas por semana, para falar com confiança',li:['2 aulas ao vivo por semana (50 min)','Só você ou com 1 colega do seu nível','2 sessões de conversação em grupo por mês','Acesso completo ao app, mais acompanhamento dos seus erros recorrentes'],pace:'1 estágio completo em cerca de 3 meses'},
   'vip-intensive':{tag:'Individual',sub:'3 aulas por semana, para quem tem prazo',li:['3 aulas particulares por semana (50 min), feitas em torno do seu objetivo','Acesso livre às sessões de conversação em grupo do seu nível','Acesso completo ao app, mais plano por estágio e suporte prioritário'],pace:'1 estágio completo em cerca de 2 meses'}},
  faq:[['O preço pode subir?','Fora de um compromisso, o valor é reajustado a cada 12 meses pelo IPCA (Brasil) ou pelo HICP (Europa e outros países). Nos planos com compromisso, o valor fica congelado até o fim.'],
   ['O que acontece quando o compromisso termina?','O plano continua mês a mês pelo valor de tabela. A escola avisa você 30 dias antes do fim.'],
   ['Por que o pagamento antecipado não é no cartão?','Os planos semestral e anual são pagos por transferência (Pix ou Wise em reais; Wise, Revolut ou IBAN em euros; Wise nas demais moedas). Sem taxa de cartão, o desconto pode ser maior.'],
   ['Posso trocar de plano?','Sim. A subida de plano vale na hora, com cobrança proporcional ao resto do mês. A descida vale a partir da próxima cobrança.'],
   ['Como faço para cancelar?','Você pode desistir sem custo em até 7 dias corridos (Brasil) ou 14 dias corridos (outros países). Depois disso, no mês a mês, cancela quando quiser. Nos planos de 6 ou 12 meses no cartão, há multa de 20% sobre as mensalidades restantes.'],
   ['Existe cashback?','Sim. Pagando a mensalidade com pelo menos 7 dias de antecedência, você recebe 3% de cashback, desde que não haja outro desconto ativo.']]},
 es:{title:'Elige el plan ideal para tu rutina',subt:'Clases en vivo de 50 minutos con el método directo, con seguimiento individual y acceso completo a la aplicación.',
  g:['¿Quieres constancia suave?','¿Buscas hablar con confianza en el día a día?','¿Tienes entrevista, examen o mudanza en fecha?'],
  free:'Todo alumno nuevo hace 2 clases de prueba gratis. El cobro empieza solo en la 3.ª clase.',
  main:'Más elegido',p1:'1 persona',p2:'2 personas',p1s:'La clase es solo tuya',p2s:'Por persona, con un compañero',tq:'¿Prefieres un grupo?',tv:function(n){return n+(n>1?' horarios con plaza':' horario con plaza');},th:'Horarios con plaza (en tu hora)',stg:'Etapa ',tcta:'Pedir una plaza',nper:'Mes a mes',mo:'/mes',best:'Mejor relación calidad-precio',save:'Ahorra ',cta:'Empezar con 2 clases gratis',
  per:{mensal:'Mes a mes',cartao6:'Plan 6 meses con tarjeta',cartao12:'Plan 12 meses con tarjeta',avista6:'Plan semestral',avista12:'Plan anual'},
  span:{cartao6:'en 6 meses',cartao12:'en 12 meses',avista6:'en el semestre',avista12:'en el año'},
  note:{mensal:'Sin permanencia, cancela cuando quieras',cartao6:'Permanencia de 6 meses, cobrado cada mes con tarjeta',cartao12:'Permanencia de 12 meses, cobrado cada mes con tarjeta'},
  once:'Pago único',via:{BRL:' por Pix o Wise',EUR:' por Wise, Revolut o IBAN',X:' por transferencia Wise'},
  xs:'Ahorra cerca de ',xs2:'% pagando por transferencia en euros',until:'Hasta el ',
  cur:'Moneda',lng:'Idioma',per_h:'Forma de pago',
  dupla:'Pareja y recomendación',
  dupla1:function(a){return 'Fluency Club en pareja: cada alumno paga '+a+' mientras ambos estén activos en la pareja creada por el profesor.';},
  ref:function(g){return 'Quien entra con un código gana descuento en la primera mensualidad, y quien recomienda recibe crédito'+(g?' de '+g:'')+'.';},
  nostack:'Los descuentos no se acumulan: siempre aplicamos el mayor.',
  legal0:'Puedes desistir sin coste en un plazo de 7 días naturales (Brasil) o 14 días naturales (otros países).',
  legal1:'Al suscribir un plan con permanencia en tarjeta (6 o 12 meses), el valor de tu mensualidad queda congelado durante todo el compromiso. Si cancelas antes del final, hay una multa del 20% sobre las mensualidades restantes.',
  loc:function(n){return 'Precios en '+n+'. Pago por transferencia Wise.';},
  faqH:'Preguntas frecuentes',
  wa:function(n,p){return '¡Hola! Quiero hacer la semana de prueba (2 clases gratis) en el plan '+n+' ('+p+') de Britland Academy.';},
  plans:{'essential':{tag:'Hasta 4 alumnos',sub:'1 clase por semana, ritmo suave',li:['1 clase en vivo por semana (50 min), grupo reducido de hasta 4 alumnos de tu nivel','1 sesión de conversación en grupo al mes','Acceso completo a la app: lecciones, audios, repaso inteligente y progreso'],pace:'1 etapa completa (25 clases) en unos 6 meses'},
   'fluency-club':{tag:'1 o 2 alumnos',sub:'2 clases por semana, para hablar con confianza',li:['2 clases en vivo por semana (50 min)','Solo tú o con 1 compañero de tu nivel','2 sesiones de conversación en grupo al mes','Acceso completo a la app, más seguimiento de tus errores recurrentes'],pace:'1 etapa completa en unos 3 meses'},
   'vip-intensive':{tag:'Individual',sub:'3 clases por semana, para quien tiene plazo',li:['3 clases particulares por semana (50 min), centradas en tu objetivo','Acceso libre a las sesiones de conversación de tu nivel','Acceso completo a la app, más un plan por etapa y soporte prioritario'],pace:'1 etapa completa en unos 2 meses'}},
  faq:[['¿Puede subir el precio?','Fuera de un compromiso, el valor se reajusta cada 12 meses según el IPCA (Brasil) o el HICP (Europa y otros países). En los planes con permanencia, el valor queda congelado hasta el final.'],
   ['¿Qué pasa cuando termina el compromiso?','El plan continúa mes a mes al valor de tabla. La escuela te avisa 30 días antes del final.'],
   ['¿Por qué el pago anticipado no es con tarjeta?','Los planes semestral y anual se pagan por transferencia (Pix o Wise en reales; Wise, Revolut o IBAN en euros; Wise en las demás monedas). Sin comisión de tarjeta, el descuento puede ser mayor.'],
   ['¿Puedo cambiar de plan?','Sí. La subida de plan empieza enseguida, con cobro proporcional al resto del mes. La bajada empieza en el próximo cobro.'],
   ['¿Cómo cancelo?','Puedes desistir sin coste en 7 días naturales (Brasil) o 14 días naturales (otros países). Después, en el mes a mes, cancelas cuando quieras. En los planes de 6 o 12 meses con tarjeta, hay una multa del 20% sobre las mensualidades restantes.'],
   ['¿Hay cashback?','Sí. Pagando la mensualidad con al menos 7 días de antelación, recibes un 3% de cashback, siempre que no haya otro descuento activo.']]},
 en:{title:'Choose the plan that fits your routine',subt:'Live 50-minute lessons with the direct method, individual follow-up and full access to the app.',
  g:['Want a light, steady pace?','Want to speak with confidence every day?','Have an interview, exam or move coming up?'],
  free:'Every new student gets 2 free trial lessons. Billing starts only at the 3rd lesson.',
  main:'Most popular',p1:'1 person',p2:'2 people',p1s:'The lesson is all yours',p2s:'Per person, with a partner',tq:'Prefer a group?',tv:function(n){return n+(n>1?' open times':' open time');},th:'Open times (your local time)',stg:'Stage ',tcta:'Ask for a place',nper:'Month to month',mo:'/month',best:'Best value',save:'Save ',cta:'Start with 2 free lessons',
  per:{mensal:'Month to month',cartao6:'6-month plan by card',cartao12:'12-month plan by card',avista6:'6-month plan',avista12:'Annual plan'},
  span:{cartao6:'over 6 months',cartao12:'over 12 months',avista6:'over the semester',avista12:'over the year'},
  note:{mensal:'No commitment, cancel any time',cartao6:'6-month commitment, charged monthly by card',cartao12:'12-month commitment, charged monthly by card'},
  once:'One-time payment',via:{BRL:' by Pix or Wise',EUR:' by Wise, Revolut or IBAN',X:' by Wise transfer'},
  xs:'Save about ',xs2:'% by paying with a euro bank transfer',until:'Until ',
  cur:'Currency',lng:'Language',per_h:'Payment option',
  dupla:'Pair and referral',
  dupla1:function(a){return 'Fluency Club as a pair: each student pays '+a+' while both are active in the pair set up by the teacher.';},
  ref:function(g){return 'Anyone who joins with a code gets a discount on the first monthly fee, and whoever refers them earns a credit'+(g?' of '+g:'')+'.';},
  nostack:'Discounts do not stack: we always apply the largest one.',
  legal0:'You can withdraw at no cost within 7 calendar days (Brazil) or 14 calendar days (other countries).',
  legal1:'When you sign up for a card plan with a commitment (6 or 12 months), your monthly fee stays frozen for the whole commitment. If you cancel early, a 20% fee applies to the remaining monthly payments.',
  loc:function(n){return 'Prices in '+n+'. Payment by Wise transfer.';},
  faqH:'Frequently asked questions',
  wa:function(n,p){return 'Hello! I would like to start the trial week (2 free lessons) on the '+n+' plan ('+p+') at Britland Academy.';},
  plans:{'essential':{tag:'Up to 4 students',sub:'1 lesson per week, light pace',li:['1 live lesson per week (50 min), in a group of up to 4 students at your level','1 group conversation session per month','Full app access: lessons, audio, smart review and progress'],pace:'1 full stage (25 lessons) in about 6 months'},
   'fluency-club':{tag:'1 or 2 students',sub:'2 lessons per week, to speak with confidence',li:['2 live lessons per week (50 min)','On your own or with 1 partner at your level','2 group conversation sessions per month','Full app access, plus follow-up on your recurring mistakes'],pace:'1 full stage in about 3 months'},
   'vip-intensive':{tag:'One-to-one',sub:'3 lessons per week, for those with a deadline',li:['3 private lessons per week (50 min), built around your goal','Free access to the group conversation sessions at your level','Full app access, plus a plan per stage and priority support'],pace:'1 full stage in about 2 months'}},
  faq:[['Can the price go up?','Outside a commitment, the fee is adjusted every 12 months by the IPCA (Brazil) or the HICP (Europe and other countries). On plans with a commitment, the fee stays frozen until the end.'],
   ['What happens when the commitment ends?','The plan continues month to month at the list price. The school lets you know 30 days before the end.'],
   ['Why is upfront payment not by card?','The 6-month and annual plans are paid by transfer (Pix or Wise in reais; Wise, Revolut or IBAN in euros; Wise in other currencies). With no card fees, the discount can be bigger.'],
   ['Can I switch plans?','Yes. An upgrade takes effect straight away, charged pro rata for the rest of the month. A downgrade takes effect from the next charge.'],
   ['How do I cancel?','You can withdraw at no cost within 7 calendar days (Brazil) or 14 calendar days (other countries). After that, on month to month, you cancel whenever you like. On 6 or 12-month card plans, a 20% fee applies to the remaining monthly payments.'],
   ['Is there cashback?','Yes. Pay your monthly fee at least 7 days ahead and you get 3% cashback, as long as no other discount is active.']]}
};

/* ---------- moeda e pais ---------- */
var LOCALS={MXN:['$ ','pesos mexicanos'],ARS:['$ ','pesos argentinos'],CLP:['$ ','pesos chilenos'],COP:['$ ','pesos colombianos'],UYU:['$ ','pesos uruguaios'],PEN:['S/ ','soles'],BOB:['Bs ','bolivianos'],PYG:['₲ ','guaranis'],CRC:['₡ ','colones'],GTQ:['Q ','quetzales'],HNL:['L ','lempiras'],NIO:['C$ ','córdobas'],DOP:['RD$ ','pesos dominicanos'],VES:['Bs.S ','bolívares']};
var LN={pt:{},es:{MXN:'pesos mexicanos',ARS:'pesos argentinos',CLP:'pesos chilenos',COP:'pesos colombianos',UYU:'pesos uruguayos',PEN:'soles',BOB:'bolivianos',PYG:'guaraníes',CRC:'colones',GTQ:'quetzales',HNL:'lempiras',NIO:'córdobas',DOP:'pesos dominicanos',VES:'bolívares'},
  en:{MXN:'Mexican pesos',ARS:'Argentine pesos',CLP:'Chilean pesos',COP:'Colombian pesos',UYU:'Uruguayan pesos',PEN:'Peruvian soles',BOB:'bolivianos',PYG:'guaraníes',CRC:'colones',GTQ:'quetzales',HNL:'lempiras',NIO:'córdobas',DOP:'Dominican pesos',VES:'bolívares'}};
var EURO={AT:1,BE:1,BG:1,CH:1,CY:1,CZ:1,DE:1,DK:1,EE:1,ES:1,FI:1,FR:1,GR:1,HR:1,HU:1,IE:1,IS:1,IT:1,LI:1,LT:1,LU:1,LV:1,MC:1,MT:1,NL:1,NO:1,PL:1,PT:1,RO:1,SE:1,SI:1,SK:1,SM:1,VA:1,AD:1};
var LATAM={AR:'ARS',BO:'BOB',CL:'CLP',CO:'COP',CR:'CRC',CU:'',DO:'DOP',EC:'',SV:'',GT:'GTQ',HN:'HNL',MX:'MXN',NI:'NIO',PA:'',PY:'PYG',PE:'PEN',UY:'UYU',VE:'VES',HT:'',PR:''};
function zone(cc){
  if(!cc||cc==='BR')return{cur:'BRL',basis:''};
  if(EURO[cc])return{cur:'EUR',basis:''};
  if(cc==='GB'||cc==='UK')return{cur:'GBP',basis:'eur'};
  if(cc==='CA')return{cur:'CAD',basis:'eur'};
  if(LATAM.hasOwnProperty(cc))return LATAM[cc]?{cur:LATAM[cc],basis:'local'}:{cur:'USD',basis:'brl'};
  return{cur:'USD',basis:'eur'};
}
var TZ={'America/Sao_Paulo':'BR','America/Fortaleza':'BR','America/Recife':'BR','America/Bahia':'BR','America/Manaus':'BR','America/Belem':'BR','America/Cuiaba':'BR','America/Campo_Grande':'BR','America/Rio_Branco':'BR','Europe/Lisbon':'PT','Atlantic/Madeira':'PT','Europe/Madrid':'ES','Europe/Paris':'FR','Europe/Berlin':'DE','Europe/Rome':'IT','Europe/Amsterdam':'NL','Europe/Brussels':'BE','Europe/Dublin':'IE','Europe/Zurich':'CH','Europe/Vienna':'AT','Europe/London':'GB','America/Toronto':'CA','America/Vancouver':'CA','America/Edmonton':'CA','America/Halifax':'CA','America/Winnipeg':'CA','America/Mexico_City':'MX','America/Monterrey':'MX','America/Cancun':'MX','America/Bogota':'CO','America/Lima':'PE','America/Santiago':'CL','America/Montevideo':'UY','America/Asuncion':'PY','America/La_Paz':'BO','America/Caracas':'VE','America/Guayaquil':'EC','America/Costa_Rica':'CR','America/Guatemala':'GT','America/Tegucigalpa':'HN','America/Managua':'NI','America/Santo_Domingo':'DO','America/Panama':'PA','America/El_Salvador':'SV','America/New_York':'US','America/Chicago':'US','America/Los_Angeles':'US','America/Denver':'US'};
function guessCC(){
  var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
  if(TZ[tz])return TZ[tz];
  if(/^America\/Argentina\//.test(tz))return 'AR';
  var ls=navigator.languages||[navigator.language||''];
  for(var i=0;i<ls.length;i++){var m=/-([A-Za-z]{2})$/.exec(ls[i]);if(m)return m[1].toUpperCase();}
  return /^pt/i.test(ls[0]||'')?'BR':'US';
}
function guessLang(){
  try{var q=(new URLSearchParams(location.search).get('lang')||'').slice(0,2).toLowerCase();if(T[q])return q;}catch(e){}
  try{var s=localStorage.getItem('bl_site_lang');if(T[s])return s;}catch(e){}
  return 'pt';
}
function getRef(){
  try{
    var q=new URLSearchParams(location.search).get('ref')||'';
    q=q.trim().toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,20);
    if(q)return q;
    return (localStorage.getItem('bl_ref')||'').trim().toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,20);
  }catch(e){return '';}
}
var CURS=[['BRL','R$'],['EUR','€'],['GBP','£'],['USD','US$'],['CAD','CA$']].concat(Object.keys(LOCALS).map(function(k){return [k,LOCALS[k][0].trim()+' '+k];}));
function curBasis(c){if(c==='BRL'||c==='EUR')return '';if(c==='USD')return basis==='brl'?'brl':'eur';return LOCALS[c]?'local':'eur';}

/* ---------- precos ---------- */
function p9(x){return Math.max(Math.ceil(x)-0.10,0.90);}
function nice(n){var d=Math.pow(10,Math.max(String(Math.floor(n)).length-2,0));return Math.ceil(n/d)*d;}
function r2(v){return Math.round(v*100)/100;}
function base(k,card){ /* preco cheio por mes na moeda atual; card = referencia cartao (so euro) */
  var p=D.plans[k];if(cur==='BRL')return p.BRL;
  if(cur==='EUR')return card?p.EUR:r2(p.EUR-p.xfer);
  if(!FX)return null;
  var b=basis==='brl'?p9(p.BRL/(FX.BRL/FX.USD)):basis==='local'?nice(p.BRL*FX[cur]/FX.BRL):p9((p.EUR-p.xfer)*FX[cur]);
  return b;}
function duplaVal(card){var d=D.dupla||FALL.dupla;
  if(cur==='BRL')return +d.BRL;
  if(cur==='EUR')return card?+d.EUR:r2(+d.EUR-(+d.xfer||0));
  if(!FX)return null;
  return basis==='brl'?p9(d.BRL/(FX.BRL/FX.USD)):basis==='local'?nice(d.BRL*FX[cur]/FX.BRL):p9((d.EUR-(d.xfer||0))*FX[cur]);}
function money(v){
  if(LOCALS[cur])return LOCALS[cur][0]+String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  var s=Number(v).toFixed(2),i=s.split('.')[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  return ({BRL:'R$ ',EUR:'€ ',GBP:'£ ',USD:'US$ ',CAD:'CA$ '}[cur]||(cur+' '))+i+','+s.split('.')[1];}
function promoOn(){return D.promo&&D.promo.until&&Date.now()<Date.parse(D.promo.until);}
function periods(){
  var d=D.disc,p=promoOn(),intl=cur!=='BRL'&&cur!=='EUR',B=cur==='BRL';
  var P=[{k:'mensal',off:0,card:true,mo:1}];
  if(!intl){P.push({k:'cartao6',off:B?(p?D.promo.cartao6_BRL:d.cartao6_BRL):d.cartao6_EUR,card:true,mo:1,fid:6,promo:B&&p&&D.promo.cartao6_BRL>d.cartao6_BRL});
    P.push({k:'cartao12',off:B?d.cartao12_BRL:d.cartao12_EUR,card:true,mo:1,fid:12});}
  P.push({k:'avista6',off:p?D.promo.avista6:d.avista6,mo:6,promo:p&&D.promo.avista6>d.avista6});
  P.push({k:'avista12',off:d.avista12,mo:12});
  return P;}
function until(){var t=new Date(Date.parse(D.promo.until)-4*3600e3);return ('0'+t.getUTCDate()).slice(-2)+'/'+('0'+(t.getUTCMonth()+1)).slice(-2);}

function el(t,a,c){var n=document.createElement(t);if(a)Object.keys(a).forEach(function(k){if(a[k]!=null)n.setAttribute(k,a[k]);});
  (Array.isArray(c)?c:[c]).forEach(function(x){if(x==null||x===false)return;n.append(x.nodeType?x:document.createTextNode(String(x)));});return n;}
function pc1(n){return String(n).replace('.',',');}

function render(){
  if(!host)return;host.textContent='';var L=T[lang];
  var P=periods();if(!P.some(function(x){return x.k===per;}))per=P[P.length-1].k;
  var pp=P.filter(function(x){return x.k===per;})[0];
  host.append(el('h3',{class:'hp-title'},L.title),el('p',{class:'hp-subt'},L.subt));

  /* idioma e moeda */
  var ls=el('div',{class:'hp-sel',role:'group','aria-label':L.lng});
  [['pt','PT'],['es','ES'],['en','EN']].forEach(function(x){var b=el('button',{type:'button','aria-pressed':lang===x[0]?'true':'false'},x[1]);
    b.addEventListener('click',function(){lang=x[0];try{localStorage.setItem('bl_site_lang',lang);}catch(e){}render();});ls.append(b);});
  var cs=el('select',{class:'hp-cur','aria-label':L.cur});
  CURS.forEach(function(x){var o=el('option',{value:x[0]},x[1]);if(x[0]===cur)o.setAttribute('selected','selected');cs.append(o);});
  cs.addEventListener('change',function(){cur=cs.value;basis=curBasis(cur);render();});
  host.append(el('div',{class:'hp-row hp-ctl'},[ls,cs]));

  /* guia: tres botoes que escolhem o plano */
  var gk=ORDER;
  {
    var gw=el('div',{class:'hp-guide'});
    gk.forEach(function(k,i){var b=el('button',{type:'button','aria-pressed':sel===k?'true':'false'},[el('small',{},L.g[i+1]),el('b',{},D.plans[k].nome)]);
      b.addEventListener('click',function(){sel=k;render();});gw.append(b);});
    host.append(gw);}
  host.append(el('p',{class:'note hp-n'},L.free));

  /* forma de pagamento */
  var ps=el('div',{class:'hp-sel hp-per',role:'group','aria-label':L.per_h});
  P.forEach(function(x){var b=el('button',{type:'button','aria-pressed':x.k===per?'true':'false'},L.per[x.k]);
    if(x.off)b.append(' ',el('span',{class:'hp-save'},'−'+x.off+'%'));
    if(x.promo)b.append(' ',el('span',{class:'hp-save hp-pr'},L.until+until()));
    else if(x.k==='avista12')b.append(' ',el('span',{class:'hp-save hp-pr'},L.best));
    b.addEventListener('click',function(){per=x.k;render();});ps.append(b);});
  host.append(el('div',{class:'hp-row'},ps));

  /* cartoes */
  var g=el('div',{class:'plans'}),ok=false;
  gk.forEach(function(k){
    var p=D.plans[k],X=L.plans[k];if(!p)return;
    /* Fluency em 2 pessoas: preco fixo, mes a mes; o de 1 pessoa so tem desconto nas formas da tabela (campo per) */
    var F=k==='fluency-club',duo=F&&two&&duplaVal(true)!=null,fix=duo||(Array.isArray(p.per)&&p.per.indexOf(per)<0),qp=fix?P[0]:pp;
    var bf=duo?duplaVal(true):base(k,qp.card);if(bf==null)return;ok=true;
    var val=r2(bf*(1-qp.off/100)),ref=duo?bf:base(k,true),sv=(ref-val)*(qp.fid||qp.mo);
    var c=el('div',{class:'pcard'+(k==='fluency-club'?' vip':'')+(sel===k?' hp-on':'')});
    if(k==='fluency-club')c.append(el('span',{class:'badge'},L.main));
    c.append(el('h3',{},p.nome),el('div',{class:'pr'},[money(val),el('small',{},' '+L.mo)]),
      el('div',{class:'per'},val<ref-0.004?[el('s',{},money(ref)),' ',X.tag]:X.tag),
      el('div',{class:'per hp-sv'},sv>0.004?L.save+money(sv)+' '+(L.span[per]||''):fix&&per!=='mensal'?L.nper:''),
      el('div',{class:'per',style:'margin-top:4px'},X.sub),
      el('ul',{},X.li.map(function(x){return el('li',{},x);})),
      el('div',{class:'per'},X.pace));
    if(F&&duplaVal(true)!=null){var q2=el('div',{class:'hp-q2',role:'group'});[[false,L.p1,L.p1s,base(k,true)],[true,L.p2,L.p2s,duplaVal(true)]].forEach(function(x){var b=el('button',{type:'button','aria-pressed':two===x[0]?'true':'false'},[el('b',{},x[1]),el('span',{},money(x[3])),el('small',{},x[2])]);b.addEventListener('click',function(){two=x[0];render();});q2.append(b);});c.append(q2);}
    if(per==='mensal'&&cur==='EUR'&&ref-bf>0.004)c.append(el('div',{class:'per hp-sv'},L.xs+pc1(Math.round((ref-bf)/ref*1000)/10)+L.xs2));
    var rc=getRef(),wm=L.wa(p.nome+(F?', '+(two?L.p2:L.p1):''),L.per[qp.k]);
    if(rc)wm+=(lang==='en'?' (referral code: '+rc+')':lang==='es'?' (código de invitación: '+rc+')':' (código de convite: '+rc+')');
    c.append(el('a',{class:'cta wa'+(k==='fluency-club'?'':' ghost'),href:'https://wa.me/'+NUM+'?text='+encodeURIComponent(wm),target:'_blank',rel:'noopener'},L.cta));
    g.append(c);});
  host.append(g);
  if(!ok)return;
  /* Essential: so aparece quando ha turma com vaga; mostra dia, hora e nivel, nunca quem esta na turma */
  var ep=D.plans.essential,eb=ep?base('essential',true):null;
  if(ep&&eb!=null&&SEATS.length){var tw=el('div',{class:'hp-tq'}),tb=el('button',{type:'button','aria-expanded':tOpen?'true':'false'},el('span',{},[el('b',{},L.tq),el('small',{},ep.nome+' · '+money(eb)+L.mo+' · '+L.tv(SEATS.length))]));
    tb.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>');
    tb.addEventListener('click',function(){tOpen=!tOpen;render();});tw.append(tb);
    if(tOpen){tw.append(el('p',{},L.plans.essential.li[0]+'. '+L.th+':'));var bs={};SEATS.forEach(function(x){(bs[x.stage||0]=bs[x.stage||0]||[]).push(x);});
      Object.keys(bs).forEach(function(st){tw.append(el('p',{},[el('b',{},+st?L.stg+st+': ':''),bs[st].map(function(x){return new Date(x.at).toLocaleString(lang==='pt'?'pt-BR':lang==='es'?'es':'en-GB',{weekday:'long',hour:'2-digit',minute:'2-digit'});}).join(' · ')]));});
      tw.append(el('a',{class:'cta wa ghost',href:'https://wa.me/'+NUM+'?text='+encodeURIComponent(L.wa(ep.nome,L.per.mensal)),target:'_blank',rel:'noopener'},L.tcta));}
    host.append(tw);}
  var nn=pp.card?L.note[per]:(L.once+(cur==='BRL'?L.via.BRL:cur==='EUR'?L.via.EUR:L.via.X));
  host.append(el('p',{class:'note hp-n'},nn+'. '+L.nostack));
  if(LOCALS[cur])host.append(el('p',{class:'note hp-n'},L.loc((LN[lang]&&LN[lang][cur])||LOCALS[cur][1])));

  /* dupla e indicacao */
  var dv=duplaVal(true),de=cur==='EUR'?duplaVal(false):null,gv=cur==='BRL'?'R$ 150,00':cur==='EUR'?'€ 30,00':'';
  var dc=el('div',{class:'hp-box'},[el('h4',{},L.dupla)]);
  if(dv!=null)dc.append(el('p',{},L.dupla1(cur==='EUR'&&de!=null?money(de)+(lang==='en'?'/month by transfer or ':lang==='es'?'/mes por transferencia o ':'/mês por transferência ou ')+money(dv)+(lang==='en'?'/month by card':lang==='es'?'/mes con tarjeta':'/mês no cartão'):money(dv)+L.mo)));
  dc.append(el('p',{},L.ref(gv)));host.append(dc);

  /* aviso legal */
  host.append(el('p',{class:'note hp-n'},(per==='cartao6'||per==='cartao12'?L.legal1+' ':'')+L.legal0));

  /* perguntas frequentes */
  var fq=el('div',{class:'hp-faq'},[el('h4',{},L.faqH)]);
  L.faq.forEach(function(f){fq.append(el('details',{},[el('summary',{},f[0]),el('p',{},f[1])]));});
  host.append(fq);
}
function start(){host=document.getElementById('planbox');if(!host)return;
  var cc=guessCC(),z=zone(cc);cur=z.cur;basis=z.basis;lang=guessLang();
  try{var qc=new URLSearchParams(location.search).get('cc');if(qc){z=zone(qc.toUpperCase());cur=z.cur;basis=z.basis;}}catch(e){}
  render();
  fetch(SB+'/rest/v1/pricing?id=eq.1&select=data',{headers:{apikey:KEY,Authorization:'Bearer '+KEY}}).then(function(r){return r.ok?r.json():null;})
    .then(function(j){if(j&&j[0]&&j[0].data&&j[0].data.plans){D=j[0].data;if(!D.dupla)D.dupla=FALL.dupla;render();}}).catch(function(){});
  fetch(SB+'/rest/v1/rpc/essential_slots',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:'{}'}).then(function(r){return r.ok?r.json():null;})
    .then(function(a){if(Array.isArray(a)&&a.length){SEATS=a;render();}}).catch(function(){});
  fetch(SB+'/rest/v1/rpc/intl_fx',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:'{}'}).then(function(r){return r.ok?r.json():null;})
    .then(function(a){if(!a)return;var m={EUR:1};a.forEach(function(x){m[x.cur]=+x.per_eur;});if(m.USD&&m.BRL){FX=m;render();}}).catch(function(){});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
