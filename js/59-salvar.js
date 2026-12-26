/* 59-salvar (26/12) · 💾 SALVAR — tudo num lugar só, bem à vista (botão lá em cima)
   - esta conversa: ⬇ baixar .md (abre o menu do Android para salvar), 📋 copiar inteira, ☁️ mandar para o GitHub
   - 📥 importar conversa (.md) — volta a ser conversa do Um por Um
   - ☁️ backup de TUDO no GitHub / ⬇ backup completo em arquivo
   - 📁 mandar os ARQUIVOS (projeto + rascunho) para um repositório: novo ou um que já existe (junta com o que já tem lá) */
(function(U){'use strict';
const $=(s,r)=>(r||document).querySelector(s);
function convMD(cv){return ['# '+(cv.titulo||'Conversa'),''].concat((cv.msgs||[]).map(m=>(m.role==='user'?'**Você**':'**IA**')+':\n'+(m.content||''))).join('\n\n')+'\n'}
// .md -> conversa (o mesmo formato que o ⬇ .md gera; aceita também "Você:"/"IA:" simples)
function mdParaConversa(t){const L=String(t).replace(/\r\n?/g,'\n').split('\n');let titulo='Conversa importada';const msgs=[];let cur=null;
  for(const l of L){const h=l.match(/^#\s+(.+)/);if(h&&!msgs.length&&!cur){titulo=h[1].trim();continue}
    const m=l.match(/^\s*\**\s*(Você|Voce|Eu|Usuário|User|IA|Assistente|Assistant|Claude)\s*\**\s*:\s*\**\s*(.*)$/i);
    if(m){if(cur)msgs.push(cur);cur={role:/^(ia|assistente|assistant|claude)$/i.test(m[1])?'assistant':'user',content:m[2]||''};continue}
    if(cur)cur.content+=(cur.content?'\n':'')+l}
  if(cur)msgs.push(cur);msgs.forEach(m=>m.content=m.content.replace(/^\n+|\n+$/g,''));
  if(!msgs.length&&t.trim())msgs.push({role:'user',content:t.trim()});return {titulo,msgs}}
function painel(){let w=$('#salvar-painel');if(w){w.remove();return}
  const cv=U.ia&&U.ia.conversaAberta&&U.ia.conversaAberta(),n=cv?(cv.msgs||[]).length:0,tok=U.nuvem&&U.nuvem.ghTok&&U.nuvem.ghTok();
  w=document.createElement('div');w.id='salvar-painel';
  w.style.cssText='position:fixed;left:8px;right:8px;top:52px;max-height:82vh;overflow:auto;z-index:80;background:#fff;color:#111827;border:2px solid #16a34a;border-radius:14px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,.25);font-size:15px';
  w.innerHTML='<div class="lin"><b style="flex:1">💾 Salvar</b><button class="bt mini" data-s="x">✕</button></div>'+
   '<h3 style="margin:8px 0 4px">💬 Esta conversa <span class="m">('+(cv?U.esc(cv.titulo||'')+' · '+n+' mensagens':'nenhuma aberta')+')</span></h3>'+
   '<div class="lin" style="flex-wrap:wrap"><button class="bt f" data-s="md">⬇ Baixar (.md)</button><button class="bt" data-s="copiar">📋 Copiar inteira</button><button class="bt" data-s="convgh">☁️ Mandar para o GitHub</button></div>'+
   '<p class="m" style="margin:4px 0">O ⬇ abre o menu do Android: escolha "Arquivos", "Drive"… Se não abrir nada, use 📋 Copiar inteira e cole onde quiser.</p>'+
   '<h3 style="margin:10px 0 4px">📥 Trazer de volta</h3><div class="lin" style="flex-wrap:wrap"><label class="bt">📥 Importar conversa (.md)<input type="file" accept=".md,.txt,.markdown" hidden id="sv-imp"></label><button class="bt" data-s="colar">📋 Colar conversa</button></div>'+
   '<h3 style="margin:10px 0 4px">🗄 Tudo (conversas, cérebro, ajustes, projeto)</h3><div class="lin" style="flex-wrap:wrap"><button class="bt f" data-s="tudo">☁️ Backup de tudo no GitHub</button><button class="bt" data-s="nuvem">☁️ Abrir o painel de backup</button></div>'+
   '<h3 style="margin:10px 0 4px">📁 Mandar os ARQUIVOS para um repositório</h3>'+
   '<p class="m" style="margin:2px 0">Os arquivos do 📁 Projeto e do 📝 Rascunho vão para o repositório que você escrever. Se ele não existir, eu crio (PRIVADO). Se já existir, junta com o que já tem lá (arquivo com o mesmo nome é atualizado).</p>'+
   '<input id="sv-repo" placeholder="nome do repositório (ex.: meu-projeto)" style="width:100%;margin:4px 0"><input id="sv-pasta" placeholder="pasta lá dentro (pode deixar vazio)" style="width:100%;margin:4px 0">'+
   '<label class="m" style="display:block"><input type="checkbox" id="sv-rasc" checked style="width:auto"> incluir o 📝 Rascunho</label><label class="m" style="display:block"><input type="checkbox" id="sv-conv" style="width:auto"> incluir esta conversa como CONVERSA.md</label>'+
   '<button class="bt f" data-s="arquivos">☁️ Mandar os arquivos</button>'+
   (tok?'':'<p class="m" style="color:#b45309">⚠ Para o GitHub: ponha o token uma vez em 📁 Projeto (fica só neste aparelho).</p>')+
   '<div id="sv-st" style="margin-top:8px;font-weight:600;white-space:pre-wrap"></div>';
  document.body.appendChild(w);
  const st=(t,ruim)=>{const e=$('#sv-st',w);e.textContent=t;e.style.color=ruim?'#dc2626':'#14532d'};
  $('#sv-imp',w).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const c=mdParaConversa(await f.text());U.ia.importarConversa(c);st('✅ Importada: "'+c.titulo+'" ('+c.msgs.length+' mensagens). Já está aberta no 💬.');U.abrirAba('ia')};
  w.onclick=async e=>{const b=e.target.closest('[data-s]');if(!b)return;const a=b.dataset.s;
    try{
      if(a==='x')return w.remove();
      if(a==='md'){if(!cv||!n)return st('Abra uma conversa com mensagens.',1);return U.baixar(((cv.titulo||'conversa').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w -]+/g,'').trim().slice(0,40).replace(/\s+/g,'-')||'conversa')+'.md',convMD(cv),'text/markdown;charset=utf-8')}
      if(a==='copiar'){if(!cv||!n)return st('Abra uma conversa com mensagens.',1);const t=convMD(cv);try{await navigator.clipboard.writeText(t);st('📋 Copiada inteira ('+t.length+' letras). Cole onde quiser.')}catch(x){prompt('Copie:',t)}return}
      if(a==='colar'){let t='';try{t=await navigator.clipboard.readText()}catch(x){}if(!t)t=prompt('Cole a conversa aqui:')||'';if(!t.trim())return;const c=mdParaConversa(t);U.ia.importarConversa(c);st('✅ Importada: "'+c.titulo+'" ('+c.msgs.length+' mensagens).');U.abrirAba('ia');return}
      if(a==='convgh'||a==='tudo'||a==='nuvem'){w.remove();U.nuvem.abrir();setTimeout(()=>{const p=$('#nuvem-painel');if(!p)return;const k=a==='convgh'?'[data-conv]':a==='tudo'?'[data-up]':null;if(k){const bb=p.querySelector(k);if(bb)bb.click()}},300);return}
      if(a==='arquivos'){const nome=$('#sv-repo',w).value.trim();if(!nome)return st('Escreva o nome do repositório.',1);if(!U.nuvem.ghTok())return st('Ponha o token do GitHub em 📁 Projeto primeiro.',1);
        const pasta=$('#sv-pasta',w).value.trim().replace(/^\/+|\/+$/g,''),pre=pasta?pasta+'/':'';const A={};
        Object.entries((U.proj&&U.proj.arquivos)||{}).forEach(([k,v])=>{if(typeof v==='string')A[pre+k]=v});
        if($('#sv-rasc',w).checked){let R={};try{const Rx=JSON.parse(localStorage.getItem('upu-rascunho')||'{}');R=Rx.arquivos||{}}catch(x){}Object.entries(R).forEach(([k,v])=>{const t=typeof v==='string'?v:(v&&(v.texto||v.conteudo||v.codigo));if(typeof t==='string')A[pre+k]=t})}
        if($('#sv-conv',w).checked&&cv&&n)A[pre+'CONVERSA.md']=convMD(cv);
        const ks=Object.keys(A);if(!ks.length)return st('Não há arquivos no 📁 Projeto nem no 📝 Rascunho.',1);
        st('⏳ conferindo o repositório…');const full=await U.nuvem.acharRepo(nome),gh=U.nuvem.gh;
        const info=await gh('/repos/'+full),ramo=info.default_branch||'main';
        const b64=t=>{const u=new TextEncoder().encode(t);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
        const tree=[];let feitos=0,i=0;
        async function um(k){const bl=await gh('/repos/'+full+'/git/blobs',{method:'POST',body:JSON.stringify({content:b64(A[k]),encoding:'base64'})});tree.push({path:k,mode:'100644',type:'blob',sha:bl.sha});feitos++;st('⏳ mandando '+feitos+' de '+ks.length+': '+k)}
        async function trab(){while(i<ks.length){await um(ks[i++])}}
        await Promise.all([trab(),trab(),trab()]);
        const ref=await gh('/repos/'+full+'/git/ref/heads/'+ramo),pai=ref.object.sha,ct=await gh('/repos/'+full+'/git/commits/'+pai);
        const tr=await gh('/repos/'+full+'/git/trees',{method:'POST',body:JSON.stringify({base_tree:ct.tree.sha,tree})});
        const cm=await gh('/repos/'+full+'/git/commits',{method:'POST',body:JSON.stringify({message:'Um por Um: '+ks.length+' arquivo(s)',tree:tr.sha,parents:[pai]})});
        await gh('/repos/'+full+'/git/refs/heads/'+ramo,{method:'PATCH',body:JSON.stringify({sha:cm.sha})});
        return st('✅ Mandei '+ks.length+' arquivo(s) para '+full+(pasta?' (pasta '+pasta+')':'')+'. O que já tinha lá continua.\nhttps://github.com/'+full)}
    }catch(er){st('❌ '+er.message,1)}};
}
document.addEventListener('click',e=>{if(e.target.closest('#bt-salvar'))painel()});
U.salvarPainel={abrir:painel,mdParaConversa,convMD};
})(window.U);
