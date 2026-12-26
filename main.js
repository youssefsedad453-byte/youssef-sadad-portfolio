(function(){
  "use strict";
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s,c)=> (c||document).querySelector(s);
  const $$ = (s,c)=> Array.from((c||document).querySelectorAll(s));

  /* ── PRELOADER : compteur 0 → 100 % puis entrée dans le site ── */
  (function preloader(){
    const pre = $('#pre'), num = $('#pre-num'), bar = $('#pre .bar');
    const finish = ()=>{
      document.body.classList.add('ready');
      document.body.style.overflow = '';
      if(pre) pre.classList.add('done');
    };
    if(!pre || reduce){ if(pre) pre.remove(); finish(); return; }
    document.body.style.overflow = 'hidden';
    let p = 0;
    const tick = setInterval(()=>{
      p = Math.min(100, p + Math.random()*16 + 5);
      num.textContent = Math.floor(p);
      bar.style.width = p + '%';
      if(p >= 100){
        clearInterval(tick);
        num.textContent = '100';
        setTimeout(finish, 260);
      }
    }, 95);
    // Sécurité : si l'onglet reste en arrière-plan, on ne bloque jamais le site
    setTimeout(()=>{ if(!pre.classList.contains('done')) finish(); }, 4000);
  })();

  /* ── Diagrammes de flux dessinés sur mesure ────────────────── */
  function svgFlow(d, uid){
    const marker = `arr-${uid}`;
    const box = (x,y,w,h,label,cls)=>`
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${cls}"/>
      <text x="${x+12}" y="${y+h/2+4}" class="lbl">${label}</text>`;
    return `<svg viewBox="0 0 520 292" role="img" aria-label="Diagramme : ${d.sources.join(' et ')} vers ${d.outputs.join(' et ')} via ${d.engine}">
      <defs>
        <marker id="${marker}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#3D2EE0"/>
        </marker>
      </defs>
      <line x1="16" y1="42" x2="504" y2="42" stroke="#000000" stroke-opacity=".16" stroke-width="1"/>
      <text x="20" y="28" class="head">SOURCES</text>
      <text x="200" y="28" class="head">MOTEUR</text>
      <text x="366" y="28" class="head">SORTIES</text>

      ${box(20,64,148,48,d.sources[0],'n-src')}
      ${box(20,144,148,48,d.sources[1],'n-src')}

      <path d="M168 88 H182 V128 H198" class="wire" marker-end="url(#${marker})"/>
      <path d="M168 168 H182 V128 H198" class="wire" marker-end="url(#${marker})"/>

      <rect x="200" y="88" width="136" height="80" rx="10" class="n-engine"/>
      <text x="268" y="121" class="eng-title">${d.engine}</text>
      <text x="268" y="143" class="eng-sub">TRAITEMENT AUTONOME</text>

      <path d="M336 128 H352 V88 H366" class="wire" marker-end="url(#${marker})"/>
      <path d="M336 128 H352 V168 H366" class="wire" marker-end="url(#${marker})"/>

      ${box(366,64,134,48,d.outputs[0],'n-out')}
      ${box(366,144,134,48,d.outputs[1],'n-out')}

      <line x1="16" y1="232" x2="504" y2="232" stroke="#000000" stroke-opacity=".16" stroke-width="1"/>
      <text x="260" y="260" class="foot" text-anchor="middle">DÉCLENCHEMENT AUTOMATIQUE · CONTRÔLES · JOURNAL D'EXÉCUTION</text>
    </svg>`;
  }

  const svgStyle = `<style>
    svg .head{font-family:'JetBrains Mono',monospace;font-size:9.5px;letter-spacing:1.4px;fill:#000000}
    svg .lbl{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.3px;fill:#000000}
    svg .n-src{fill:#FFFFFF;stroke:#000000;stroke-width:1}
    svg .n-out{fill:#F2F0FF;stroke:#3D2EE0;stroke-width:1}
    svg .n-engine{fill:#3D2EE0}
    svg .eng-title{font-family:'JetBrains Mono',monospace;font-size:10.5px;font-weight:500;letter-spacing:.3px;fill:#FFFFFF;text-anchor:middle}
    svg .eng-sub{font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:1px;fill:#FFFFFF;text-anchor:middle}
    svg .wire{fill:none;stroke:#3D2EE0;stroke-width:1.3;opacity:.85}
    svg .foot{font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1.1px;fill:#000000}
  </style>`;
  document.head.insertAdjacentHTML('beforeend', svgStyle);

  const heroDiagram = $('#hero-diagram');
  if(heroDiagram){
    heroDiagram.innerHTML = svgFlow({
      sources:['ERP · Sage / SAP','Fichiers & e-mails'],
      engine:'n8n + IA',
      outputs:['Reporting Power BI','Alertes & archives']
    }, 'hero');
  }

  /* ── Données des workflows ─────────────────────────────────── */
  const WORKFLOWS = [
    {
      company:'Coca-Cola Cobomi', year:'2024',
      title:'Reporting financier automatisé',
      desc:'Des reportings consolidés et à jour sans ressaisie : les données arrivent, les indicateurs se calculent, les écarts sont signalés.',
      tags:['n8n','Power BI','Excel','Sage / SAP'],
      before:'Récupération manuelle des exports ERP, copier-coller dans Excel, mise en forme répétitive et vérification des chiffres à chaque clôture.',
      after:'Un workflow n8n ingère les fichiers ou interroge Sage/SAP, contrôle les données, alimente Power BI et envoie le rapport par e-mail.',
      tools:['n8n','Power BI','Excel / Power Query','Sage','SAP','E-mail','Google Drive'],
      diagram:{sources:['ERP · Sage / SAP','Exports Excel'],engine:'n8n + Power Query',outputs:['Reporting Power BI','Rapport par e-mail']}
    },
    {
      company:'First Moroccan Trading Company', year:'2025',
      title:'Stocks & inventaires',
      desc:'Des mouvements fiables et des écarts d’inventaire expliqués dès leur détection, pas six semaines plus tard.',
      tags:['n8n','ERP','KPI'],
      before:'Saisie et recoupement manuel des fiches de stock, comparaison des inventaires physiques dans Excel, recherche longue de la cause des écarts.',
      after:'Collecte automatique des mouvements ERP, comparaison avec les relevés physiques, calcul et classement des écarts, mise à jour des KPI de stockage.',
      tools:['n8n','Sage / SAP','Excel','Power BI','Scan / Google Sheets'],
      diagram:{sources:['Mouvements ERP','Inventaire physique'],engine:'n8n + règles',outputs:['Écarts justifiés','KPI stockage']}
    },
    {
      company:'Fiduciaire Erraha · Orange', year:'2022 — 2023',
      title:'Comptabilité & fiscalité',
      desc:'Pièces lues et classées par IA, écritures préparées pour validation, bases TVA / IS contrôlées et échéances rappelées.',
      tags:['n8n','IA / OCR','Sage','TVA / IS'],
      before:'Saisie manuelle des pièces, classement des justificatifs, extraction manuelle des bases TVA/IS et suivi des dates limites dans un agenda.',
      after:'L’OCR extrait les données des factures, le workflow contrôle les champs, prépare les écritures vers Sage, calcule les bases fiscales et programme les rappels.',
      tools:['n8n','IA générative (OCR)','Sage','Excel','Google Calendar'],
      diagram:{sources:['Factures & pièces','Écritures Sage'],engine:'IA OCR + n8n',outputs:['Pièces contrôlées','TVA / IS + rappels']}
    },
    {
      company:'Orange', year:'2022',
      title:'Trésorerie & rapprochement bancaire',
      desc:'Une vision claire et quotidienne des encaissements, décaissements et des opérations non rapprochées.',
      tags:['n8n','Banque','Power BI'],
      before:'Import manuel des relevés bancaires, pointage ligne par ligne avec la comptabilité et recherche des écarts.',
      after:'Les relevés sont importés automatiquement et appariés aux écritures selon des règles configurables ; les non-concordances sont remontées et la trésorerie mise à jour.',
      tools:['n8n','Relevés bancaires','Sage / SAP','Excel','Power BI'],
      diagram:{sources:['Relevés bancaires','Comptabilité'],engine:'n8n rapprochement',outputs:['Écarts remontés','Suivi trésorerie']}
    }
  ];

  const stack = $('#stack');
  if(stack){
    stack.innerHTML = WORKFLOWS.map((w,i)=>`
      <div class="card-wrap" id="workflow-${i}">
        <button type="button" class="card rv" data-wf="${i}" aria-label="Voir le détail : ${w.title}">
          <div class="card-media"><div class="ph">${svgFlow(w.diagram, 'wf'+i)}</div></div>
          <div class="card-info">
            <div>
              <div class="card-top"><span>${w.company}</span><span class="yr">${w.year}</span></div>
              <h3>${w.title}</h3>
              <p class="dim">${w.desc}</p>
              <ul class="card-tags">${w.tags.map(t=>`<li>${t}</li>`).join('')}</ul>
            </div>
            <div class="card-cta"><span class="eyebrow">Voir avant / après</span><span>↗</span></div>
          </div>
        </button>
      </div>
    `).join('');
  }

  /* ── Modale avant / après ──────────────────────────────────── */
  const modal = $('#wf-modal');
  if(modal && stack){
    stack.addEventListener('click', (e)=>{
      const btn = e.target.closest('[data-wf]');
      if(!btn) return;
      const w = WORKFLOWS[Number(btn.dataset.wf)];
      if(!w) return;
      $('#m-kicker').textContent = `${w.company} · ${w.year}`;
      $('#m-title').textContent = w.title;
      $('#m-intro').textContent = w.desc;
      $('#m-before').textContent = w.before;
      $('#m-after').textContent = w.after;
      $('#m-tools').innerHTML = w.tools.map(t=>`<li>${t}</li>`).join('');
      modal.showModal();
    });
    $('#m-close').addEventListener('click', ()=> modal.close());
    modal.addEventListener('click', (e)=>{ if(e.target === modal) modal.close(); });
    $('#m-cta').addEventListener('click', ()=> modal.close());
  }
  $('#workflows .btn[href^="#workflow-"]')?.addEventListener('click', ()=>{
    setTimeout(()=> stack?.querySelector('.card')?.click(), 450);
  });

  /* ── HERO LETTER ENTRANCE ──────────────────────────────────── */
  (function heroSplit(){
    if(reduce) return;
    let i = 0;
    $$('.hero-type h1.mask > span').forEach(line=>{
      const nodes = Array.from(line.childNodes);
      line.textContent = '';
      nodes.forEach(node=>{
        if(node.nodeType === 3){
          for(const ch of node.textContent){
            const s = document.createElement('span');
            s.className = 'ltr' + (ch === ' ' ? ' sp' : '');
            s.textContent = ch === ' ' ? '\u00A0' : ch;
            s.style.setProperty('--i', i++);
            line.appendChild(s);
          }
        } else {
          node.classList.add('ltr');
          node.style.setProperty('--i', i++);
          line.appendChild(node);
        }
      });
      line.setAttribute('aria-hidden','false');
    });
  })();

  /* ── SCROLL REVEALS ────────────────────────────────────────── */
  $$('.rv').forEach(el=>{ if(el.getBoundingClientRect().top < innerHeight*0.9) el.classList.add('in'); });
  $$('.hero .mask').forEach(m=> m.classList.add('in'));
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold:0.12, rootMargin:'0px 0px -8% 0px' });
  $$('.rv, .mask').forEach(el=> io.observe(el));

  /* ── COUNT UP ──────────────────────────────────────────────── */
  const cio = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el = e.target, target = parseFloat(el.dataset.count), dur = 1500;
      if(el.hasAttribute('data-plain') || reduce){ cio.unobserve(el); return; }
      let t0 = null;
      const step = (ts)=>{
        if(!t0) t0 = ts;
        const k = Math.min(1,(ts-t0)/dur);
        el.textContent = Math.floor(target * (1 - Math.pow(1-k,3)));
        if(k < 1) requestAnimationFrame(step); else el.textContent = target;
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  }, { threshold:0.5 });
  $$('[data-count]').forEach(el=> cio.observe(el));

  /* ── NAV: hide on scroll down, blur when stuck, progress ───── */
  const nav = $('#nav'), progress = $('#progress');
  let last = 0;
  addEventListener('scroll', ()=>{
    const y = scrollY;
    nav.classList.toggle('stuck', y > 40);
    nav.classList.toggle('hide', y > last && y > 400 && !$('#menu').classList.contains('open'));
    if(progress){
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      progress.style.width = Math.min(100, y / max * 100) + '%';
    }
    last = y;
  }, { passive:true });

  /* ── LÉGER PARALLAXE SUR LES DIAGRAMMES ────────────────────── */
  if(!reduce && stack){
    stack.addEventListener('pointermove', e=>{
      const media = e.target.closest('.card-media');
      if(!media) return;
      const r = media.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - .5;
      const dy = (e.clientY - r.top) / r.height - .5;
      const svg = media.querySelector('svg');
      if(svg) svg.style.transform = `translate(${dx*12}px, ${dy*10}px)`;
    });
    stack.addEventListener('pointerleave', ()=>{
      $$('.card-media svg', stack).forEach(s=> s.style.transform = '');
    });
  }

  /* ── ACTIVE LINK ───────────────────────────────────────────── */
  const secs = ['top','studio','services','workflows','parcours','contact'].map(id=> document.getElementById(id)).filter(Boolean);
  const sio = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      $$('.nav-links a').forEach(a=> a.classList.toggle('on', a.getAttribute('href') === '#'+e.target.id));
    });
  }, { threshold:0.35 });
  secs.forEach(s=> sio.observe(s));

  /* ── MOBILE MENU ───────────────────────────────────────────── */
  const burger = $('#burger'), menu = $('#menu');
  if(burger && menu){
    burger.addEventListener('click', ()=>{
      const open = menu.classList.toggle('open');
      burger.classList.toggle('x', open);
      burger.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('#menu a').forEach(a=> a.addEventListener('click', ()=>{
      menu.classList.remove('open'); burger.classList.remove('x');
      burger.setAttribute('aria-expanded','false'); menu.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
    }));
  }

  /* ── ACCORDÉON ─────────────────────────────────────────────── */
  $$('#svcList .svc').forEach((svc,i)=>{
    const head = $('.svc-head', svc);
    head.setAttribute('aria-expanded','false');
    head.addEventListener('click', ()=>{
      const wasOpen = svc.classList.contains('open');
      $$('#svcList .svc').forEach(s=>{ s.classList.remove('open'); $('.svc-head',s).setAttribute('aria-expanded','false'); });
      if(!wasOpen){ svc.classList.add('open'); head.setAttribute('aria-expanded','true'); }
    });
    if(i === 0){ svc.classList.add('open'); head.setAttribute('aria-expanded','true'); }
  });

  /* ── HORLOGE LOCALE & ANNÉE ────────────────────────────────── */
  const TZ = 'Africa/Casablanca', CITY = 'Berrechid';
  const c1 = $('#clock'), c2 = $('#clock2');
  function clock(){
    const t = new Date().toLocaleTimeString('en-GB', { timeZone: TZ, hour12:false });
    if(c1) c1.textContent = CITY + ' — ' + t;
    if(c2) c2.textContent = t;
  }
  clock(); setInterval(clock, 1000);
  const yr = $('#yr'); if(yr) yr.textContent = new Date().getFullYear();

  /* ── COPIE DE L'E-MAIL ─────────────────────────────────────── */
  const copy = $('#copy-mail'), toast = $('#toast');
  let timer;
  copy?.addEventListener('click', async ()=>{
    const mail = 'youssefssadad453@gmail.com';
    try{ await navigator.clipboard.writeText(mail); }
    catch(e){ window.location.href = 'mailto:' + mail; return; }
    toast.textContent = 'E-mail copié : ' + mail;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(()=> toast.classList.remove('show'), 3200);
  });

  /* ── SMOOTH ANCHORS ────────────────────────────────────────── */
  $$('a[href^="#"]').forEach(a=> a.addEventListener('click', e=>{
    const t = document.querySelector(a.getAttribute('href'));
    if(!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 60, behavior: reduce ? 'auto' : 'smooth' });
  }));
})();
