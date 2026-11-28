import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isTouchViewport = () =>
  window.matchMedia('(pointer: coarse)').matches ||
  (navigator.maxTouchPoints > 0 && window.innerWidth < 1024);

/* --------------------------------------------------------------------------
 * 1. Lenis smooth scroll synced cleanly with GSAP ScrollTrigger
 * -------------------------------------------------------------------------- */
function initSmoothScroll(): Lenis | null {
  if (prefersReduced() || isTouchViewport()) return null;

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
    allowNestedScroll: true,
    overscroll: true,
    wheelMultiplier: 0.95,
    prevent: (node) => {
      if (!(node instanceof Element)) return false;
      const scrollable = node.closest<HTMLElement>(
        '.prompt-code, .docs-sidebar, .code-panel pre, .diff-code, .docs-flow, .docs-table-wrap, textarea, [data-lenis-prevent]'
      );
      if (!scrollable) return false;
      return (
        scrollable.scrollHeight > scrollable.clientHeight + 1 ||
        scrollable.scrollWidth > scrollable.clientWidth + 1
      );
    },
  });

  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -72 });
      const details = anchor.closest('details');
      if (details) details.removeAttribute('open');
    });
  });

  return lenis;
}

/* --------------------------------------------------------------------------
 * 2. Glide pixel mascot squash-and-stretch reaction (motion-design skill)
 * -------------------------------------------------------------------------- */
function hopMascot(selector = '[data-mascot]') {
  if (prefersReduced()) return;
  document.querySelectorAll<HTMLElement>(selector).forEach((wrap) => {
    const sprite = wrap.querySelector<SVGElement>('.mascot-sprite');
    const g1 = wrap.querySelector<SVGElement>('.mascot-ghost--1');
    const g2 = wrap.querySelector<SVGElement>('.mascot-ghost--2');
    if (!sprite) return;

    gsap.killTweensOf([sprite, g1, g2]);
    const tl = gsap.timeline();
    tl.to(sprite, { scaleX: 1.14, scaleY: 0.84, y: 2, duration: 0.08, ease: 'power2.out' })
      .to(sprite, { scaleX: 0.92, scaleY: 1.12, y: -11, duration: 0.16, ease: 'power3.out' })
      .to(sprite, { scaleX: 1.05, scaleY: 0.95, y: 0, duration: 0.13, ease: 'power2.in' })
      .to(sprite, { scaleX: 1, scaleY: 1, y: 0, duration: 0.11, ease: 'power2.out' });

    if (g1 && g2) {
      gsap.fromTo(
        g1,
        { opacity: 0.45, x: -6, y: -4 },
        { opacity: 0, x: -16, y: 0, duration: 0.36, ease: 'power2.out' }
      );
      gsap.fromTo(
        g2,
        { opacity: 0.25, x: -12, y: -2 },
        { opacity: 0, x: -28, y: 0, duration: 0.42, ease: 'power2.out' }
      );
    }
  });
}

/* --------------------------------------------------------------------------
 * 3. GSAP Polish-lens entrance & ScrollTrigger choreography
 * -------------------------------------------------------------------------- */
