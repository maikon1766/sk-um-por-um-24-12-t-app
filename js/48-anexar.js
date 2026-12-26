/* 48-anexar (26/12-T) · tudo em JS, sem janelinha
   📎 Do celular — põe QUALQUER arquivo de texto/código na conversa; imagens são REDUZIDAS (e várias podem virar UMA só)
   ⬇ / 📤 em cada bloco de código — baixa como arquivo / manda para um repositório
   📤 Repositório — manda arquivos do celular (ou o código) para um repositório: acha pelo nome ou cria PRIVADO
   👁 O que foi enviado — mostra EXATAMENTE o que foi para a IA no último pedido (nada escondido) */
(function(U){'use strict';
const $=(s,r)=>(r||document).querySelector(s);
let IMGS=[];
const EXT={javascript:'js',js:'js',typescript:'ts',ts:'ts',tsx:'tsx',jsx:'jsx',html:'html',css:'css',json:'json',python:'py',py:'py',bash:'sh',sh:'sh',shell:'sh',markdown:'md',md:'md',sql:'sql',yaml:'yml',yml:'yml',xml:'xml',txt:'txt'};
const extDe=l=>EXT[String(l||'').toLowerCase()]||'txt';
const TEXTO=/\.(txt|md|markdown|js|mjs|cjs|ts|tsx|jsx|json|html?|css|scss|py|sh|bat|ps1|sql|ya?ml|xml|csv|env\.example|toml|ini|cfg|log|java|kt|php|rb|go|rs|c|cpp|h|vue|svelte)$/i;

// ---------- imagens ----------
function carregarImg(f){return new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{ok(i);setTimeout(()=>URL.revokeObjectURL(u),1000)};i.onerror=()=>no(new Error('não abriu a imagem '+f.name));i.src=u})}
function paraJpeg(cv){const d=cv.toDataURL('image/jpeg',0.82);return {mime:'image/jpeg',b64:d.split(',')[1],kb:Math.round(d.length*0.75/1024)}}
async function reduzir(f){const i=await carregarImg(f),max=1600,e=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight));
  const cv=document.createElement('canvas');cv.width=Math.round(i.naturalWidth*e);cv.height=Math.round(i.naturalHeight*e);const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(i,0,0,cv.width,cv.height);
  return Object.assign({nome:f.name.replace(/\.\w+$/,'')+'.jpg',de:Math.round(f.size/1024)},paraJpeg(cv))}
async function juntar(fs){const ims=[];for(const f of fs)ims.push(await carregarImg(f));
  const L=Math.min(1100,Math.max(...ims.map(i=>i.naturalWidth)));let alts=ims.map(i=>Math.round(i.naturalHeight*Math.min(1,L/i.naturalWidth))),H=alts.reduce((a,b)=>a+b,0)+8*(ims.length-1);
  const k=Math.min(1,7000/H);const cv=document.createElement('canvas');cv.width=Math.round(L*k);cv.height=Math.round(H*k);const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);
  let y=0;ims.forEach((i,n)=>{const w=Math.min(L,i.naturalWidth)*k,h=alts[n]*k;x.drawImage(i,0,y,w,h);y+=h+8*k;if(n<ims.length-1){x.fillStyle='#d1d5db';x.fillRect(0,y-5*k,cv.width,2*k);x.fillStyle='#fff'}});
  return Object.assign({nome:'juntas-'+ims.length+'-imagens.jpg',de:Math.round(fs.reduce((a,f)=>a+f.size,0)/1024)},paraJpeg(cv))}
function pintarImgs(){const base=$('#ia-anexos');if(!base)return;let d=$('#ia-imgs-chips');if(!d){d=document.createElement('div');d.id='ia-imgs-chips';d.style.marginBottom='6px';base.after(d)}
  d.innerHTML=IMGS.length?'<div class="m">🖼 vai junto na próxima mensagem:</div>'+IMGS.map((x,i)=>'<span class="arq-chip"><img src="data:'+x.mime+';base64,'+x.b64+'" style="height:34px;border-radius:4px;vertical-align:middle;margin-right:4px">'+U.esc(x.nome)+' <span class="m">'+x.de+'→'+x.kb+' KB</span><button data-rimg="'+i+'">×</button></span>').join(''):''}

