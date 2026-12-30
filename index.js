/**
 * JAGDISH SAH - Master Archive JS
 * Motion is optional; all content and links work without JavaScript.
 */
document.addEventListener('DOMContentLoaded', () => {
    const reducedMotion = typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const finePointer = typeof window.matchMedia === 'function'
        ? window.matchMedia('(pointer: fine)') : null;
    const glow = document.getElementById('cursor-glow');
    if (glow && reducedMotion && !reducedMotion.matches && finePointer && finePointer.matches) {
        document.addEventListener('mousemove', (e) => {
            if (reducedMotion.matches || !finePointer.matches) return;
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        }, { passive: true });
    }

    console.log("%c PROJECT_ARCHIVE_INITIALIZED ", "background: #00f2ff; color: #000; font-weight: bold;");
    console.log("Core Logic: Gemini (Google)");
    console.log("Styling & Structure: ChatGPT (OpenAI)");
    console.log("Human Oversight: Jagdish Sah");
    console.log("Status: Archive in progress.");

    // Never set opacity to zero or hide content waiting for an observer.
    if (!reducedMotion || reducedMotion.matches || typeof IntersectionObserver !== 'function') return;
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                if (!reducedMotion.matches) entry.target.classList.add('reveal-once');
                observer.unobserve(entry.target);
            }
        }
    }, { threshold: 0.1 });
    document.querySelectorAll('.project-card, .archive-row').forEach(el => observer.observe(el));
});
