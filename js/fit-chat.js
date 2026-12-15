// "Ask me anything": a line on Home (#ask-open) with drifting example questions. Clicking it, or the
// hero's "See if we're a fit", opens a blurred overlay (#ask-dialog). Questions go to the fit-chat
// Supabase Edge Function (supabase/functions/fit-chat), which answers and logs every question and
// answer to the fit_chat_logs table. Visitors can pass the conversation to the contact form.
(function fitChat() {
    const ENDPOINT = 'https://rjwzuthhfanbsiyhhasz.supabase.co/functions/v1/fit-chat';
    const $ = id => document.getElementById(id);
    const dialog = $('ask-dialog');
    const opener = $('ask-open');
    const ticker = $('ask-ticker');
    const closeBtn = $('ask-close');
    const scroller = $('ask-scroll');
    const form = $('ask-form');
    const input = $('ask-input');
    const send = $('ask-send');
    const thread = $('ask-thread');
    const handoff = $('ask-handoff');
    const handoffLink = $('ask-handoff-link');
    const suggestions = $('ask-suggestions');
    if (!dialog || !form || !input || !thread) return;

    const track = (name, params) => { if (typeof window.track === 'function') window.track(name, params); };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const history = [];
    let conversationId = null;
    let busy = false;
    let returnFocus = null;

    // Example questions that drift along the line on the page (the list runs twice so the loop is seamless)
    const EXAMPLES = [
        'Has Aaron built lead routing?',
        'What does he do at Augmentum?',
        'Has he managed a team?',
        'Something for a project you have in mind.',
        'Does he know Clay and data enrichment?',
        'How would he automate our outbound?',
        'Has he built internal tools with AI?',
        'Even a random thought.'
    ];
    if (ticker) {
        const items = EXAMPLES.map(q => `<span>${esc(q)}</span>`).join('');
        ticker.innerHTML = items + items;
    }

    // ===== Open and close =====
    function focusables() {
        return Array.from(dialog.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])'))
            .filter(el => !el.disabled && el.offsetParent !== null);
    }

    function open(from) {
        if (!dialog.hidden) return;
        returnFocus = from || document.activeElement;
        dialog.hidden = false;
        document.body.classList.add('ask-locked');
        track('ask_open');
        requestAnimationFrame(() => input.focus({ preventScroll: true }));
    }

    function close() {
        if (dialog.hidden) return;
        dialog.hidden = true;
        document.body.classList.remove('ask-locked');
        if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
    }

    window.openAsk = open;
    if (opener) opener.addEventListener('click', () => open(opener));
    closeBtn.addEventListener('click', close);
    dialog.addEventListener('click', e => { if (e.target === dialog) close(); });
    dialog.addEventListener('keydown', e => {
        if (e.key === 'Escape') { e.preventDefault(); close(); return; }
        if (e.key !== 'Tab') return;
        const els = focusables();
        if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // ===== Conversation =====
    function addTurn(question) {
        const turn = document.createElement('div');
        turn.className = 'ask-turn';
        turn.innerHTML = `
            <p class="ask-q">${esc(question)}</p>
            <div class="ask-a ask-pending" aria-label="Thinking"><span class="ask-caret"></span><span class="ask-dot"></span></div>`;
        thread.appendChild(turn);
        scroller.scrollTop = turn.offsetTop - 24;
        return turn.querySelector('.ask-a');
    }

    function renderAnswer(el, data) {
        el.classList.remove('ask-pending');
        el.removeAttribute('aria-label');
        const paragraphs = String(data.answer).split(/\n{2,}/).map(p => `<p>${esc(p)}</p>`).join('');
        const links = (data.links || []).map(l =>
            `<a class="ask-link" href="${esc(l.url.replace(/^\//, ''))}">${esc(l.title)} <span aria-hidden="true">&rarr;</span></a>`).join('');
        el.innerHTML = paragraphs + (links ? `<div class="ask-links">${links}</div>` : '');
        el.querySelectorAll('.ask-link').forEach(a =>
            a.addEventListener('click', () => { track('ask_link', { page: a.getAttribute('href') }); close(); }));
    }

    function renderError(el, message) {
        el.classList.remove('ask-pending');
        el.removeAttribute('aria-label');
        el.classList.add('ask-error');
        el.innerHTML = `<p>${esc(message)}</p>`;
    }

    async function ask(question) {
        question = question.trim();
        if (!question || busy) return;
        busy = true;
        send.disabled = true;
        input.value = '';
        suggestions.hidden = true;
        const answerEl = addTurn(question);
        track('ask_question', { turn: history.length + 1 });

        try {
            const res = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    question,
                    conversationId,
                    history,
                    page: location.pathname + location.hash,
                    referrer: document.referrer || null
                })
            });
            const data = await res.json().catch(() => ({}));
            if (data.conversationId) conversationId = data.conversationId;
            if (!res.ok || !data.answer) throw new Error(data.error || "That didn't work. Please try again.");
            renderAnswer(answerEl, data);
            history.push({ question, answer: data.answer });
            handoff.hidden = false;
            if (data.answered === false) track('ask_unanswered');
        } catch (err) {
            renderError(answerEl, err.message || "That didn't work. Please try again.");
        } finally {
            busy = false;
            send.disabled = false;
            input.focus({ preventScroll: true });
        }
    }

    form.addEventListener('submit', e => {
        e.preventDefault();
        ask(input.value);
    });
    suggestions.addEventListener('click', e => {
        const chip = e.target.closest('.ask-chip');
        if (chip) ask(chip.textContent);
    });

    handoffLink.addEventListener('click', e => {
        e.preventDefault();
        track('ask_handoff', { turns: history.length });
        const transcript = history.map(t => `Q: ${t.question}\nA: ${t.answer}`).join('\n\n');
        returnFocus = null;
        close();
        window.openContact && window.openContact({
            role: 'From "Ask me anything"',
            prompt: "Anything to add? Your conversation is attached.",
            conversation: `Conversation ${conversationId || ''}\n\n${transcript}`
        });
    });
})();
