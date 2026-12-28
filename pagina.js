const $=i=>document.getElementById(i),D=window.DIAS||[],K='trinta-clientes';let M={};try{M=JSON.parse(localStorage.getItem(K))||{}}catch{}
const salva=()=>{try{localStorage.setItem(K,JSON.stringify(M))}catch{}},reg=id=>M[id]||(M[id]={});
const VI={'Só foto':'Dei uma olhada no Instagram de vocês: as fotos são boas, mas senti falta de vídeo que chama cliente no feed','Só promoção':'Dei uma olhada no Instagram de vocês e vi bastante promoção, mas pouco vídeo que prende a atenção','Feed parado':'Dei uma olhada no Instagram de vocês e vi que faz um tempinho que não sai vídeo novo','Vídeo simples':'Dei uma olhada no Instagram de vocês, já tem vídeo lá, mas dá pra fazer eles venderem mais'};
const el=(t,p={},...f)=>{const e=document.createElement(t);for(const k in p)k in e&&k!=='list'?e[k]=p[k]:e.setAttribute(k,p[k]);e.append(...f);return e};
let tm;const diz=s=>{$('t').textContent=s;$('t').classList.add('v');clearTimeout(tm);tm=setTimeout(()=>$('t').classList.remove('v'),2600)};
async function copia(s){try{await navigator.clipboard.writeText(s)}catch{const a=el('textarea',{value:s});document.body.append(a);a.select();document.execCommand('copy');a.remove()}}
const fone=d=>`(${d.slice(0,2)}) ${d.slice(2,-4)}-${d.slice(-4)}`,hoje=()=>new Date().toLocaleDateString('sv');
function texto(c,q){const r=M[c.id]||{};if(q)return c[q];if(r.txt)return r.txt;return c.m1.replace('{GANCHO}',r.vi?VI[r.vi]:c.gancho)}
function card(c){const r=M[c.id]||{},a=el('article',{className:r.s&&r.s!=='Respondeu'?'feito':''});let q='';
 a.append(el('h2',{textContent:c.nome}),el('p',{className:'sub'},`${c.ramo} · ${c.cidade}/${c.uf} · estilo: `,el('b',{textContent:c.estilo}),` (exemplo: ${c.exemplo})`));
 const ver=el('div',{className:'acoes topo2'});if(c.insta)ver.append(el('a',{target:'_blank',rel:'noopener noreferrer',className:'b esc larga',href:'https://www.instagram.com/'+c.insta+'/',textContent:'Abrir Instagram: @'+c.insta}));else ver.append(el('a',{target:'_blank',rel:'noopener noreferrer',className:'b esc larga',href:'https://www.google.com/search?q='+encodeURIComponent(c.nome+' '+c.cidade+' instagram'),textContent:'Procurar o Instagram deles'}));if(c.site)ver.append(el('a',{target:'_blank',rel:'noopener noreferrer',className:'b',href:/^https?:/.test(c.site)?c.site:'http://'+c.site,textContent:'Site'}));a.append(ver);
 const v=el('div',{className:'vi'},c.insta?'O que você viu no perfil?':'Achou o perfil? O que você viu?'),o=el('div',{className:'ops'});
 for(const k in VI)o.append(el('button',{type:'button',textContent:k,'aria-pressed':String(r.vi===k),onclick(){const g=reg(c.id);g.vi=g.vi===k?'':k;delete g.txt;salva();troca(a,c)}}));
 v.append(o);a.append(v);
 const abas=el('div',{className:'ops'}),tx=el('textarea',{rows:16,value:texto(c),'aria-label':'Mensagem para '+c.nome,oninput(){if(!q){reg(c.id).txt=tx.value;salva()}liga()}});
 for(const[n,k]of[['1ª mensagem',''],['Quando responder','m2'],['Se sumir','m3']])abas.append(el('button',{type:'button',textContent:n,'aria-pressed':String(!k),onclick(){q=k;tx.value=texto(c,k);for(const b of abas.children)b.setAttribute('aria-pressed',String(b===this));liga()}}));
 const nova={target:'_blank',rel:'noopener noreferrer'},ac=el('div',{className:'acoes'});let z;
 const cp=el('button',{type:'button',className:'p larga',textContent:'Copiar mensagem',onclick(){copia(tx.value);cp.textContent='Copiado!';setTimeout(()=>cp.textContent='Copiar mensagem',1800)}});ac.append(cp);
 if(c.insta)ac.append(el('a',{...nova,className:'b',href:'https://ig.me/m/'+c.insta,textContent:'Abrir direct',onclick(){copia(tx.value);diz('Mensagem copiada. É só colar no direct.')}}));
 if(c.zap){z=el('a',{...nova,className:'b',textContent:'WhatsApp'});ac.append(z)}
 const liga=()=>{if(z)z.href='https://wa.me/55'+c.zap+'?text='+encodeURIComponent(tx.value)};liga();
 a.append(abas,tx,ac);if(c.zap)a.append(el('p',{className:'aviso',textContent:'WhatsApp: '+fone(c.zap)+(c.zap_do_site?'':' (do cadastro do mapa, pode estar antigo)')}));else if(c.fixo)a.append(el('p',{className:'aviso',textContent:'Só telefone fixo: '+fone(c.fixo)}));
 const e=el('div',{className:'est'},'Situação:');for(const s of['Enviei','Respondeu','Fechou','Não quis','Pular'])e.append(el('button',{type:'button',textContent:s,'aria-pressed':String(r.s===s),onclick(){const g=reg(c.id);g.s=g.s===s?'':s;g.d=hoje();salva();troca(a,c);conta()}}));
 if(r.s==='Enviei'&&(Date.parse(hoje())-Date.parse(r.d))/864e5>=3)e.append(el('strong',{textContent:'Faz 3 dias ou mais: use "Se sumir".'}));a.append(e);if(r.s&&r.s!=='Respondeu'&&!a.dataset.x){for(const x of[...a.children])if(x!==e&&x.tagName!=='H2'&&!x.classList.contains('sub'))x.hidden=true;e.append(el('button',{type:'button',textContent:'Ver de novo',onclick(){for(const x of a.children)x.hidden=false;this.remove()}}))}return a}
const troca=(a,c)=>a.replaceWith(card(c));
function dia(){return $('dia').value==='*'?D.flatMap(d=>d.clientes):(D.find(d=>d.dia===$('dia').value)||{clientes:[]}).clientes}
function conta(){const L=dia(),f=L.filter(c=>(M[c.id]||{}).s).length;$('n').textContent=`${f} de ${L.length} resolvidos`;$('pb').style.width=(L.length?100*f/L.length:0)+'%'}
function lista(){const R=$('ramo').value,S=$('sit').value,L=dia().filter(c=>{const s=(M[c.id]||{}).s||'';return(!R||c.ramo===R)&&(!S||(S==='novo'?!s:s===S))});$('m').replaceChildren(...(L.length?L.map(card):[el('p',{textContent:'Nenhum cliente com esse filtro.'})]));conta()}
function ramos(){const g=$('ramo').value,N=[...new Set(dia().map(c=>c.ramo))].sort();$('ramo').replaceChildren(el('option',{value:'',textContent:'Todos os ramos'}),...N.map(n=>el('option',{textContent:n})));$('ramo').value=N.includes(g)?g:''}
$('dia').append(...[...D].reverse().map(d=>el('option',{value:d.dia,textContent:d.dia.split('-').reverse().join('/')})),el('option',{value:'*',textContent:'Todos os dias'}));
$('dia').onchange=()=>{ramos();lista()};$('ramo').onchange=$('sit').onchange=lista;ramos();lista();
