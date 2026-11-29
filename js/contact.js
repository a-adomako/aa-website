(function contactForm() {
    const form = document.getElementById('contact-form');
    const toggle = document.getElementById('contact-toggle');
    const status = document.getElementById('contact-status');
    if (!form || !toggle || !status) return;

    const send = form.querySelector('.contact-send');
    const track = (name, params) => { if (typeof window.track === 'function') window.track(name, params); };

    function setOpen(open) {
        form.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
            form.querySelector('input').focus({ preventScroll: true });
            track('contact_open');
        }
    }

    toggle.addEventListener('click', () => setOpen(form.hidden));

    // Calls to action elsewhere on the page open the form, tagged with the role they came from.
    const roleInput = document.getElementById('contact-role');
    const conversationInput = document.getElementById('contact-conversation');
    const message = document.getElementById('contact-message');
    const defaultPrompt = message.placeholder;
    window.openContact = function openContact(opts) {
        opts = opts || {};
        if (roleInput) roleInput.value = opts.role || '';
        if (conversationInput) conversationInput.value = opts.conversation || '';
        message.placeholder = opts.prompt || defaultPrompt;
        setOpen(true);
        const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
        form.closest('.contact').scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'end' });
        if (history.replaceState) history.replaceState(null, '', '#contact');
    };
    // Links to /#contact (e.g. from Musings) open the form straight away.
    if (location.hash === '#contact') setOpen(true);
    form.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            setOpen(false);
            toggle.focus();
        }
    });

    // Web3Forms forwards the message to the inbox tied to the access key.
    form.addEventListener('submit', async event => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        if (data.botcheck) return;

        send.disabled = true;
        status.dataset.state = '';
        status.textContent = 'Sending…';
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: form.dataset.accessKey,
                    subject: `New message from ${data.name} via aarontabi.com${data.role ? ` (${data.role})` : ''}`,
                    from_name: 'aarontabi.com',
                    name: data.name,
                    email: data.email,
                    message: data.message,
                    role: data.role || 'Not specified',
                    ...(data.conversation ? { conversation: data.conversation } : {})
                })
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || !result.success) throw new Error(result.message || 'Send failed');

            form.reset();
            message.placeholder = defaultPrompt;
            status.dataset.state = 'ok';
            status.textContent = "Thanks, it's in my inbox. I'll get back to you soon.";
            track('contact_sent', { role: data.role || 'none' });
        } catch (error) {
            status.dataset.state = 'error';
            status.textContent = "That didn't send. Please try again, or message me on LinkedIn.";
            track('contact_error');
        } finally {
            send.disabled = false;
        }
    });
})();
