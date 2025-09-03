// =============================
// Data — pulled & condensed from your PDF (Railsea PDF.pdf).
// Edit any text to fit your voice.
// =============================
const BOOK = {
    title: 'Railsea',
    author: 'China Miéville',
    tagline: 'Book Summary & Analysis (School Project)'
  };
  
  const THEMES = [
    { name: 'Obsession vs. Purpose', note: "How a captain's chosen 'philosophy' (signature quarry) can narrow or distort a life." },
    { name: 'Found Family', note: 'Crews, salvors, and strays form bonds that substitute for home and origin.' },
    { name: 'Curiosity & Discovery', note: 'Small acts of noticing grow into a larger search for what lies beyond the known map.' },
    { name: 'Ethics at the Frontier', note: 'Scarcity and risk complicate rescue, mercy, and responsibility.' },
    { name: 'Stories, Maps, and Power', note: 'Rumors and fragments steer choices; straight lines in a tangled world promise meaning.' },
  ];
  
  const CHARACTERS = [
    { name: 'Sham Yes ap Soorap', role: 'Apprentice (medic/soft-hands) on the moletrain Medes', blurb: 'Kind, observant, and unsure of his path; a wreck pulls him into a bigger quest beyond hunting.', img: 'sham.png' },
    { name:'Captain Abacat Naphi', role:'Captain of the Medes', blurb:'Disciplined and relentless; her white moldywarpe “philosophy” shapes every choice.', img: 'captain.png' },
    { name:'Dr. Lish Fremlo', role:"Train's doctor & teacher", blurb:'Gruff but practical; trains Sham in the work while prodding him to decide what he wants.', img: 'dr.png' },
    { name:'Voam', role:'Senior crew / cousin-figure', blurb:'Alternates between tough love and patient guidance; tries to keep Sham out of trouble.', img: 'voam.png' },
    { name:'Unkus Stone', role:'Railsea old-hand', blurb:'Experienced, wary, and rumor-wise; respects skill and survival.', img: 'unkus.png' },
    { name:'Caldera & Dero Shroake', role:'Siblings encountered on the wider journey', blurb:'Independent and resourceful; their pursuit of truth intersects with Sham’s.', img: 'cal.png' },
    { name:'Robalson & crew', role:'Rival salvors/hunters', blurb:'Ambitious, sometimes ruthless; remind the Medes that the Railsea is competitive.', img: 'crew.png' },
    { name:'Daybat (Daybe)', role:'Tiny companion', blurb:"A loud little flyer with a huge appetite and opinions.", img: 'bayb.png' },
  ];
  
  // Chapter summaries condensed from your PDF (kept to ~2 sentences each)
  const CHAPTERS = [
    { no:1, title:'Chapter 1', summary:'A first hunt on the railsea sets the tone: spectacle and danger as a giant burrower erupts from the grit, while Sham watches with awe and unease. The kill thrills the crew but hints at how obsession can swallow judgment.' },
    { no:2, title:'Chapter 2', summary:'The crew butchers the mole; the work is gruesome, communal, and necessary. Humor and music collide with the raw labor of survival.' },
    { no:3, title:'Chapter 3', summary:'Life aboard: apprenticeships, teasing, and small cruelties; Sham stays on the edges, more drawn to salvage and birds than medicine or fighting. A rough kindness from the cook complicates his view of the crew.' },
    { no:4, title:'Chapter 4', summary:'Cold air, rail dust, and a wary conversation about danger and purpose. Talk of bigger prey and “philosophies” forces Sham to ask what kind of life he wants.' },
    { no:5, title:'Chapter 5', summary:'The world’s vertical layers—downsky, railsea, lands, and the deep below—come into focus. Survival requires reading weather, rails, and rumor at once.' },
    { no:6, title:'Chapter 6', summary:'Sham impulsively rescues fighting birds, angering gamblers and crew. A wreck sighting diverts attention and pulls everyone toward salvage.' },
    { no:7, title:'Chapter 7', summary:'Into a wreck’s claustrophobic spaces: tilted floors, low ceilings, hazard everywhere. Sham is torn between fear and the tug of discovery.' },
    { no:8, title:'Chapter 8', summary:'Fragments—photographs, odd machinery—hint at stories bigger than one train. Small clues kindle the idea that the railsea might hide more than beasts.' },
    { no:9, title:'Chapter 9', summary:'Rival salvors appear; the mood shifts from curiosity to competition. Choices tighten: share, run, or fight.' },
    { no:10, title:'Chapter 10', summary:'Hints of maps and lines that should not exist create friction aboard the Medes. Naphi’s focus on her “philosophy” clashes with Sham’s widening curiosity.' },
    { no:11, title:'Chapter 11', summary:'The crew debates risk as storms and predators reshape plans. Sham realizes survival is a group skill—one he’s still learning.' },
    { no:12, title:'Chapter 12', summary:'Tension spikes; quarry, weather, and rivals converge. The Medes’ discipline holds, but cracks show between purpose and obsession.' },
    { no:13, title:'Chapter 13', summary:'A quiet interlude: repairs, small conversations, and private doubts. Sham keeps circling back to the wreck’s odd clues.' },
    { no:14, title:'Chapter 14', summary:'New contacts on the railsea bring news and half-truths. Every rumor is a map if you know how to read it.' },
    { no:15, title:'Chapter 15', summary:'Pursuit and evasion across tangled tracks. The Medes are hunters and hunted in the same hour.' },
    { no:16, title:'Chapter 16', summary:'Sham’s curiosity hardens into intent; he wants answers. Risk rises as he chooses questions over safety.' },
    { no:17, title:'Chapter 17', summary:'Alliances shift; a bargain costs more than it seems. The railsea remembers every debt.' },
    { no:18, title:'Chapter 18', summary:'Evidence accumulates that the world is stranger than the stories say. A straight line through chaos feels like a promise.' },
    { no:19, title:'Chapter 19', summary:'The crew faces a moral choice that pits rescue against self-preservation. Sham argues for compassion and learns its price.' },
    { no:20, title:'Chapter 20', summary:'Rivals close in, and Naphi’s philosophy sharpens every decision. Sham understands that meaning might lie beyond the hunt itself.' },
    // Add more if you want—keep 2–4 sentences each for clarity.
  ];
  
  const GLOSSARY = [
    { term:'Railsea', def:'A vast mesh of rails crossing the flatearth, traveled by trains, hunters, and salvors.' },
    { term:'Moldywarpe', def:'A colossal tunneling creature hunted for meat, oil, and glory.' },
    { term:"Philosophy (captain's)", def:'A chosen signature quarry or quest that becomes a captain’s compass—and sometimes a trap.' },
    { term:'Salvor', def:'A scavenger/explorer who recovers materials and information from wrecks.' },
    { term:'Downsky', def:'The shifting, sometimes toxic haze close to the ground; part of the world’s strange vertical ecology.' },
  ];
  
  const LINKS = [
    { label:'Notes & bibliography (add your citations here)', url:'#' }
  ];
  
  // =============================
  // Render helpers (same as before)
  // =============================
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
  
  function setText(){
    document.title = `${BOOK.title} — Book Summary & Analysis`;
    $('.logo').textContent = `${BOOK.title.toUpperCase()} · School Project`;
  }
  
  function renderThemes(){
    const wrap = $('#themesGrid');
    wrap.innerHTML = THEMES.map(t => `
      <div class="card">
        <div style="font-weight:700">${t.name}</div>
        <div class="muted">${t.note}</div>
      </div>
    `).join('');
  }
  
  function initials(name){
    return name.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
  }
  
  function renderPeople(filter = '') {
    const wrap = document.getElementById('people');
    const s = filter.trim().toLowerCase();
    const data = !s ? CHARACTERS : CHARACTERS.filter(p =>
      [p.name, p.role, p.blurb].some(v => v.toLowerCase().includes(s))
    );
  
    wrap.innerHTML = data.map(p => {
      const avatar = p.img
        ? `<img src="${p.img}" alt="${p.name}" class="avatar-img">`
        : `<div class="avatar-fallback" aria-hidden="true">${initials(p.name)}</div>`;
      return `
        <div class="card person">
          <div class="avatar">${avatar}</div>
          <div>
            <div style="font-weight:700">${p.name}</div>
            <div class="role">${p.role}</div>
            <div class="muted">${p.blurb}</div>
          </div>
        </div>
      `;
    }).join('');
  }
  
  function renderChapters(filter=''){
    const wrap = $('#accordion');
    const s = filter.trim().toLowerCase();
    const data = !s ? CHAPTERS : CHAPTERS.filter(c =>
      [String(c.no), c.title, c.summary].some(v => v.toLowerCase().includes(s))
    );
  
    $('#count').textContent = `${data.length} / ${CHAPTERS.length} shown`;
  
    wrap.innerHTML = data.map(c => `
      <div class="acc-item">
        <button class="acc-btn" aria-expanded="false" aria-controls="panel-${c.no}">
          <span class="acc-title"><span class="pill">Ch. ${c.no}</span> ${c.title}</span>
          <span class="muted">+</span>
        </button>
        <div id="panel-${c.no}" class="acc-panel" role="region" aria-labelledby="btn-${c.no}">
          <div class="acc-content"><div class="acc-inner">${c.summary}</div></div>
        </div>
      </div>
    `).join('');
  
    // wire up
    $$('.acc-btn', wrap).forEach(btn => {
      const panel = btn.parentElement.querySelector('.acc-panel');
      btn.addEventListener('click', () => {
        const open = panel.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
        btn.querySelector('span.muted').textContent = open ? '−' : '+';
      });
    });
  }
  
  function renderGlossary(){
    const dl = $('#dl');
    dl.innerHTML = GLOSSARY.map(g => `
      <div class="dt">${g.term}</div>
      <div class="dd">${g.def}</div>
    `).join('');
  }
  
  function renderLinks(){
    const ul = $('#links');
    ul.innerHTML = LINKS.map(l => `<li><a href="${l.url}" target="_blank" rel="noopener">${l.label}</a></li>`).join('');
  }
  
  // Search (chapters + characters)
  $('#q').addEventListener('input', (e)=>{
    const q = e.target.value;
    renderChapters(q);
    renderPeople(q);
  });

  // Dark-mode toggle (with persistence)
  const MODE_KEY = 'railsea-mode';
  const applyMode = (dark) => {
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    document.body.dataset.theme = dark ? 'dark' : 'light';
    $('#mode').setAttribute('aria-pressed', String(dark));
    $('#mode').textContent = dark ? 'Light' : 'Dark';
  };
  const startDark = (()=>{
    const saved = localStorage.getItem(MODE_KEY);
    if(saved!==null) return saved==='dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  })();
  applyMode(startDark);
  $('#mode').addEventListener('click', ()=>{
    const dark = $('#mode').getAttribute('aria-pressed')!=='true';
    applyMode(dark);
    localStorage.setItem(MODE_KEY, dark? 'dark':'light');
  });
  
  // Init render
  setText();
  renderThemes();
  renderPeople();
  renderChapters();
  renderGlossary();
  renderLinks();
  
  // Smooth anchor scrolling
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('a[href^="#"]');
    if(!a) return;
    const id = a.getAttribute('href');
    const el = id && id.length>1 ? document.querySelector(id) : null;
    if(!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior:'smooth', block:'start' });
    history.replaceState(null, '', id);
  });