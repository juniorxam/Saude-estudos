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

// Banco inicial de prática. Questões autorais baseadas nas normas listadas no edital.
const questions=[
{s:'Legislação Federal do SUS',t:'Lei 8.080/1990',q:'Segundo a Lei nº 8.080/1990, a saúde é:',o:['Direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas.','Benefício restrito a quem contribui para a previdência.','Responsabilidade exclusiva dos municípios.','Serviço prestado somente pela iniciativa privada.'],a:0,e:'O art. 2º define a saúde como direito fundamental do ser humano e atribui ao Estado o dever de prover condições para seu pleno exercício.'},
{s:'Legislação Federal do SUS',t:'Lei 8.080/1990',q:'Qual alternativa corresponde a princípio/diretriz do SUS prevista na Lei nº 8.080/1990?',o:['Centralização da gestão na União.','Universalidade de acesso em todos os níveis de assistência.','Atendimento condicionado à contribuição previdenciária.','Separação entre ações preventivas e assistenciais.'],a:1,e:'A universalidade de acesso é princípio do SUS. A lei também prevê integralidade, igualdade da assistência e descentralização, entre outros.'},
{s:'Legislação Federal do SUS',t:'Lei 8.080/1990',q:'Para a Lei nº 8.080/1990, os níveis de saúde expressam:',o:['Apenas a oferta de consultas e internações.','A organização administrativa dos hospitais.','A organização social e econômica do País.','Somente a renda individual e a escolaridade.'],a:2,e:'O art. 3º relaciona os níveis de saúde à organização social e econômica e enumera determinantes e condicionantes, como alimentação, moradia, saneamento, trabalho e renda.'},
{s:'Legislação Federal do SUS',t:'Lei 8.142/1990',q:'Conforme a Lei nº 8.142/1990, o Conselho de Saúde é órgão:',o:['Temporário e consultivo, convocado a cada quatro anos.','Permanente e deliberativo, com participação na formulação de estratégias e no controle da execução da política de saúde.','Exclusivamente formado por gestores.','Responsável por substituir a Conferência de Saúde.'],a:1,e:'O Conselho é permanente e deliberativo. Atua na formulação de estratégias e no controle da execução da política, inclusive nos aspectos econômicos e financeiros.'},
{s:'Legislação Federal do SUS',t:'Lei 8.142/1990',q:'A Conferência de Saúde deve reunir-se ordinariamente:',o:['A cada ano.','A cada dois anos.','A cada quatro anos.','A cada cinco anos.'],a:2,e:'A Lei nº 8.142/1990 prevê reunião a cada quatro anos, com representação dos vários segmentos sociais, podendo haver convocação extraordinária.'},
{s:'Legislação Federal do SUS',t:'Decreto 7.508/2011',q:'De acordo com o Decreto nº 7.508/2011, são portas de entrada às ações e aos serviços de saúde nas Redes de Atenção à Saúde:',o:['Atenção primária, urgência e emergência, atenção psicossocial e serviços especiais de acesso aberto.','Somente hospitais gerais.','Apenas unidades básicas de saúde.','Conselhos e conferências de saúde.'],a:0,e:'O art. 9º enumera atenção primária, urgência e emergência, atenção psicossocial e serviços especiais de acesso aberto.'},
{s:'Legislação Federal do SUS',t:'Decreto 7.508/2011',q:'A Região de Saúde deve conter, no mínimo, ações e serviços de:',o:['Atenção primária; urgência e emergência; atenção psicossocial; atenção ambulatorial especializada e hospitalar; e vigilância em saúde.','Atenção hospitalar e assistência farmacêutica apenas.','Atenção primária e vigilância sanitária apenas.','Atenção especializada, sem atenção primária.'],a:0,e:'O Decreto lista esses cinco componentes mínimos para a instituição de uma Região de Saúde.'},
{s:'Legislação Federal do SUS',t:'Lei Complementar 141/2012',q:'A LC nº 141/2012 exclui do cômputo como ações e serviços públicos de saúde:',o:['Vigilância epidemiológica.','Atenção integral e universal à saúde.','Merenda escolar e outros programas de alimentação, ainda que executados em unidades do SUS.','Capacitação de pessoal do SUS.'],a:2,e:'A lei lista despesas que não constituem ASPS, incluindo merenda escolar e outros programas de alimentação, mesmo quando executados em unidades do SUS.'},
{s:'Direito Administrativo',t:'Lei 14.133/2021',q:'Na Lei nº 14.133/2021, são modalidades de licitação:',o:['Concorrência, pregão, concurso, leilão e diálogo competitivo.','Convite, tomada de preços, pregão e concorrência.','Pregão, consulta, convite e concurso.','Concorrência, credenciamento e registro de preços.'],a:0,e:'O art. 28 estabelece cinco modalidades. Convite e tomada de preços não integram o rol da nova lei.'},
{s:'Direito Administrativo',t:'Lei 14.133/2021',q:'A sequência ordinária das fases do processo licitatório na Lei nº 14.133/2021 começa por:',o:['Habilitação, julgamento e divulgação do edital.','Preparatória, divulgação do edital, apresentação de propostas/lances, julgamento, habilitação, recurso e homologação.','Julgamento, contratação direta e homologação.','Apresentação de propostas, fase preparatória e recurso.'],a:1,e:'O art. 17 prevê essa ordem, admitindo inversão da habilitação mediante ato motivado e previsão no edital.'},
{s:'Direito Administrativo',t:'Lei 13.460/2017',q:'A Carta de Serviços ao Usuário deve informar, entre outros itens:',o:['Somente a estrutura hierárquica do órgão.','Serviços oferecidos, formas de acesso e padrões de qualidade do atendimento.','Apenas os nomes dos servidores responsáveis.','Somente os custos de cada serviço.'],a:1,e:'A Lei nº 13.460/2017 prevê informações claras sobre serviços, requisitos, etapas, prazo, forma de prestação e padrões de qualidade.'},
{s:'Direito Constitucional',t:'Constituição Federal',q:'O art. 196 da Constituição Federal estabelece que a saúde é:',o:['Direito de todos e dever do Estado, garantido por políticas sociais e econômicas.','Direito exclusivo dos trabalhadores formais.','Dever apenas dos municípios.','Serviço facultativo do Estado.'],a:0,e:'A redação do art. 196 afirma a saúde como direito de todos e dever do Estado, com acesso universal e igualitário às ações e serviços.'},
{s:'Direito Constitucional',t:'Constituição Federal',q:'A diretriz constitucional do SUS que prevê participação da comunidade está no:',o:['Art. 37, caput.','Art. 198, inciso III.','Art. 199, § 1º.','Art. 200, inciso V.'],a:1,e:'O art. 198, III, prevê participação da comunidade como diretriz organizativa do SUS.'},
{s:'Língua Portuguesa',t:'Interpretação',q:'Em uma questão de interpretação, a conclusão mais segura deve ser aquela que:',o:['Acrescenta informação plausível, mesmo que não esteja no texto.','Contradiz o texto quando houver conhecimento prévio.','Pode ser sustentada por informações explícitas ou inferências necessárias do texto.','Generaliza um exemplo isolado.'],a:2,e:'A interpretação deve respeitar os limites do texto; conhecimento externo não autoriza extrapolar ou contradizer o que foi apresentado.'},
{s:'Língua Portuguesa',t:'Crase',q:'Assinale a frase em que o uso do acento indicativo de crase está correto:',o:['O servidor encaminhou o pedido à chefia.','A equipe começou à revisar o documento.','O relatório foi entregue à todos.','Chegou à Palmas pela manhã.'],a:0,e:'Há crase na fusão da preposição exigida por “encaminhar a” com o artigo feminino de “a chefia”. Não ocorre antes de verbo, pronome indefinido masculino plural ou nome de cidade sem artigo.'},
{s:'Raciocínio Lógico',t:'Proposições',q:'A negação de “Todos os candidatos estudaram” é:',o:['Nenhum candidato estudou.','Todos os candidatos não estudaram.','Existe pelo menos um candidato que não estudou.','Existe pelo menos um candidato que estudou.'],a:2,e:'A negação de uma afirmação universal “todos P” é uma afirmação existencial “existe ao menos um que não P”.'},
{s:'Raciocínio Lógico',t:'Probabilidade',q:'Uma urna tem 3 bolas azuis e 2 vermelhas. Retirando uma bola ao acaso, a probabilidade de ela ser vermelha é:',o:['2/5','3/5','1/2','2/3'],a:0,e:'Há 2 resultados favoráveis entre 5 bolas igualmente prováveis: 2 ÷ 5.'}
];
const attemptKey='trilha-sus-quiz-v1';
let attempts=JSON.parse(localStorage.getItem(attemptKey)||'[]');
let activeQuestion=null;
const videos=[
{s:'Legislação Federal do SUS',title:'Lei 8.080/1990 — aula focada no concurso SES/TO',provider:'Bruna Siqueira',url:'https://www.youtube.com/watch?v=GRR_QqC-5HI',note:'Aula direcionada à legislação do SUS e à prova SES/TO.'},
{s:'Legislação Federal do SUS',title:'Lei 8.142/1990 — participação e controle social',provider:'Aprimore Preparatório',url:'https://www.youtube.com/watch?v=IdGv9hV4P0s',note:'Conselhos, conferências e transferências intergovernamentais.'},
{s:'Direito Administrativo',title:'Lei 14.133/2021 — licitações e contratos',provider:'Busca de videoaulas no YouTube',url:'https://www.youtube.com/results?search_query=Lei+14.133+2021+concurso+aula+completa',note:'Confira a data da aula e priorize conteúdos atualizados.'},
{s:'Direito Constitucional',title:'Direito à saúde — Constituição, arts. 196 a 200',provider:'Busca de videoaulas no YouTube',url:'https://www.youtube.com/results?search_query=artigos+196+a+200+Constitui%C3%A7%C3%A3o+SUS+concurso',note:'Revisão dos artigos constitucionais sobre o SUS.'},
{s:'Língua Portuguesa',title:'Interpretação, gramática e questões de concurso',provider:'Busca de videoaulas no YouTube',url:'https://www.youtube.com/results?search_query=portugu%C3%AAs+interpreta%C3%A7%C3%A3o+texto+crase+concurso+aula',note:'Use questões da banca do seu edital para complementar.'},
{s:'Raciocínio Lógico',title:'Lógica proposicional e questões comentadas',provider:'Busca de videoaulas no YouTube',url:'https://www.youtube.com/results?search_query=racioc%C3%ADnio+l%C3%B3gico+proposi%C3%A7%C3%B5es+concurso+aula',note:'Revisão de proposições, equivalências e tabelas-verdade.'}
];
const sources=[
['Constituição Federal de 1988','Texto oficial no Planalto','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm','Conferir especialmente arts. 37 e 196 a 200.'],
['Lei nº 8.080/1990','Lei Orgânica da Saúde — texto consolidado','https://www.planalto.gov.br/ccivil_03/leis/l8080.htm','Inclui alterações posteriores; verifique a redação vigente.'],
['Lei nº 8.142/1990','Participação social e transferências no SUS','https://www.planalto.gov.br/ccivil_03/leis/l8142.htm','Base para Conselhos, Conferências e requisitos de transferências.'],
['Decreto nº 7.508/2011','Organização do SUS e articulação interfederativa','https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/decreto/d7508.htm','Regiões de Saúde, portas de entrada, RENASES, RENAME e COAP.'],
['Decreto nº 1.232/1994','Transferências de recursos do Fundo Nacional de Saúde','https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/d1232.htm','Conferir repasses e condições de transferência.'],
['Lei Complementar nº 141/2012','Aplicação mínima, ASPS, rateio e controle','https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp141.htm','Base legal para gastos em saúde e prestação de contas.'],
['Lei nº 14.133/2021','Lei de Licitações e Contratos Administrativos','https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm','Estudar modalidades, fases, contratação direta, contratos e sanções.'],
['Lei nº 13.460/2017','Direitos dos usuários dos serviços públicos','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm','Carta de Serviços, ouvidorias e avaliação dos serviços.'],
['Decreto nº 9.094/2017','Simplificação do atendimento público','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9094.htm','Regras de simplificação e atendimento ao usuário.'],
['Lei nº 8.745/1993','Contratação por tempo determinado — arts. 8º a 12','https://www.planalto.gov.br/ccivil_03/leis/l8745cons.htm','Conforme recorte indicado no conteúdo programático.'],
['Lei nº 8.112/1990','Regime Jurídico dos servidores públicos federais','https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm','Texto consolidado; observar o escopo do edital.'],
['Ministério da Saúde — legislação do SUS','Portal oficial com normas e referências do SUS','https://www.gov.br/saude/pt-br/sus/legislacao','Ponto de partida para localizar normas complementares e atualizações.']
];
const escHtml=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function paintQuestion(){
 const card=document.getElementById('question-card'); if(!card)return;
 const filter=document.getElementById('quiz-subject').value;
 const pool=questions.filter(x=>filter==='Todas'||x.s===filter);
 if(!pool.length){card.innerHTML='Nenhuma questão disponível nessa matéria ainda.';return}
 if(!activeQuestion||!pool.includes(activeQuestion))activeQuestion=pool[Math.floor(Math.random()*pool.length)];
 const done=attempts.some(x=>x.id===questions.indexOf(activeQuestion));
 card.innerHTML=`<div class="question-meta"><span>${escHtml(activeQuestion.s)}</span><span>${escHtml(activeQuestion.t)}</span></div><h3>${escHtml(activeQuestion.q)}</h3><div class="answer-options">${activeQuestion.o.map((x,i)=>`<button class="answer-option" data-answer="${i}" ${done?'disabled':''}><span class="option-letter">${String.fromCharCode(65+i)}</span>${escHtml(x)}</button>`).join('')}</div><div id="answer-feedback"></div>`;
 if(done){const prior=attempts.find(x=>x.id===questions.indexOf(activeQuestion));showFeedback(prior.answer===activeQuestion.a,activeQuestion.e,prior.answer)}
 card.querySelectorAll('.answer-option').forEach(btn=>btn.onclick=()=>{if(attempts.some(x=>x.id===questions.indexOf(activeQuestion)))return;const ans=Number(btn.dataset.answer);attempts.push({id:questions.indexOf(activeQuestion),subject:activeQuestion.s,correct:ans===activeQuestion.a,answer:ans,at:Date.now()});localStorage.setItem(attemptKey,JSON.stringify(attempts));showFeedback(ans===activeQuestion.a,activeQuestion.e,ans);paintPerformance()});
}
function showFeedback(ok,explanation,answer){const feedback=document.getElementById('answer-feedback');if(!feedback)return;feedback.className=`feedback ${ok?'correct':'incorrect'}`;feedback.innerHTML=`<b>${ok?'Resposta correta!':'Resposta incorreta.'}</b> ${ok?'':'Alternativa correta: '+String.fromCharCode(65+activeQuestion.a)+'. '} ${escHtml(explanation)}`;document.querySelectorAll('.answer-option').forEach((b,i)=>{if(i===activeQuestion.a)b.classList.add('right-answer');else if(i===answer&&!ok)b.classList.add('wrong-answer')})}
function paintPerformance(){
 const totalA=attempts.length,correct=attempts.filter(x=>x.correct).length,pct=totalA?Math.round(correct/totalA*100):0;
 document.getElementById('quiz-summary').textContent=`${totalA} respondidas · ${pct}% de acerto`;
 document.getElementById('performance-cards').innerHTML=`<article><small>QUESTÕES RESPONDIDAS</small><b>${totalA}</b></article><article><small>RESPOSTAS CORRETAS</small><b>${correct}</b></article><article><small>APROVEITAMENTO</small><b>${pct}%</b></article>`;
 document.getElementById('performance-table').innerHTML=`<div class="perf-row perf-header"><b>Matéria</b><b>Respondidas</b><b>Acertos</b><b>Aproveitamento</b></div>`+syllabus.map(s=>{const arr=attempts.filter(x=>x.subject===s.name),wins=arr.filter(x=>x.correct).length,p=arr.length?Math.round(wins/arr.length*100):0;return `<div class="perf-row"><span>${escHtml(s.name)}</span><span>${arr.length}</span><span>${wins}</span><span><div class="mini-track"><i style="width:${p}%"></i></div>${p}%</span></div>`}).join('');
}
function initLearning(){
 const filter=document.getElementById('quiz-subject');syllabus.forEach(s=>filter.insertAdjacentHTML('beforeend',`<option>${escHtml(s.name)}</option>`));filter.onchange=()=>{activeQuestion=null;paintQuestion()};
 document.getElementById('next-question').onclick=()=>{const pool=questions.filter(x=>filter.value==='Todas'||x.s===filter.value);const fresh=pool.filter(x=>!attempts.some(a=>a.id===questions.indexOf(x)));activeQuestion=(fresh.length?fresh:pool)[Math.floor(Math.random()*(fresh.length?fresh.length:pool.length))];paintQuestion()};
 document.getElementById('video-grid').innerHTML=videos.map(v=>`<article class="video-card"><div class="video-play">▷</div><div class="video-copy"><small>${escHtml(v.s)}</small><h3>${escHtml(v.title)}</h3><p>${escHtml(v.note)}</p><a href="${v.url}" target="_blank" rel="noopener noreferrer">${escHtml(v.provider)} · Abrir ↗</a></div></article>`).join('');
 document.getElementById('source-list').innerHTML=sources.map(v=>`<a class="source-card" href="${v[2]}" target="_blank" rel="noopener noreferrer"><span class="source-symbol">§</span><span><b>${escHtml(v[0])}</b><small>${escHtml(v[1])}</small><em>${escHtml(v[3])}</em></span><strong>↗</strong></a>`).join('');
 paintQuestion();paintPerformance();
}
initLearning();