function initScrollChoreography() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Reading progress spine along viewport edge
    const spineFill = document.querySelector<HTMLElement>('.scroll-spine__fill');
    if (spineFill) {
      gsap.to(spineFill, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });
    }

    // Hero settle choreography (visible at first paint for LCP, subtle lift)
    if (document.querySelector('.mast-title')) {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.mast-title', { y: 12, opacity: 0.72, duration: 0.36, clearProps: 'transform,opacity' })
        .from('.hero-side', { y: 10, opacity: 0.72, duration: 0.32, clearProps: 'transform,opacity' }, '-=0.26')
        .from('.hero-workbench', { y: 12, opacity: 0.78, duration: 0.38, clearProps: 'transform,opacity' }, '-=0.24');
    }

    // Section scroll reveals (always visible at rest if JS disabled)
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 18,
        opacity: 0.01,
        duration: 0.46,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // Micro-cascade for guarantee items, chapter rows, agent commands, and FAQ items
    const groups = [
      '.guarantees .guarantee-item',
      '.chapter-list .chapter-row',
      '.agent-commands .cmd-copy-row',
      '.faq-list .faq-item',
    ];
    groups.forEach((selector) => {
      const items = gsap.utils.toArray<HTMLElement>(selector);
      if (!items.length) return;
      gsap.from(items, {
        y: 14,
        opacity: 0.01,
        duration: 0.38,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: items[0].parentElement,
          start: 'top 85%',
          once: true,
        },
      });
    });

    // Write-loop pipeline step wave & scroll-driven step accent
    const pipeSteps = gsap.utils.toArray<HTMLElement>('#panel-pipe-loop .pipeline-step');
    if (pipeSteps.length) {
      gsap.from(pipeSteps, {
        y: 16,
        opacity: 0.01,
        duration: 0.42,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#panel-pipe-loop',
          start: 'top 84%',
          once: true,
        },
      });

      ScrollTrigger.create({
        trigger: '#architecture',
        start: 'top 70%',
        end: 'bottom 40%',
        onUpdate: (self) => {
          const idx = Math.min(pipeSteps.length - 1, Math.floor(self.progress * pipeSteps.length));
          pipeSteps.forEach((step, i) => {
            step.classList.toggle('is-active', i === idx);
          });
        },
      });
    }

    // Subtle diff token highlight pulse on scroll into view
    document.querySelectorAll<HTMLElement>('.diff-pane').forEach((pane) => {
      const changed = pane.querySelectorAll<HTMLElement>('.diff-line--del, .diff-line--add');
      if (!changed.length) return;
      gsap.from(changed, {
        x: -8,
        opacity: 0.25,
        duration: 0.36,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: pane,
          start: 'top 85%',
          once: true,
        },
      });
    });
  });
}

/* --------------------------------------------------------------------------
 * 4. Video Stage Controls (WCAG 2.2.2 + Gate 18: pause/play, mute, viewport sync)
 * -------------------------------------------------------------------------- */
