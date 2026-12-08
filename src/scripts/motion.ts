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

    // Hero settle choreography (visible at first paint for LCP, opacity-only so parallax transforms never fight)
    if (document.querySelector('.mast-title')) {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.mast-title', { opacity: 0.72, duration: 0.36, clearProps: 'opacity' })
        .from('.hero-side', { opacity: 0.72, duration: 0.32, clearProps: 'opacity' }, '-=0.26')
        .from('.hero-workbench', { opacity: 0.78, duration: 0.38, clearProps: 'opacity' }, '-=0.24');
    }

    // Section scroll reveals (opacity-only so continuous section parallax owns transform cleanly without reset jumps)
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        opacity: 0.01,
        duration: 0.46,
        ease: 'power3.out',
        clearProps: 'opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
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
        y: 12,
        opacity: 0.01,
        duration: 0.36,
        stagger: 0.045,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: items[0].parentElement,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // Interactive AST write-guard simulator plays automatically once on scroll entry (see initSafetySimulator)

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
 * 4. Video Stage Controls (WCAG 2.2.2 + Gate 18: pause/play icon, viewport sync)
 * -------------------------------------------------------------------------- */
function initVideoPlayers() {
  const reduced = prefersReduced();

  document.querySelectorAll<HTMLElement>('[data-video-stage]').forEach((stage) => {
    const video = stage.querySelector<HTMLVideoElement>('video');
    const toggleBtn = stage.querySelector<HTMLButtonElement>('[data-video-toggle]');
    if (!video) return;

    let userPaused = reduced;
    let inView = false;

    const syncButtons = () => {
      if (toggleBtn) {
        const playing = !video.paused && !video.ended;
        toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        toggleBtn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
        toggleBtn.setAttribute('title', playing ? 'Pause' : 'Play');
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

    video.addEventListener('play', syncButtons);
    video.addEventListener('pause', syncButtons);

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

function initInteractions(lenis: Lenis | null = null) {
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
    const isIconOnly = Boolean(
      target && (target.hasAttribute('data-copy-icon') || target.querySelector('[data-copy-icon]'))
    );
    if (target && !isIconOnly) {
      if (!target.dataset.originalLabel) {
        target.dataset.originalLabel = target.textContent || '';
      }
      target.textContent = 'Copied';
    }
    el.classList.add('is-copied');

    const prev = timers.get(el);
    if (prev) window.clearTimeout(prev);
    const id = window.setTimeout(() => {
      el.classList.remove('is-copied');
      if (target && !isIconOnly && target.dataset.originalLabel !== undefined) {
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

  // Hero Tailwind diff token toggle (syncs live diff + pixel snap preview + atomic rename cloud bubble + copyable JSX snippet)
  const diffTokenEl = document.getElementById('hero-diff-token');
  const heroDiffCode = document.getElementById('hero-diff-code');
  const heroDiffCopyBtn = document.getElementById('hero-diff-copy');
  const heroSnapPreview = document.getElementById('hero-live-preview-text');
  const heroSnapMs = document.getElementById('hero-snap-ms');
  const heroAtomicBubble = document.getElementById('hero-atomic-bubble');
  const buildHeroJsx = (token: string) =>
    `<section className="mx-auto max-w-3xl">\n  <h1 className="\n    mt-6 text-6xl font-semibold\n    ${token}\n  ">\n    Notes your whole team can find.\n  </h1>\n</section>`;

  document.querySelectorAll<HTMLButtonElement>('[data-diff-token]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const token = btn.getAttribute('data-diff-token');
      const previewColor = btn.getAttribute('data-preview-color');
      if (!token || !diffTokenEl) return;
      diffTokenEl.textContent = `+   ${token}`;
      if (previewColor) {
        diffTokenEl.style.setProperty('--diff-add-color', previewColor);
        if (heroSnapPreview) {
          heroSnapPreview.style.color = previewColor;
          heroSnapPreview.style.borderColor = previewColor;
        }
      }
      if (heroSnapMs) {
        const ms = 9 + Math.floor(Math.random() * 5);
        heroSnapMs.textContent = `✦ SNAP:4PX · ${ms}ms`;
      }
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
        if (heroAtomicBubble) {
          gsap.fromTo(
            heroAtomicBubble,
            { x: 7, scale: 0.93 },
            { x: 0, scale: 1, duration: 0.24, ease: 'back.out(2.2)', clearProps: 'transform' }
          );
        }
      }
      hopMascot('#hero-mascot');
    });
  });

  // Interactive 4-step workspace walkthrough (clicks, keyboard arrows, Prev/Next + Step 4 bridge to #architecture)
  document.querySelectorAll<HTMLElement>('[data-story-walkthrough]').forEach((root) => {
    const beats = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-story-step]'));
    const segs = Array.from(root.querySelectorAll<HTMLElement>('[data-story-seg]'));
    const counter = root.querySelector<HTMLElement>('[data-story-counter]');
    const prevBtn = root.querySelector<HTMLButtonElement>('[data-story-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-story-next]');
    if (!beats.length) return;

    let activeIndex = 0;

    const activateBeat = (index: number, focusBeat = false) => {
      activeIndex = Math.max(0, Math.min(beats.length - 1, index));
      beats.forEach((beat, i) => {
        const selected = i === activeIndex;
        beat.classList.toggle('is-active', selected);
        beat.setAttribute('aria-selected', selected ? 'true' : 'false');
        beat.setAttribute('tabindex', selected ? '0' : '-1');
        const panelId = beat.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !selected;
          if (selected && !prefersReduced()) {
            gsap.fromTo(
              panel,
              { opacity: 0.3, y: 8 },
              { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' }
            );
          }
        }
      });

      segs.forEach((seg, i) => {
        seg.classList.toggle('is-active', i <= activeIndex);
      });

      if (counter) {
        counter.textContent = `STEP 0${activeIndex + 1} / 0${beats.length}`;
      }
      if (prevBtn) {
        prevBtn.disabled = activeIndex === 0;
      }
      if (nextBtn) {
        const label = beats[activeIndex].getAttribute('data-next-label') || 'Next step →';
        nextBtn.textContent = label;
      }
      if (focusBeat) {
        beats[activeIndex].focus();
      }
    };

    beats.forEach((beat, idx) => {
      beat.addEventListener('click', () => activateBeat(idx));
      beat.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          event.preventDefault();
          activateBeat((idx + 1) % beats.length, true);
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          event.preventDefault();
          activateBeat((idx - 1 + beats.length) % beats.length, true);
        }
      });
    });

    prevBtn?.addEventListener('click', () => {
      if (activeIndex > 0) activateBeat(activeIndex - 1);
    });

    nextBtn?.addEventListener('click', () => {
      if (activeIndex < beats.length - 1) {
        activateBeat(activeIndex + 1);
      } else {
        const nextSection = document.getElementById('architecture');
        if (nextSection) {
          if (lenis) {
            lenis.scrollTo(nextSection, { offset: -72 });
          } else {
            nextSection.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
          }
        }
      }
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

  const notify = (msg: string) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    window.setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  };

  const submitBtn = document.getElementById('contact-submit-btn') as HTMLButtonElement | null;
  const statusEl = document.getElementById('contact-status') as HTMLElement | null;
  const websiteEl = document.getElementById('contact-website') as HTMLInputElement | null;

  const setStatus = (state: 'sending' | 'success' | 'error' | null, message = '') => {
    if (!statusEl) return;
    if (!state) {
      statusEl.hidden = true;
      statusEl.removeAttribute('data-state');
      statusEl.textContent = '';
      return;
    }
    statusEl.hidden = false;
    statusEl.setAttribute('data-state', state);
    statusEl.textContent = message;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const payload = {
      name: (nameEl?.value || '').trim(),
      email: (emailEl?.value || '').trim(),
      kind: (kindEl?.value || 'Contribution request').trim(),
      area: (areaEl?.value || '').trim(),
      subject: (subjectEl?.value || '').trim(),
      body: (bodyEl?.value || '').trim(),
      website: (websiteEl?.value || '').trim(),
    };

    const originalLabel = submitBtn?.textContent?.trim() || 'Send message';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    setStatus('sending', 'Sending message via SMTP to srivarsankannan@gmail.com...');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        dryRun?: boolean;
        error?: string;
        code?: string;
      };

      if (!res.ok || !data.ok) {
        const msg =
          data.error ||
          'Failed to send email. Please try again or email srivarsankannan@gmail.com directly.';
        setStatus('error', msg);
        notify('Could not send message');
        return;
      }

      const successMsg = data.dryRun
        ? 'Dry-run verified: formatted email template ready for srivarsankannan@gmail.com.'
        : 'Message delivered to srivarsankannan@gmail.com. Thanks for reaching out.';
      setStatus('success', successMsg);
      notify('Message sent to srivarsankannan@gmail.com');
      hopMascot('#contact-mascot');
      if (bodyEl) bodyEl.value = '';
    } catch {
      setStatus(
        'error',
        'Network error while sending message. Please retry or email srivarsankannan@gmail.com directly.'
      );
      notify('Network error sending message');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });
}

/* --------------------------------------------------------------------------
 * 8. Realistic atmospheric cloud parallax (GSAP ScrollTrigger + damped pointer wind)
 *    Guided by impeccable/animate & interface-kit/animation-playbook:
 *    - Transform-only GPU compositor layers
 *    - Depth-scaled scroll inertia (scrub: 1.35)
 *    - Pointer-gated damped mouse wind shear (quickTo power3.out)
 *    - Full prefers-reduced-motion respect
 * -------------------------------------------------------------------------- */
function initAtmosphericClouds() {
  if (prefersReduced()) return;

  // 1. Depth-scaled scroll parallax across every sky section
  document.querySelectorAll<HTMLElement>('.sky-decor').forEach((sky) => {
    const parent = sky.parentElement;
    if (!parent) return;
    sky.querySelectorAll<HTMLElement>('.sky-cloud-parallax[data-cloud-depth]').forEach((layer) => {
      const depth = Number(layer.getAttribute('data-cloud-depth') || '0.5');
      const travelY = Math.round(depth * 52);
      gsap.fromTo(
        layer,
        { y: -travelY * 0.45 },
        {
          y: travelY,
          ease: 'none',
          scrollTrigger: {
            trigger: parent,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.35,
          },
        }
      );
    });
  });

  // 2. Subtle damped mouse wind-shear in hero sky (fine-pointer desktops only)
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const heroSky = document.querySelector<HTMLElement>('.sky-decor--hero');
  if (!finePointer || !heroSky) return;

  const windRig = Array.from(
    heroSky.querySelectorAll<HTMLElement>('.sky-cloud-parallax[data-cloud-depth]')
  )
    .map((layer) => {
      const windEl = layer.querySelector<HTMLElement>('.sky-cloud-wind');
      const depth = Number(layer.getAttribute('data-cloud-depth') || '0.5');
      if (!windEl) return null;
      return {
        depth,
        setX: gsap.quickTo(windEl, 'x', { duration: 1.6, ease: 'power3.out' }),
        setY: gsap.quickTo(windEl, 'y', { duration: 1.6, ease: 'power3.out' }),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  if (!windRig.length) return;

  window.addEventListener(
    'pointermove',
    (event) => {
      const nx = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      for (const item of windRig) {
        item.setX(-nx * 20 * item.depth);
        item.setY(-ny * 9 * item.depth);
      }
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
 * 9. Multi-plane GPU scroll parallax for every section across /, /docs, /contact
 *    - Transform-only (y / x / subtle scale), zero layout properties animated
 *    - Sticky columns (.faq-aside, .docs-sidebar) remain untouched so sticky stays crisp
 *    - Scaled depth on desktop (>= 64rem) vs gentler depth on mobile (< 64rem)
 *    - Automatically disabled under prefers-reduced-motion: reduce
 * -------------------------------------------------------------------------- */
function initSectionParallax() {
  const mm = gsap.matchMedia();

  const attachParallax = (scale: number) => {
    const scrubRange = (
      trigger: Element | null,
      target: gsap.TweenTarget,
      fromVars: gsap.TweenVars,
      toVars: gsap.TweenVars,
      opts: { start?: string; end?: string; scrub?: number } = {}
    ) => {
      if (!trigger) return;
      const targets = gsap.utils.toArray(target);
      if (!targets.length) return;
      gsap.fromTo(targets, fromVars, {
        ...toVars,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: opts.start ?? 'top bottom',
          end: opts.end ?? 'bottom top',
          scrub: opts.scrub ?? 1.15,
        },
      });
    };

    // 1. Hero band: Bayer dither, starfield, masthead & differential video/diff panes
    const heroBand = document.querySelector('.hero-sky-band');
    if (heroBand) {
      scrubRange(heroBand, '.hero-sky-band .sky-dither', { y: 0 }, { y: 54 * scale }, { start: 'top top', end: 'bottom top', scrub: 1.25 });
      scrubRange(heroBand, '.sky-decor--hero .px-star, .sky-decor--hero .px-sparkle', { y: 0 }, { y: 34 * scale }, { start: 'top top', end: 'bottom top', scrub: 1.3 });
      scrubRange(heroBand, '.hero .mast-head', { y: 0 }, { y: -24 * scale }, { start: 'top top', end: 'bottom top', scrub: 1.05 });
      scrubRange(heroBand, '.hero-workbench > .stage-shell', { y: 0 }, { y: -14 * scale }, { start: 'top top', end: 'bottom top', scrub: 1.1 });
      scrubRange(heroBand, '.hero-workbench > .diff-pane', { y: 0 }, { y: -38 * scale }, { start: 'top top', end: 'bottom top', scrub: 1.15 });
    }

    // Stepped pixel cloud horizon transitions (3-layer side-scrolling mountain ridge parallax)
    document.querySelectorAll<HTMLElement>('.cloud-horizon').forEach((horizon) => {
      const paths = horizon.querySelectorAll<SVGPathElement>('svg path');
      if (paths[0]) {
        scrubRange(horizon, paths[0], { x: -28 * scale }, { x: 28 * scale }, { scrub: 1.1 });
      }
      if (paths[1]) {
        scrubRange(horizon, paths[1], { x: 36 * scale }, { x: -36 * scale }, { scrub: 1.2 });
      }
    });

    // 2. Section: #safe-edits (Daylight ash band — Watch edits)
    const safeEdits = document.getElementById('safe-edits');
    if (safeEdits) {
      scrubRange(safeEdits, '#safe-edits .sky-decor--ice .px-sparkle, #safe-edits .sky-decor--ice .px-star', { y: -26 * scale }, { y: 34 * scale }, { scrub: 1.3 });
      scrubRange(safeEdits, '#safe-edits .section-heading', { y: 18 * scale }, { y: -14 * scale });
      scrubRange(safeEdits, '#safe-edits .section-intro', { y: 30 * scale }, { y: -22 * scale });
      scrubRange(safeEdits, '#safe-edits .watch-workbench > .stage-shell', { y: 24 * scale }, { y: -24 * scale });
      scrubRange(safeEdits, '#safe-edits .watch-right', { y: 46 * scale }, { y: -36 * scale });
    }

    // 3. Section: #workspace (4-beat interactive story: left rail vs right spotlight stage)
    const workspace = document.getElementById('workspace');
    if (workspace) {
      scrubRange(workspace, '#workspace .section-heading', { y: 18 * scale }, { y: -14 * scale });
      scrubRange(workspace, '#workspace .story-rail', { y: 20 * scale }, { y: -18 * scale });
      scrubRange(workspace, '#workspace .story-stage', { y: 42 * scale, scale: 0.99 }, { y: -34 * scale, scale: 1 }, { scrub: 1.2 });
    }

    // 4. Section: #architecture (Unified rigid console parallax — never shears internal gate borders)
    const arch = document.getElementById('architecture');
    if (arch) {
      scrubRange(arch, '#architecture .section-heading', { y: 16 * scale }, { y: -12 * scale });
      scrubRange(arch, '#architecture .safety-console', { y: 30 * scale }, { y: -24 * scale }, { scrub: 1.15 });
    }

    // 5. Section: #agents (MCP & Skills two-column differential plane)
    const agents = document.getElementById('agents');
    if (agents) {
      scrubRange(agents, '#agents .split-agents > :first-child', { y: 20 * scale }, { y: -18 * scale });
      scrubRange(agents, '#agents .agent-workbench', { y: 48 * scale }, { y: -40 * scale });
    }

    // 6. Section: #install (Conversion climax — attach Glide to Vite or Next.js)
    const install = document.getElementById('install');
    if (install) {
      scrubRange(install, '#install .section-heading', { y: 18 * scale }, { y: -14 * scale });
      scrubRange(install, '#install .tablist', { y: 28 * scale }, { y: -20 * scale });
      scrubRange(install, '#install .install-grid > :first-child', { y: 22 * scale }, { y: -20 * scale });
      scrubRange(install, '#install .install-grid > :last-child', { y: 46 * scale }, { y: -38 * scale });
    }

    // 7. Section: #faq (Keep sticky .faq-aside anchored while .faq-list glides smoothly past)
    const faq = document.getElementById('faq');
    if (faq) {
      scrubRange(faq, '#faq .faq-list', { y: 34 * scale }, { y: -26 * scale });
    }

    // 8. Section: .band-close (Closing CTA night sky & staggered brand/actions lift)
    const closeBand = document.querySelector('.band-close');
    if (closeBand) {
      scrubRange(closeBand, '.band-close .sky-decor--night .px-star, .band-close .sky-decor--night .px-sparkle', { y: -24 * scale }, { y: 28 * scale }, { scrub: 1.3 });
      scrubRange(closeBand, '.band-close .close-brand', { y: 28 * scale }, { y: -16 * scale });
      scrubRange(closeBand, '.band-close .close-actions', { y: 46 * scale }, { y: -24 * scale });
    }

    // 9. /docs page sections (preserve sticky .docs-sidebar; parallax hero, sections & cards)
    const docsHero = document.querySelector('.docs-hero');
    if (docsHero) {
      scrubRange(docsHero, '.docs-hero .sky-decor .px-star, .docs-hero .sky-decor .px-sparkle', { y: 0 }, { y: 26 * scale }, { start: 'top top', end: 'bottom top' });
      scrubRange(docsHero, '.docs-hero__title, .docs-hero__lede', { y: 0 }, { y: -18 * scale }, { start: 'top top', end: 'bottom top' });
    }
    document.querySelectorAll<HTMLElement>('.docs-section').forEach((sec) => {
      const heading = sec.querySelector('.docs-section__title');
      if (heading) scrubRange(sec, heading, { y: 14 * scale }, { y: -12 * scale });
      const cards = sec.querySelectorAll<HTMLElement>('.docs-card, .docs-flow-step');
      cards.forEach((card, idx) => {
        const odd = idx % 2 === 0;
        scrubRange(sec, card, { y: (odd ? 14 : 28) * scale }, { y: (odd ? -12 : -22) * scale });
      });
    });

    // 10. /contact page hero & symmetric grid parallax (keeps left form and right cards locked level)
    const contactHero = document.querySelector('.contact-hero');
    if (contactHero) {
      scrubRange(contactHero, '.contact-hero .sky-decor .px-star, .contact-hero .sky-decor .px-sparkle', { y: 0 }, { y: 26 * scale }, { start: 'top top', end: 'bottom top' });
      scrubRange(contactHero, '.contact-hero__title, .contact-hero__lede', { y: 0 }, { y: -18 * scale }, { start: 'top top', end: 'bottom top' });
    }
    const contactGrid = document.querySelector('.contact-grid');
    if (contactGrid) {
      scrubRange(contactGrid, '.contact-grid', { y: 20 * scale }, { y: -16 * scale });
    }
  };

  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 64rem)', () => {
    attachParallax(1);
  });

  mm.add('(prefers-reduced-motion: no-preference) and (max-width: 63.9375rem)', () => {
    attachParallax(0.45);
  });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/* --------------------------------------------------------------------------
 * 10. Interactive AST Write-Guard Simulator (#architecture)
 *     - Live cancellable GSAP timeline per scenario (no border shear, no race conditions)
 *     - Plays once on scroll-in, replays on button click or scenario switch
 *     - Snaps immediately under prefers-reduced-motion: reduce
 * -------------------------------------------------------------------------- */
function initSafetySimulator() {
  const root = document.querySelector<HTMLElement>('[data-safety-sim]');
  if (!root) return;

  const dataScript = root.querySelector<HTMLScriptElement>('[data-safety-data]');
  if (!dataScript?.textContent) return;

  type Gate = { step: string; label: string; spec: string; result: 'pass' | 'refuse' | 'skip'; detail: string };
  type OutputLine = { kind: 'ctx' | 'del' | 'add' | 'note' | 'err'; text: string };
  type Scenario = {
    id: string;
    label: string;
    outcome: 'commit' | 'refuse';
    action: string;
    file: string;
    verdictCode: string;
    verdictMeta: string;
    sourceLines: { text: string; highlight?: 'safe' | 'warn' }[];
    gates: Gate[];
    outputLines: OutputLine[];
  };

  let scenarios: Scenario[] = [];
  try {
    scenarios = JSON.parse(dataScript.textContent) as Scenario[];
  } catch {
    return;
  }
  if (!scenarios.length) return;

  const pills = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-safety-scenario]'));
  const replayBtn = root.querySelector<HTMLButtonElement>('[data-safety-replay]');
  const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-gate-node]'));
  const wires = Array.from(root.querySelectorAll<HTMLElement>('[data-gate-wire]'));
  const fileEl = root.querySelector<HTMLElement>('[data-sim-file]');
  const actionEl = root.querySelector<HTMLElement>('[data-sim-action]');
  const sourceEl = root.querySelector<HTMLElement>('[data-sim-source]');
  const verdictPane = root.querySelector<HTMLElement>('[data-sim-verdict-pane]');
  const verdictEl = root.querySelector<HTMLElement>('[data-sim-verdict]');
  const metaEl = root.querySelector<HTMLElement>('[data-sim-meta]');
  const outputEl = root.querySelector<HTMLElement>('[data-sim-output]');

  let activeId = scenarios[0].id;
  let activeTl: gsap.core.Timeline | null = null;

  const badgeText = (state: string) => {
    if (state === 'checking') return 'CHECK';
    if (state === 'pass') return 'PASS';
    if (state === 'refuse') return 'REFUSED';
    if (state === 'skip') return 'HALTED';
    return 'WAIT';
  };

  const renderLines = (
    host: HTMLElement | null,
    lines: { text: string; cls?: string }[]
  ) => {
    if (!host) return;
    const code = document.createElement('code');
    for (const item of lines) {
      const span = document.createElement('span');
      span.className = item.cls ? `safety-code__line ${item.cls}` : 'safety-code__line';
      span.textContent = item.text;
      code.appendChild(span);
    }
    host.replaceChildren(code);
  };

  const applyStaticContent = (sc: Scenario) => {
    if (fileEl) fileEl.textContent = sc.file;
    if (actionEl) actionEl.textContent = sc.action;
    renderLines(
      sourceEl,
      sc.sourceLines.map((l) => ({
        text: l.text,
        cls: l.highlight ? `safety-code__line--${l.highlight}` : undefined,
      }))
    );
    nodes.forEach((node, idx) => {
      const g = sc.gates[idx];
      if (!g) return;
      const lbl = node.querySelector<HTMLElement>('[data-gate-label]');
      const spec = node.querySelector<HTMLElement>('[data-gate-spec]');
      const det = node.querySelector<HTMLElement>('[data-gate-detail]');
      if (lbl) lbl.textContent = g.label;
      if (spec) spec.textContent = g.spec;
      if (det) det.textContent = g.detail;
    });
  };

  const setNodeState = (idx: number, state: 'idle' | 'checking' | 'pass' | 'refuse' | 'skip') => {
    const node = nodes[idx];
    if (!node) return;
    node.setAttribute('data-state', state);
    const badge = node.querySelector<HTMLElement>('[data-gate-badge]');
    if (badge) badge.textContent = badgeText(state);
  };

  const applyFinalVerdict = (sc: Scenario) => {
    verdictPane?.setAttribute('data-outcome', sc.outcome);
    if (verdictEl) verdictEl.textContent = sc.verdictCode;
    if (metaEl) metaEl.textContent = sc.verdictMeta;
    renderLines(
      outputEl,
      sc.outputLines.map((l) => ({ text: l.text, cls: `safety-code__line--${l.kind}` }))
    );
  };

  const runScenario = (id: string, animate = true) => {
    const sc = scenarios.find((s) => s.id === id) ?? scenarios[0];
    activeId = sc.id;

    if (activeTl) {
      activeTl.kill();
      activeTl = null;
    }

    pills.forEach((p) => {
      const selected = p.dataset.safetyScenario === sc.id;
      p.classList.toggle('is-active', selected);
      p.setAttribute('aria-selected', selected ? 'true' : 'false');
      p.setAttribute('tabindex', selected ? '0' : '-1');
    });

    applyStaticContent(sc);
    applyFinalVerdict(sc);

    // Reset wire fills & pulses cleanly
    wires.forEach((w) => {
      const fill = w.querySelector<HTMLElement>('.safety-wire__fill');
      const pulse = w.querySelector<HTMLElement>('.safety-wire__pulse');
      w.setAttribute('data-state', 'idle');
      if (fill) gsap.set(fill, { scaleX: 0 });
      if (pulse) gsap.set(pulse, { opacity: 0, xPercent: 0, left: '0%' });
    });

    if (!animate || prefersReduced()) {
      sc.gates.forEach((g, idx) => {
        setNodeState(idx, g.result);
        const w = wires[idx];
        if (w) {
          w.setAttribute('data-state', g.result);
          const fill = w.querySelector<HTMLElement>('.safety-wire__fill');
          if (fill) gsap.set(fill, { scaleX: g.result === 'pass' ? 1 : 0 });
        }
      });
      if (verdictPane) gsap.set(verdictPane, { opacity: 1, y: 0 });
      return;
    }

    nodes.forEach((_, idx) => setNodeState(idx, 'idle'));
    if (verdictPane) gsap.set(verdictPane, { opacity: 0.35 });

    const tl = gsap.timeline();
    activeTl = tl;

    let halted = false;
    sc.gates.forEach((g, idx) => {
      if (halted) return;

      tl.call(() => setNodeState(idx, 'checking'));
      tl.to({}, { duration: 0.17 });

      if (g.result === 'pass') {
        tl.call(() => setNodeState(idx, 'pass'));
        const w = wires[idx];
        if (w) {
          const fill = w.querySelector<HTMLElement>('.safety-wire__fill');
          const pulse = w.querySelector<HTMLElement>('.safety-wire__pulse');
          tl.call(() => w.setAttribute('data-state', 'pass'));
          if (fill) {
            tl.to(fill, { scaleX: 1, duration: 0.2, ease: 'power2.out' }, '<');
          }
          if (pulse) {
            tl.fromTo(
              pulse,
              { opacity: 1, left: '0%' },
              { left: '100%', opacity: 0, duration: 0.22, ease: 'power2.inOut' },
              '<'
            );
          }
        }
      } else if (g.result === 'refuse') {
        halted = true;
        tl.call(() => {
          setNodeState(idx, 'refuse');
          for (let k = idx + 1; k < sc.gates.length; k++) {
            setNodeState(k, 'skip');
          }
        });
        if (nodes[idx]) {
          tl.fromTo(
            nodes[idx],
            { x: -4 },
            { x: 0, duration: 0.24, ease: 'elastic.out(1.2, 0.35)', clearProps: 'transform' }
          );
        }
      }
    });

    if (verdictPane) {
      tl.to(verdictPane, { opacity: 1, duration: 0.24, ease: 'power2.out' });
    }
  };

  pills.forEach((pill, index) => {
    pill.addEventListener('click', () => {
      const id = pill.dataset.safetyScenario;
      if (id) runScenario(id, true);
    });
    pill.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % pills.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + pills.length) % pills.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = pills.length - 1;
      pills[next].focus();
      const id = pills[next].dataset.safetyScenario;
      if (id) runScenario(id, true);
    });
  });

  replayBtn?.addEventListener('click', () => runScenario(activeId, true));

  // Auto-play live packet trace once when section scrolls into view
  if (!prefersReduced()) {
    ScrollTrigger.create({
      trigger: root,
      start: 'top 78%',
      once: true,
      onEnter: () => runScenario(activeId, true),
    });
  } else {
    runScenario(activeId, false);
  }
}

// Boot once DOM is ready
const lenisInstance = initSmoothScroll();
initScrollChoreography();
initAtmosphericClouds();
initSectionParallax();
initSafetySimulator();
initVideoPlayers();
initInteractions(lenisInstance);
initDocsNavigation();
initHeaderAndStars();
initContactForm();
