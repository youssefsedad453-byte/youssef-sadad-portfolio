/* ============================================================
   YOUSSEF SADAD — Portfolio Main Script
   ============================================================ */
(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------
     1. WORKFLOW DATA
     ---------------------------------------------------------- */
  const WORKFLOWS = [
    {
      id: 'reporting-financier',
      num: '01',
      year: 'n8n + BI',
      kicker: 'WORKFLOW 01 · CONSOLIDATION',
      title: 'Reporting financier automatisé',
      short: 'Consolidation & KPI',
      intro: 'Agrégation automatique des exports comptables, contrôle des écarts et publication des tableaux de bord sans ressaisie manuelle.',
      before: 'Extraction manuelle depuis Sage/SAP, fusion de fichiers Excel, corrections de formules et envoi tardif par e-mail.',
      after: 'Déclenchement planifié via n8n, normalisation des écritures, vérification des soldes et mise à jour Power BI + PDF.',
      gain: 'Gain estimé : ~6h / semaine et réduction drastique des erreurs de copier-coller',
      sources: ['Sage / SAP CSV', 'Google Sheets'],
      engine: 'n8n AI Agent',
      outputs: ['Power BI KPI', 'PDF Direction'],
      tools: ['n8n', 'Power BI', 'Excel', 'Sage', 'SAP']
    },
    {
      id: 'controle-stocks',
      num: '02',
      year: 'Stocks & Ops',
      kicker: 'WORKFLOW 02 · INVENTAIRE',
      title: 'Contrôle stocks & écarts',
      short: 'Inventaire & alertes',
      intro: 'Rapprochement continu entre mouvements logistiques, commandes clients et inventaires physiques avec alertes ciblées.',
      before: 'Pointages éparpillés entre bons de livraison, fichiers de stock et relances manuelles en fin de mois.',
      after: 'Calcul automatique des écarts anormaux, génération d’un journal d’audit et alerte WhatsApp/e-mail immédiate.',
      gain: 'Gain estimé : détection rapide des ruptures et écarts d’inventaire',
      sources: ['ERP Stocks', 'Bons Livraison'],
      engine: 'Contrôle Auto',
      outputs: ['Alerte WhatsApp', 'Journal Audit'],
      tools: ['n8n', 'Excel', 'Google Sheets', 'WhatsApp']
    },
    {
      id: 'tresorerie-relances',
      num: '03',
      year: 'Cash & Recouv.',
      kicker: 'WORKFLOW 03 · TRÉSORERIE',
      title: 'Suivi trésorerie & relances',
      short: 'Cashflow & échéances',
      intro: 'Prévision de trésorerie glissante et préparation des relances d’échéances clients/fournisseurs avec validation humaine.',
      before: 'Rapprochement ponctuel des relevés et oublis de suivi sur les factures proches de l’échéance.',
      after: 'Synchronisation des encaissements/décaissements, projection hebdomadaire et brouillons de relance prêts à valider.',
      gain: 'Gain estimé : meilleure visibilité cash et cycles de recouvrement plus courts',
      sources: ['Relevés Banque', 'Balance Âgée'],
      engine: 'Scoring n8n',
      outputs: ['Prévision Cash', 'Brouillons Mail'],
      tools: ['n8n', 'Excel', 'Gmail', 'IA Générative']
    },
    {
      id: 'extraction-factures',
      num: '04',
      year: 'IA + OCR',
      kicker: 'WORKFLOW 04 · COMPTABILITÉ',
      title: 'Lecture & pré-imputation',
      short: 'Factures & pièces',
      intro: 'Extraction structurée des pièces justificatives (PDF/images), contrôle de cohérence TVA/montants et préparation d’export.',
      before: 'Saisie ligne par ligne des factures fournisseurs et vérification manuelle des doublons.',
      after: 'Extraction IA, contrôle des champs clés, marquage des anomalies et export structuré vers le dossier comptable.',
      gain: 'Gain estimé : accélération du traitement des pièces et traçabilité complète',
      sources: ['PDF / Scans', 'Drive Entrant'],
      engine: 'IA Vision + n8n',
      outputs: ['Export Comptable', 'Log Anomalies'],
      tools: ['n8n', 'IA Générative', 'Google Drive', 'Sage']
    }
  ];

  /* ----------------------------------------------------------
     2. PRELOADER & READY STATE
     ---------------------------------------------------------- */
  const pre = document.getElementById('pre');
  const preNum = document.getElementById('pre-num');
  const preLine = pre ? pre.querySelector('.pre-line span') : null;
  const preBar = pre ? pre.querySelector('.bar') : null;

  function setReady() {
    document.body.classList.add('ready');
    if (pre) {
      pre.classList.add('done');
      window.setTimeout(() => {
        pre.style.display = 'none';
      }, 1050);
    }
  }

  if (prefersReduced || !pre) {
    setReady();
  } else {
    let pct = 0;
    const start = performance.now();
    const duration = 650;

    const tick = (now) => {
      const elapsed = now - start;
      const eased = 1 - Math.pow(1 - Math.min(elapsed / duration, 1), 3);
      pct = Math.round(eased * 100);
      if (preNum) preNum.textContent = String(pct);
      if (preLine) preLine.style.width = `${pct}%`;
      if (preBar) preBar.style.width = `${pct}%`;

      if (elapsed < duration) {
        requestAnimationFrame(tick);
      } else {
        if (preNum) preNum.textContent = '100';
        setReady();
      }
    };
    requestAnimationFrame(tick);
    window.setTimeout(setReady, 2200);
  }

  /* ----------------------------------------------------------
     3. HERO LETTER WAVE SPLIT
     ---------------------------------------------------------- */
  document.querySelectorAll('.hero-type h1 .mask > span').forEach((span) => {
    if (span.dataset.splitDone) return;
    span.dataset.splitDone = '1';
    const frag = document.createDocumentFragment();
    let idx = 0;
    Array.from(span.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        for (const ch of node.textContent) {
          const el = document.createElement('span');
          el.className = ch === ' ' ? 'ltr sp' : 'ltr';
          el.style.setProperty('--i', String(idx++));
          el.textContent = ch === ' ' ? '\u00A0' : ch;
          frag.appendChild(el);
        }
      } else {
        const clone = node.cloneNode(true);
        clone.classList.add('ltr');
        clone.style.setProperty('--i', String(idx++));
        frag.appendChild(clone);
      }
    });
    span.textContent = '';
    span.appendChild(frag);
  });

  /* ----------------------------------------------------------
     4. CLOCK (BERRECHID / CASABLANCA) & YEAR
     ---------------------------------------------------------- */
  const clockEl = document.getElementById('clock');
  const clock2El = document.getElementById('clock2');
  const yrEl = document.getElementById('yr');
  if (yrEl) yrEl.textContent = String(new Date().getFullYear());

  function updateClocks() {
    try {
      const time = new Intl.DateTimeFormat('fr-MA', {
        timeZone: 'Africa/Casablanca',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).format(new Date());
      if (clockEl) clockEl.textContent = `Berrechid — ${time}`;
      if (clock2El) clock2El.textContent = `Casablanca / Berrechid · ${time}`;
    } catch (_) {
      if (clockEl) clockEl.textContent = 'Berrechid, Maroc';
    }
  }
  updateClocks();
  window.setInterval(updateClocks, 1000);

  /* ----------------------------------------------------------
     5. NAV, SCROLL PROGRESS, CHAPTER HUD & TO-TOP
     ---------------------------------------------------------- */
  const nav = document.getElementById('nav');
  const progress = document.getElementById('progress');
  const toTop = document.getElementById('to-top');
  const hud = document.getElementById('chapter-hud');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const chapters = Array.from(document.querySelectorAll('[data-chapter]'));

  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const pct = Math.min(Math.max((y / docH) * 100, 0), 100);

    if (progress) progress.style.width = `${pct}%`;
    if (nav) {
      nav.classList.toggle('stuck', y > 24);
      const menuOpen = document.getElementById('menu')?.classList.contains('open');
      if (!menuOpen && y > 220 && y > lastY + 6) {
        nav.classList.add('hide');
      } else if (y < lastY - 4 || y <= 220) {
        nav.classList.remove('hide');
      }
    }
    if (toTop) toTop.classList.toggle('show', y > 520);

    // Active chapter & nav link
    let current = chapters[0];
    for (const sec of chapters) {
      const top = sec.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.42) current = sec;
    }
    if (current && hud) {
      const n = current.getAttribute('data-chapter') || '01';
      const e = current.getAttribute('data-emotion') || '';
      const nEl = hud.querySelector('.ch-n');
      const eEl = hud.querySelector('.ch-e');
      if (nEl) nEl.textContent = n;
      if (eEl) eEl.textContent = e;
    }
    const activeId = current?.id || 'top';
    navLinks.forEach((a) => {
      const href = a.getAttribute('href') || '';
      a.classList.toggle('on', href === `#${activeId}`);
    });

    lastY = y;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ----------------------------------------------------------
     6. MOBILE MENU
     ---------------------------------------------------------- */
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');

  function setMenu(open) {
    if (!burger || !menu) return;
    burger.classList.toggle('x', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && nav) nav.classList.remove('hide');
  }

  if (burger && menu) {
    burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
    });
  }

  /* ----------------------------------------------------------
     7. REVEAL & COUNTERS
     ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.rv');
  const counterEls = document.querySelectorAll('[data-count]:not([data-plain])');

  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const target = Number(el.getAttribute('data-count')) || 0;
    if (prefersReduced) {
      el.textContent = String(target);
      return;
    }
    const t0 = performance.now();
    const dur = 900;
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => io.observe(el));

    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        cio.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    counterEls.forEach((el) => cio.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
    counterEls.forEach(animateCounter);
  }

  /* ----------------------------------------------------------
     8. ACCORDION SERVICES
     ---------------------------------------------------------- */
  document.querySelectorAll('#svcList .svc').forEach((item) => {
    const btn = item.querySelector('.svc-head');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* ----------------------------------------------------------
     9. WORKFLOW STACK + SVG FLOW (NO <style> INJECTION)
     ---------------------------------------------------------- */
  function svgFlow(d, uid) {
    const mk = (name, color) => `
      <marker id="arr-${uid}-${name}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="${color}"/>
      </marker>`;

    const box = (x, y, w, h, label, cls, delay, dx, dy, accent) => `
      <g class="wf-node" style="--d:${delay}s;--dx:${dx}px;--dy:${dy}px">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${cls}" ${accent ? `data-accent="1" style="--wf-stroke:${accent}"` : ''}/>
        <text x="${x + 12}" y="${y + h / 2 + 4}" class="lbl">${label}</text>
      </g>`;

    const wire = (path, delay, px, py, color, name) => `
      <path d="${path}" class="wire" style="stroke:${color};stroke-opacity:.55" marker-end="url(#arr-${uid}-${name})"/>
      <path d="${path}" class="wf-pulse" pathLength="100" style="--d:${delay}s;stroke:${color}"/>
      <circle class="wf-pin" cx="${px}" cy="${py}" r="3.4" style="--d:${delay}s;fill:${color}"/>`;

    return `<svg viewBox="0 0 520 292" role="img" aria-label="Diagramme : ${d.sources.join(' et ')} vers ${d.outputs.join(' et ')} via ${d.engine}">
      <defs>
        ${mk('s1', '#10B981')}
        ${mk('s2', '#06B6D4')}
        ${mk('o1', '#F59E0B')}
        ${mk('o2', '#16A34A')}
      </defs>
      <line x1="16" y1="42" x2="504" y2="42" stroke="#000000" stroke-opacity=".16" stroke-width="1"/>
      <text x="20" y="28" class="head">SOURCES</text>
      <text x="200" y="28" class="head">MOTEUR</text>
      <text x="366" y="28" class="head">SORTIES</text>
      ${wire('M168 88 H182 V128 H198', 0, 168, 88, '#10B981', 's1')}
      ${wire('M168 168 H182 V128 H198', 0.5, 168, 168, '#06B6D4', 's2')}
      ${box(20, 64, 148, 48, d.sources[0], 'n-src', 0, -7, -8, '#10B981')}
      ${box(20, 144, 148, 48, d.sources[1], 'n-src', 0.5, -7, 8, '#06B6D4')}
      <g class="wf-node wf-engine" style="--d:1.55s;--dx:0px;--dy:-9px">
        <rect x="200" y="88" width="136" height="80" rx="10" class="n-engine"/>
        <text x="268" y="121" class="eng-title">${d.engine}</text>
        <text x="268" y="143" class="eng-sub">TRAITEMENT AUTONOME</text>
      </g>
      ${wire('M336 128 H352 V88 H366', 2.05, 366, 88, '#F59E0B', 'o1')}
      ${wire('M336 128 H352 V168 H366', 2.5, 366, 168, '#16A34A', 'o2')}
      ${box(366, 64, 134, 48, d.outputs[0], 'n-out', 2.65, 7, -8, '#F59E0B')}
      ${box(366, 144, 134, 48, d.outputs[1], 'n-out', 3.1, 7, 8, '#16A34A')}
      <line x1="16" y1="232" x2="504" y2="232" stroke="#000000" stroke-opacity=".16" stroke-width="1"/>
      <text x="260" y="260" class="foot" text-anchor="middle">DÉCLENCHEMENT AUTOMATIQUE · CONTRÔLES · JOURNAL D'EXÉCUTION</text>
    </svg>`;
  }

  const stackEl = document.getElementById('stack');
  const modal = document.getElementById('wf-modal');
  const modalClose = document.getElementById('m-close');

  function openModal(wf) {
    if (!modal || typeof modal.showModal !== 'function') return;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText('m-kicker', wf.kicker);
    setText('m-title', wf.title);
    setText('m-intro', wf.intro);
    setText('m-before', wf.before);
    setText('m-after', wf.after);
    setText('m-gain', wf.gain);

    const toolsEl = document.getElementById('m-tools');
    if (toolsEl) {
      toolsEl.innerHTML = wf.tools.map((t) => `<li>${t}</li>`).join('');
    }
    modal.showModal();
  }

  if (stackEl) {
    stackEl.innerHTML = WORKFLOWS.map((wf, idx) => `
      <div class="card-wrap" style="--i:${idx}">
        <button type="button" class="card" data-wf-id="${wf.id}" aria-label="Ouvrir le détail : ${wf.title}">
          <div class="card-media">
            <div class="ph">${svgFlow(wf, wf.id)}</div>
          </div>
          <div class="card-info">
            <div>
              <div class="card-top">
                <span>WORKFLOW ${wf.num} · ${wf.short}</span>
                <span class="yr">${wf.year}</span>
              </div>
              <h3>${wf.title}</h3>
              <p class="dim">${wf.intro}</p>
              <ul class="card-tags">
                ${wf.tools.slice(0, 4).map((t) => `<li>${t}</li>`).join('')}
              </ul>
            </div>
            <div class="card-cta">
              <span>Voir avant / après</span>
              <span>↗</span>
            </div>
          </div>
        </button>
      </div>
    `).join('');

    stackEl.querySelectorAll('.card').forEach((card) => {
      const id = card.getAttribute('data-wf-id');
      const wf = WORKFLOWS.find((w) => w.id === id);
      if (wf) card.addEventListener('click', () => openModal(wf));

      if (!prefersReduced && window.matchMedia('(pointer:fine)').matches) {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty('--rx', `${(-ny * 4).toFixed(2)}deg`);
          card.style.setProperty('--ry', `${(nx * 5).toFixed(2)}deg`);
          const svg = card.querySelector('.card-media .ph svg');
          if (svg) {
            svg.style.setProperty('--px', `${(nx * 14).toFixed(1)}px`);
            svg.style.setProperty('--py', `${(ny * 10).toFixed(1)}px`);
          }
        });
        card.addEventListener('pointerleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
          const svg = card.querySelector('.card-media .ph svg');
          if (svg) {
            svg.style.setProperty('--px', '0px');
            svg.style.setProperty('--py', '0px');
          }
        });
      }
    });
  }

  if (modal && modalClose) {
    modalClose.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
    document.getElementById('m-cta')?.addEventListener('click', () => modal.close());
  }

  /* ----------------------------------------------------------
     10. 3D STAGE TILT
     ---------------------------------------------------------- */
  const stage = document.getElementById('n8nStage');
  if (stage && !prefersReduced && window.matchMedia('(pointer:fine)').matches) {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      stage.style.transform = `rotateY(${(x * 16).toFixed(1)}deg) rotateX(${(-y * 12).toFixed(1)}deg)`;
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ----------------------------------------------------------
     11. COPY EMAIL & TOAST
     ---------------------------------------------------------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
  }

  const copyBtn = document.getElementById('copy-mail');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'youssefsedad453@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Adresse e-mail copiée');
      } catch (_) {
        showToast(email);
      }
    });
  }
})();