function initVideoPlayers() {
  const reduced = prefersReduced();

  document.querySelectorAll<HTMLElement>('[data-video-stage]').forEach((stage) => {
    const video = stage.querySelector<HTMLVideoElement>('video');
    const toggleBtn = stage.querySelector<HTMLButtonElement>('[data-video-toggle]');
    const muteBtn = stage.querySelector<HTMLButtonElement>('[data-video-mute]');
    const progressFill = stage.querySelector<HTMLElement>('[data-video-progress]');
    if (!video) return;

    let userPaused = reduced;
    let inView = false;

    const syncButtons = () => {
      if (toggleBtn) {
        const playing = !video.paused && !video.ended;
        toggleBtn.textContent = playing ? 'Pause' : 'Play';
        toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      }
      if (muteBtn) {
        muteBtn.textContent = video.muted ? 'Sound off' : 'Sound on';
        muteBtn.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
      }
    };

    const syncPlayState = () => {
      if (inView && !userPaused && !stage.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      syncButtons();
    };

    if (reduced) {
      video.removeAttribute('autoplay');
      video.pause();
    }

    toggleBtn?.addEventListener('click', () => {
      userPaused = !video.paused;
      if (userPaused) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
      syncButtons();
    });

    muteBtn?.addEventListener('click', () => {
      video.muted = !video.muted;
      if (!video.muted && video.paused) {
        userPaused = false;
        video.play().catch(() => {});
      }
      syncButtons();
    });

    video.addEventListener('play', syncButtons);
    video.addEventListener('pause', syncButtons);

    if (progressFill) {
      video.addEventListener('timeupdate', () => {
        if (!video.duration || !Number.isFinite(video.duration)) return;
        const pct = Math.min(1, Math.max(0, video.currentTime / video.duration));
        progressFill.style.transform = `scaleX(${pct})`;
      });
    }

    // Off-screen pause for GPU/battery savings (Gate 18)
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPlayState();
      },
      { threshold: 0.25 }
    );
    io.observe(stage);

    syncButtons();
  });

  // Hero stage mode switcher: Intro Film <-> Live Edit <-> Static Editor Capture
  const heroStageTabs = document.querySelectorAll<HTMLButtonElement>('[data-hero-mode]');
  const heroPanels = document.querySelectorAll<HTMLElement>('[data-hero-panel]');
  heroStageTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.heroMode;
      heroStageTabs.forEach((t) => {
        const active = t === btn;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      heroPanels.forEach((panel) => {
        const match = panel.dataset.heroPanel === mode;
        panel.hidden = !match;
        const vid = panel.querySelector<HTMLVideoElement>('video');
        if (vid) {
          if (match && !prefersReduced()) vid.play().catch(() => {});
          else vid.pause();
        }
        if (match && !prefersReduced()) {
          gsap.fromTo(panel, { opacity: 0.35 }, { opacity: 1, duration: 0.24, ease: 'power2.out' });
        }
      });
      hopMascot('#hero-mascot');
    });
  });

  // Watch-the-code interactive chapter scrubber
  const chapterVideo = document.querySelector<HTMLVideoElement>('#watch-code-video');
  const chapterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-chapter-start]'));
  if (chapterVideo && chapterButtons.length) {
    const chapters = chapterButtons.map((btn) => {
      const row = btn.closest<HTMLElement>('[data-chapter-row]');
      return {
        btn,
        row,
        start: Number(btn.dataset.chapterStart || '0'),
        end: Number(btn.dataset.chapterEnd || '24.5'),
        bar: (row || btn).querySelector<HTMLElement>('.chapter-btn__bar'),
      };
    });

    const setActiveChapter = (activeIndex: number) => {
      chapters.forEach((ch, idx) => {
        const val = idx === activeIndex ? 'true' : 'false';
        ch.btn.setAttribute('aria-current', val);
        ch.row?.setAttribute('aria-current', val);
      });
    };

    chapters.forEach((ch, idx) => {
      const seek = () => {
        chapterVideo.currentTime = ch.start + 0.05;
        chapterVideo.play().catch(() => {});
        setActiveChapter(idx);
        hopMascot('#close-mascot');
      };
      ch.btn.addEventListener('click', seek);
      ch.row?.addEventListener('click', (e) => {
        if (e.target !== ch.btn && !ch.btn.contains(e.target as Node)) seek();
      });
    });

    chapterVideo.addEventListener('timeupdate', () => {
      const t = chapterVideo.currentTime;
      let activeIdx = 0;
      chapters.forEach((ch, idx) => {
        if (t >= ch.start) activeIdx = idx;
        if (ch.bar) {
          const span = Math.max(0.1, ch.end - ch.start);
          const pct = t < ch.start ? 0 : t >= ch.end ? 1 : (t - ch.start) / span;
          ch.bar.style.transform = `scaleX(${pct})`;
        }
      });
      setActiveChapter(activeIdx);
    });
  }
}

