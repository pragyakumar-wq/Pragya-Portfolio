// State
    let carouselStart = 0;
    let selectedSkillFilter = null;

    // =========================================================================
    // TOAST HELPER
    // =========================================================================
    let toastTimer = null;
    function showToast(msg) {
      const toast = document.getElementById('toast');
      const text = document.getElementById('toastText');
      if (!toast || !text) return;
      text.textContent = msg;
      toast.classList.remove('translate-y-20', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        toast.classList.remove('translate-y-0', 'opacity-100');
      }, 2800);
    }

    // =========================================================================
    // LIVE PHOTO UPLOAD PREVIEW (Hero + About)
    // =========================================================================
    function bindPhotoUpload(inputId, imgId, placeholderId, replaceBtnId, label) {
      const input = document.getElementById(inputId);
      const img = document.getElementById(imgId);
      const placeholder = document.getElementById(placeholderId);
      const replaceBtn = document.getElementById(replaceBtnId);
      if (!input || !img || !placeholder) return;

      input.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          img.src = ev.target.result;
          img.classList.remove('hidden');
          placeholder.classList.add('hidden');
          if (replaceBtn) replaceBtn.classList.remove('hidden');
          showToast(`${label} updated live!`);
        };
        reader.readAsDataURL(file);
      });
    }

    // =========================================================================
    // CUSTOM UI MOCKUPS FOR FEATURED PROJECT CARDS
    // =========================================================================
    function renderMockup(project) {
      if (project.mockupType === 'ai-chat') {
        return `
          <div class="w-full h-44 rounded-xl bg-[#0d1110] border border-emerald-500/25 p-3.5 flex flex-col justify-between relative overflow-hidden">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-emerald-400"></span>LNJPIT AI • RAG v2
              </span>
              <span class="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">Sem-1 Indexed</span>
            </div>
            <div class="space-y-2 my-1">
              <div class="bg-white/5 rounded-lg p-2 text-[10px] text-zinc-300 max-w-[85%]">Explain Euler's theorem with Sem-1 syllabus page ref?</div>
              <div class="bg-emerald-500/15 border border-emerald-500/30 rounded-lg p-2 text-[10px] text-emerald-100 ml-auto max-w-[90%]">
                Matched <span class="font-mono text-emerald-300">Unit 2 • p.14</span>: Homogeneous functions &amp; partial derivatives...
              </div>
            </div>
            <div class="flex items-center gap-1.5 text-[9px] font-mono text-zinc-500">
              <span class="px-1.5 py-0.5 rounded bg-white/5">KaTeX</span>
              <span class="px-1.5 py-0.5 rounded bg-white/5">Firestore Sync</span>
              <span class="px-1.5 py-0.5 rounded bg-white/5">Hinglish</span>
            </div>
          </div>`;
      }
      if (project.mockupType === 'agri-dash') {
        return `
          <div class="w-full h-44 rounded-xl bg-[#12100c] border border-amber-500/25 p-3.5 flex flex-col justify-between relative overflow-hidden">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono text-amber-400">KRISHIMITRA AI</span>
              <span class="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">हिंदी / EN</span>
            </div>
            <div class="grid grid-cols-2 gap-2 my-1">
              <div class="bg-white/5 rounded-lg p-2.5">
                <div class="text-[9px] text-zinc-400">Weather Advisory</div>
                <div class="text-sm font-bold text-white mt-0.5">26°C • Clear</div>
                <div class="text-[9px] text-emerald-400 mt-0.5">Optimal for irrigation</div>
              </div>
              <div class="bg-white/5 rounded-lg p-2.5">
                <div class="text-[9px] text-zinc-400">Verified Schemes</div>
                <div class="text-sm font-bold text-amber-300 mt-0.5">PM-KISAN</div>
                <div class="text-[9px] text-zinc-400 mt-0.5">.gov.in direct links</div>
              </div>
            </div>
            <div class="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div class="h-full w-4/5 bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full"></div>
            </div>
          </div>`;
      }
      if (project.mockupType === 'timetable') {
        return `
          <div class="w-full h-44 rounded-xl bg-[#140d0e] border border-coral/30 p-3.5 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono text-coral">LNJPIT TIMETABLE</span>
              <span class="text-[9px] font-mono px-2 py-0.5 rounded bg-crimson/20 text-coral">Group A • M&amp;C</span>
            </div>
            <div class="space-y-1.5">
              <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-crimson/15 border border-crimson/30 text-[10px]">
                <span class="text-white font-medium">10:00 • Engineering Math</span>
                <span class="font-mono text-coral">NOW</span>
              </div>
              <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/5 text-[10px] text-zinc-300">
                <span>11:00 • PPS (C / C++)</span>
                <span class="font-mono text-zinc-500">R-204</span>
              </div>
              <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/5 text-[10px] text-zinc-400">
                <span>01:30 • Physics Lab</span>
                <span class="font-mono text-zinc-500">LAB-1</span>
              </div>
            </div>
          </div>`;
      }
      if (project.mockupType === 'timer') {
        return `
          <div class="w-full h-44 rounded-xl bg-[#0d1017] border border-blue-500/25 p-3.5 flex flex-col items-center justify-center relative">
            <span class="absolute top-3 left-3.5 text-[10px] font-mono text-blue-400">DAYFLOW FOCUS</span>
            <div class="w-24 h-24 rounded-full border-4 border-blue-500/25 border-t-blue-400 flex flex-col items-center justify-center">
              <span class="font-mono text-xl font-bold text-white">24:59</span>
              <span class="text-[9px] font-mono text-blue-300">DEEP WORK</span>
            </div>
          </div>`;
      }
      return `
        <div class="w-full h-44 rounded-xl bg-[#0c1412] border border-emerald-500/25 p-3.5 flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-mono text-emerald-400">GREENCAMPUS AI</span>
            <span class="text-[9px] font-mono text-emerald-300">-18% Energy</span>
          </div>
          <div class="flex items-end gap-2 h-24 pt-2 px-2">
            <div class="flex-1 bg-white/10 rounded-t h-1/2"></div>
            <div class="flex-1 bg-emerald-500/40 rounded-t h-3/4"></div>
            <div class="flex-1 bg-emerald-400 rounded-t h-full"></div>
            <div class="flex-1 bg-white/15 rounded-t h-2/3"></div>
            <div class="flex-1 bg-emerald-500/60 rounded-t h-4/5"></div>
          </div>
          <div class="text-[9px] font-mono text-zinc-500 flex justify-between">
            <span>Block A</span><span>Hostel</span><span>Labs</span><span>Admin</span><span>Lib</span>
          </div>
        </div>`;
    }

    // =========================================================================
    // RENDER PROJECTS CAROUSEL + 5-COLUMN METRICS GRID
    // =========================================================================
    function renderProjects() {
      const carouselEl = document.getElementById('projectCarousel');
      const metricsEl = document.getElementById('projectMetricsGrid');
      const filterBadge = document.getElementById('activeSkillFilterBadge');
      const filterText = document.getElementById('activeSkillFilterText');
      if (!carouselEl || !metricsEl) return;

      const filtered = selectedSkillFilter
        ? PROJECTS.filter((p) =>
            p.tags.some((t) => t.toLowerCase().includes(selectedSkillFilter.toLowerCase()))
          )
        : PROJECTS;

      const list = filtered.length ? filtered : PROJECTS;
      if (selectedSkillFilter && filterBadge && filterText) {
        filterBadge.classList.remove('hidden');
        filterBadge.classList.add('inline-flex');
        filterText.textContent = `Filter: ${selectedSkillFilter}`;
      } else if (filterBadge) {
        filterBadge.classList.add('hidden');
        filterBadge.classList.remove('inline-flex');
      }

      // Featured 3-card slice
      const visibleCount = Math.min(3, list.length);
      const featured = [];
      for (let i = 0; i < visibleCount; i++) {
        featured.push(list[(carouselStart + i) % list.length]);
      }

      carouselEl.innerHTML = featured
        .map(
          (p, idx) => `
          <article class="glass-card rounded-2xl p-5 flex flex-col justify-between ${idx === 1 ? 'lg:-translate-y-2 border-coral/40 shadow-xl shadow-red-900/20' : ''}">
            <div>
              ${renderMockup(p)}
              <div class="mt-4 flex items-start justify-between gap-2">
                <div>
                  <h3 class="font-display text-2xl tracking-wide uppercase text-white">${p.title}</h3>
                  <p class="text-xs text-zinc-400 mt-0.5">${p.tagline}</p>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-crimson/15 text-coral font-mono text-[10px] font-semibold shrink-0">${p.metric}</span>
              </div>
            </div>
            <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
              <div class="flex flex-wrap gap-1.5">
                ${p.tags.slice(0, 2).map((t) => `<span class="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-zinc-300">${t}</span>`).join('')}
              </div>
              <button type="button" data-project-id="${p.id}" class="open-project-btn text-xs font-mono text-coral hover:text-white inline-flex items-center gap-1 transition">
                <span>Inspect</span>
                <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </article>`
        )
        .join('');

      // 5-Column KPI Grid
      metricsEl.innerHTML = list
        .map(
          (p) => `
          <div class="flex flex-col justify-between space-y-3 border-l border-white/10 pl-4">
            <div>
              <div class="font-display text-4xl text-coral tracking-wide leading-none">${p.metric}</div>
              <div class="text-[11px] font-mono text-zinc-500 mt-1">${p.metricLabel}</div>
              <h4 class="text-sm font-semibold text-white mt-3">${p.title}</h4>
              <p class="text-xs text-zinc-400 mt-1 leading-relaxed">${p.tagline}</p>
              <div class="flex flex-wrap gap-1 mt-3">
                ${p.tags.slice(0, 3).map((t) => `<span class="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-zinc-400">${t}</span>`).join('')}
              </div>
            </div>
            <div class="flex flex-wrap gap-2 pt-2">
              ${
                p.liveUrl
                  ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-full bg-crimson hover:bg-coral text-white text-[11px] font-semibold transition">Open app</a>`
                  : `<button type="button" data-project-id="${p.id}" class="open-project-btn px-3 py-1.5 rounded-full bg-crimson hover:bg-coral text-white text-[11px] font-semibold transition">View build</button>`
              }
              <button type="button" data-project-id="${p.id}" class="open-project-btn px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-200 text-[11px] font-medium transition">Details</button>
            </div>
          </div>`
        )
        .join('');

      if (window.lucide) lucide.createIcons();
    }

    // =========================================================================
    // RENDER SKILLS TOOLKIT
    // =========================================================================
    function renderSkills() {
      const grid = document.getElementById('skillsGrid');
      if (!grid) return;
      grid.innerHTML = SKILLS.map(
        (cat) => `
        <div class="glass-card rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 class="text-base font-semibold text-white">${cat.title}</h3>
            <p class="text-xs text-zinc-400 mt-1.5 leading-relaxed">${cat.desc}</p>
          </div>
          <div class="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/10">
            ${cat.tags
              .map((tag) => {
                const isActive = selectedSkillFilter === tag;
                return `<button type="button" data-skill-tag="${tag}" class="skill-tag-btn px-2.5 py-1 rounded-full text-[11px] font-mono transition ${
                  isActive
                    ? 'bg-crimson text-white border border-coral'
                    : 'bg-white/5 hover:bg-crimson/20 text-zinc-300 hover:text-white border border-white/10'
                }">${tag}</button>`;
              })
              .join('')}
          </div>
        </div>`
      ).join('');
    }

    // =========================================================================
    // PROJECT DETAILS MODAL
    // =========================================================================
    function openProjectModal(projectId) {
      const project = PROJECTS.find((p) => p.id === projectId);
      const modal = document.getElementById('projectModal');
      const body = document.getElementById('modalBody');
      if (!project || !modal || !body) return;

      body.innerHTML = `
        <span class="px-2.5 py-1 rounded-full bg-crimson/20 text-coral font-mono text-[11px] uppercase">${project.metric} • ${project.metricLabel}</span>
        <h3 class="font-display text-3xl uppercase tracking-wide text-white mt-3">${project.title}</h3>
        <p class="text-sm text-zinc-300 mt-2 leading-relaxed">${project.description}</p>
        <div class="mt-4">${renderMockup(project)}</div>
        <div class="flex flex-wrap gap-1.5 mt-4">
          ${project.tags.map((t) => `<span class="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">${t}</span>`).join('')}
        </div>
        <div class="flex flex-wrap gap-3 mt-6">
          ${
            project.liveUrl
              ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-full bg-crimson hover:bg-coral text-white text-xs font-semibold transition">Launch Live App</a>`
              : ''
          }
          <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition">View on GitHub</a>
        </div>`;

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeProjectModal() {
      const modal = document.getElementById('projectModal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // =========================================================================
    // VIDEO-ACCURATE HERO TYPING & STAGED CHOREOGRAPHY
    // =========================================================================
    let heroTypeTimer = null;
    function runHeroNameTyping(delayMs = 2650) {
      const el = document.getElementById('heroTypedName');
      if (!el) return;
      clearTimeout(heroTypeTimer);
      const line1 = 'PRAGYA';
      const line2 = 'KUMAR';
      const full = line1 + '\n' + line2;
      el.innerHTML = '<span class="typing-caret"></span>';

      heroTypeTimer = setTimeout(() => {
        let i = 0;
        function tick() {
          i++;
          const slice = full.slice(0, i).replace('\n', '<br />');
          const caret = i < full.length ? '<span class="typing-caret"></span>' : '';
          el.innerHTML = slice + caret;
          if (i < full.length) {
            heroTypeTimer = setTimeout(tick, 95);
          }
        }
        tick();
      }, delayMs);
    }

    // =========================================================================
    // VIDEO-ACCURATE FIGMA MULTIPLAYER WIREFRAME BUILD (SLOW & CINEMATIC)
    // =========================================================================
    const CURSOR_PRESETS = [
      { name: 'Pragya', color: '#ff4d3d', steps: ['framing...', 'typing...', 'done ✓'] },
      { name: 'Design', color: '#f59e0b', steps: ['auto-layout...', 'styling...', 'polished'] },
      { name: 'Dev', color: '#3b82f6', steps: ['coding...', 'binding...', 'shipped'] },
      { name: 'Motion', color: '#a855f7', steps: ['easing...', 'glowing...', 'ready'] },
      { name: 'UI', color: '#10b981', steps: ['aligning...', 'spacing...', 'locked'] },
    ];

    const WIREFRAME_LAYOUTS = {
      About: [
        { top: 10, left: 2, w: 38, h: 30, label: 'Frame · Profile Specs', color: '#f59e0b' },
        { top: 44, left: 2, w: 38, h: 46, label: 'Image · Workspace', color: '#3b82f6' },
        { top: 14, left: 44, w: 54, h: 34, label: 'Text · Editorial Lead', color: '#ff4d3d' },
        { top: 52, left: 44, w: 54, h: 34, label: 'Auto Layout · Bio', color: '#10b981' },
      ],
      Experience: [
        { top: 8, left: 2, w: 42, h: 20, label: 'Heading · Experience', color: '#ff4d3d' },
        { top: 34, left: 2, w: 30, h: 56, label: 'Card · Astitva Winner', color: '#f59e0b' },
        { top: 34, left: 35, w: 30, h: 56, label: 'Card · KrishiMitra AI', color: '#3b82f6' },
        { top: 34, left: 68, w: 30, h: 56, label: 'Card · SIH 2026', color: '#a855f7' },
      ],
      Projects: [
        { top: 6, left: 2, w: 46, h: 18, label: 'Section · Things I Built', color: '#ff4d3d' },
        { top: 28, left: 2, w: 30, h: 38, label: 'Mockup 01', color: '#10b981' },
        { top: 26, left: 35, w: 30, h: 40, label: 'Featured · Spotlight', color: '#f59e0b' },
        { top: 28, left: 68, w: 30, h: 38, label: 'Mockup 03', color: '#3b82f6' },
        { top: 72, left: 2, w: 96, h: 22, label: 'Grid · 5-Col KPI Strip', color: '#a855f7' },
      ],
      Skills: [
        { top: 8, left: 2, w: 38, h: 20, label: 'Heading · Toolkit', color: '#ff4d3d' },
        { top: 34, left: 2, w: 30, h: 27, label: 'Frontend', color: '#3b82f6' },
        { top: 34, left: 35, w: 30, h: 27, label: 'Core CS', color: '#f59e0b' },
        { top: 34, left: 68, w: 30, h: 27, label: 'Cloud & DB', color: '#10b981' },
        { top: 65, left: 2, w: 30, h: 27, label: 'AI & RAG', color: '#a855f7' },
        { top: 65, left: 35, w: 30, h: 27, label: 'Shipping', color: '#ec4899' },
        { top: 65, left: 68, w: 30, h: 27, label: 'Design Craft', color: '#ff4d3d' },
      ],
      Certificates: [
        { top: 8, left: 2, w: 46, h: 20, label: 'Heading · Wins', color: '#f59e0b' },
        { top: 34, left: 2, w: 30, h: 58, label: 'Photo · Stage Award', color: '#f59e0b' },
        { top: 34, left: 35, w: 30, h: 58, label: 'Photo · Gold Medal', color: '#ff4d3d' },
        { top: 34, left: 68, w: 30, h: 58, label: 'Credential · SIH', color: '#a855f7' },
      ],
      Journey: [
        { top: 8, left: 2, w: 36, h: 18, label: 'Heading · Journey', color: '#ff4d3d' },
        { top: 30, left: 2, w: 96, h: 18, label: 'Vector · Spline Curve', color: '#f59e0b' },
        { top: 52, left: 2, w: 22, h: 38, label: 'Aug 2026', color: '#3b82f6' },
        { top: 52, left: 26, w: 22, h: 38, label: 'Sep-Oct', color: '#10b981' },
        { top: 52, left: 51, w: 22, h: 38, label: 'Nov-Dec', color: '#a855f7' },
        { top: 52, left: 76, w: 22, h: 38, label: '2027+', color: '#ff4d3d' },
      ],
      Contact: [
        { top: 8, left: 2, w: 54, h: 26, label: 'CTA · Build Smart', color: '#ff4d3d' },
        { top: 38, left: 2, w: 54, h: 52, label: 'Form · Quick Ping', color: '#3b82f6' },
        { top: 16, left: 60, w: 36, h: 68, label: 'Canvas · 3D Globe', color: '#10b981' },
      ],
    };

    function triggerFigmaReveal(section) {
      const overlay = section.querySelector('.figma-wireframe-overlay');
      if (!overlay) return;
      const key = section.dataset.figmaLabel || 'About';
      const boxes = WIREFRAME_LAYOUTS[key] || WIREFRAME_LAYOUTS.About;

      // Assign staggered card animation delays
      section.querySelectorAll('.glass-card').forEach((card, idx) => {
        card.style.setProperty('--card-delay', `${idx * 0.16}s`);
      });

      const boxesHtml = boxes
        .map(
          (b, idx) => `
          <div class="figma-wireframe-box" data-box-idx="${idx}" style="top:${b.top}%;left:${b.left}%;width:${b.w}%;height:${b.h}%;border-color:${b.color}66;">
            <span class="figma-box-label" style="background:${b.color};">${b.label}</span>
            <span class="figma-handle tl"></span>
            <span class="figma-handle tr"></span>
            <span class="figma-handle bl"></span>
            <span class="figma-handle br"></span>
          </div>`
        )
        .join('');

      const cursorsHtml = CURSOR_PRESETS.map((c, i) => {
        const startLeft = 8 + i * 18;
        const startTop = 16 + (i % 3) * 24;
        return `
          <div class="figma-cursor" data-cursor-idx="${i}" style="left:${startLeft}%;top:${startTop}%;">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="${c.color}"><path d="M1 1l5 14 2.2-5.4L14 7.5 1 1z"/></svg>
            <span class="figma-cursor-tag" style="background:${c.color};">
              <span>${c.name}</span>
              <span class="figma-cursor-status">${c.steps[0]}</span>
            </span>
          </div>`;
      }).join('');

      overlay.innerHTML = boxesHtml + cursorsHtml;
      section.classList.remove('wireframe-resolving');
      section.classList.add('wireframe-active');

      const cursorEls = Array.from(overlay.querySelectorAll('.figma-cursor'));
      const boxEls = Array.from(overlay.querySelectorAll('.figma-wireframe-box'));

      // Waypoint 1 (slow glide across wireframe frames)
      setTimeout(() => {
        cursorEls.forEach((el, i) => {
          const targetBox = boxes[i % boxes.length];
          el.style.left = `${Math.min(82, targetBox.left + targetBox.w * 0.45)}%`;
          el.style.top = `${Math.min(82, targetBox.top + targetBox.h * 0.4)}%`;
          const st = el.querySelector('.figma-cursor-status');
          if (st) st.textContent = CURSOR_PRESETS[i].steps[1];
        });
      }, 120);

      // Waypoint 2 (second smooth pass + start resolving boxes one-by-one)
      setTimeout(() => {
        cursorEls.forEach((el, i) => {
          const targetBox = boxes[(i + 2) % boxes.length];
          el.style.left = `${Math.min(84, targetBox.left + targetBox.w * 0.65)}%`;
          el.style.top = `${Math.min(84, targetBox.top + targetBox.h * 0.62)}%`;
          const st = el.querySelector('.figma-cursor-status');
          if (st) st.textContent = CURSOR_PRESETS[i].steps[2];
        });

        boxEls.forEach((box, idx) => {
          setTimeout(() => box.classList.add('box-resolved'), idx * 140);
        });
      }, 1100);

      // Stage 3: Dissolve wireframe & materialize real styled content smoothly (~2.15s total)
      setTimeout(() => {
        section.classList.remove('wireframe-active');
        section.classList.add('wireframe-resolving');
      }, 2050);
    }

    // =========================================================================
    // ANIMATED STAT COUNTERS (Slower, Smooth Roll-Up)
    // =========================================================================
    function animateCounters(delayMs = 3100) {
      document.querySelectorAll('.stat-counter').forEach((el) => {
        const suffix = el.dataset.suffix || '';
        el.textContent = '0' + suffix;
      });
      setTimeout(() => {
        document.querySelectorAll('.stat-counter').forEach((el) => {
          const target = parseInt(el.dataset.target || '0', 10);
          const suffix = el.dataset.suffix || '';
          const duration = 1750;
          const start = performance.now();
          function step(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      }, delayMs);
    }

    // =========================================================================
    // INTERACTIVE 3D PARTICLE GLOBE (Contact Section)
    // =========================================================================
    let globeRaf = null;
    function initParticleGlobe() {
      const canvas = document.getElementById('particleGlobe');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      function resize() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener('resize', resize);

      const colors = ['#ff4d3d', '#f59e0b', '#3b82f6', '#10b981', '#ec4899', '#a855f7', '#ffffff'];
      const points = [];
      const count = 165;
      for (let i = 0; i < count; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        points.push({
          x: Math.sin(phi) * Math.cos(theta),
          y: Math.sin(phi) * Math.sin(theta),
          z: Math.cos(phi),
          color: colors[i % colors.length],
          size: 2.2 + (i % 3) * 1.1,
        });
      }

      let rotY = 0;
      let rotX = 0.28;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        rotY += (e.clientX - lastX) * 0.008;
        rotX += (e.clientY - lastY) * 0.008;
        lastX = e.clientX;
        lastY = e.clientY;
      });

      if (globeRaf) cancelAnimationFrame(globeRaf);
      function draw() {
        const w = canvas.width / dpr;
        const h = canvas.height / dpr;
        ctx.clearRect(0, 0, w, h);

        if (!dragging) rotY += 0.0055;
        const radius = Math.min(w, h) * 0.38;
        const cx = w / 2;
        const cy = h / 2;

        // Subtle crimson halo behind globe
        const grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.25);
        grad.addColorStop(0, 'rgba(230, 57, 46, 0.22)');
        grad.addColorStop(1, 'rgba(230, 57, 46, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
        ctx.fill();

        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        const projected = points.map((p) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;
          const scale = 2.6 / (2.6 - z2);
          return {
            sx: cx + x1 * radius * scale,
            sy: cy + y2 * radius * scale,
            z: z2,
            scale,
            color: p.color,
            size: p.size,
          };
        });

        projected.sort((a, b) => a.z - b.z);
        for (const p of projected) {
          const alpha = Math.max(0.18, Math.min(1, (p.z + 1.2) / 2.2));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, p.size * p.scale * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        globeRaf = requestAnimationFrame(draw);
      }
      draw();
    }

    // =========================================================================
    // COPY TO CLIPBOARD WITH FALLBACK
    // =========================================================================
    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast(`Copied: ${text}`),
          () => fallbackCopy(text)
        );
      } else {
        fallbackCopy(text);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(`Copied: ${text}`);
      } catch (e) {
        showToast('Email: ' + text);
      }
      document.body.removeChild(ta);
    }

    // =========================================================================
    // INIT & EVENT LISTENERS
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();

      renderProjects();
      renderSkills();
      runHeroNameTyping(2650);
      animateCounters(3100);
      initParticleGlobe();

      bindPhotoUpload('heroPhotoInput', 'heroPortraitImg', 'heroPortraitPlaceholder', 'heroPhotoReplaceBtn', 'Hero portrait');
      bindPhotoUpload('aboutPhotoInput', 'aboutPhotoImg', 'aboutPhotoPlaceholder', 'aboutPhotoReplaceBtn', 'About photo');

      // Carousel controls
      document.getElementById('prevProjectBtn').addEventListener('click', () => {
        carouselStart = (carouselStart - 1 + PROJECTS.length) % PROJECTS.length;
        renderProjects();
      });
      document.getElementById('nextProjectBtn').addEventListener('click', () => {
        carouselStart = (carouselStart + 1) % PROJECTS.length;
        renderProjects();
      });

      // Delegated clicks for project modals & skill filters
      document.addEventListener('click', (e) => {
        const projBtn = e.target.closest('.open-project-btn');
        if (projBtn) {
          openProjectModal(projBtn.dataset.projectId);
          return;
        }
        const skillBtn = e.target.closest('.skill-tag-btn');
        if (skillBtn) {
          const tag = skillBtn.dataset.skillTag;
          selectedSkillFilter = selectedSkillFilter === tag ? null : tag;
          carouselStart = 0;
          renderSkills();
          renderProjects();
          if (selectedSkillFilter) {
            showToast(`Filtering projects by ${selectedSkillFilter}`);
            document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
          }
        }
      });

      document.getElementById('clearSkillFilterBtn').addEventListener('click', () => {
        selectedSkillFilter = null;
        renderSkills();
        renderProjects();
      });

      document.getElementById('closeModalBtn').addEventListener('click', closeProjectModal);
      document.getElementById('projectModal').addEventListener('click', (e) => {
        if (e.target.id === 'projectModal') closeProjectModal();
      });

      // Contact Buttons
      document.getElementById('copyEmailBtn').addEventListener('click', () => copyText(PORTFOLIO_CONFIG.email));
      document.getElementById('sendEmailBtn').addEventListener('click', () => {
        window.open(`mailto:${PORTFOLIO_CONFIG.email}?subject=Hello%20Pragya!`, '_blank');
        showToast('Opening email client...');
      });
      document.getElementById('whatsappBtn').addEventListener('click', () => {
        if (PORTFOLIO_CONFIG.whatsappNumber === '910000000000') {
          showToast('Add your WhatsApp number in PORTFOLIO_CONFIG!');
          return;
        }
        window.open(`https://wa.me/${PORTFOLIO_CONFIG.whatsappNumber}?text=Hi%20Pragya!`, '_blank');
      });
      document.getElementById('resumeBtn').addEventListener('click', () => {
        if (PORTFOLIO_CONFIG.resumeUrl) {
          window.open(PORTFOLIO_CONFIG.resumeUrl, '_blank', 'noopener,noreferrer');
        } else {
          showToast('Add your Resume PDF link in PORTFOLIO_CONFIG!');
        }
      });
      document.getElementById('linkedinBtn').addEventListener('click', () => {
        window.open(PORTFOLIO_CONFIG.linkedinUrl, '_blank', 'noopener,noreferrer');
      });
      document.getElementById('xBtn').addEventListener('click', () => {
        window.open(PORTFOLIO_CONFIG.xUrl, '_blank', 'noopener,noreferrer');
      });

      // Contact Form
      document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('visitorName').value.trim();
        const status = document.getElementById('formStatus');
        status.textContent = `Thanks, ${name || 'friend'}! Message recorded.`;
        status.classList.remove('hidden');
        showToast(`Hey ${name || 'there'}! Thanks for reaching out.`);
        e.target.reset();
      });

      // Replay Full Cinematic Spotlight Intro & All Figma Wireframe Reveals
      document.getElementById('replayAnimBtn').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.querySelectorAll('.portfolio-letter, .hero-stage-top, .hero-stage-portrait, .hero-stage-identity, .hero-stage-stats').forEach((el) => {
          el.style.animation = 'none';
          void el.offsetWidth;
          el.style.animation = '';
        });
        runHeroNameTyping(2650);
        animateCounters(3100);
        revealedSections.clear();
        document.querySelectorAll('.figma-section').forEach((sec) => {
          sec.classList.remove('wireframe-active', 'wireframe-resolving');
        });
        const jPath = document.getElementById('journeyCurvePath');
        if (jPath) jPath.classList.remove('drawn');
        showToast('Replaying Cinematic Spotlight Intro!');
      });

      // ScrollSpy + Figma Wireframe Reveal Observer
      const revealedSections = new Set();
      const figmaObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !revealedSections.has(entry.target)) {
              revealedSections.add(entry.target);
              triggerFigmaReveal(entry.target);
              if (entry.target.id === 'journey') {
                const path = document.getElementById('journeyCurvePath');
                if (path) setTimeout(() => path.classList.add('drawn'), 1950);
              }
            }
          });
        },
        { threshold: 0.16 }
      );
      document.querySelectorAll('.figma-section').forEach((sec) => figmaObserver.observe(sec));

      const navSections = ['home', 'about', 'work', 'skills', 'journey', 'contact'];
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              document.querySelectorAll('.nav-link').forEach((link) => {
                link.classList.toggle('active', link.dataset.nav === id);
              });
            }
          });
        },
        { threshold: 0.35 }
      );
      navSections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) navObserver.observe(el);
      });
    });
