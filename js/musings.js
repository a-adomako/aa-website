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