/* --------------------------------------------------------------------------
 * 5. Instant-copy engine, Hero diff swatches, Tab switchers, Cinema modal
 * -------------------------------------------------------------------------- */
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function initInteractions() {
  const toastEl = document.getElementById('copy-toast');
  let toastTimer: number | undefined;

  const showCopyToast = (label?: string | null) => {
    if (!toastEl) return;
    toastEl.textContent = label ? `Copied ${label}` : 'Copied to clipboard';
    toastEl.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 1800);
  };

  const timers = new WeakMap<HTMLElement, number>();
  const markCopied = (el: HTMLElement) => {
    const stateEl = el.querySelector<HTMLElement>('[data-copy-state]');
    const target = stateEl ?? (el.matches('.btn, .code-panel__copy') ? el : null);
    if (target && !target.dataset.originalLabel) {
      target.dataset.originalLabel = target.textContent || '';
    }
    if (target) target.textContent = 'Copied';
    el.classList.add('is-copied');

    const prev = timers.get(el);
    if (prev) window.clearTimeout(prev);
    const id = window.setTimeout(() => {
      el.classList.remove('is-copied');
      if (target && target.dataset.originalLabel !== undefined) {
        target.textContent = target.dataset.originalLabel;
      }
    }, 1600);
    timers.set(el, id);
  };

  // Instant-copy buttons, command chips, and inline commands
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      const ok = await copyToClipboard(text);
      if (!ok) return;
      markCopied(btn);
      const container = btn.closest<HTMLElement>('.code-panel, .diff-pane');
      if (container) markCopied(container);
      showCopyToast(btn.getAttribute('data-copy-label'));
      hopMascot();
    });
  });

  // Click-anywhere instant copy on code and prompt blocks (preserves drag-scroll & text selection)
  document.querySelectorAll<HTMLElement>('[data-copy-code]').forEach((block) => {
    let startX = 0;
    let startY = 0;
    let dragged = false;

    block.addEventListener(
      'pointerdown',
      (event) => {
        startX = event.clientX;
        startY = event.clientY;
        dragged = false;
      },
      { passive: true }
    );

    block.addEventListener(
      'pointermove',
      (event) => {
        if (Math.abs(event.clientX - startX) > 8 || Math.abs(event.clientY - startY) > 8) {
          dragged = true;
        }
      },
      { passive: true }
    );

    block.addEventListener('click', async () => {
      if (dragged) {
        dragged = false;
        return;
      }
      const selected = window.getSelection()?.toString().trim();
      if (selected) return;
      const text = block.getAttribute('data-copy-code') || block.textContent || '';
      if (!text) return;
      const ok = await copyToClipboard(text);
      if (!ok) return;
      const container = block.closest<HTMLElement>('.code-panel, .diff-pane');
      if (container) {
        markCopied(container);
        const copyBtn = container.querySelector<HTMLButtonElement>('.code-panel__copy');
        if (copyBtn) markCopied(copyBtn);
      }
      showCopyToast(block.getAttribute('data-copy-label'));
      hopMascot();
    });
  });

  // Hero Tailwind diff token toggle (syncs live diff + copyable JSX snippet)
  const diffTokenEl = document.getElementById('hero-diff-token');
  const heroDiffCode = document.getElementById('hero-diff-code');
  const heroDiffCopyBtn = document.getElementById('hero-diff-copy');
  const buildHeroJsx = (token: string) =>
    `<section className="mx-auto max-w-3xl">\n  <h1 className="\n    mt-6 text-6xl font-semibold\n    ${token}\n  ">\n    Notes your whole team can find.\n  </h1>\n</section>`;

  document.querySelectorAll<HTMLButtonElement>('[data-diff-token]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const token = btn.getAttribute('data-diff-token');
      if (!token || !diffTokenEl) return;
      diffTokenEl.textContent = `+   ${token}`;
      const nextSnippet = buildHeroJsx(token);
      heroDiffCode?.setAttribute('data-copy-code', nextSnippet);
      heroDiffCopyBtn?.setAttribute('data-copy', nextSnippet);
      document.querySelectorAll<HTMLButtonElement>('[data-diff-token]').forEach((b) => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      if (!prefersReduced()) {
        gsap.fromTo(
          diffTokenEl,
          { x: -6, opacity: 0.4 },
          { x: 0, opacity: 1, duration: 0.2, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
      hopMascot('#hero-mascot');
    });
  });

  // Accessible tab switchers (frameworks + architecture pipeline)
  document.querySelectorAll<HTMLElement>('[data-switch]').forEach((group) => {
    const tabs = Array.from(group.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const activate = (nextTab: HTMLButtonElement) => {
      tabs.forEach((tab) => {
        const selected = tab === nextTab;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        const panelId = tab.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !selected;
          if (selected && !prefersReduced()) {
            gsap.fromTo(
              panel,
              { y: 6, opacity: 0.25 },
              { y: 0, opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform,opacity' }
            );
          }
        }
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (event) => {
        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        tabs[nextIndex].focus();
        activate(tabs[nextIndex]);
      });
    });
  });

  // Cinema modal for full 2:22 narrated walkthrough
  const dialog = document.querySelector<HTMLDialogElement>('#demo-dialog');
  const frameHost = dialog?.querySelector<HTMLElement>('[data-demo-frame]');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-open-demo]');
  const closeBtn = dialog?.querySelector<HTMLButtonElement>('[data-close-demo]');

  const closeDialog = () => {
    if (!dialog) return;
    dialog.close();
    if (frameHost) frameHost.innerHTML = '';
  };

  openBtn?.addEventListener('click', () => {
    if (!dialog || !frameHost) return;
    frameHost.innerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/itpLGY9rQKU?autoplay=1&rel=0" title="Glide 2 minute 22 second demo walkthrough" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    dialog.showModal();
    if (!prefersReduced()) {
      gsap.fromTo(dialog, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.26, ease: 'power3.out' });
    }
  });

  closeBtn?.addEventListener('click', closeDialog);
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog?.addEventListener('cancel', () => {
    if (frameHost) frameHost.innerHTML = '';
  });
}

