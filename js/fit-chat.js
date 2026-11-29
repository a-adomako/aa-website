// "See if we're a fit": sends a visitor's question to the fit-chat Supabase Edge Function
// (supabase/functions/fit-chat), shows the answer, and lets them pass the conversation to the
// contact form. The function logs every question and answer to the fit_chat_logs table.
(function fitChat() {
    const ENDPOINT = 'https://rjwzuthhfanbsiyhhasz.supabase.co/functions/v1/fit-chat';
    const form = document.getElementById('ask-form');
    const input = document.getElementById('ask-input');
    const send = document.getElementById('ask-send');
    const thread = document.getElementById('ask-thread');
    const handoff = document.getElementById('ask-handoff');
    const handoffLink = document.getElementById('ask-handoff-link');
    const suggestions = document.getElementById('ask-suggestions');
    if (!form || !input || !thread) return;

    const track = (name, params) => { if (typeof window.track === 'function') window.track(name, params); };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const history = [];
    let conversationId = null;
    let busy = false;

    function addTurn(question) {
        const turn = document.createElement('div');
        turn.className = 'ask-turn';
        turn.innerHTML = `
            <p class="ask-q">${esc(question)}</p>
            <div class="ask-a ask-pending"><span class="ask-dots" aria-label="Thinking"><span></span><span></span><span></span></span></div>`;
        thread.appendChild(turn);
        return turn.querySelector('.ask-a');
    }

    function renderAnswer(el, data) {
        el.classList.remove('ask-pending');
        const paragraphs = String(data.answer).split(/\n{2,}/).map(p => `<p>${esc(p)}</p>`).join('');
        const links = (data.links || []).map(l =>
            `<a class="ask-link" href="${esc(l.url.replace(/^\//, ''))}">${esc(l.title)} <span aria-hidden="true">&rarr;</span></a>`).join('');
        el.innerHTML = paragraphs + (links ? `<div class="ask-links">${links}</div>` : '');
        el.querySelectorAll('.ask-link').forEach(a =>
            a.addEventListener('click', () => track('ask_link', { page: a.getAttribute('href') })));
    }

    function renderError(el, message) {
        el.classList.remove('ask-pending');
        el.classList.add('ask-error');
        el.innerHTML = `<p>${esc(message)}</p>`;
    }

    async function ask(question) {
        question = question.trim();
        if (!question || busy) return;
        busy = true;
        send.disabled = true;
        input.value = '';
        if (suggestions) suggestions.hidden = true;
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
    if (suggestions) suggestions.addEventListener('click', e => {
        const chip = e.target.closest('.ask-chip');
        if (chip) ask(chip.textContent);
    });

    handoffLink.addEventListener('click', e => {
        e.preventDefault();
        track('ask_handoff', { turns: history.length });
        const transcript = history.map(t => `Q: ${t.question}\nA: ${t.answer}`).join('\n\n');
        window.openContact && window.openContact({
            role: 'From "See if we\'re a fit"',
            prompt: "Anything to add? Your conversation above is attached.",
            conversation: `Conversation ${conversationId || ''}\n\n${transcript}`
        });
    });
})();
