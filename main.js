(function(){
  "use strict";
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s,c)=> (c||document).querySelector(s);
  const $$ = (s,c)=> Array.from((c||document).querySelectorAll(s));

  /* ── ENTRÉE DIRECTE : aucune page de chargement, le site est visible immédiatement ── */
  document.body.classList.add('ready');
  document.body.style.overflow = '';

  /* ── Diagrammes de flux dessinés sur mesure ────────────────── */
  function svgFlow(d, uid){
    const marker = `arr-${uid}`;
    const box = (x,y,w,h,label,cls,delay,dx,dy)=>`
      <g class="wf-node" style="--d:${delay}s;--dx:${dx}px;--dy:${dy}px">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${cls}"/>
        <text x="${x+12}" y="${y+h/2+4}" class="lbl">${label}</text>
      </g>`;
    const wire = (path, delay, px, py)=>`
      <path d="${path}" class="wire" marker-end="url(#${marker})"/>
      <path d="${path}" class="wf-pulse" pathLength="100" style="--d:${delay}s"/>
      <circle class="wf-pin" cx="${px}" cy="${py}" r="3.2" style="--d:${delay}s"/>`;
    return `<svg viewBox="0 0 520 292" role="img" aria-label="Diagramme : ${d.sources.join(' et ')} vers ${d.outputs.join(' et ')} via ${d.engine}">
      <defs>
        <marker id="${marker}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#023E8A"/>
        </marker>
      </defs>
      <line x1="16" y1="42" x2="504" y2="42" stroke="#000000" stroke-opacity=".16" stroke-width="1"/>
      <text x="20" y="28" class="head">SOURCES</text>
      <text x="200" y="28" class="head">MOTEUR</text>
      <text x="366" y="28" class="head">SORTIES</text>

      ${wire('M168 88 H182 V128 H198', 0, 168, 88)}
      ${wire('M168 168 H182 V128 H198', 0.5, 168, 168)}

      ${box(20,64,148,48,d.sources[0],'n-src',0,-7,-8)}
      ${box(20,144,148,48,d.sources[1],'n-src',0.5,-7,8)}

      <g class="wf-node wf-engine" style="--d:1.55s;--dx:0px;--dy:-9px">
        <rect x="200" y="88" width="136" height="80" rx="10" class="n-engine"/>
        <text x="268" y="121" class="eng-title">${d.engine}</text>
        <text x="268" y="143" class="eng-sub">TRAITEMENT AUTONOME</text>
      </g>

      ${wire('M336 128 H352 V88 H366', 2.05, 366, 88)}
      ${wire('M336 128 H352 V168 H366', 2.5, 366, 168)}

      ${box(366,64,134,48,d.outputs[0],'n-out',2.65,7,-8)}
      ${box(366,144,134,48,d.outputs[1],'n-out',3.1,7,8)}

      <line x1="16" y1="232" x2="504" y2="232" stroke="#000000" stroke-opacity=".16" stroke-width="1"/>
      <text x="260" y="260" class="foot" text-anchor="middle">DÉCLENCHEMENT AUTOMATIQUE · CONTROLES · JOURNAL D'EXÉCUTION</text>
    </svg>`;
  }

  const svgStyle = `<style>
    svg .head{font-family:'Archivo',sans-serif;font-size:11px;font-weight:600;letter-spacing:1px;fill:#000000}
    svg .lbl{font-family:'Archivo',sans-serif;font-size:11.5px;font-weight:500;letter-spacing:.2px;fill:#000000}
    svg .n-src{fill:#FFFFFF;stroke:#C6DAEE;stroke-width:1.2}
    svg .n-out{fill:#D3E3F3;stroke:#023E8A;stroke-width:1.2}
    svg .n-engine{fill:#023E8A;stroke:#9B4DCA;stroke-width:1.5}
    svg .eng-title{font-family:'Archivo',sans-serif;font-size:12px;font-weight:600;letter-spacing:.2px;fill:#FFFFFF;text-anchor:middle}
    svg .eng-sub{font-family:'Archivo',sans-serif;font-size:10px;font-weight:600;letter-spacing:.7px;fill:#FFFFFF;text-anchor:middle}
    svg .wire{fill:none;stroke:#023E8A;stroke-width:1.3;opacity:.85}
    svg .foot{font-family:'Archivo',sans-serif;font-size:10.5px;font-weight:600;letter-spacing:.7px;fill:#000000}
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
  const CO_ICONS = {
    'First Moroccan Trading Company':'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4L42 14V34L24 44L6 34V14Z" fill="#F0F6FC" stroke="#023E8A" stroke-width="1.8"/><text x="24" y="28" font-family="Archivo,sans-serif" font-size="10.5" font-weight="800" fill="#023E8A" text-anchor="middle">FMTC</text></svg>',
    'Coca-Cola Cobomi':'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#F40009"/><text x="24" y="20" font-family="Archivo,sans-serif" font-style="italic" font-size="8.8" font-weight="700" fill="#fff" text-anchor="middle">Coca-Cola</text><path d="M9 32C15 25 21 36 27 28C32 22 36 28 40 30" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
    'Fiduciaire Erraha':'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="6" width="36" height="36" rx="9" fill="#F6F9FD" stroke="#7BA4D0" stroke-width="1.6"/><path d="M24 12V32M14 18H34M18 18L14 27H22ZM30 18L26 27H34ZM16 33H32" fill="none" stroke="#16161A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'Orange':'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="3" fill="#FF7900"/><text x="24" y="29" font-family="Archivo,sans-serif" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">orange</text></svg>',
    'ENCG Dakhla':'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4L40 10V25C40 34 33 40 24 44C15 40 8 34 8 25V10Z" fill="#F0F6FC" stroke="#023E8A" stroke-width="1.8"/><text x="24" y="26" font-family="Archivo,sans-serif" font-size="10.5" font-weight="800" fill="#023E8A" text-anchor="middle">ENCG</text><text x="24" y="35" font-family="Archivo,sans-serif" font-size="6.2" fill="#585861" text-anchor="middle" letter-spacing="1">DAKHLA</text></svg>'
  };
  const coMark = name => {
    const found = Object.keys(CO_ICONS).find(k => name.includes(k));
    return found ? `<span class="co-mark">${CO_ICONS[found]}</span>` : '';
  };

  const WORKFLOWS = [
    {
      company:'Coca-Cola Cobomi', year:'2024',
      title:'Reporting financier automatisé',
      desc:'Les reportings sont consolidés et mis à jour sans ressaisie : les données arrivent, les indicateurs se calculent et les écarts sont signalés.',
      tags:['n8n','Power BI','Excel','Sage / SAP'],
      before:'Récupération manuelle des exports ERP, copier-coller dans Excel, mise en forme répétitive et vérification des chiffres en fin de mois.',
      after:'Un workflow n8n importe les fichiers ou interroge Sage et SAP, vérifie les données, alimente Power BI et envoie le rapport par e-mail.',
      gain:"Pour l'équipe : plus de copier-coller en fin de mois · reporting prêt dès l'arrivée des données",
      tools:['n8n','Power BI','Excel / Power Query','Sage','SAP','E-mail','Google Drive'],
      diagram:{sources:['ERP · Sage / SAP','Exports Excel'],engine:'n8n + Power Query',outputs:['Reporting Power BI','Rapport par e-mail']}
    },
    {
      company:'First Moroccan Trading Company', year:'2025',
      title:'Stocks & inventaires',
      desc:"Les mouvements sont suivis avec fiabilité et les écarts d'inventaire sont expliqués dès leur détection.",
      tags:['n8n','ERP','KPI'],
      before:'Saisie et recoupement manuel des fiches de stock, comparaison des inventaires physiques dans Excel et recherche longue de la cause des écarts.',
      after:'Collecte automatique des mouvements ERP, comparaison avec les relevés physiques, calcul et classement des écarts, mise à jour des indicateurs de stockage.',
      gain:"Pour l'équipe : écarts classés automatiquement · indicateurs à jour sans ressaisie",
      tools:['n8n','Sage / SAP','Excel','Power BI','Scan / Google Sheets'],
      diagram:{sources:['Mouvements ERP','Inventaire physique'],engine:'n8n + règles',outputs:['Écarts justifiés','KPI stockage']}
    },
    {
      company:'Fiduciaire Erraha · Orange', year:'2022 — 2023',
      title:'Comptabilité & fiscalité',
      desc:'Les pièces sont lues et classées par IA, les écritures sont préparées pour validation, les bases TVA et IS sont vérifiées et les échéances rappelées.',
      tags:['n8n','IA / OCR','Sage','TVA / IS'],
      before:'Saisie manuelle des pièces, classement des justificatifs, extraction manuelle des bases TVA et IS et suivi des dates limites dans un agenda.',
      after:"L'OCR extrait les données des factures, le workflow vérifie les champs, prépare les écritures vers Sage, calcule les bases fiscales et programme les rappels.",
      gain:"Pour l'équipe : pièces lues et vérifiées automatiquement · échéances TVA et IS rappelées",
      tools:['n8n','IA générative (OCR)','Sage','Excel','Google Calendar'],
      diagram:{sources:['Factures & pièces','Écritures Sage'],engine:'IA OCR + n8n',outputs:['Pièces controlées','TVA / IS + rappels']}
    },
    {
      company:'Orange', year:'2022',
      title:'Trésorerie & rapprochement bancaire',
      desc:'Une vision claire et quotidienne des encaissements, décaissements et opérations non rapprochées.',
      tags:['n8n','Banque','Power BI'],
      before:'Import manuel des relevés bancaires, pointage ligne par ligne avec la comptabilité et recherche des écarts.',
      after:'Les relevés sont importés automatiquement et appariés aux écritures selon des règles configurables ; les écarts sont remontés et la trésorerie est mise à jour.',
      gain:"Pour l'équipe : pointage automatisé · anomalies remontées le jour même",
      tools:['n8n','Relevés bancaires','Sage / SAP','Excel','Power BI'],
      diagram:{sources:['Relevés bancaires','Comptabilité'],engine:'n8n rapprochement',outputs:['Écarts remontés','Suivi trésorerie']}
    }
  ];

  const stack = $('#stack');
  if(stack){
    stack.innerHTML = WORKFLOWS.map((w,i)=>`
      <div class="card-wrap" id="workflow-${i}">
        <button type="button" class="card rv" data-wf="${i}" aria-label="Voir le détail du workflow : ${w.title}">
          <div class="card-media"><div class="ph">${svgFlow(w.diagram, 'wf'+i)}</div></div>
          <div class="card-info">
            <div>
              <div class="card-top"><span>${coMark(w.company)}${w.company}</span><span class="yr">${w.year}</span></div>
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
      $('#m-kicker').innerHTML = `${coMark(w.company)}<span>${w.company} · ${w.year}</span>`;
      $('#m-title').textContent = w.title;
      $('#m-intro').textContent = w.desc;
      $('#m-before').textContent = w.before;
      $('#m-after').textContent = w.after;
      $('#m-gain').textContent = w.gain;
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
    $$('.hero-type .display.mask > span').forEach(line=>{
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
  const toTop = $('#to-top');
  toTop?.addEventListener('click', ()=> window.scrollTo({ top:0, behavior: reduce ? 'auto' : 'smooth' }));
  addEventListener('scroll', ()=>{
    const y = scrollY;
    nav.classList.toggle('stuck', y > 40);
    nav.classList.toggle('hide', y > last && y > 400 && !$('#menu').classList.contains('open'));
    toTop?.classList.toggle('show', y > 700);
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
  const secs = ['top','studio','services','workflows','expriences','formation','contact'].map(id=> document.getElementById(id)).filter(Boolean);
  const sio = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      $$('.nav-links a').forEach(a=> a.classList.toggle('on', a.getAttribute('href') === '#'+e.target.id));
    });
  }, { threshold:0.35 });
  secs.forEach(s=> sio.observe(s));

  /* ── CHAPITRES ÉMOTIONNELS : repère vivant de l'étape en cours ── */
  const hud = $('#chapter-hud');
  const chapters = $$('[data-chapter][data-emotion]').filter(el => el.classList.contains('section') || el.tagName === 'FOOTER' || el.classList.contains('hero'));
  if(hud){
    const hudN = hud.querySelector('.ch-n'), hudE = hud.querySelector('.ch-e');
    let current = '';
    const setChapter = el => {
      if(!el || el.dataset.chapter === current) return;
      current = el.dataset.chapter;
      if(hudN) hudN.textContent = current;
      if(hudE) hudE.textContent = el.dataset.emotion;
      hud.style.setProperty('--ch', getComputedStyle(el).getPropertyValue('--ch').trim() || '#023E8A');
    };
    setChapter(chapters[0]);
    const syncChapter = () => {
      const mark = scrollY + innerHeight * .42;
      let active = chapters[0];
      for(const c of chapters){ if(c.offsetTop <= mark) active = c; }
      setChapter(active);
    };
    syncChapter();
    addEventListener('scroll', syncChapter, { passive:true });
    addEventListener('resize', syncChapter, { passive:true });
  }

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
  const TZ = 'Africa/Casablanca', CITY = 'Casablanca';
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
    const mail = 'youssefsedad453@gmail.com';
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

  /* ── 3D : inclinaison physique amortie (apple-design : part de la valeur affichée, interrompable) ── */
  if(!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches){
    function tilt3d(el, maxX, maxY, shift){
      const st = {rx:0, ry:0, px:0, py:0, tx:0, ty:0, tpx:0, tpy:0, raf:0};
      function frame(){
        // amortissement critique : pas de rebond, départ de la position réelle à l'écran
        st.rx += (st.tx - st.rx) * .16;
        st.ry += (st.ty - st.ry) * .16;
        st.px += (st.tpx - st.px) * .16;
        st.py += (st.tpy - st.py) * .16;
        el.style.setProperty('--rx', st.rx.toFixed(2) + 'deg');
        el.style.setProperty('--ry', st.ry.toFixed(2) + 'deg');
        if(shift){
          el.style.setProperty('--px', st.px.toFixed(2) + 'px');
          el.style.setProperty('--py', st.py.toFixed(2) + 'px');
        }
        const done = Math.abs(st.tx-st.rx) < .02 && Math.abs(st.ty-st.ry) < .02 &&
                     (!shift || (Math.abs(st.tpx-st.px) < .05 && Math.abs(st.tpy-st.py) < .05));
        if(done){
          st.raf = 0;
          if(st.tx === 0 && st.ty === 0){
            el.style.removeProperty('--rx'); el.style.removeProperty('--ry');
            if(shift){ el.style.removeProperty('--px'); el.style.removeProperty('--py'); }
          }
        } else st.raf = requestAnimationFrame(frame);
      }
      function kick(){ if(!st.raf) st.raf = requestAnimationFrame(frame); }
      el.addEventListener('pointermove', e=>{
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        st.tx = -y * maxX; st.ty = x * maxY;
        st.tpx = x * (shift || 0); st.tpy = y * (shift || 0);
        kick();
      });
      el.addEventListener('pointerleave', ()=>{
        st.tx = 0; st.ty = 0; st.tpx = 0; st.tpy = 0; kick();
      });
    }
    $$('#stack .card').forEach(c=> tilt3d(c, 7, 9, 10));
  }

  /* ── SURVOL DE L'ÉCRITURE : halo d'encre couleur qui suit le curseur ── */
  const inkSel = [
    '.hero-tag', '.hero-note', '.hero-meta .coords', '.hero-meta .avail',
    '.lede', '.promise-side .dim', '.card-info p.dim', '.svc-inner p',
    '.step p', '.benefit p', '.statement blockquote', '.cta .sub',
    '.case-cols p', '.case-cols li', '.mgr p', '.m-col p', '.f-grid p',
    '.promise-title', '.cta h2', '.card-info h3', '.svc-head .ttl',
    '.step h3', '.benefit h3', '.tool-logo .tl-name', '.work-name',
    '.f-mail', '.f-grid li a', '.f-grid h5', '.eyebrow', '.chapter-cue',
    '.tags li', '.card-tags li', '.exp .org', '.sns a', '.f-bot span'
  ].join(', ');
  const inkEls = $$(inkSel);
  inkEls.forEach(el => el.classList.add('ink-hov'));
  if(!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches){
    let activeInk = null;
    addEventListener('pointermove', e=>{
      const el = e.target.closest('.ink-hov');
      if(activeInk && activeInk !== el){
        activeInk.style.removeProperty('--mx');
        activeInk.style.removeProperty('--my');
        activeInk = null;
      }
      if(!el) return;
      activeInk = el;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive:true });
  }

  /* ── FLUX DU SITE : retour immédiat dès l'appui (apple-design §1) ── */
  const fluxSteps = $$('.flux-step');
  const fluxDetail = $('#flux-detail');
  const fluxTexts = [
    "01 · Comprendre : j'identifie le besoin, les écarts et les règles de controle avant toute automatisation.",
    "02 · Collecter : les exports ERP, fichiers Excel et relevés arrivent sans ressaisie manuelle.",
    "03 · Automatiser : n8n nettoie, vérifie et transmet les données selon des règles fiables.",
    "04 · Enrichir par l'IA : OCR, lecture des pièces et synthèse, toujours avec validation humaine.",
    "05 · Piloter : Power BI et les indicateurs montrent l'état réel des opérations à tout moment.",
    "06 · Livrer & alerter : rapports PDF, e-mails et alertes WhatsApp partent dès qu'un écart apparaît."
  ];
  if(fluxSteps.length){
    const selectFlux = i => {
      fluxSteps.forEach((s,k)=> s.classList.toggle('on', k === i));
      if(fluxDetail) fluxDetail.textContent = fluxTexts[i] || '';
    };
    fluxSteps.forEach((btn,i)=>{
      btn.addEventListener('pointerdown', ()=> selectFlux(i), {passive:true});
      btn.addEventListener('click', ()=> selectFlux(i));
    });
  }

  /* ── PORTRAIT À DROITE : tuiles qui se détachent et se rattachent en boucle ── */
  (function portraitHero(){
    const hero = $('.hero'), visual = $('#heroVisual'), slot = $('#heroSlot'),
          box = $('#portraitTiles'), scene = $('#portraitScene');
    if(!hero || !visual || !box || !scene) return;

    /* Calage de la photo : à droite sur PC, posée sur le paragraphe en téléphone */
    const mq = matchMedia('(max-width:860px)');
    const layout = () => {
      if(!slot) return;
      const hr = hero.getBoundingClientRect();
      const note = mq.matches ? $('.hero-note') : null;
      const r = (note || slot).getBoundingClientRect();
      const pad = 16;
      const availW = Math.max(0, r.width - pad * 2);
      const availH = Math.max(0, r.height - pad * 2);
      const w = note ? Math.min(availW * .68, 230) : Math.min(availW, availH * 544 / 1070);
      const h = w * 1070 / 544;
      visual.style.setProperty('--vx', (r.left - hr.left + r.width / 2).toFixed(1) + 'px');
      visual.style.setProperty('--vy', (r.top - hr.top + r.height / 2 + (note ? h * .10 : 0)).toFixed(1) + 'px');
      visual.style.setProperty('--vw', w.toFixed(1) + 'px');
      visual.style.setProperty('--vh', h.toFixed(1) + 'px');
    };
    layout();
    addEventListener('resize', layout, { passive:true });
    document.fonts?.ready.then(layout);

    /* Découpe de la photo en petits carrés (8 × 16) */
    const COLS = 8, ROWS = 16, tiles = [];
    for(let r = 0; r < ROWS; r++){
      for(let c = 0; c < COLS; c++){
        const el = document.createElement('div');
        el.className = 'portrait-tile';
        el.style.width = (100 / COLS) + '%';
        el.style.height = (100 / ROWS) + '%';
        el.style.left = (c * 100 / COLS) + '%';
        el.style.top = (r * 100 / ROWS) + '%';
        el.style.backgroundImage = 'url("hero-youssef.webp")';
        el.style.backgroundSize = (COLS * 100) + '% ' + (ROWS * 100) + '%';
        el.style.backgroundPosition = (c * 100 / (COLS - 1)) + '% ' + (r * 100 / (ROWS - 1)) + '%';
        box.appendChild(el);
        tiles.push({ el, c, r, p:0, from:0, to:0, t0:0, delay:0,
                     dx:0, dy:0, dz:0, rx:0, ry:0, rz:0, dir:1, last:'', lastOp:'' });
      }
    }

    /* Éparpillement 3D + tours complets (nouveau à chaque détachement) */
    const scatter = () => {
      for(const t of tiles){
        const ang = Math.atan2(t.r - (ROWS - 1) / 2, t.c - (COLS - 1) / 2);
        const spread = 14 + Math.random() * 22;
        t.dx = Math.cos(ang) * spread + (Math.random() - .5) * 12 + 8;
        t.dy = Math.sin(ang) * spread + (Math.random() - .5) * 14;
        t.dz = (Math.random() - .5) * 90;
        if(t.dx < -18) t.dx = -18;
        t.dir = Math.random() < .5 ? -1 : 1;
        const turns = 360 * (1 + Math.floor(Math.random() * 2));
        t.rx = t.dir * turns;
        t.ry = -t.dir * turns;
        t.rz = t.dir * turns;
      }
    };

    const DUR = 1350;
    const easeInOut = x => x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3) / 2;
    let opOn = .84, opOff = .05;
    const readOpacity = () => {
      const st = getComputedStyle(visual);
      opOn = parseFloat(st.getPropertyValue('--op-on')) || .84;
      opOff = parseFloat(st.getPropertyValue('--op-off')) || .05;
      for(const t of tiles){ t.last = ''; t.lastOp = ''; apply(t); }
    };

    /* Moteur unique : rotation continue + aller-retour des carrés vers la photo */
    let spin = 0, spinTarget = 0, assembling = false, raf = 0, last = 0;
    const apply = (t) => {
      const p = t.p;
      const rz = t.rz*p + spin*t.dir;
      const key = p.toFixed(3) + '|' + rz.toFixed(1);
      if(key !== t.last){
        t.last = key;
        const s = t.el.style;
        s.transform =
          'translate3d(' + (t.dx*p).toFixed(1) + 'px,' + (t.dy*p).toFixed(1) + 'px,' + (t.dz*p).toFixed(1) + 'px)' +
          ' rotateX(' + (t.rx*p).toFixed(1) + 'deg) rotateY(' + (t.ry*p).toFixed(1) + 'deg)' +
          ' rotateZ(' + rz.toFixed(1) + 'deg) scale(' + (1 - .18*p).toFixed(3) + ')';
        const op = (opOn * (1 - p) + opOff * p).toFixed(3);
        if(op !== t.lastOp){ t.lastOp = op; s.opacity = op; }
      }
    };
    readOpacity();
    addEventListener('resize', readOpacity, { passive:true });
    const frame = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if(assembling){
        spin += (spinTarget - spin) * Math.min(1, dt / 300);
        if(Math.abs(spinTarget - spin) < .5) spin = spinTarget;
      } else {
        spin += 55 * dt / 1000;
        if(spin > 36000) spin -= 36000;
      }
      for(const t of tiles){
        const elapsed = now - t.t0 - t.delay;
        if(elapsed >= 0){
          t.p = t.from + (t.to - t.from) * easeInOut(Math.min(1, elapsed / DUR));
        }
        apply(t);
      }
      raf = (reduce || document.hidden) ? 0 : requestAnimationFrame(frame);
    };
    const start = () => {
      if(!raf && !reduce && !document.hidden){
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    /* Cycle automatique : photo → carrés qui tournent → photo… sans bouton */
    let timer = 0;
    const attach = (initial) => {
      visual.classList.add('assembled');
      assembling = true;
      const now = performance.now();
      for(const t of tiles){
        t.from = t.p; t.to = 0; t.t0 = now;
        t.delay = initial ? 0 : Math.random() * 240;
      }
      spinTarget = initial ? 0 : Math.ceil((spin + 360) / 360) * 360;
      if(initial){
        for(const t of tiles) apply(t);
      } else {
        start();
      }
      timer = setTimeout(detach, reduce ? 0 : 3600);
    };
    const detach = () => {
      visual.classList.remove('assembled');
      assembling = false;
      spinTarget = 0;
      scatter();
      const now = performance.now();
      for(const t of tiles){
        t.from = t.p; t.to = 1; t.t0 = now;
        t.delay = Math.hypot(t.dx, t.dy) / 950 * 1000 + Math.random() * 120;
      }
      start();
      timer = setTimeout(() => attach(false), reduce ? 0 : 3000);
    };
    if(reduce){
      visual.classList.add('assembled');
      for(const t of tiles) apply(t);
    } else {
      const begin = () => { clearTimeout(timer); attach(true); };
      if(document.body.classList.contains('ready')){
        setTimeout(begin, 160);
      } else {
        const obs = new MutationObserver(() => {
          if(document.body.classList.contains('ready')){
            obs.disconnect();
            setTimeout(begin, 160);
          }
        });
        obs.observe(document.body, { attributes:true, attributeFilter:['class'] });
      }
      document.addEventListener('visibilitychange', () => {
        clearTimeout(timer);
        if(!document.hidden){ attach(true); start(); }
      });
    }

    /* Inclinaison 3D amortie au survol + dérive douce au scroll */
    if(!reduce){
      const t = { rx:4, ry:-6, tx:4, ty:-6 };
      let raf = 0;
      const frame = () => {
        t.rx += (t.tx - t.rx) * .14;
        t.ry += (t.ty - t.ry) * .14;
        scene.style.setProperty('--tx', t.rx.toFixed(2) + 'deg');
        scene.style.setProperty('--ty', t.ry.toFixed(2) + 'deg');
        raf = (Math.abs(t.tx - t.rx) > .02 || Math.abs(t.ty - t.ry) > .02) ? requestAnimationFrame(frame) : 0;
      };
      const kick = () => { if(!raf) raf = requestAnimationFrame(frame); };
      hero.addEventListener('pointermove', e => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        t.ty = -6 + x * 10;
        t.tx = 4 - y * 7;
        kick();
      }, { passive:true });
      hero.addEventListener('pointerleave', () => { t.tx = 4; t.ty = -6; kick(); });

      let scrollRaf = 0;
      const onScroll = () => {
        if(scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = 0;
          const y = Math.min(Math.max(window.scrollY, 0), 900);
          if(y < 900) scene.style.setProperty('--py', (y * .12).toFixed(1) + 'px');
        });
      };
      addEventListener('scroll', onScroll, { passive:true });
    }
  })();
})();

