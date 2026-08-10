(() => {
  const source = window.COURSE_SOURCE;
  const data = window.LEARNING_DATA;
  const app = document.getElementById('app');
  const PROGRESS_KEY = 'omics-learning-progress-v1';
  const NOTES_KEY = 'omics-learning-notes-v1';
  let quizState = { index: 0, score: 0, answered: false };

  const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let memoryProgress = {}; let memoryNotes = {};
  const getProgress = () => { try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || JSON.stringify(memoryProgress)); } catch { return memoryProgress; } };
  const saveProgress = p => { memoryProgress = p; try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); } catch {} };
  const getNotes = () => { try { return JSON.parse(localStorage.getItem(NOTES_KEY) || JSON.stringify(memoryNotes)); } catch { return memoryNotes; } };
  const saveNotes = n => { memoryNotes = n; try { localStorage.setItem(NOTES_KEY, JSON.stringify(n)); } catch {} };
  const totalLessons = data.foundations.length + source.chapters.length;

  function isDone(id){ return !!getProgress()[id]; }
  function toggleDone(id){ const p=getProgress(); p[id]=!p[id]; saveProgress(p); updateProgressUI(); }
  function updateProgressUI(){
    const p=getProgress(); const done=[...data.foundations.map(x=>x.id),...source.chapters.map(x=>x.id)].filter(id=>p[id]).length;
    const pct=Math.round((done/totalLessons)*100);
    document.getElementById('topProgress').style.width=pct+'%';
    document.getElementById('sidebarProgress').style.width=pct+'%';
    document.getElementById('topProgressText').textContent=pct+'%';
    document.getElementById('sidebarProgressText').textContent=`${done}/${totalLessons} lessons · ${pct}%`;
  }
  function go(hash){ location.hash=hash; window.scrollTo({top:0,behavior:'smooth'}); }
  function setActiveNav(root){ document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===root)); }
  function pageHead(kicker,title,desc){ return `<div class="page-head"><div class="kicker">${esc(kicker)}</div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div>`; }
  function doneButton(id){ return `<button class="btn ${isDone(id)?'secondary':''}" data-complete="${esc(id)}">${isDone(id)?'✓ Completed':'Mark complete'}</button>`; }
  function bindComplete(){ document.querySelectorAll('[data-complete]').forEach(b=>b.addEventListener('click',()=>{toggleDone(b.dataset.complete); render();})); }


  function renderStructuredSection(sec){
    return `<section class="teach-section"><h2>${esc(sec.title)}</h2>${(sec.paragraphs||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${sec.body?`<p>${esc(sec.body)}</p>`:''}${sec.bullets?`<ul>${sec.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}${sec.table?`<div class="table-wrap"><table class="lesson-table"><thead><tr>${sec.table.headers.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}${sec.code?`<pre class="code-block"><code>${esc(sec.code)}</code></pre>`:''}${sec.callout?`<div class="notice"><strong>Remember:</strong> ${esc(sec.callout)}</div>`:''}</section>`;
  }
  function renderStudyPlan(plan){
    if(!plan?.length) return '';
    return `<div class="study-plan"><h3>How the estimated time is used</h3>${plan.map((x,i)=>`<div class="study-step"><span>${i+1}</span><strong>${esc(x.time)}</strong><p>${esc(x.task)}</p></div>`).join('')}</div>`;
  }
  function renderWorked(worked){
    if(!worked) return '';
    return `<div class="worked-example"><div class="eyebrow">Worked example</div><h3>${esc(worked.title)}</h3><ol>${(worked.steps||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${worked.result?`<div class="result-box"><strong>What to learn from this:</strong> ${esc(worked.result)}</div>`:''}</div>`;
  }
  function renderPracticeCards(items){
    return (items||[]).map((x,i)=>`<div class="practice-card"><span class="pill">Exercise ${i+1}</span><h3>${esc(x.title)}</h3><ol>${(x.instructions||[]).map(v=>`<li>${esc(v)}</li>`).join('')}</ol>${x.answer?`<details><summary>Check the reasoning / answer</summary><p>${esc(x.answer)}</p></details>`:''}</div>`).join('');
  }
  function renderMiniQuiz(checks, prefix){
    if(!checks?.length) return '';
    return `<div class="mini-quiz"><h3>Quick self-check</h3>${checks.map((q,qi)=>`<div class="mini-q" data-mini-q="${esc(prefix)}-${qi}"><p><strong>${qi+1}. ${esc(q.q)}</strong></p><div class="mini-options">${q.choices.map((c,ci)=>`<button data-mini-opt="${ci}" data-answer="${q.a}">${esc(c)}</button>`).join('')}</div><div class="mini-feedback"></div><div class="mini-why hidden">${esc(q.why)}</div></div>`).join('')}</div>`;
  }
  function bindMiniQuiz(){
    document.querySelectorAll('.mini-q').forEach(q=>q.querySelectorAll('[data-mini-opt]').forEach(b=>b.addEventListener('click',()=>{
      if(q.dataset.answered) return; q.dataset.answered='1'; const chosen=+b.dataset.miniOpt, answer=+b.dataset.answer;
      q.querySelectorAll('[data-mini-opt]').forEach(x=>{const i=+x.dataset.miniOpt;x.classList.add(i===answer?'correct':i===chosen?'wrong':'dim');});
      const why=q.querySelector('.mini-why').textContent; q.querySelector('.mini-feedback').innerHTML=`<strong>${chosen===answer?'Correct.':'Not quite.'}</strong> ${esc(why)}`;
    })));
  }
  function renderTerms(terms){
    if(!terms?.length) return '';
    return `<div class="term-strip"><strong>Vocabulary to own:</strong>${terms.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
  }
  function foundationLink(fid){ const f=data.foundations.find(x=>x.id===fid); return f?`<a class="pill" href="#foundation/${esc(fid)}">${esc(f.title)}</a>`:''; }

  function renderHome(){
    setActiveNav('home');
    const p=getProgress(); const done=[...data.foundations.map(x=>x.id),...source.chapters.map(x=>x.id)].filter(id=>p[id]).length;
    const continueItem=data.foundations.find(x=>!p[x.id]) || source.chapters.find(x=>!p[x.id]);
    const continueHash=continueItem ? (continueItem.id.startsWith('f')?`#foundation/${continueItem.id}`:`#chapter/${continueItem.number}`) : '#mastery';
    app.innerHTML=`
      <section class="hero">
        <div class="eyebrow" style="color:#7ee7d7">Your interactive learning path</div>
        <h1>Learn omics by reasoning with data, not by reading a static textbook.</h1>
        <p>This site preserves every chapter of your cardiac multi-omics roadmap, then adds the prerequisites a non-biologist needs: molecular biology, sequencing, study design, statistics, identifiers, data structures, reproducibility, exercises, labs, progress tracking, and curated external learning resources.</p>
        <div class="hero-actions"><a class="btn secondary" href="${continueHash}">${done ? 'Continue learning' : 'Start at the beginning'}</a><a class="btn outline" href="#path">See the full order</a></div>
      </section>
      <div class="stats">
        <div class="stat"><strong>${source.chapters.length}</strong><span>original PDF chapters preserved</span></div>
        <div class="stat"><strong>${data.foundations.length}</strong><span>added prerequisite lessons</span></div>
        <div class="stat"><strong>15</strong><span>browser-based interactive labs</span></div>
        <div class="stat"><strong>${data.quiz.length}</strong><span>mastery quiz questions</span></div>
      </div>
      <div class="notice"><strong>Design rule:</strong> the PDF is the core syllabus, not disposable source material. The learning layers sit around it. You can always open the original PDF, and every chapter appears in the course section.</div>
      <div class="section-head"><div><h2>What you will be able to do</h2><p>The target is practical competence: receive an omics dataset, understand what was measured, inspect the files and metadata, choose defensible analysis steps, recognize invalid inference, connect results to biology, and communicate the result reproducibly.</p></div></div>
      <div class="grid three">
        <div class="card"><h3>1 · Understand</h3><p>Build biology and statistics from first principles so words such as transcript, enhancer, pseudobulk, and latent factor have a mental model behind them.</p></div>
        <div class="card"><h3>2 · Analyze</h3><p>Practice file literacy, shell/Git, Python/R, bulk RNA-seq, single-cell workflows, ATAC reasoning, multi-omics integration, and QC decisions.</p></div>
        <div class="card"><h3>3 · Explain</h3><p>Turn outputs into a coherent biological mechanism with explicit assumptions, uncertainty, sample-level reasoning, and interpretation warnings.</p></div>
      </div>
      <div class="section-head"><div><h2>Important GitHub Pages constraint</h2></div></div>
      <div class="notice warn">This course itself is intentionally pure HTML/CSS/JavaScript, so GitHub Pages can host it for free. Real Python/R omics analysis should run locally, on HPC, in notebooks/Colab, or another compute environment. The static site can then display precomputed CSV/JSON/results. Streamlit, Dash, and standard Shiny apps are still taught because they are useful scientific app frameworks, but their usual deployments require an application runtime rather than plain static hosting.</div>
      <p class="footer-note">Progress and notes are stored only in your browser via localStorage.</p>`;
  }

  function renderPath(){
    setActiveNav('path');
    app.innerHTML=pageHead('Curriculum architecture','The complete ordered learning plan','The order is dependency-driven: learn a concept immediately before you need it in analysis. Suggested weeks are a pace guide, not a deadline.')+
    `<div class="card">${data.stages.map(s=>`<div class="stage"><div class="time">${esc(s.weeks)}</div><div><h3>${esc(s.title)}</h3><ul>${s.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><div class="gate"><strong>Mastery gate:</strong> ${esc(s.gate)}</div></div></div>`).join('')}</div>
     <div class="section-head"><div><h2>How to pace it</h2><p>Aim for roughly 6-8 focused hours per week if you want a ~5 month path. Faster is possible if you already code; slower is completely fine. Do not skip a gate because the vocabulary feels familiar.</p></div></div>
     <div class="grid"><div class="card"><h3>Minimum weekly rhythm</h3><p>Two concept sessions + two hands-on sessions + one explain-back session. The explain-back is where you write what the analysis means without copying a definition.</p></div><div class="card"><h3>Evidence of skill</h3><p>Keep scripts, notebooks, figures, README files, and short interpretations in a separate learning repository. By the capstone, you should have a portfolio rather than only completed pages.</p></div></div>`;
  }

  function renderFoundations(){
    setActiveNav('foundations');
    app.innerHTML=pageHead('Added prerequisites','Foundations for a non-biology background','These lessons were added because the PDF starts at cardiac context and omics. They fill the concepts that otherwise become invisible assumptions later.')+
      `<div class="lesson-list">${data.foundations.map((f,i)=>`<div class="lesson-row" data-open-foundation="${f.id}"><div class="lesson-num">F${i}</div><div><h3>${esc(f.title)}</h3><p>${esc(f.duration)} · ${esc(f.why)}</p></div><div class="status-dot ${isDone(f.id)?'done':''}"></div></div>`).join('')}</div>`;
    document.querySelectorAll('[data-open-foundation]').forEach(el=>el.addEventListener('click',()=>go('#foundation/'+el.dataset.openFoundation)));
  }

  function renderFoundation(id){
    setActiveNav('foundations'); const f=data.foundations.find(x=>x.id===id); if(!f) return renderFoundations();
    const deep=(window.DEEP_LESSONS||{})[id]; const notes=getNotes();
    if(!deep){
      app.innerHTML=pageHead('Foundation lesson',f.title,'Expanded lesson content is unavailable for this item.')+`<div class="source-content">${f.content.map(p=>esc(p)).join('\n\n')}</div>`; return;
    }
    app.innerHTML=`<div class="lesson-shell"><section class="lesson-main">
      <div class="eyebrow">Self-contained foundation · ${esc(f.duration)}</div><h1 class="lesson-title">${esc(f.title)}</h1><p class="lesson-sub">${esc(deep.overview)}</p>
      ${renderStudyPlan(deep.plan)}
      <div class="tabs"><button class="tab active" data-tab="learn">Full lesson</button><button class="tab" data-tab="practice">Guided practice</button><button class="tab" data-tab="quick">Quick reference</button><button class="tab" data-tab="notes">My notes</button></div>
      <div id="tab-learn" class="tab-pane"><div class="teaching-prose">${deep.sections.map(renderStructuredSection).join('')}${renderWorked(deep.worked)}<div class="takeaway"><strong>Bottom line</strong><p>${esc(deep.takeaway)}</p></div>${renderMiniQuiz(deep.checks,'f-'+id)}</div></div>
      <div id="tab-practice" class="tab-pane hidden"><div class="practice-grid">${renderPracticeCards(deep.practice)}</div><div class="notice warn"><strong>Do the work, not only the reading.</strong> The time estimate includes the exercises, explaining concepts without notes, and—where available—opening the built-in practice files. External resources are optional reinforcement, not required to understand this lesson.</div></div>
      <div id="tab-quick" class="tab-pane hidden">${renderTerms(deep.terms)}<div class="card"><h3>Original short foundation summary</h3>${f.content.map(p=>`<p>${esc(p)}</p>`).join('')}<h3>Mastery checks</h3><div class="checklist">${f.mastery.map(m=>`<div class="check-item">○ <span>${esc(m)}</span></div>`).join('')}</div></div></div>
      <div id="tab-notes" class="tab-pane hidden"><textarea class="note-area" id="lessonNote" placeholder="Explain the concept in your own words. Record examples, mistakes, commands, and questions...">${esc(notes[id]||'')}</textarea><p class="meta">Saved automatically in this browser.</p></div>
    </section><aside class="lesson-aside"><div class="card"><span class="pill">Foundation</span><h3 style="margin-top:12px">${esc(f.duration)}</h3><p>This is a complete lesson. You do not need an external source to learn the core concept.</p>${doneButton(id)}<hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><a href="#foundations">← All foundations</a></div><div class="card"><h3>Built-in practice files</h3><p><a href="practice/bulk_counts.csv">bulk_counts.csv</a><br><a href="practice/bulk_metadata.csv">bulk_metadata.csv</a><br><a href="practice/single_cell_toy.csv">single_cell_toy.csv</a><br><a href="practice/atac_peaks.tsv">atac_peaks.tsv</a></p></div></aside></div>`;
    bindTabs(id); bindComplete(); bindMiniQuiz();
  }

  function renderCourse(){
    setActiveNav('course');
    const grouped={}; source.chapters.forEach(c=>(grouped[c.part]??=[]).push(c));
    app.innerHTML=pageHead('Your PDF, made navigable','Original roadmap course','All 51 chapters are here. Search by concept, jump by part, mark progress, and attach your own notes. The chapter text is preserved rather than summarized away.')+
      `<div class="searchbar"><input id="courseSearch" type="search" placeholder="Search titles or chapter text: pseudobulk, TAC, ATAC, MOFA..." /></div><div id="courseResults">${courseGroups(grouped,'')}</div>`;
    document.getElementById('courseSearch').addEventListener('input',e=>{ document.getElementById('courseResults').innerHTML=courseGroups(grouped,e.target.value.trim().toLowerCase()); bindChapterRows(); });
    bindChapterRows();
  }
  function courseGroups(grouped,q){
    return Object.keys(grouped).map(part=>{
      const list=grouped[part].filter(c=>!q || c.title.toLowerCase().includes(q) || c.sourceText.toLowerCase().includes(q)); if(!list.length) return '';
      const title=list[0].partTitle.replace(/—/g,'-');
      return `<section class="part-block"><h2>${esc(title)}</h2><div class="lesson-list">${list.map(c=>`<div class="lesson-row" data-open-chapter="${c.number}"><div class="lesson-num">${c.number}</div><div><h3>${esc(c.title)}</h3><p>Original roadmap chapter · ${c.sourceText.length.toLocaleString()} characters of source content</p></div><div class="status-dot ${isDone(c.id)?'done':''}"></div></div>`).join('')}</div></section>`;
    }).join('') || `<div class="notice warn">No chapter matched that search.</div>`;
  }
  function bindChapterRows(){ document.querySelectorAll('[data-open-chapter]').forEach(el=>el.addEventListener('click',()=>go('#chapter/'+el.dataset.openChapter))); }

  function chapterGuidance(c){
    if(c.number<=5) return ['Name the biological entities involved.','Trace the disease/model from cause to cell behavior.','State what an omics measurement could reveal and what it could not.'];
    if(c.number<=12) return ['State exactly what this modality measures.','Name the typical matrix/files and their axes.','List at least two technical limitations and one biological interpretation risk.'];
    if(c.number<=20) return ['Perform the smallest hands-on command/task described.','Record the command or configuration in Git.','Explain how the tool improves reproducibility or scale.'];
    if(c.number<=32) return ['Identify what object changes at this workflow step.','State the biological assumption behind the step.','Describe one failure mode or diagnostic plot.'];
    if(c.number<=41) return ['Identify whether data are paired or unpaired.','Describe what shared structure the method is trying to learn.','List biological validation checks before trusting the integration.'];
    if(c.number<=49) return ['Identify the user question the interface/plot answers.','Name one invalid inference the design should prevent.','Decide what must be precomputed versus interactive.'];
    return ['Reconstruct the end-to-end logic without notes.','Separate observation, statistical result, and biological interpretation.','State the next experiment or analysis that would challenge your interpretation.'];
  }

  function renderChapter(n){
    setActiveNav('course'); const c=source.chapters.find(x=>x.number===Number(n)); if(!c) return renderCourse();
    const notes=getNotes(); const generic=chapterGuidance(c); const g=(window.CHAPTER_GUIDES||{})[String(c.number)];
    const prereqHtml=g?.prereqs?.length?`<div class="prereqs"><strong>Useful prerequisites:</strong>${g.prereqs.map(foundationLink).join(' ')}</div>`:'';
    const guideHtml=g?`${prereqHtml}<div class="big-idea"><span>Big idea</span><p>${esc(g.bigIdea)}</p></div>${g.sections.map(x=>renderStructuredSection({title:x.title,body:x.body,bullets:x.bullets})).join('')}${g.code?`<section class="teach-section"><h2>Code / command example</h2><pre class="code-block"><code>${esc(g.code)}</code></pre></section>`:''}${renderWorked(g.worked)}`:`<div class="notice">This chapter currently uses the original roadmap explanation.</div>`;
    const practiceHtml=g?`<div class="card"><h3>Hands-on / explain-back tasks</h3><ol>${g.handsOn.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div><div class="grid" style="margin-top:14px"><div class="card"><h3>Common mistakes to avoid</h3><ul>${g.pitfalls.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="card"><h3>Before you mark this complete</h3><div class="checklist">${g.checks.map(x=>`<div class="check-item">○ <span>${esc(x)}</span></div>`).join('')}</div></div></div>`:`<div class="card"><h3>Do not move on until you can:</h3><div class="checklist">${generic.map(x=>`<div class="check-item">○ <span>${esc(x)}</span></div>`).join('')}</div></div>`;
    app.innerHTML=`<div class="lesson-shell"><section class="lesson-main">
      <div class="eyebrow">${esc(c.partTitle.replace(/—/g,'-'))}</div><h1 class="lesson-title">Chapter ${c.number}: ${esc(c.title)}</h1><p class="lesson-sub">The guided lesson below expands the roadmap. The complete original PDF chapter is preserved in its own tab.</p>
      <div class="tabs"><button class="tab active" data-tab="learn">Guided lesson</button><button class="tab" data-tab="source">Original PDF text</button><button class="tab" data-tab="practice">Practice</button><button class="tab" data-tab="notes">My notes</button></div>
      <div id="tab-learn" class="tab-pane"><div class="teaching-prose">${guideHtml}</div></div>
      <div id="tab-source" class="tab-pane hidden"><div class="notice"><strong>Preserved source:</strong> nothing from your roadmap chapter has been removed. This tab is the original chapter text extracted from the PDF.</div><div class="source-content" style="margin-top:14px">${esc(c.sourceText)}</div></div>
      <div id="tab-practice" class="tab-pane hidden">${practiceHtml}<div class="notice" style="margin-top:14px"><strong>Explain-back:</strong> Explain “${esc(c.title)}” in your own words and connect it to a real measurement, a valid analysis step, and a biological interpretation.</div></div>
      <div id="tab-notes" class="tab-pane hidden"><textarea class="note-area" id="lessonNote" placeholder="Your explanation, code reminders, questions, or mistakes...">${esc(notes[c.id]||'')}</textarea><p class="meta">Saved automatically in this browser.</p></div>
    </section><aside class="lesson-aside"><div class="card"><span class="pill source">Roadmap chapter</span><h3 style="margin-top:12px">Chapter ${c.number}</h3><p>${esc(c.title)}</p>${doneButton(c.id)}<hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><div style="display:flex;justify-content:space-between;gap:8px">${c.number>1?`<a href="#chapter/${c.number-1}">← ${c.number-1}</a>`:'<span></span>'}${c.number<51?`<a href="#chapter/${c.number+1}">${c.number+1} →</a>`:'<a href="#mastery">Mastery →</a>'}</div></div><div class="card"><h3>Need the untouched source?</h3><a href="source/original-roadmap.pdf" target="_blank" rel="noopener">Open the original 78-page PDF ↗</a></div></aside></div>`;
    bindTabs(c.id); bindComplete();
  }

  function bindTabs(noteId){
    const tabs=[...document.querySelectorAll('.tab')]; tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.toggle('active',x===t)); document.querySelectorAll('.tab-pane').forEach(p=>p.classList.add('hidden')); document.getElementById('tab-'+t.dataset.tab)?.classList.remove('hidden'); if(t.dataset.tab==='notes') document.getElementById('lessonNote')?.focus();}));
    const note=document.getElementById('lessonNote'); if(note) note.addEventListener('input',()=>{const n=getNotes();n[noteId]=note.value;saveNotes(n);});
  }

  function renderLabs(){
    setActiveNav('labs');
    app.innerHTML=pageHead('Learn by manipulating ideas','Interactive concept labs','These run entirely in your browser. They are intentionally small: their job is to make a concept intuitive before you use a real package.')+`
    <div class="lab-grid">
      <div class="lab-card"><span class="pill">Lab 1</span><h3>Log2 fold-change calculator</h3><p>See how fold change maps to the log2 scale used in differential-expression tables.</p><div class="lab-controls"><label>Condition A <input id="fcA" type="number" min="0.001" value="100"></label><label>Condition B <input id="fcB" type="number" min="0.001" value="200"></label></div><div class="result-box" id="fcResult"></div></div>
      <div class="lab-card"><span class="pill">Lab 2</span><h3>Bulk composition confounding</h3><p>A bulk collagen signal can rise because fibroblasts express more collagen, because there are more fibroblasts, or both.</p><div class="lab-controls"><label>Fibroblast proportion: <strong id="fibPropV">20%</strong><input id="fibProp" type="range" min="5" max="80" value="20"></label><label>Collagen per fibroblast: <strong id="fibExprV">10</strong><input id="fibExpr" type="range" min="1" max="40" value="10"></label></div><div class="result-box" id="bulkResult"></div></div>
      <div class="lab-card"><span class="pill">Lab 3</span><h3>Normalize a tiny count matrix</h3><p>Scale each cell to the same library size and compare with raw counts.</p><div class="result-box" id="matrixLab"></div></div>
      <div class="lab-card"><span class="pill">Lab 4</span><h3>Single-cell QC threshold playground</h3><p>Change thresholds and watch which synthetic cells survive. Notice how “cleaning” changes your population.</p><div class="lab-controls"><label>Min genes: <strong id="qGenesV">300</strong><input id="qGenes" type="range" min="100" max="1200" step="50" value="300"></label><label>Max mito %: <strong id="qMitoV">25</strong><input id="qMito" type="range" min="5" max="60" step="5" value="25"></label></div><div class="result-box" id="qcResult"></div></div>
      <div class="lab-card"><span class="pill">Lab 5</span><h3>AnnData object explorer</h3><p>Click each component to see what kind of information belongs there.</p><div class="component-buttons" id="adataButtons"></div><div class="result-box" id="adataResult" style="margin-top:12px"></div></div>
      <div class="lab-card"><span class="pill">Lab 6</span><h3>UMAP caution: color the same embedding</h3><p>The coordinates do not change. The story you notice can change depending on metadata.</p><div class="component-buttons"><button id="umapCell">Cell type</button><button id="umapBatch">Batch</button><button id="umapCond">Condition</button></div><svg id="scatter" class="scatter" viewBox="0 0 500 260" aria-label="Synthetic UMAP scatter"></svg><div class="result-box" id="umapMessage"></div></div>
      <div class="lab-card"><span class="pill">Lab 7</span><h3>Pseudobulk: what is the replicate?</h3><p>Choose the unit used for inference.</p><div class="component-buttons"><button id="cellsRep">Treat 8,000 cells as replicates</button><button id="sampleRep">Use 8 mice as replicates</button></div><div class="result-box" id="pseudoResult" style="margin-top:12px"></div></div>
      <div class="lab-card"><span class="pill">Lab 8</span><h3>Build a fibrosis circuit</h3><p>Click the steps in causal-story order. This is a reasoning exercise, not proof of causality.</p><div class="sequence" id="circuit"></div><div class="result-box" id="circuitResult"></div></div>
      <div class="lab-card"><span class="pill">Lab 9</span><h3>Match file types to their job</h3><p>Use the formats that recur throughout the PDF.</p><div id="fileMatch"></div><button class="btn" id="checkFiles" style="margin-top:12px">Check matches</button><div class="result-box" id="fileResult" style="margin-top:12px"></div></div>
      <div class="lab-card"><span class="pill">Lab 10</span><h3>Choose an integration strategy</h3><p>Answer two questions to get a sensible first strategy.</p><div class="lab-controls"><label>Are modalities measured on the same cells/samples?<select id="paired"><option value="yes">Yes, paired</option><option value="no">No, unpaired</option></select></label><label>Are you new to multi-omics integration?<select id="newMulti"><option value="yes">Yes</option><option value="no">No</option></select></label></div><div class="result-box" id="strategyResult"></div></div>
      <div class="lab-card"><span class="pill">Lab 11</span><h3>Spot a confounded study</h3><p>Compare two sample-processing designs and decide whether condition can be separated from batch.</p><div class="component-buttons"><button id="designBad">Design A</button><button id="designGood">Design B</button></div><div class="result-box" id="designResult" style="margin-top:12px"></div></div>
      <div class="lab-card"><span class="pill">Lab 12</span><h3>Multiple-testing intuition</h3><p>If nothing is truly different, how many raw p&lt;0.05 results would you expect by chance?</p><div class="lab-controls"><label>Number of tests: <strong id="nTestsV">20000</strong><input id="nTests" type="range" min="100" max="50000" step="100" value="20000"></label><label>Raw threshold: <strong id="alphaV">0.05</strong><input id="alpha" type="range" min="1" max="10" step="1" value="5"></label></div><div class="result-box" id="multiResult"></div></div>
      <div class="lab-card"><span class="pill">Lab 13</span><h3>Read a matrix cell</h3><p>Select a toy gene and sample. Your job is to say what the number means before calculating anything.</p><div class="lab-controls"><label>Gene<select id="mxGene"><option>Nppa</option><option>Col1a1</option><option>Myh6</option></select></label><label>Sample<select id="mxSample"><option>sham_1</option><option>tac_1</option></select></label></div><div class="result-box" id="mxResult"></div></div>
      <div class="lab-card"><span class="pill">Lab 14</span><h3>RNA ≠ protein</h3><p>Change RNA and protein independently to see why cross-omics agreement is informative but not guaranteed.</p><div class="lab-controls"><label>RNA relative level: <strong id="rnaV">1.0×</strong><input id="rnaLevel" type="range" min="1" max="40" value="10"></label><label>Protein relative level: <strong id="protV">1.0×</strong><input id="protLevel" type="range" min="1" max="40" value="10"></label></div><div class="result-box" id="rpResult"></div></div>
      <div class="lab-card"><span class="pill">Lab 15</span><h3>Annotate by marker panel</h3><p>A cluster has a set of markers. Choose the best broad label, then read why one-gene annotation is risky.</p><div class="component-buttons"><button data-ann="Fibroblast">Fibroblast</button><button data-ann="Endothelial">Endothelial</button><button data-ann="Immune">Immune</button><button data-ann="Cardiomyocyte">Cardiomyocyte</button></div><div class="result-box" id="annResult" style="margin-top:12px">Markers: COL1A1, DCN, LUM, COL3A1, POSTN</div></div>
    </div>`;
    initLabs();
  }

  function initLabs(){
    const fcA=document.getElementById('fcA'), fcB=document.getElementById('fcB'), fcResult=document.getElementById('fcResult');
    const fibProp=document.getElementById('fibProp'), fibPropV=document.getElementById('fibPropV'), fibExpr=document.getElementById('fibExpr'), fibExprV=document.getElementById('fibExprV'), bulkResult=document.getElementById('bulkResult');
    const matrixLab=document.getElementById('matrixLab');
    const qGenes=document.getElementById('qGenes'), qGenesV=document.getElementById('qGenesV'), qMito=document.getElementById('qMito'), qMitoV=document.getElementById('qMitoV'), qcResult=document.getElementById('qcResult');
    const adataButtons=document.getElementById('adataButtons'), adataResult=document.getElementById('adataResult');
    const scatter=document.getElementById('scatter'), umapMessage=document.getElementById('umapMessage'), umapCell=document.getElementById('umapCell'), umapBatch=document.getElementById('umapBatch'), umapCond=document.getElementById('umapCond');
    const cellsRep=document.getElementById('cellsRep'), sampleRep=document.getElementById('sampleRep'), pseudoResult=document.getElementById('pseudoResult');
    const circuit=document.getElementById('circuit'), circuitResult=document.getElementById('circuitResult');
    const fileMatch=document.getElementById('fileMatch'), checkFiles=document.getElementById('checkFiles'), fileResult=document.getElementById('fileResult');
    const paired=document.getElementById('paired'), newMulti=document.getElementById('newMulti'), strategyResult=document.getElementById('strategyResult');
    const fc=()=>{const a=Math.max(.001,+document.getElementById('fcA').value||.001),b=Math.max(.001,+document.getElementById('fcB').value||.001); const fold=b/a,l=Math.log2(fold);document.getElementById('fcResult').innerHTML=`B/A fold change = <strong>${fold.toFixed(3)}×</strong><br>log2 fold change = <strong>${l.toFixed(3)}</strong><br><small>${l>0?'Positive = higher in B':l<0?'Negative = lower in B':'No change'}</small>`}; ['fcA','fcB'].forEach(id=>document.getElementById(id).addEventListener('input',fc)); fc();
    const bulk=()=>{const p=+fibProp.value/100,e=+fibExpr.value; fibPropV.textContent=Math.round(p*100)+'%';fibExprV.textContent=e; const other=1; const sig=p*e+(1-p)*other; bulkResult.innerHTML=`Simplified bulk signal = (${p.toFixed(2)} × ${e}) + (${(1-p).toFixed(2)} × ${other}) = <strong>${sig.toFixed(2)}</strong><br><small>Change either cell composition or per-cell expression and the bulk signal changes.</small>`}; fibProp.addEventListener('input',bulk);fibExpr.addEventListener('input',bulk);bulk();
    const counts=[[0,4,6],[20,10,0],[5,5,5]], genes=['GeneA','GeneB','GeneC']; const totals=counts[0].map((_,j)=>counts.reduce((s,r)=>s+r[j],0)); let html='<table class="mini-table"><tr><th>Gene</th><th>Cell 1</th><th>Cell 2</th><th>Cell 3</th></tr>'; counts.forEach((r,i)=>html+=`<tr><td>${genes[i]}</td>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`);html+=`<tr><td><strong>Total</strong></td>${totals.map(x=>`<td><strong>${x}</strong></td>`).join('')}</tr></table><p><strong>Normalized to 10,000 counts/cell:</strong></p><table class="mini-table"><tr><th>Gene</th><th>Cell 1</th><th>Cell 2</th><th>Cell 3</th></tr>`;counts.forEach((r,i)=>html+=`<tr><td>${genes[i]}</td>${r.map((x,j)=>`<td>${(x/totals[j]*10000).toFixed(0)}</td>`).join('')}</tr>`); html+='</table>';matrixLab.innerHTML=html;
    const qcCells=[['C1',850,8,'Fibroblast'],['C2',220,12,'Low quality'],['C3',1200,38,'Cardiomyocyte-like'],['C4',600,18,'Endothelial'],['C5',350,31,'Stressed'],['C6',980,22,'Immune'],['C7',150,48,'Debris-like'],['C8',500,7,'Fibroblast']]; const qc=()=>{const g=+qGenes.value,m=+qMito.value;qGenesV.textContent=g;qMitoV.textContent=m;const pass=qcCells.filter(c=>c[1]>=g&&c[2]<=m);qcResult.innerHTML=`<strong>${pass.length}/${qcCells.length} cells remain</strong><br>${pass.map(c=>c[0]+' ('+c[3]+')').join(', ')||'None'}<br><small>High-mito cardiomyocyte-like cells may be removed by a strict threshold: interpret thresholds in tissue context.</small>`};qGenes.addEventListener('input',qc);qMito.addEventListener('input',qc);qc();
    const comps={X:'Expression/count matrix: cells × genes (or the active data matrix).',obs:'Cell/observation metadata: sample, condition, batch, QC, cluster, cell type.',var:'Gene/feature metadata: IDs, symbols, highly-variable flags, means/dispersion.',layers:'Alternative matrices with the same shape, such as raw counts or normalized values.',obsm:'Multi-dimensional cell annotations such as PCA or UMAP coordinates.',uns:'Unstructured results/settings such as colors, parameters, or ranked-marker results.'}; adataButtons.innerHTML=Object.keys(comps).map(k=>`<button data-adata="${k}">${k}</button>`).join(''); document.querySelectorAll('[data-adata]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-adata]').forEach(x=>x.classList.toggle('active',x===b));adataResult.innerHTML=`<strong>adata.${b.dataset.adata}</strong><br>${comps[b.dataset.adata]}`})); document.querySelector('[data-adata="X"]').click();
    const points=[]; for(let i=0;i<72;i++){const grp=i<24?0:i<48?1:2; const angle=(i%24)/24*Math.PI*2; const rad=26+(i%7)*3; const centers=[[125,130],[255,90],[360,165]]; points.push({x:centers[grp][0]+Math.cos(angle)*rad+(i%3)*4,y:centers[grp][1]+Math.sin(angle)*rad+(i%5)*2,cell:['Fibroblast','Endothelial','Immune'][grp],batch:i%2?'B2':'B1',cond:(i%6<3)?'Sham':'TAC'});}
    const palette={Fibroblast:'#0f766e',Endothelial:'#2563eb',Immune:'#9333ea',B1:'#d97706',B2:'#0891b2',Sham:'#64748b',TAC:'#dc2626'}; function drawUmap(mode){scatter.innerHTML=points.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="5" fill="${palette[p[mode]]}" opacity=".82"><title>${p.cell} · ${p.batch} · ${p.cond}</title></circle>`).join('');const msg=mode==='cell'?'Broad clusters align with synthetic cell type.':mode==='batch'?'Batch labels are mixed within clusters here; that is reassuring in this toy example.':'TAC and Sham overlap within each cell type here; condition should be tested quantitatively, not read from UMAP distance.';umapMessage.textContent=msg;} umapCell.onclick=()=>drawUmap('cell');umapBatch.onclick=()=>drawUmap('batch');umapCond.onclick=()=>drawUmap('cond');drawUmap('cell');
    cellsRep.onclick=()=>pseudoResult.innerHTML='<strong>Problem:</strong> 8,000 cells are not 8,000 independent biological experiments. Treating nested cells as replicates can create extreme, misleading certainty.'; sampleRep.onclick=()=>pseudoResult.innerHTML='<strong>Better:</strong> aggregate fibroblast counts within each of 8 mice, then compare TAC vs sham across independent mouse-level profiles (subject to design and sample size).';sampleRep.click();
    const circuitSteps=['ECM protein accumulates','Pressure overload','Fibrosis genes increase','Chromatin opens near regulatory regions','Transcription factor activity','Tissue stiffening/remodeling']; const correct=['Pressure overload','Chromatin opens near regulatory regions','Transcription factor activity','Fibrosis genes increase','ECM protein accumulates','Tissue stiffening/remodeling']; let chosen=[]; circuit.innerHTML=circuitSteps.map(s=>`<button data-step="${esc(s)}">${esc(s)}</button>`).join(''); document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{if(chosen.includes(b.dataset.step))return;chosen.push(b.dataset.step);b.classList.add('chosen');if(chosen.length===correct.length){const ok=chosen.every((s,i)=>s===correct[i]);circuitResult.innerHTML=ok?'<strong>Correct order.</strong> Now ask what evidence each arrow would require.':'<strong>Not quite.</strong> Reset and distinguish upstream stimulus, regulation, expression, protein accumulation, and tissue phenotype.';}else circuitResult.textContent='Chosen: '+chosen.join(' → ');})); circuitResult.textContent='Choose the first step.';
    const fileDefs={FASTQ:'Raw sequencing reads + quality scores',BAM:'Aligned sequencing reads',GTF:'Gene/transcript annotation',h5ad:'AnnData single-cell object',BED:'Genomic intervals',bigWig:'Genome-browser signal track'}; const defs=Object.values(fileDefs); fileMatch.innerHTML=`<div class="file-match">${Object.keys(fileDefs).map(k=>`<label><strong>${k}</strong><select data-file="${k}"><option value="">Choose...</option>${defs.map(d=>`<option value="${esc(d)}">${esc(d)}</option>`).join('')}</select></label>`).join('')}</div>`; checkFiles.onclick=()=>{let n=0;document.querySelectorAll('[data-file]').forEach(s=>{if(s.value===fileDefs[s.dataset.file])n++});fileResult.innerHTML=`<strong>${n}/${Object.keys(fileDefs).length} correct</strong>${n===Object.keys(fileDefs).length?'<br>Excellent — file literacy reduces many downstream mistakes.':'<br>Review the PDF file-format chapters and try again.'}`};
    const strat=()=>{const pairedV=paired.value==='yes',newV=newMulti.value==='yes';let msg;if(newV)msg='Start with <strong>late integration</strong>: analyze each modality correctly on its own, compare pathways/programs, and only then move to a shared latent model.';else if(pairedV)msg='Paired data support stronger joint models. Depending on modalities, consider WNN, MultiVI/totalVI, or another paired method after modality-specific QC.';else msg='Unpaired data require alignment assumptions. Consider reference mapping, CCA-style alignment, MOFA at sample level, or MultiVI when the design fits — and validate aggressively.';strategyResult.innerHTML=msg};paired.onchange=strat;newMulti.onchange=strat;strat();

    const designBad=document.getElementById('designBad'),designGood=document.getElementById('designGood'),designResult=document.getElementById('designResult');
    designBad.onclick=()=>designResult.innerHTML='<strong>Design A:</strong> sham samples are all processed in Batch 1 and TAC samples are all processed in Batch 2. <strong>Condition is perfectly confounded with batch.</strong> More cells or deeper sequencing cannot separate those effects.';
    designGood.onclick=()=>designResult.innerHTML='<strong>Design B:</strong> sham and TAC samples are distributed across both batches. Batch can still matter, but condition is no longer perfectly aligned with it, so the effects can be modeled more credibly.'; designBad.click();

    const nTests=document.getElementById('nTests'),nTestsV=document.getElementById('nTestsV'),alpha=document.getElementById('alpha'),alphaV=document.getElementById('alphaV'),multiResult=document.getElementById('multiResult');
    const multi=()=>{const n=+nTests.value,a=(+alpha.value)/100;nTestsV.textContent=n.toLocaleString();alphaV.textContent=a.toFixed(2);const expected=n*a;multiResult.innerHTML=`With <strong>${n.toLocaleString()}</strong> null tests and raw p&lt;<strong>${a.toFixed(2)}</strong>, the rough expected number below threshold is <strong>${expected.toFixed(0)}</strong>. This is why omics uses multiple-testing control such as FDR rather than treating every raw p&lt;0.05 as a discovery.`};nTests.oninput=multi;alpha.oninput=multi;multi();

    const mx={Nppa:{sham_1:20,tac_1:900},Col1a1:{sham_1:100,tac_1:2000},Myh6:{sham_1:5000,tac_1:3000}};const mxGene=document.getElementById('mxGene'),mxSample=document.getElementById('mxSample'),mxResult=document.getElementById('mxResult');
    const mxDraw=()=>{const v=mx[mxGene.value][mxSample.value];mxResult.innerHTML=`Value = <strong>${v}</strong>. Before normalization/modeling, interpret this as the toy raw count assigned to <strong>${mxGene.value}</strong> in biological sample <strong>${mxSample.value}</strong>. The number only gains disease meaning when combined with metadata, other replicates, and an appropriate model.`};mxGene.onchange=mxDraw;mxSample.onchange=mxDraw;mxDraw();

    const rnaLevel=document.getElementById('rnaLevel'),protLevel=document.getElementById('protLevel'),rnaV=document.getElementById('rnaV'),protV=document.getElementById('protV'),rpResult=document.getElementById('rpResult');
    const rp=()=>{const r=+rnaLevel.value/10,p=+protLevel.value/10;rnaV.textContent=r.toFixed(1)+'×';protV.textContent=p.toFixed(1)+'×';let txt;if(r>1.5&&p>1.5)txt='RNA and protein agree in direction, strengthening an abundance-level story.';else if(r>1.5&&p<1.2)txt='RNA rises without matching protein: consider translation, degradation, timing, secretion, or assay coverage.';else if(p>1.5&&r<1.2)txt='Protein rises without matching RNA: consider protein stability, translation, import/secretion, or earlier transcriptional changes.';else txt='Neither layer shows a large change in this toy setting.';rpResult.innerHTML=`<strong>${txt}</strong><br>Agreement is useful evidence, but protein activity can still depend on modifications such as phosphorylation.`};rnaLevel.oninput=rp;protLevel.oninput=rp;rp();

    document.querySelectorAll('[data-ann]').forEach(b=>b.addEventListener('click',()=>{const ok=b.dataset.ann==='Fibroblast';document.getElementById('annResult').innerHTML=`Markers: COL1A1, DCN, LUM, COL3A1, POSTN<br><br><strong>${ok?'Best broad label: Fibroblast.':'Not the best match.'}</strong> The decision comes from a coherent ECM/fibroblast marker panel, not one marker. In real data you would also check contradictory markers, sample distribution, QC, and references.`;}));
  }

  function renderResources(){
    setActiveNav('resources'); const cats=['All',...new Set(data.resources.map(r=>r.cat))];
    app.innerHTML=pageHead('Curated external learning','Resource library','Use these as companions to the interactive course, not as a pile of bookmarks. Start with the resource attached to your current stage and return to the site to practice and explain.')+
      `<div class="searchbar"><select id="resCat">${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select><input id="resSearch" type="search" placeholder="Search resources..." /></div><div id="resGrid"></div>`;
    const draw=()=>{const c=resCat.value,q=resSearch.value.toLowerCase();const rs=data.resources.filter(r=>(c==='All'||r.cat===c)&&(!q||(r.name+' '+r.note+' '+r.cat).toLowerCase().includes(q)));resGrid.innerHTML=`<div class="resource-grid">${rs.map(r=>`<div class="resource"><small>${esc(r.cat)}</small><br><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)} ↗</a><p>${esc(r.note)}</p></div>`).join('')}</div>`};resCat.onchange=draw;resSearch.oninput=draw;draw();
  }

  function renderMastery(){
    setActiveNav('mastery'); quizState={index:0,score:0,answered:false};
    app.innerHTML=pageHead('Prove understanding','Mastery checks','The quiz samples reasoning errors that matter in real analysis. Below it, the complete mastery checklist from your PDF is preserved verbatim.')+
      `<div id="quizHost"></div><div class="section-head"><div><h2>Original PDF mastery checklist</h2><p>Use this as your final oral exam: answer every item without notes, then demonstrate the practical ones with code or files.</p></div></div><div class="mastery-source">${esc(source.mastery)}</div>`;
    drawQuiz();
  }
  function drawQuiz(){
    const host=document.getElementById('quizHost'); if(!host)return;
    if(quizState.index>=data.quiz.length){const pct=Math.round(quizState.score/data.quiz.length*100);host.innerHTML=`<div class="quiz-card"><div class="score">${quizState.score}/${data.quiz.length} · ${pct}%</div><h2>${pct>=85?'Strong conceptual foundation':pct>=70?'Good, but revisit weak spots':'Revisit the foundations and labs'}</h2><p>Do not use the score as the endpoint. The real endpoint is explaining why each wrong option is wrong and applying the concept to a real dataset.</p><button class="btn" id="restartQuiz">Restart quiz</button></div>`;restartQuiz.onclick=()=>{quizState={index:0,score:0,answered:false};drawQuiz()};return;}
    const q=data.quiz[quizState.index];host.innerHTML=`<div class="quiz-card"><div class="eyebrow">Question ${quizState.index+1} of ${data.quiz.length}</div><h2>${esc(q.q)}</h2><div class="quiz-options">${q.choices.map((c,i)=>`<button data-qopt="${i}">${esc(c)}</button>`).join('')}</div><div id="quizFeedback"></div></div>`;
    document.querySelectorAll('[data-qopt]').forEach(b=>b.onclick=()=>{if(quizState.answered)return;quizState.answered=true;const i=+b.dataset.qopt;if(i===q.a)quizState.score++;document.querySelectorAll('[data-qopt]').forEach((x,j)=>x.classList.add(j===q.a?'correct':j===i?'wrong':''));quizFeedback.innerHTML=`<div class="quiz-feedback"><strong>${i===q.a?'Correct.':'Not quite.'}</strong> ${esc(q.why)}<br><br><button class="btn" id="nextQ">${quizState.index===data.quiz.length-1?'See result':'Next question'}</button></div>`;nextQ.onclick=()=>{quizState.index++;quizState.answered=false;drawQuiz();};});
  }

  function renderGlossary(){
    setActiveNav('glossary');
    app.innerHTML=pageHead('Vocabulary without memorization','Omics glossary','Search a term when you meet it. Then return to the lesson and use the term in a biological sentence.')+`<div class="searchbar"><input id="glossSearch" type="search" placeholder="Search: UMI, batch, enhancer, pseudobulk..." /></div><div id="glossaryList"></div>`;
    const draw=()=>{const q=glossSearch.value.toLowerCase();const items=Object.entries(data.glossary).filter(([k,v])=>!q||(k+' '+v).toLowerCase().includes(q));glossaryList.innerHTML=`<div class="glossary-list">${items.map(([k,v])=>`<div class="glossary-item"><strong>${esc(k)}</strong><p>${esc(v)}</p></div>`).join('')}</div>`};glossSearch.oninput=draw;draw();
  }

  function render(){
    document.getElementById('sidebar').classList.remove('open');
    const raw=(location.hash||'#home').slice(1); const [root,arg]=raw.split('/');
    if(root==='home')renderHome(); else if(root==='path')renderPath(); else if(root==='foundations')renderFoundations(); else if(root==='foundation')renderFoundation(arg); else if(root==='course')renderCourse(); else if(root==='chapter')renderChapter(arg); else if(root==='labs')renderLabs(); else if(root==='resources')renderResources(); else if(root==='mastery')renderMastery(); else if(root==='glossary')renderGlossary(); else {location.hash='#home';return;}
    updateProgressUI(); app.focus({preventScroll:true});
  }

  document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
  document.getElementById('resetProgressBtn').addEventListener('click',()=>{if(confirm('Reset lesson completion progress? Notes will be kept.')){memoryProgress={};try{localStorage.removeItem(PROGRESS_KEY);}catch{}updateProgressUI();render();}});
  window.addEventListener('hashchange',render); render();
})();
