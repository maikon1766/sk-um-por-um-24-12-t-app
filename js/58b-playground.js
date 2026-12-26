/* 58b-playground (26/12) · 🧪 PLAYGROUND igual ao do mini jurídico / Replit
   - HTML, ⚛ React/TSX, 🐍 Python, 📑 Markdown (vira página, ⌨️ em cada comando), JS (mostra o console), JSON (conferido)
   - ⬆ importa arquivo ou .zip · 💾 salva (fica em upu-playground → vai junto no ☁️ Backup)
   - ⌨️ manda para o terminal do Um por Um · ↩ Chat devolve o código para a conversa */
(function(U){'use strict';
const K='upu-playground';
const ler=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')}catch(e){return{}}};
const gravar=m=>{try{localStorage.setItem(K,JSON.stringify(m))}catch(e){U.aviso('Não consegui guardar (celular cheio?)','ruim');return false}if(U.nuvem&&U.nuvem.agendar)U.nuvem.agendar(20);return true};
const igual=(a,b)=>String(a||'').replace(/\s+/g,' ').trim()===String(b||'').replace(/\s+/g,' ').trim();
const armazem={
  listar:async()=>Object.values(ler()).sort((a,b)=>(b.atualizado||0)-(a.atualizado||0)),
  nuvem:()=>false,
  async guardar(g){const m=ler();const dup=Object.values(m).find(c=>c.id!==g.id&&igual(c.codigo,g.codigo));if(dup)return 'repetido';
    const id=g.id&&m[g.id]?g.id:'pg'+Date.now().toString(36);m[id]=Object.assign({},m[id]||{criado:Date.now()},{id,nome:g.nome,lang:g.lang,codigo:g.codigo,pg:g.pg,atualizado:Date.now()});return gravar(m)?id:null},
  async apagar(id){const m=ler();delete m[id];gravar(m)}
};
function terminal(c,t){if(!U.termMandar)return U.aviso('O terminal não carregou.','ruim');const py=/^(py|python)$/i.test(t||'');U.termMandar(py?"python3 - <<'PYEOF'\n"+c+"\nPYEOF":c);U.abrirAba('terminal')}
function abrir(item){if(!window.PlaygroundReplit)return U.testarCodigo?U.testarCodigo((item&&item.codigo)||'',(item&&item.lang)||'html'):U.aviso('O playground não carregou.','ruim');
  return PlaygroundReplit.abrir({armazem,item:item||null,chave:'upu',terminal,mandarProChat:g=>{const ent=document.querySelector('#ia-txt,#ia-entrada,textarea');U.abrirAba('ia');setTimeout(()=>{const e=document.querySelector('#p-ia textarea');if(!e)return;e.value+=(e.value?'\n\n':'')+'```'+(g.lang||'html')+'\n'+g.codigo+'\n```\n';e.dispatchEvent(new Event('input'));e.focus()},200)}})}
U.playground={abrir,armazem};
})(window.U);
