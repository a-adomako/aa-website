// Musings: share buttons, tracked-link copying and reading events.
// Page views are left to Umami and GA4's own automatic tracking.
(function musings() {
    function track(name, params) {
        try {
            if (window.gtag) gtag('event', name, params || {});
            if (window.umami && umami.track) umami.track(name, params || {});
        } catch (e) { }
    }

    function copy(text) {
        if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
        return new Promise((resolve, reject) => {
            const field = document.createElement('textarea');
            field.value = text;
            field.setAttribute('readonly', '');
            field.style.position = 'fixed';
            field.style.opacity = '0';
            document.body.appendChild(field);
            field.select();
            const ok = document.execCommand('copy');
            field.remove();
            ok ? resolve() : reject(new Error('copy failed'));
        });
    }

    // Tracked-link page (/musings/links/)
    const linkStatus = document.querySelector('.musing-links-status');
    document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', () => {
        copy(button.dataset.copy).then(
            () => { if (linkStatus) linkStatus.textContent = 'Copied.'; },
            () => { if (linkStatus) linkStatus.textContent = 'Copy failed. Select the link and copy it manually.'; });
    }));

    const article = document.querySelector('.musing[data-musing]');
    if (!article) return;
    const musing = article.dataset.musing;

    // Sharing
    const status = article.querySelector('.musing-share-status');
    article.querySelectorAll('[data-share]').forEach(el => el.addEventListener('click', () => {
        const method = el.dataset.share;
        track('musing_share', { musing, method });
        if (method === 'copy') {
            copy(el.dataset.url).then(
                () => { status.textContent = 'Link copied.'; },
                () => { status.textContent = 'Copy failed.'; });
        }
    }));

    article.querySelectorAll('[data-related]').forEach(el => el.addEventListener('click', () =>
        track('musing_related_click', { musing, target: el.dataset.related })));
    article.querySelectorAll('[data-cta]').forEach(el => el.addEventListener('click', () =>
        track('musing_cta_click', { musing, cta: el.dataset.cta })));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior = reduceMotion ? 'auto' : 'smooth';

    // Chapter rail: one line per section heading (h2) in the article, shown when there are at least three.
    // Hover (or tap, on touch screens) reveals the chapter names; the line of the chapter being read is highlighted.
    const headings = Array.from(article.querySelectorAll('.prose h2'));
    if (headings.length >= 3) {
        const hoverable = window.matchMedia('(hover: hover)').matches;
        const used = new Set();
        headings.forEach(h => {
            if (!h.id) {
                let id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'chapter';
                for (let n = 2; used.has(id) || document.getElementById(id); n++) id = id.replace(/-\d+$/, '') + '-' + n;
                h.id = id;
            }
            used.add(h.id);
        });

        // A div with role="navigation", not a <nav>: styles.css styles every <nav> as the fixed site header.
        const toc = document.createElement('div');
        toc.className = 'musing-toc';
        toc.setAttribute('role', 'navigation');
        toc.setAttribute('aria-label', 'Chapters');
        const list = document.createElement('ol');
        const links = headings.map((h, i) => {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = '#' + h.id;
            link.title = h.textContent;
            link.innerHTML = '<span class="musing-toc-line" aria-hidden="true"></span><span class="musing-toc-label"></span>';
            link.lastChild.textContent = h.textContent;
            link.addEventListener('click', event => {
                // On touch screens the first tap opens the list instead of jumping.
                // event.detail is 0 for keyboard activation, which always jumps.
                if (!hoverable && event.detail !== 0 && !wasOpen) {
                    event.preventDefault();
                    toc.classList.add('is-open');
                    return;
                }
                event.preventDefault();
                toc.classList.remove('is-open');
                h.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
                // Move focus to the chapter, so the list closes and keyboard users continue reading from there.
                h.setAttribute('tabindex', '-1');
                h.focus({ preventScroll: true });
                history.replaceState(null, '', '#' + h.id);
                track('musing_chapter_click', { musing, chapter: i + 1 });
            });
            item.appendChild(link);
            list.appendChild(item);
            return link;
        });
        toc.appendChild(list);
        document.body.appendChild(toc);

        // Whether the list was already open when this tap began (tapping focuses a link, which opens it too).
        let wasOpen = false;
        toc.addEventListener('pointerdown', () => {
            wasOpen = toc.classList.contains('is-open') || toc.matches(':focus-within');
        });
        document.addEventListener('click', event => {
            if (!toc.contains(event.target)) {
                toc.classList.remove('is-open');
                if (toc.contains(document.activeElement)) document.activeElement.blur();
            }
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') toc.classList.remove('is-open');
        });

        const header = article.querySelector('.musing-header');
        let active = -1;
        let pending = false;
        function updateToc() {
            pending = false;
            const line = window.innerHeight * 0.3;
            let current = -1;
            headings.forEach((h, i) => { if (h.getBoundingClientRect().top <= line) current = i; });
            if (current !== active) {
                if (active >= 0) links[active].classList.remove('is-active');
                if (current >= 0) links[current].classList.add('is-active');
                active = current;
            }
            toc.classList.toggle('is-visible', header.getBoundingClientRect().bottom < 0);
        }
        window.addEventListener('scroll', () => {
            if (!pending) { pending = true; requestAnimationFrame(updateToc); }
        }, { passive: true });
        window.addEventListener('resize', updateToc);
        updateToc();

        // The ids are added here, so a shared #chapter link has to be scrolled to once they exist.
        if (location.hash) {
            const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
            if (target) {
                target.scrollIntoView({ block: 'start' });
                // The web font can reflow the page after this; jump again once it loads, unless the reader has scrolled.
                const landed = window.scrollY;
                if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => {
                    if (Math.abs(window.scrollY - landed) < 2) target.scrollIntoView({ block: 'start' });
                });
            }
        }
    }

    // Back to top: appears once the reader reaches the end of the article.
    const top = document.createElement('button');
    top.type = 'button';
    top.className = 'musing-top';
    top.setAttribute('aria-label', 'Back to top');
    top.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    top.addEventListener('click', () => {
        // Long pages: jump to one screen from the top, then glide the rest, instead of a slow full-length scroll.
        if (window.scrollY > window.innerHeight * 2) window.scrollTo(0, window.innerHeight);
        window.scrollTo({ top: 0, behavior: scrollBehavior });
        const back = article.querySelector('.back-link');
        if (back) back.focus({ preventScroll: true });
        track('musing_back_to_top', { musing });
    });
    document.body.appendChild(top);
    const endMarker = article.querySelector('.musing-end');
    function updateTop() {
        if (endMarker) top.classList.toggle('is-visible', endMarker.getBoundingClientRect().top < window.innerHeight);
    }
    window.addEventListener('scroll', updateTop, { passive: true });
    updateTop();

    // Reading depth. Opened = the page view itself. Scrolled = halfway down the article.
    // Read = reached the end AND spent at least 40% of the estimated reading time (min 20s) on the page while visible.
    const minutes = Number(article.dataset.readingMinutes) || 1;
    const requiredMs = Math.max(20000, minutes * 60000 * 0.4);
    let visibleMs = 0;
    let lastTick = document.visibilityState === 'visible' ? Date.now() : null;
    let scrolled = false;
    let reachedEnd = false;
    let read = false;

    function tick() {
        if (lastTick !== null) { visibleMs += Date.now() - lastTick; lastTick = Date.now(); }
    }
    document.addEventListener('visibilitychange', () => {
        tick();
        lastTick = document.visibilityState === 'visible' ? Date.now() : null;
    });

    function check() {
        tick();
        const rect = article.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / rect.height;
        if (!scrolled && progress >= 0.5) {
            scrolled = true;
            track('musing_scroll', { musing, depth: 50 });
        }
        if (!read && reachedEnd && visibleMs >= requiredMs) {
            read = true;
            track('musing_read', { musing, minutes });
            window.clearInterval(timer);
        }
    }

    const end = article.querySelector('.musing-end');
    if (end && 'IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) { reachedEnd = true; check(); }
        }).observe(end);
    }
    window.addEventListener('scroll', check, { passive: true });
    const timer = window.setInterval(check, 5000);
})();
