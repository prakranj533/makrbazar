// ONDC Page JS

// Header scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.style.boxShadow = window.pageYOffset > 100
        ? '0 4px 6px -1px rgba(15,23,42,0.1)'
        : 'none';
});

// ONDC Registration Form
const ondcForm = document.getElementById('ondcForm');
if (ondcForm) {
    ondcForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = ondcForm.querySelector('button[type="submit"]');
        const original = btn.innerHTML;

        btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="animation:spin 1s linear infinite"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-dasharray="60" stroke-dashoffset="20"/></svg> Submitting...`;
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Registration Submitted!`;
            btn.style.background = '#22C55E';

            // Show success message
            const msg = document.createElement('div');
            msg.style.cssText = 'margin-top:16px;padding:16px;background:#F0FDF4;border:1px solid #BBF7D0;border-radius:8px;font-size:14px;color:#065F46;text-align:center;';
            msg.innerHTML = '✅ <strong>Registration received!</strong> You\'ll receive sandbox credentials and integration guide within 24 hours.';
            ondcForm.after(msg);

            setTimeout(() => {
                btn.innerHTML = original;
                btn.disabled = false;
                btn.style.background = '';
                ondcForm.reset();
                msg.remove();
            }, 5000);
        }, 2000);
    });
}

// Animate entry for cards
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.explainer-card, .stack-card, .api-card, .resource-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

const animStyle = document.createElement('style');
animStyle.textContent = `
    .animate-in { opacity:1 !important; transform:translateY(0) !important; }
    @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
`;
document.head.appendChild(animStyle);

// Network node connection lines (canvas)
function drawNetworkLines() {
    const hub = document.querySelector('.network-hub');
    const nodes = document.querySelectorAll('.network-node .node-icon');
    const visual = document.querySelector('.network-center');
    if (!hub || !visual) return;

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;top:0;left:0;pointer-events:none;z-index:1;';
    canvas.width = visual.offsetWidth;
    canvas.height = visual.offsetHeight;
    visual.insertBefore(canvas, visual.firstChild);

    const ctx = canvas.getContext('2d');
    const hubRect = hub.getBoundingClientRect();
    const visualRect = visual.getBoundingClientRect();
    const hubX = hubRect.left - visualRect.left + hubRect.width / 2;
    const hubY = hubRect.top - visualRect.top + hubRect.height / 2;

    ctx.strokeStyle = 'rgba(37,99,235,0.15)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);

    nodes.forEach(node => {
        const nodeRect = node.getBoundingClientRect();
        const nodeX = nodeRect.left - visualRect.left + nodeRect.width / 2;
        const nodeY = nodeRect.top - visualRect.top + nodeRect.height / 2;
        ctx.beginPath();
        ctx.moveTo(hubX, hubY);
        ctx.lineTo(nodeX, nodeY);
        ctx.stroke();
    });
}

window.addEventListener('load', () => {
    setTimeout(drawNetworkLines, 200);
});

console.log('Makrbazar ONDC page initialized');