/* ══ COUCHE CINÉMATOGRAPHIQUE ADDITIVE (rien d'existant n'est modifié) ══ */
(function cinematicLayer(){
  if(document.querySelector('.cine-layer')) return;
  const layer = document.createElement('div');
  layer.className = 'cine-layer';
  layer.setAttribute('aria-hidden','true');
  layer.innerHTML = '<div class="cine-grain"></div><div class="cine-beam"></div><div class="cine-vignette"></div><div class="cine-cut"></div>';
  document.body.appendChild(layer);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* Caméra amortie : la lumière suit le défilement avec inertie (e^-dt/120) */
  const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
  let s = 0, goal = 0, last = 0, raf = 0;
  const frame = now => {
    const dt = Math.min(now - last, 50); last = now;
    s += (goal - s) * (1 - Math.exp(-dt / 120));
    layer.style.setProperty('--cine-p', s.toFixed(4));
    layer.style.setProperty('--cine-x', (18 + s * 62).toFixed(1) + '%');
    layer.style.setProperty('--cine-y', (14 + Math.sin(s * Math.PI * 2) * 9).toFixed(1) + '%');
    if(Math.abs(goal - s) > .0002) raf = requestAnimationFrame(frame);
    else { s = goal; raf = 0; }
  };
  const sync = () => {
    goal = Math.min(1, Math.max(0, scrollY / maxScroll()));
    if(!raf){ last = performance.now(); raf = requestAnimationFrame(frame); }
  };
  addEventListener('scroll', sync, { passive:true });
  addEventListener('resize', sync, { passive:true });
  sync();

  /* Coupe lumineuse au passage d'un chapitre, comme un fondu au montage */
  const chs = Array.from(document.querySelectorAll('[data-chapter][data-emotion]')).filter(el => el.classList.contains('section') || el.tagName === 'FOOTER' || el.classList.contains('hero'));
  let prev = '';
  const watch = () => {
    const mark = scrollY + innerHeight * .42;
    let active = chs[0];
    for(const c of chs){ if(c.offsetTop <= mark) active = c; }
    const id = active ? active.dataset.chapter : '';
    if(prev && id && id !== prev){
      layer.classList.remove('cut');
      void layer.offsetWidth;
      layer.classList.add('cut');
    }
    prev = id;
  };
  addEventListener('scroll', watch, { passive:true });
  watch();
})();
