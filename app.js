const syllabus = [
  {name:'Legislação Federal do SUS',short:'SUS',groups:[
    ['Lei nº 8.080/1990 e alterações',['Princípios e diretrizes do SUS','Determinantes e condicionantes da saúde','Objetivos, atribuições e competências do SUS','Organização, direção e gestão do SUS','Competências da União, estados e municípios','Vigilância sanitária e epidemiológica','Saúde do trabalhador','Assistência terapêutica e farmacêutica','Participação da iniciativa privada','Financiamento, planejamento e orçamento','Comissões intergestores']],
    ['Lei nº 8.142/1990 e alterações',['Participação e controle social','Conselhos de Saúde','Conferências de Saúde','Transferências intergovernamentais','Requisitos para recebimento de recursos']],
    ['Decreto nº 7.508/2011',['Regiões de Saúde','Portas de entrada do SUS','Redes de Atenção à Saúde','Mapa da Saúde','Planejamento em saúde','RENASES','RENAME','COAP','Articulação interfederativa']],
    ['Decreto nº 1.232/1994',['Repasses do Fundo Nacional de Saúde','Transferências fundo a fundo','Condições para transferência dos recursos','Acompanhamento e fiscalização']],
    ['Lei Complementar nº 141/2012',['Aplicação mínima de recursos em saúde','Despesas consideradas ações e serviços públicos de saúde (ASPS)','Despesas não consideradas ASPS','Rateio e transferência de recursos','Transparência e prestação de contas','Fiscalização, avaliação e controle','SIOPS']]
  ]},
  {name:'Direito Administrativo',short:'ADM',groups:[
    ['Lei nº 14.133/2021 — Noções de compras e contratação pública',['Princípios das contratações públicas','Modalidades de licitação','Critérios de julgamento','Fases do processo licitatório','Dispensa e inexigibilidade','Contratos administrativos','Fiscalização e sanções']],
    ['Lei nº 13.460/2017',['Direitos e deveres dos usuários dos serviços públicos','Carta de Serviços ao Usuário','Ouvidorias','Manifestações dos usuários','Avaliação dos serviços públicos']],
    ['Decreto nº 9.094/2017',['Simplificação do atendimento público','Dispensa de formalidades documentais','Carta de Serviços ao Usuário','Solicitação de simplificação']],
    ['Lei nº 8.745/1993 — Somente artigos 8º a 12',['Contratação temporária','Contagem do tempo de serviço','Restrições aplicáveis aos contratados','Infrações disciplinares','Extinção do contrato']],
    ['Lei nº 8.112/1990 e alterações',['Regime Jurídico Único','Provimento e vacância','Nomeação, posse e exercício','Direitos e vantagens','Férias e licenças','Deveres e proibições','Responsabilidades e penalidades','Processo administrativo disciplinar','Seguridade social do servidor']]
  ]},
  {name:'Direito Constitucional',short:'CONST',groups:[
    ['Constituição Federal de 1988',['Princípios fundamentais','Direitos e garantias fundamentais','Direitos individuais e coletivos','Direitos sociais','Organização político-administrativa do Estado','Competências dos entes federativos','Administração Pública','Princípios administrativos — LIMPE','Servidores públicos']],
    ['Saúde na Constituição — artigos 196 a 200',['Art. 196 — Direito à saúde e dever estatal','Art. 197 — Relevância pública das ações de saúde','Art. 198 — Organização, diretrizes e financiamento do SUS','Art. 199 — Participação privada na saúde','Art. 200 — Competências constitucionais do SUS']]
  ]},
  {name:'Língua Portuguesa',short:'PORT',groups:[['Conteúdos de língua portuguesa',['Compreensão e interpretação textual','Tipos e gêneros de texto','Figuras de linguagem','Significado de palavras e expressões','Sinônimos e antônimos','Ortografia','Acentuação','Crase','Fonética e fonologia','Sons, fonemas, encontros vocálicos e consonantais e dígrafos','Classes gramaticais variáveis e invariáveis','Locuções verbais','Funções do que e do se','Formação de palavras','Elementos da comunicação','Sintaxe e relações de sentido entre orações e parágrafos','Período simples e composto','Coordenação e subordinação','Concordância nominal e verbal','Regência nominal e verbal','Colocação pronominal','Pontuação','Coesão textual','Função dos vocábulos no texto','Variação linguística']]]},
  {name:'Raciocínio Lógico',short:'RLM',groups:[['Conteúdos de raciocínio lógico',['Estruturas lógicas','Argumentação, analogias, inferências e deduções','Proposições simples e compostas','Conectivos lógicos','Tabelas-verdade','Equivalências lógicas','Leis de De Morgan','Diagramas lógicos','Lógica de primeira ordem','Princípios de contagem','Probabilidade','Operações com conjuntos','Problemas aritméticos','Problemas geométricos','Problemas matriciais']]]}
];