/* --------------------------------------------------------------------------
 * 6. Docs sidebar scrollspy & instant section filter (/ shortcut)
 * -------------------------------------------------------------------------- */
function initDocsNavigation() {
  const nav = document.getElementById('docs-nav');
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('[data-doc-link]'));
  const sections = links
    .map((link) => {
      const id = link.dataset.docLink || '';
      const el = document.getElementById(id);
      return el ? { id, link, el } : null;
    })
    .filter((item): item is { id: string; link: HTMLAnchorElement; el: HTMLElement } => Boolean(item));

  const setActive = (activeId: string) => {
    links.forEach((link) => {
      if (link.dataset.docLink === activeId) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if (sections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-84px 0px -65% 0px', threshold: 0 }
    );
    sections.forEach(({ el }) => io.observe(el));
  }

  const filterInput = document.getElementById('docs-filter') as HTMLInputElement | null;
  const noResults = document.getElementById('docs-no-results');
  const groups = Array.from(nav.querySelectorAll<HTMLElement>('[data-nav-group]'));

  if (filterInput) {
    const applyFilter = () => {
      const query = filterInput.value.trim().toLowerCase();
      let visibleCount = 0;

      groups.forEach((group) => {
        let groupHasMatch = false;
        group.querySelectorAll<HTMLElement>('li').forEach((li) => {
          const link = li.querySelector<HTMLAnchorElement>('[data-doc-link]');
          const id = link?.dataset.docLink || '';
          const sectionText = document.getElementById(id)?.textContent?.toLowerCase() || '';
          const label = (link?.textContent || '').toLowerCase();
          const match = !query || label.includes(query) || sectionText.includes(query);
          li.hidden = !match;
          if (match) {
            groupHasMatch = true;
            visibleCount++;
          }
        });
        group.hidden = !groupHasMatch;
      });

      noResults?.classList.toggle('is-visible', visibleCount === 0);
    };

    filterInput.addEventListener('input', applyFilter);

    // Press `/` anywhere outside inputs to focus docs filter; Enter jumps to first match
    document.addEventListener('keydown', (event) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault();
        filterInput.focus();
      }
    });

    filterInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        const firstVisible = links.find((l) => !l.closest('li')?.hidden);
        if (firstVisible) {
          firstVisible.click();
          filterInput.blur();
        }
      } else if (event.key === 'Escape') {
        filterInput.value = '';
        applyFilter();
        filterInput.blur();
      }
    });
  }
}

/* --------------------------------------------------------------------------
 * 7. Live GitHub stars feed, header scroll elevation & /contact mailto builder
 * -------------------------------------------------------------------------- */
function initHeaderAndStars() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (header) {
    const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  const starEls = Array.from(document.querySelectorAll<HTMLElement>('[data-gh-stars]'));
  if (!starEls.length) return;

  const formatStars = (n: number) =>
    n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n);

  const renderStars = (count: number) => {
    const formatted = formatStars(count);
    starEls.forEach((el) => {
      el.textContent = formatted;
      const anchor = el.closest<HTMLAnchorElement>('.gh-star-btn');
      if (anchor) {
        anchor.setAttribute('aria-label', `Star SrivarsanK/Glide on GitHub (${count} stars)`);
      }
    });
  };

  const CACHE_KEY = 'glide_gh_stars_v1';
  const CACHE_TTL_MS = 5 * 60 * 1000;
  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as { count: number; ts: number };
      if (typeof cached.count === 'number' && Date.now() - cached.ts < CACHE_TTL_MS) {
        renderStars(cached.count);
        return;
      }
    }
  } catch {}

  fetch('https://api.github.com/repos/SrivarsanK/Glide', {
    headers: { Accept: 'application/vnd.github+json' },
  })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (typeof data?.stargazers_count === 'number') {
        renderStars(data.stargazers_count);
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ count: data.stargazers_count, ts: Date.now() })
          );
        } catch {}
      }
    })
    .catch(() => {});
}

