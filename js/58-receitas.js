/* 58-receitas (25/12) · 📒 RECEITAS e PLAYGROUND — o que você guarda NÃO se perde
   - guarda comandos (▶ roda no terminal), códigos (👁 vê funcionando) e notas/.md
   - tira as receitas de um arquivo .md sozinho (cada bloco de código vira uma receita)
   - 📒 em cada bloco de código da conversa e do 📖 Ler .md
   - fica em upu-receitas → vai junto no ☁️ Backup (GitHub) e no backup completo */
(function(U){'use strict';
const K='upu-receitas';let el,filtro='';
function todas(){try{return JSON.parse(localStorage.getItem(K)||'[]')}catch(e){return[]}}
function gravar(l){try{localStorage.setItem(K,JSON.stringify(l))}catch(e){U.aviso('Não consegui guardar (celular cheio?)','ruim');return}if(U.nuvem&&U.nuvem.agendar)U.nuvem.agendar(20);if(el&&el.classList.contains('on'))pintar()}
const SHELL=/^\s*(\$\s*)?(npm|npx|node|pnpm|yarn|cd|ls|pkg|apt|git|python3?|pip3?|termux-|mkdir|rm|cp|mv|cat|echo|curl|wget|unzip|zip|chmod|export|bash|sh|ollama|deno|bun|tsc|vite|cls|dir|set|start|code)\b/m;
function tipoDe(texto,lang){const l=String(lang||'').toLowerCase();
  if(/^(bash|sh|shell|zsh|console|terminal|cmd|powershell|ps1|bat)$/.test(l))return'comando';
  if(/^(md|markdown|txt|text)$/.test(l))return'nota';
  if(l)return'codigo';
  if(/^\s*<(!doctype|html|div|svg)/i.test(texto)||/\b(function|const|import|export|class)\b/.test(texto)&&/[{};]/.test(texto))return'codigo';
  if(SHELL.test(texto)&&texto.split('\n').length<=30)return'comando';return'nota'}
function tituloDe(texto){const l=String(texto).split('\n').map(s=>s.trim()).filter(Boolean)[0]||'receita';return l.replace(/^[#$>\s/*-]+/,'').slice(0,60)}
function guardar(texto,lang,titulo,quieto){texto=String(texto||'').replace(/\s+$/,'');if(!texto.trim())return null;const l=todas();
  const igual=l.find(r=>r.texto===texto);if(igual){if(!quieto)U.aviso('📒 Essa receita já estava guardada.','ok');return igual}
  const r={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),titulo:titulo||tituloDe(texto),tipo:tipoDe(texto,lang),lang:lang||'',texto,quando:Date.now()};
  l.unshift(r);gravar(l);if(!quieto)U.aviso('📒 Guardado nas Receitas: '+r.titulo,'ok');return r}
// tira receitas de um .md: cada bloco ``` vira uma; o título vem do cabeçalho (#) ou da linha antes do bloco
function doMD(md,origem){const linhas=String(md).split('\n');let cab='',antes='',n=0,i=0;
  while(i<linhas.length){const m=linhas[i].match(/^\s*(```+|~~~+)\s*([\w+#.-]*)/);
    if(m){const fim=m[1];const lang=m[2]||'';const corpo=[];i++;while(i<linhas.length&&!linhas[i].trim().startsWith(fim)){corpo.push(linhas[i]);i++}
      const tit=[cab,antes].filter(Boolean).join(' — ').slice(0,80);if(guardar(corpo.join('\n'),lang,tit||undefined,true))n++;antes=''}
    else{const h=linhas[i].match(/^\s*#{1,6}\s+(.+)/);if(h){cab=h[1].trim();antes=''}else if(linhas[i].trim())antes=linhas[i].trim().replace(/[:*_`]+/g,'').slice(0,60)}
    i++}
  U.aviso(n?'📒 '+n+' receita(s) tirada(s) de '+(origem||'o .md')+'.':'Não achei blocos de código (```) nesse texto.',n?'ok':'ruim',5000);return n}
const ICO={comando:'▶',codigo:'🧩',nota:'📝'};
function pintar(){if(!el)return;const l=todas(),f=filtro.toLowerCase(),v=l.filter(r=>!f||(r.titulo+' '+r.texto).toLowerCase().includes(f));
  const mds=Object.keys((U.proj&&U.proj.arquivos)||{}).filter(k=>/\.md$/i.test(k));
  el.innerHTML='<div class="c"><h2>📒 Receitas e Playground <span class="m">('+l.length+' guardada'+(l.length===1?'':'s')+' — vão junto no ☁️ Backup)</span></h2>'+
   '<div class="lin" style="flex-wrap:wrap"><button class="bt f" data-r="play">🧪 Abrir o Playground</button><button class="bt f" data-r="nova">➕ Nova</button><button class="bt" data-r="colar">📋 Colar texto</button>'+
   '<label class="bt">📥 Tirar de um .md<input type="file" accept=".md,.txt,.markdown" hidden id="rc-md"></label><button class="bt" data-r="baixar">⬇ Baixar todas (.md)</button>'+
   (U.proj&&U.proj.nome?'<button class="bt" data-r="noproj" title="Salva como docs/RECEITAS.md no projeto aberto">📁 Pôr no projeto</button>':'')+'</div>'+
   (mds.length?'<div class="m" style="margin:6px 0">📄 .md do projeto: '+mds.slice(0,12).map(k=>'<button class="bt mini" data-md="'+U.esc(k)+'">'+U.esc(k.split('/').pop())+'</button>').join(' ')+'</div>':'')+
   '<input id="rc-busca" placeholder="🔎 procurar…" value="'+U.esc(filtro)+'" style="width:100%;margin:6px 0">'+
   '<div id="rc-form"></div>'+
   (v.length?v.map(r=>'<div class="rc" data-id="'+r.id+'" style="border:1px solid #e5e7eb;border-radius:10px;padding:8px;margin:6px 0;background:#fff">'+
     '<div style="display:flex;gap:6px;align-items:center"><b style="flex:1">'+ICO[r.tipo]+' '+U.esc(r.titulo)+'</b><span class="m" style="font-size:.75rem">'+r.tipo+(r.lang?' · '+U.esc(r.lang):'')+'</span></div>'+
     '<pre style="max-height:140px;overflow:auto;background:#f8fafc;color:#111827;border-radius:8px;padding:6px;margin:6px 0;white-space:pre-wrap;word-break:break-all;font-size:.8rem">'+U.esc(r.texto.slice(0,1500))+(r.texto.length>1500?'\n…':'')+'</pre>'+
     '<div class="lin" style="flex-wrap:wrap">'+(r.tipo!=='nota'||SHELL.test(r.texto)?'<button class="bt mini f" data-a="rodar">▶ Terminal</button>':'')+(r.tipo!=='comando'?'<button class="bt mini f" data-a="play">🧪 Playground</button>':'')+(r.tipo==='codigo'?'<button class="bt mini" data-a="ver">👁</button>':'')+(r.tipo==='nota'?'<button class="bt mini" data-a="ler">📖 Ler</button>':'')+
     '<button class="bt mini" data-a="copiar">📋</button><button class="bt mini" data-a="baixar">⬇</button><button class="bt mini" data-a="editar">✏</button><button class="bt mini" data-a="apagar">🗑</button></div></div>').join(''):
     '<p class="m">'+(l.length?'Nada com "'+U.esc(filtro)+'".':'Nenhuma receita ainda. Toque ➕ Nova, 📥 Tirar de um .md, ou o 📒 que aparece em cada bloco de código da conversa.')+'</p>')+'</div>';
  U.$('#rc-busca',el).oninput=e=>{filtro=e.target.value;const p=e.target.selectionStart;pintar();const b=U.$('#rc-busca',el);b.focus();try{b.setSelectionRange(p,p)}catch(x){}};
  U.$('#rc-md',el).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)doMD(await f.text(),f.name)};
}
function form(r){const fx=U.$('#rc-form',el);r=r||{titulo:'',texto:'',lang:''};
  fx.innerHTML='<div style="border:2px solid #2563eb;border-radius:10px;padding:8px;margin:6px 0;background:#eff6ff"><input id="rc-t" placeholder="título (ex.: ligar o jurídico)" value="'+U.esc(r.titulo)+'" style="width:100%"><input id="rc-l" placeholder="linguagem (bash, html, tsx… — pode deixar vazio)" value="'+U.esc(r.lang)+'" style="width:100%;margin-top:4px"><textarea id="rc-x" rows="7" placeholder="cole o comando, código ou texto" style="width:100%;margin-top:4px;font-family:monospace">'+U.esc(r.texto)+'</textarea><div class="lin"><button class="bt f" id="rc-ok">💾 Guardar</button><button class="bt" id="rc-no">Cancelar</button></div></div>';
  U.$('#rc-x',fx).focus();U.$('#rc-no',fx).onclick=()=>fx.innerHTML='';
  U.$('#rc-ok',fx).onclick=()=>{const t=U.$('#rc-x',fx).value,ti=U.$('#rc-t',fx).value.trim(),lg=U.$('#rc-l',fx).value.trim();if(!t.trim())return U.aviso('Escreva alguma coisa.','ruim');
    if(r.id){const l=todas(),x=l.find(y=>y.id===r.id);if(x){x.texto=t;x.titulo=ti||tituloDe(t);x.lang=lg;x.tipo=tipoDe(t,lg)}gravar(l);U.aviso('📒 Receita atualizada.','ok')}else guardar(t,lg,ti||undefined)};
}
function mdDeTodas(){return '# 📒 Receitas\n\n'+todas().map(r=>'## '+r.titulo+'\n\n```'+(r.lang||(r.tipo==='comando'?'bash':''))+'\n'+r.texto+'\n```\n').join('\n')}
function montar(e){el=e;pintar();
  el.onclick=async ev=>{const b=ev.target.closest('[data-r],[data-a],[data-md]');if(!b)return;
    if(b.dataset.md){const k=b.dataset.md;doMD(U.proj.arquivos[k],k);return}
    const r0=b.dataset.r;
    if(r0==='play')return U.playground&&U.playground.abrir(null);
    if(r0==='nova')return form();
    if(r0==='colar'){let t='';try{t=await navigator.clipboard.readText()}catch(x){}if(!t)t=prompt('Cole aqui o texto:')||'';if(!t.trim())return;if(/```/.test(t))doMD(t,'o texto colado');else guardar(t);return}
    if(r0==='baixar')return U.baixar('receitas.md',mdDeTodas());
    if(r0==='noproj'){U.proj.arquivos['docs/RECEITAS.md']=mdDeTodas();U.salvar();if(U.emit)U.emit('projeto');U.aviso('📁 Salvo em docs/RECEITAS.md no projeto.','ok');return}
    const card=b.closest('.rc');if(!card)return;const l=todas(),r=l.find(x=>x.id===card.dataset.id);if(!r)return;const a=b.dataset.a;
    if(a==='rodar'){if(!U.termMandar)return U.aviso('O terminal não está disponível.','ruim');U.termMandar(r.texto);U.abrirAba('terminal');return}
    if(a==='play')return U.playground&&U.playground.abrir({nome:(r.titulo||'codigo').replace(/[^\w.-]+/g,'-')+(r.lang?'.'+r.lang:''),lang:r.lang||(r.tipo==='nota'?'md':''),codigo:r.texto});
    if(a==='ver')return U.testarCodigo(r.texto,r.lang);
    if(a==='ler'){const fx=U.$('#rc-form',el);fx.innerHTML='<div class="msg ia" style="max-width:none;border:1px solid #e5e7eb;border-radius:10px;padding:8px">'+U.fmt(r.texto)+'<div class="lin"><button class="bt" id="rc-fecha">Fechar</button></div></div>';U.$('#rc-fecha',fx).onclick=()=>fx.innerHTML='';fx.scrollIntoView({block:'nearest'});return}
    if(a==='copiar'){try{await navigator.clipboard.writeText(r.texto);U.aviso('📋 Copiado.','ok')}catch(x){prompt('Copie:',r.texto)}return}
    if(a==='baixar')return U.baixarCodigo?U.baixarCodigo(r.texto,r.lang||(r.tipo==='comando'?'bash':'txt')):U.baixar(r.titulo+'.txt',r.texto);
    if(a==='editar')return form(r);
    if(a==='apagar'){if(confirm('Apagar a receita "'+r.titulo+'"?')){gravar(l.filter(x=>x.id!==r.id));U.aviso('🗑 Apagada.','ok')}return}
  }}
U.receitas={montar,guardar,doMD,todas,pintar};
})(window.U);