const key='trilha-sus-progress-v1';
let completed=JSON.parse(localStorage.getItem(key)||'{}');
let selected='Todas';
let query='';
let onlyDone=false;
const total=syllabus.reduce((n,s)=>n+s.groups.reduce((m,g)=>m+g[1].length,0),0);
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.getElementById('today').textContent=new Intl.DateTimeFormat('pt-BR',{weekday:'short',day:'numeric',month:'short'}).format(new Date()).replace('.','');

function render(){
  const tabs=document.getElementById('subject-tabs');
  tabs.innerHTML=['Todas',...syllabus.map(s=>s.name)].map(n=>`<button class="${n===selected&&!onlyDone?'active':''}" data-subject="${esc(n)}">${esc(n)}</button>`).join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=b.dataset.subject;onlyDone=false;render()});
  let shown=0;
  const cards=[];
  syllabus.filter(s=>selected==='Todas'||s.name===selected).forEach((s,si)=>{
    const groups=s.groups.map(([title,topics],gi)=>{const matching=topics.filter((t,ti)=>`${s.name} ${title} ${t}`.toLowerCase().includes(query.toLowerCase())&&(!onlyDone||completed[`${si}-${gi}-${ti}`]));shown+=matching.length;return matching.length?`<div class="group-title">${esc(title)}</div>${matching.map(t=>{const id=`${si}-${gi}-${s.groups[gi][1].indexOf(t)}`;return `<label class="topic-row"><input type="checkbox" data-id="${id}" ${completed[id]?'checked':''}><span>${esc(t)}</span></label>`}).join('')}`:''}).join('');
    if(groups)cards.push(`<article class="subject-card ${selected!=='Todas'?'open':''}"><button class="subject-head"><span class="subject-letter">${esc(s.short)}</span><span class="subject-info"><b>${esc(s.name)}</b><small>${s.groups.length} bloco${s.groups.length===1?'':'s'} de conteúdo</small></span><span class="subject-mini">${s.groups.reduce((n,g)=>n+g[1].filter((_,i)=>completed[`${si}-${s.groups.indexOf(g)}-${i}`]).length,0)} tópicos feitos</span><span class="subject-chevron">⌄</span></button><div class="topic-list">${groups}</div></article>`);
  });
  document.getElementById('subjects').innerHTML=cards.join('');
  document.getElementById('empty-state').hidden=shown>0;
  document.getElementById('result-count').textContent=`${shown} tópico${shown===1?'':'s'} exibido${shown===1?'':'s'}`;
  document.querySelectorAll('.subject-head').forEach(h=>h.onclick=()=>h.closest('.subject-card').classList.toggle('open'));
  document.querySelectorAll('.topic-row input').forEach(cb=>cb.onchange=()=>{completed[cb.dataset.id]=cb.checked;localStorage.setItem(key,JSON.stringify(completed));render()});
  const done=Object.values(completed).filter(Boolean).length,pct=Math.round(done/total*100);
  document.getElementById('total-count').textContent=total;
  document.getElementById('done-count').textContent=done;
  document.getElementById('percent-count').textContent=`${pct}%`;
  document.getElementById('progress-value').textContent=`${pct}%`;
  document.getElementById('progress-bar').style.width=`${pct}%`;
  document.getElementById('progress-label').textContent=done===0?'Você está começando sua trilha.':done===total?'Parabéns! Você concluiu todos os tópicos.':`${done} de ${total} tópicos concluídos. Continue avançando!`;
}
document.getElementById('search').addEventListener('input',e=>{query=e.target.value.trim();render();if(query)document.querySelectorAll('.subject-card').forEach(c=>c.classList.add('open'))});
document.querySelector('[data-filter="done"]').addEventListener('click',e=>{e.preventDefault();selected='Todas';onlyDone=!onlyDone;query='';document.getElementById('search').value='';render();document.querySelector('.content-section').scrollIntoView({behavior:'smooth'})});
render();