function initContactForm() {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  if (!form) return;

  const nameEl = document.getElementById('contact-name') as HTMLInputElement | null;
  const emailEl = document.getElementById('contact-email') as HTMLInputElement | null;
  const kindEl = document.getElementById('contact-kind') as HTMLSelectElement | null;
  const areaEl = document.getElementById('contact-area') as HTMLSelectElement | null;
  const subjectEl = document.getElementById('contact-subject') as HTMLInputElement | null;
  const bodyEl = document.getElementById('contact-body') as HTMLTextAreaElement | null;
  const copyBtn = document.getElementById('contact-copy-btn') as HTMLButtonElement | null;
  const toastEl = document.getElementById('copy-toast');

  const presets: Record<string, { kind: string; area: string; subject: string; placeholder: string }> = {
    contribution: {
      kind: 'Contribution request',
      area: 'AST writer & Tailwind tokens',
      subject: '[Glide Contribution] ',
      placeholder:
        'Describe the PR, issue, or area you want to contribute to, plus your GitHub handle or proposed approach.',
    },
    adapter: {
      kind: 'New framework adapter',
      area: 'Framework adapters (React/Vue/Svelte/Astro)',
      subject: '[Glide Adapter] ',
      placeholder:
        'Which framework or syntax would you like to support or improve? Share example markup and parser notes.',
    },
    bug: {
      kind: 'Bug report',
      area: 'AST writer & Tailwind tokens',
      subject: '[Glide Bug] ',
      placeholder:
        'Share steps to reproduce, framework + Vite version, and any refusal code (e.g. STALE_DIGEST, UNSUPPORTED_OPERATION).',
    },
    general: {
      kind: 'General inquiry',
      area: 'Not applicable',
      subject: '[Glide] ',
      placeholder: 'Write your message for Srivarsan Kannan...',
    },
  };

  const presetButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-contact-preset]'));
  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.contactPreset || 'contribution';
      const preset = presets[key];
      if (!preset) return;
      presetButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      if (kindEl) kindEl.value = preset.kind;
      if (areaEl) areaEl.value = preset.area;
      if (subjectEl) {
        const cur = subjectEl.value.trim();
        if (!cur || cur.startsWith('[Glide')) {
          subjectEl.value = preset.subject;
        }
      }
      if (bodyEl) bodyEl.placeholder = preset.placeholder;
      hopMascot('#contact-mascot');
    });
  });

  const buildPayload = () => {
    const name = (nameEl?.value || '').trim();
    const email = (emailEl?.value || '').trim();
    const kind = (kindEl?.value || 'Contribution request').trim();
    const area = (areaEl?.value || '').trim();
    const subject = (subjectEl?.value || `[Glide] ${kind}`).trim();
    const message = (bodyEl?.value || '').trim();

    const lines = [
      `Name: ${name || '(not provided)'}`,
      `Email: ${email || '(not provided)'}`,
      `Request type: ${kind}`,
    ];
    if (area && area !== 'Not applicable') {
      lines.push(`Contribution area: ${area}`);
    }
    lines.push('', message);
    return { subject, body: lines.join('\n') };
  };

  const notify = (msg: string) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    window.setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const { subject, body } = buildPayload();
    const mailto = `mailto:srivarsankannan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    notify('Opening mail app for srivarsankannan@gmail.com');
    hopMascot('#contact-mascot');
    window.location.href = mailto;
  });

  copyBtn?.addEventListener('click', async () => {
    const { subject, body } = buildPayload();
    const formatted = `To: srivarsankannan@gmail.com\nSubject: ${subject}\n\n${body}`;
    const ok = await copyToClipboard(formatted);
    if (!ok) return;
    const original = copyBtn.textContent;
    copyBtn.textContent = 'Copied';
    copyBtn.classList.add('is-copied');
    notify('Copied email draft for srivarsankannan@gmail.com');
    hopMascot('#contact-mascot');
    window.setTimeout(() => {
      copyBtn.textContent = original;
      copyBtn.classList.remove('is-copied');
    }, 1600);
  });
}

// Boot once DOM is ready
initSmoothScroll();
initScrollChoreography();
initVideoPlayers();
initInteractions();
initDocsNavigation();
initHeaderAndStars();
initContactForm();