document.addEventListener('change',async e=>{if(!e.target||e.target.id!=='ia-cel')return;const fs=[...e.target.files];e.target.value='';if(!fs.length)return;
  const im=fs.filter(f=>/^image\//.test(f.type)),out=fs.filter(f=>!/^image\//.test(f.type));let nt=0,nao=[];
  try{if(im.length>1&&confirm('Juntar as '+im.length+' imagens numa SÓ? (gasta menos)\n\nOK = juntar · Cancelar = mandar separadas'))IMGS.push(await juntar(im));else for(const f of im)IMGS.push(await reduzir(f))}catch(x){U.aviso('❌ '+x.message,'ruim')}
  for(const f of out){if(TEXTO.test(f.name)||/^text\//.test(f.type)||/json|javascript|xml/.test(f.type)){const t=await f.text();if(/\u0000/.test(t.slice(0,2000))){nao.push(f.name);continue}U.ia.anexarTexto(f.name,t);nt++}else nao.push(f.name)}
  pintarImgs();U.aviso((IMGS.length&&im.length?'🖼 imagem pronta (reduzida) — a IA só vê imagem no Gemini, no Claude ou em modelo que enxerga imagem. ':'')+(nt?'📎 '+nt+' arquivo(s) na conversa. ':'')+(nao.length?'⚠️ '+nao.join(', ')+' não é texto — use 📤 Repositório para guardar.':''),nao.length?'ruim':'ok',6000)});
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('[data-rimg]');if(r){IMGS.splice(+r.dataset.rimg,1);pintarImgs()}});
// repinta as imagens quando a tela da IA é redesenhada
new MutationObserver(()=>{if(IMGS.length&&$('#ia-anexos')&&!$('#ia-imgs-chips'))pintarImgs()}).observe(document.documentElement,{childList:true,subtree:true});

// ---------- painel ----------
function painel(id,titulo,html){let w=$('#'+id);if(w)w.remove();w=document.createElement('div');w.id=id;
  w.style.cssText='position:fixed;left:8px;right:8px;top:52px;max-height:82vh;overflow:auto;z-index:85;background:#fff;color:#111827;border:2px solid #2563eb;border-radius:14px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,.25);font-size:15px';
  w.innerHTML='<div class="lin"><b style="flex:1">'+titulo+'</b><button class="bt mini" data-fechar>✕</button></div>'+html;document.body.appendChild(w);w.querySelector('[data-fechar]').onclick=()=>w.remove();return w}

// ---------- repositório ----------
const b64bytes=u=>{let b='';for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(b)};
async function repoCerto(nome){const antes=localStorage.getItem('upu-nuvem-repo');try{return await U.nuvem.acharRepo(nome)}finally{if(antes==null)localStorage.removeItem('upu-nuvem-repo');else localStorage.setItem('upu-nuvem-repo',antes)}}
async function porArq(repo,caminho,bytes){const c=caminho.split('/').map(encodeURIComponent).join('/');const at=await U.nuvem.gh('/repos/'+repo+'/contents/'+c);
  return U.nuvem.gh('/repos/'+repo+'/contents/'+c,{method:'PUT',body:JSON.stringify({message:'📤 '+caminho+' (pelo Um por Um)',content:b64bytes(bytes),sha:at&&at.sha||undefined})})}
const SEGREDO=/(\.env($|\.)(?!example))|id_rsa|\.pem$|\.key$|credentials|secrets?\.json/i;
function abrirRepo(codigo,lang){const tok=U.nuvem&&U.nuvem.ghTok&&U.nuvem.ghTok();
  const w=painel('mandar-repo','📤 Mandar para um repositório',
   (tok?'':'<p style="color:#b91c1c"><b>Falta o token do GitHub</b> — ponha em 📁 Projeto (fica só no aparelho).</p>')+
   '<label class="m">Repositório (escreva do seu jeito; se não existir, eu crio PRIVADO)</label><input id="mr-repo" placeholder="ex.: meus codigos" value="'+U.esc(localStorage.getItem('upu-mandar-repo')||'')+'">'+
   '<label class="m">Pasta dentro dele (opcional)</label><input id="mr-pasta" placeholder="ex.: haiku/testador">'+
   (codigo!=null?'<label class="m">Nome do arquivo</label><input id="mr-nome" value="codigo.'+extDe(lang)+'"><p class="m">Vai o código do bloco ('+codigo.length+' letras).</p>':
    '<label class="bt" style="display:inline-block;cursor:pointer;margin-top:8px">📂 Escolher arquivos do celular<input type="file" id="mr-arqs" multiple hidden></label> <span class="m" id="mr-qtos">nenhum escolhido</span>')+
   '<div class="lin" style="margin-top:10px"><button class="bt f" id="mr-ir">📤 Mandar</button></div><div id="mr-st" class="m" style="margin-top:8px;white-space:pre-wrap"></div>');
  let ARQS=[];const ia=w.querySelector('#mr-arqs');if(ia)ia.onchange=()=>{ARQS=[...ia.files];w.querySelector('#mr-qtos').textContent=ARQS.length+' arquivo(s): '+ARQS.map(f=>f.name).join(', ').slice(0,200)};
  w.querySelector('#mr-ir').onclick=async()=>{const st=w.querySelector('#mr-st'),bt=w.querySelector('#mr-ir');const nome=w.querySelector('#mr-repo').value.trim();const pasta=w.querySelector('#mr-pasta').value.trim().replace(/^\/+|\/+$/g,'');
    let itens=[];if(codigo!=null){const n=(w.querySelector('#mr-nome').value.trim()||'codigo.txt').replace(/^\/+/,'');itens=[{n,bytes:new TextEncoder().encode(codigo)}]}else{if(!ARQS.length){st.textContent='Escolha pelo menos um arquivo.';return}for(const f of ARQS)itens.push({n:f.name,bytes:new Uint8Array(await f.arrayBuffer())})}
    const seg=itens.filter(x=>SEGREDO.test(x.n));if(seg.length){st.textContent='🔒 Não mando arquivo de senha/chave: '+seg.map(x=>x.n).join(', ')+'. Tire ele da lista.';return}
    const grande=itens.filter(x=>x.bytes.length>40*1024*1024);if(grande.length){st.textContent='⚠️ Muito grande para mandar por aqui (máx. 40 MB): '+grande.map(x=>x.n).join(', ');return}
    bt.disabled=true;try{st.textContent='⏳ achando o repositório…';const repo=await repoCerto(nome);localStorage.setItem('upu-mandar-repo',nome);const ok=[];
      for(let i=0;i<itens.length;i++){const c=(pasta?pasta+'/':'')+itens[i].n;st.textContent='⏳ '+(i+1)+'/'+itens.length+' '+c;await porArq(repo,c,itens[i].bytes);ok.push(c)}
      st.innerHTML='✅ Mandei '+ok.length+' arquivo(s) para <b>'+U.esc(repo)+'</b> (privado):\n'+ok.map(U.esc).join('\n')+'\n<a href="https://github.com/'+U.esc(repo)+(pasta?'/tree/HEAD/'+U.esc(pasta):'')+'" target="_blank" rel="noopener">abrir no GitHub</a>'}
    catch(x){st.textContent='❌ '+x.message}finally{bt.disabled=false}}}

// ---------- o que foi enviado ----------
function abrirOque(){const p=U.ultimoPedido;
  if(!p){painel('oque-foi','👁 O que foi enviado','<p class="m">Ainda não mandou nada nesta abertura do app. Mande uma mensagem e toque aqui de novo.</p>');return}
  const tam=s=>String(s||'').length,tot=tam(p.sistema)+p.msgs.reduce((a,m)=>a+tam(m.content),0);
  const tudo='=== SISTEMA (regras + memórias marcadas) ===\n'+(p.sistema||'(vazio)')+'\n\n'+p.msgs.map((m,i)=>'=== '+(i+1)+'. '+(m.role==='user'?'VOCÊ':'IA')+' ===\n'+m.content).join('\n\n')+(p.imagens.length?'\n\n=== IMAGENS ===\n'+p.imagens.join(', '):'');
  const w=painel('oque-foi','👁 O que foi para a IA (último pedido)',
   '<p class="m">'+U.esc(p.prov)+' · '+U.esc(p.modelo)+' · '+p.quando.toLocaleTimeString('pt-BR')+' · '+tot+' letras (~'+Math.round(tot/4)+' tokens)</p>'+
   '<p><b>📜 Sistema:</b> '+tam(p.sistema)+' letras — vem das <b>📜 Regras</b> e das memórias 🧠 que estão MARCADAS (você muda tudo nas configurações).<br><b>💬 Mensagens:</b> '+p.msgs.length+(p.imagens.length?' · <b>🖼 imagens:</b> '+p.imagens.length:'')+'</p>'+
   '<div class="lin"><button class="bt mini" id="oq-cop">📋 Copiar tudo</button></div>'+
   '<pre style="white-space:pre-wrap;word-break:break-word;background:#f3f4f6;border-radius:8px;padding:8px;font-size:13px;max-height:55vh;overflow:auto">'+U.esc(tudo)+'</pre>');
  w.querySelector('#oq-cop').onclick=()=>{U.copiar?U.copiar(tudo):navigator.clipboard.writeText(tudo);U.aviso('📋 Copiado','ok')}}

document.addEventListener('click',async e=>{const t=e.target.closest&&e.target.closest('#ia-repo,#ia-oque,.cod-bx,.cod-repo');if(!t)return;
  if(t.id==='ia-repo')return abrirRepo(null);
  if(t.id==='ia-oque')return abrirOque();
  const cod=t.dataset.codigo||'',lang=t.dataset.lang;
  if(t.classList.contains('cod-repo'))return abrirRepo(cod,lang);
  if(t.classList.contains('cod-bx')){let n=prompt('Nome do arquivo:','codigo.'+extDe(lang));if(!n)return;n=n.trim();U.compartilhar(n,new Blob([cod],{type:'text/plain;charset=utf-8'}),'text/plain')}});

U.anexo={pegarImgs(){const r=IMGS;IMGS=[];pintarImgs();return r},abrirRepo,abrirOque};
})(window.U);
