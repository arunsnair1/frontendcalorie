const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initAnimations() {
  revealOnScroll();
  countNumbers();
  bindRipples();
  bindAddSuccess();
  bindPointerLight();
}


function revealOnScroll() {
  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.14 });
  document.querySelectorAll('.reveal').forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 38, 220)}ms`;
    observer.observe(element);
  });
}

function countNumbers() {
  document.querySelectorAll('[data-count]').forEach((element) => {
    const target = Number(String(element.dataset.count).replace(/,/g, ''));
    if (!Number.isFinite(target)) return;
    if (prefersReducedMotion) {
      element.textContent = target.toLocaleString();
      return;
    }
    let startTime;
    const tick = (time) => {
      startTime ??= time;
      const progress = Math.min((time - startTime) / 1350, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function bindRipples() {
  document.addEventListener('pointerdown', (event) => {
    const target = event.target.closest('button, .pill, .nav-item');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    target.style.position = 'relative';
    target.style.overflow = 'hidden';
    target.append(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
}

function bindAddSuccess() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-success]');
    if (!button) return;
    const original = button.textContent;
    button.innerHTML = '<span class="success-burst">✓</span>&nbsp;Added';
    button.setAttribute('aria-live', 'polite');
    setTimeout(() => { button.textContent = original; }, 1400);
  });
}

function bindPointerLight() {
  document.addEventListener('pointermove', (event) => {
    const card = event.target.closest('.glass');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--px', `${event.clientX - rect.left}px`);
    card.style.setProperty('--py', `${event.clientY - rect.top}px`);
  }, { passive: true });
}
