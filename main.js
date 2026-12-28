(function(){
  "use strict";
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s,c)=> (c||document).querySelector(s);
  const $$ = (s,c)=> Array.from((c||document).querySelectorAll(s));

  /* ── PRELOADER : compteur 0 → 100 % puis entrée dans le site ── */
  (function preloader(){
    const pre = $('#pre'), num = $('#pre-num'), bar = $('#pre .bar'), line = $('#pre .pre-line span');
    const finish = ()=>{
      document.body.classList.add('ready');
      document.body.style.overflow = '';
      if(pre) pre.classList.add('done');
    };
    if(!pre || reduce){ if(pre) pre.remove(); finish(); return; }
    document.body.style.overflow = 'hidden';
    let p = 0;
    const tick = setInterval(()=>{
      p = Math.min(100, p + Math.random()*14 + 4);
      const v = Math.floor(p);
      num.textContent = v;
      if(bar) bar.style.width = p + '%';
      if(line) line.style.width = p + '%';
      if(p >= 100){
        clearInterval(tick);
        num.textContent = '100';
        if(bar) bar.style.width = '100%';
        if(line) line.style.width = '100%';
        setTimeout(finish, 320);
      }
    }, 90);
    setTimeout(()=>{ if(!pre.classList.contains('done')) finish(); }, 4000);
  })();

  /* ── Diagrammes de flux multicolores dessinés sur mesure ───── */
  function svgFlow(d, uid){
    const mk = (name, color)=>`
      <marker id="arr-${uid}-${name}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="${color}"/>
      </marker>`;
    const box = (x,y,w,h,label,cls,delay,dx,dy,accent)=>`
      <g class="wf-node" style="--d:${delay}s;--dx:${dx}px;--dy:${dy}px">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${cls}" ${accent ? `style="stroke:${accent}"` : ''}/>
        <text x="${x+12}" y="${y+h/2+4}" class="lbl">${label}</text>
      </g>`;
    const wire = (path, delay, px, py, color, name)=>`
      <path d="${path}" class="wire" style="stroke:${color};stroke-opacity:.55" marker-end="url(#arr-${uid}-${name})"/>
      <path d="${path}" class="wf-pulse" pathLength="100" style="--d:${delay}s;stroke:${color}"/>
      <circle class="wf-pin" cx="${px}" cy="${py}" r="3.4" style="--d:${delay}s;fill:${color}"/>`;

    return `<svg viewBox="0 0 520 292" role="img" aria-label="Diagramme : ${d.sources.join(' et ')} vers ${d.outputs.join(' et ')} via ${d.engine}">
      <defs>
        ${mk('s1','#10B981')}
        ${mk('s2','#06B6D4')}
        ${mk('o1','#F59E0B')}
        ${mk('o2','#16A34A')}
      </defs>
      <line x1="16" y1="42" x2="504" y2="42" stroke="#000000" stroke-opacity=".16" stroke-width="1"/>
      <text x="20" y="28" class="head">SOURCES</text>
      <text x="200" y="28" class="head">MOTEUR</text>
      <text x="366" y="28" class="head">SORTIES</text>

      ${wire('M168 88 H182 V128 H198', 0,   168, 88,  '#10B981', 's1')}
      ${wire('M168 168 H182 V128 H198', 0.5, 168, 168, '#06B6D4', 's2')}

      ${box(20,64,148,48,d.sources[0],'n-src',0,  -7,-8,'#10B981')}
      ${box(20,144,148,48,d.sources[1],'n-src',0.5,-7,8, '#06B6D4')}

      <g class="wf-node wf-engine" style="--d:1.55s;--dx:0px;--dy:-9px">
        <rect x="200" y="88" width="136" height="80" rx="10" class="n-engine"/>
        <text x="268" y="121" class="eng-title">${d.engine}</text>
        <text x="268" y="143" class="eng-sub">TRAITEMENT AUTONOME</text>
      </g>

      ${wire('M336 128 H352 V88 H366',  2.05, 366, 88,  '#F59E0B', 'o1')}
      ${wire('M336 128 H352 V168 H366', 2.5,  366, 168, '#16A34A', 'o2')}

      ${box(366,64,134,48,d.outputs[0],'n-out',2.65,7,-8,'#F59E0B')}
      ${box(366,144,134,48,d.outputs[1],'n-out',3.1, 7,8, '#16A34A')}

      <line x1="16" y1="232" x2="504" y2="232" stroke="#000000" stroke-opacity=".16" stroke-width="1"/>
      <text x="260" y="260" class="foot" text-anchor="middle">DÉCLENCHEMENT AUTOMATIQUE · CONTROLES · JOURNAL D'EXÉCUTION</text>
    </svg>`;
  }

  const svgStyle = `<style>
    svg .head{font-family:'JetBrains Mono',monospace;font-size:9.5px;letter-spacing:1.4px;fill:#000000}
    svg .lbl{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.3px;fill:#000000}
    svg .n-src{fill:#FFFFFF;stroke-width:1.6}
    svg .n-out{fill:#FFFFFF;stroke-width:1.6}
    svg .n-engine{fill:#3232D2;stroke:#7C5CFF;stroke-width:1.8}
    svg .eng-title{font-family:'JetBrains Mono',monospace;font-size:10.5px;font-weight:500;letter-spacing:.3px;fill:#FFFFFF;text-anchor:middle}
    svg .eng-sub{font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:1px;fill:#FFFFFF;text-anchor:middle}
    svg .wire{fill:none;stroke-width:1.6;stroke-linecap:round}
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
  const CO_ICONS = {
    'First Moroccan Trading Company':'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4L42 14V34L24 44L6 34V14Z" fill="#F1F1FE" stroke="#3232D2" stroke-width="1.8"/><text x="24" y="28" font-family="Arial,sans-serif" font-size="10.5" font-weight="800" fill="#3232D2" text-anchor="middle">FMTC</text></svg>',
    'Coca-Cola Cobomi':'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#F40009"/><text x="24" y="20" font-family="Georgia,serif" font-style="italic" font-size="8.8" font-weight="700" fill="#fff" text-anchor="middle">Coca-Cola</text><path d="M9 32C15 25 21 36 27 28C32 22 36 28 40 30" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
    'Fiduciaire Erraha':'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="6" width="36" height="36" rx="9" fill="#F4F4FB" stroke="#9A9AE6" stroke-width="1.6"/><path d="M24 12V32M14 18H34M18 18L14 27H22ZM30 18L26 27H34ZM16 33H32" fill="none" stroke="#16161A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'Orange':'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="3" fill="#FF7900"/><text x="24" y="29" font-family="Arial,sans-serif" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">orange</text></svg>',
    'ENCG Dakhla':'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4L40 10V25C40 34 33 40 24 44C15 40 8 34 8 25V10Z" fill="#F1F1FE" stroke="#3232D2" stroke-width="1.8"/><text x="24" y="26" font-family="Arial,sans-serif" font-size="10.5" font-weight="800" fill="#3232D2" text-anchor="middle">ENCG</text><text x="24" y="35" font-family="Arial,sans-serif" font-size="6.2" fill="#585861" text-anchor="middle" letter-spacing="1">DAKHLA</text></svg>'
  };
  const coMark = name => {
    const found = Object.keys(CO_ICONS).find(k => name.includes(k));
    return found ? `<span class="co-mark">${CO_ICONS[found]}</span>` : '';
  };

  const WORKFLOWS = [
    {
      company:'Coca-Cola Cobomi', year:'2024',
      title:'Reporting financier automatisé',
      desc:'Des reportings consolidés et à jour sans ressaisie : les données arrivent, les indicateurs se calculent, les écarts sont signalés.',
      tags:['n8n','Power BI','Excel','Sage / SAP'],
      before:'Récupération manuelle des exports ERP, copier-coller dans Excel, mise en forme répétitive et vérification des chiffres à chaque clôture.',
      after:'Un workflow n8n ingère les fichiers ou interroge Sage/SAP, controle les données, alimente Power BI et envoie le rapport par e-mail.',
      gain:'Pour l’équipe : fin des copier-coller de clôture · reporting prêt dès l’arrivée des données',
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
      gain:'Pour l’équipe : écarts classés automatiquement · KPI à jour sans ressaisie',
      tools:['n8n','Sage / SAP','Excel','Power BI','Scan / Google Sheets'],
      diagram:{sources:['Mouvements ERP','Inventaire physique'],engine:'n8n + règles',outputs:['Écarts justifiés','KPI stockage']}
    },
    {
      company:'Fiduciaire Erraha · Orange', year:'2022 — 2023',
      title:'Comptabilité & fiscalité',
      desc:'Pièces lues et classées par IA, écritures préparées pour validation, bases TVA / IS controlees et échéances rappelées.',
      tags:['n8n','IA / OCR','Sage','TVA / IS'],
      before:'Saisie manuelle des pièces, classement des justificatifs, extraction manuelle des bases TVA/IS et suivi des dates limites dans un agenda.',
      after:'L’OCR extrait les données des factures, le workflow controle les champs, prépare les écritures vers Sage, calcule les bases fiscales et programme les rappels.',
      gain:'Pour l’équipe : pièces lues et controlees seules · échéances TVA / IS rappelées',
      tools:['n8n','IA générative (OCR)','Sage','Excel','Google Calendar'],
      diagram:{sources:['Factures & pièces','Écritures Sage'],engine:'IA OCR + n8n',outputs:['Pièces controlees','TVA / IS + rappels']}
    },
    {
      company:'Orange', year:'2022',
      title:'Trésorerie & rapprochement bancaire',
      desc:'Une vision claire et quotidienne des encaissements, décaissements et des opérations non rapprochées.',
      tags:['n8n','Banque','Power BI'],
      before:'Import manuel des relevés bancaires, pointage ligne par ligne avec la comptabilité et recherche des écarts.',
      after:'Les relevés sont importés automatiquement et appariés aux écritures selon des règles configurables ; les non-concordances sont remontées et la trésorerie mise à jour.',
      gain:'Pour l’équipe : pointage automatisé · anomalies remontées le jour même',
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

  /* ── HERO LETTER ENTRANCE (stabilisé sur PC) ───────────────── */
  (function heroSplit(){
    if(reduce || window.innerWidth > 900) return;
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
  const secs = ['top','studio','services','workflows','parcours','contact'].map(id=> document.getElementById(id)).filter(Boolean);
  const sio = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      $$('.nav-links a').forEach(a=> a.classList.toggle('on', a.getAttribute('href') === '#'+e.target.id));
    });
  }, { threshold:0.35 });
  secs.forEach(s=> sio.observe(s));

  /* ── CHAPITRES ÉMOTIONNELS ─────────────────────────────────── */
  const hud = $('#chapter-hud');
  const chapters = $$('[data-chapter][data-emotion]').filter(el => el.classList.contains('section') || el.tagName === 'FOOTER' || el.classList.contains('hero'));
  if(hud){
    const hudN = hud.querySelector('.ch-n'), hudE = hud.querySelector('.ch-e');
    let current = '';
    const setChapter = el => {
      if(!el || el.dataset.chapter === current) return;
      current = el.dataset.chapter;
      hudN.textContent = current;
      hudE.textContent = el.dataset.emotion;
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

  /* ── 3D : inclinaison physique amortie ─────────────────────── */
  if(!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches){
    function tilt3d(el, maxX, maxY, shift){
      const st = {rx:0, ry:0, px:0, py:0, tx:0, ty:0, tpx:0, tpy:0, raf:0};
      function frame(){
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
    const reel = $('.reel');
    if(reel) tilt3d(reel, 4, 5, 0);
  }

  /* ── SURVOL DE L'ÉCRITURE (limité aux titres courts) ───────── */
  const inkSel = [
    '.promise-title', '.cta h2', '.card-info h3', '.svc-head .ttl',
    '.step h4', '.benefit h3', '.tool-logo .tl-name', '.work-name'
  ].join(', ');
  $$(inkSel).forEach(el => el.classList.add('ink-hov'));

  /* ── SCÈNE n8n 3D ──────────────────────────────────────────── */
  const n8nStage = document.getElementById('n8nStage');
  const n8nLinks = n8nStage && n8nStage.querySelector('.n8n-links');
  const syncN8nAspect = () => {
    if(n8nLinks) n8nLinks.setAttribute('preserveAspectRatio', matchMedia('(max-width:680px)').matches ? 'none' : 'xMidYMid meet');
  };
  if(n8nLinks){ syncN8nAspect(); addEventListener('resize', syncN8nAspect, {passive:true}); }
  if(n8nStage && !reduce){
    n8nStage.style.transition = 'none';
    const t = { rx:0, ry:0, tx:0, ty:0 };
    let raf = 0;
    const frame = () => {
      t.rx += (t.tx - t.rx) * .18;
      t.ry += (t.ty - t.ry) * .18;
      n8nStage.style.transform = `rotateX(${t.rx.toFixed(2)}deg) rotateY(${t.ry.toFixed(2)}deg)`;
      if(Math.abs(t.tx - t.rx) > .01 || Math.abs(t.ty - t.ry) > .01){
        raf = requestAnimationFrame(frame);
      } else { raf = 0; }
    };
    const kick = () => { if(!raf) raf = requestAnimationFrame(frame); };
    n8nStage.addEventListener('mousemove', e => {
      const rect = n8nStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - .5;
      const y = (e.clientY - rect.top) / rect.height - .5;
      t.ty = x * 18; t.tx = -y * 14;
      kick();
    });
    n8nStage.addEventListener('mouseleave', () => { t.tx = 0; t.ty = 0; kick(); });
  }

  /* ── WORKFLOW INTERACTIF MULTICOLORE (#workflow-live) ──────── */
  const board = document.getElementById('wfBoard');
  const layer = document.getElementById('wfPathsLayer');
  const toggleBtn = document.getElementById('wf-toggle-dock');
  const statusEl = document.getElementById('wf-status');

  if(board && layer){
    const links = [
      { from:'excel',    to:'n8n',      color:'#10B981' },
      { from:'sheets',   to:'n8n',      color:'#06B6D4' },
      { from:'n8n',      to:'powerbi',  color:'#F59E0B' },
      { from:'n8n',      to:'whatsapp', color:'#16A34A' }
    ];

    const getChip = name => board.querySelector(`[data-node="${name}"]`);

    function drawWires(){
      const br = board.getBoundingClientRect();
      if(!br.width || !br.height) return;
      layer.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);

      layer.innerHTML = links.map((link, idx)=>{
        const a = getChip(link.from)?.getBoundingClientRect();
        const b = getChip(link.to)?.getBoundingClientRect();
        if(!a || !b) return '';

        const aCenterX = a.left + a.width / 2;
        const bCenterX = b.left + b.width / 2;
        const horizontal = Math.abs(bCenterX - aCenterX) > 40;

        let x1, y1, x2, y2, d;
        if(horizontal){
          x1 = (aCenterX < bCenterX ? a.right : a.left) - br.left;
          y1 = a.top + a.height / 2 - br.top;
          x2 = (aCenterX < bCenterX ? b.left : b.right) - br.left;
          y2 = b.top + b.height / 2 - br.top;
          const cx = (x1 + x2) / 2;
          d = `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;
        } else {
          x1 = aCenterX - br.left;
          y1 = (a.top < b.top ? a.bottom : a.top) - br.top;
          x2 = bCenterX - br.left;
          y2 = (a.top < b.top ? b.top : b.bottom) - br.top;
          const cy = (y1 + y2) / 2;
          d = `M ${x1} ${y1} C ${x1} ${cy}, ${x2} ${cy}, ${x2} ${y2}`;
        }

        return `
          <path class="wf-wire-bg" d="${d}" style="stroke:${link.color};stroke-opacity:.26" />
          <path class="wf-wire-flow" d="${d}" style="stroke:${link.color};animation-delay:${idx * 0.45}s" />
        `;
      }).join('');
    }

    let detached = false;
    function setDetached(state){
      detached = state;
      board.classList.toggle('detached', detached);
      if(statusEl) statusEl.textContent = detached ? 'Mode : Nœuds détachés' : 'Mode : Workflow assemblé';
      let frames = 0;
      const tick = ()=>{
        drawWires();
        if(++frames < 24) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    toggleBtn?.addEventListener('click', ()=> setDetached(!detached));

    let active = null, startX = 0, startY = 0, origLeftPx = 0, origTopPx = 0;
    board.addEventListener('pointerdown', e=>{
      const chip = e.target.closest('.wf-chip');
      if(!chip) return;
      const br = board.getBoundingClientRect();
      const cr = chip.getBoundingClientRect();
      active = chip;
      chip.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
      origLeftPx = cr.left + cr.width / 2 - br.left;
      origTopPx = cr.top + cr.height / 2 - br.top;
      chip.style.transition = 'none';
    });

    board.addEventListener('pointermove', e=>{
      if(!active) return;
      const br = board.getBoundingClientRect();
      const nextX = Math.min(br.width - 70, Math.max(70, origLeftPx + (e.clientX - startX)));
      const nextY = Math.min(br.height - 40, Math.max(40, origTopPx + (e.clientY - startY)));
      active.style.left = `${nextX}px`;
      active.style.top = `${nextY}px`;
      drawWires();
    });

    const releaseChip = ()=>{
      if(!active) return;
      active.style.transition = '';
      active = null;
    };
    board.addEventListener('pointerup', releaseChip);
    board.addEventListener('pointercancel', releaseChip);

    if('ResizeObserver' in window){ new ResizeObserver(drawWires).observe(board); }
    window.addEventListener('resize', drawWires, { passive:true });
    setTimeout(drawWires, 120);

    if(!reduce){
      setInterval(()=>{ if(!active) setDetached(!detached); }, 6000);
    }
  }
})();
