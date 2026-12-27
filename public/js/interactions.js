export function initRevealAnimations() {
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('show');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => {
      el.classList.add('ready');
      obs.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add('show'));
  }
}

export function initFilters() {
  const buttons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('#work .project');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        card.hidden = filter !== 'all' && card.dataset.kind !== filter;
        if (!card.hidden) card.classList.add('show');
      });
    });
  });
}

export function initDeskClock(locale = 'en-IN', timeZone = 'Asia/Kolkata') {
  const el = document.getElementById('deskclock');
  if (!el) return;
  const update = () => {
    el.textContent = new Intl.DateTimeFormat(locale, {
      timeZone,
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date());
  };
  update();
  setInterval(update, 30000);
}

export function initAvatarBubble(avatarConfig = {}) {
  const avatar = document.querySelector('.avatar');
  const bubble = document.querySelector('.bubble');
  if (!avatar || !bubble) return;

  const defaultGreeting = avatarConfig.defaultGreeting || 'welcome!';
  const hoverGreeting = avatarConfig.hoverGreeting || 'hey, you!';
  const focusGreeting = avatarConfig.focusGreeting || 'say hi!';
  const greetings =
    Array.isArray(avatarConfig.greetings) && avatarConfig.greetings.length
      ? avatarConfig.greetings
      : ['hey, you!', 'glad you’re here!', 'let’s make cool stuff.', 'welcome!'];

  let index = 0;
  avatar.addEventListener('pointerenter', () => {
    bubble.textContent = hoverGreeting;
  });
  avatar.addEventListener('pointerleave', () => {
    bubble.textContent = defaultGreeting;
  });
  avatar.addEventListener('focus', () => {
    bubble.textContent = focusGreeting;
  });
  avatar.addEventListener('blur', () => {
    bubble.textContent = defaultGreeting;
  });
  avatar.addEventListener('click', () => {
    bubble.textContent = greetings[index++ % greetings.length];
  });
}

export function initWordReveal() {
  if (!('IntersectionObserver' in window)) return;
  document.querySelectorAll('main section h2').forEach((heading) => {
    let i = 0;
    for (const node of [...heading.childNodes]) {
      if (node.nodeType !== 3) continue;
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((word) => {
        if (!word.trim()) {
          frag.append(word);
          return;
        }
        const span = document.createElement('span');
        span.className = 'wordreveal';
        span.style.setProperty('--d', `${i++ * 75}ms`);
        span.textContent = word;
        frag.append(span);
      });
      node.replaceWith(frag);
    }
    const obs = new IntersectionObserver(
      (entries, observer) => {
        if (entries[0].isIntersecting) {
          heading.classList.add('words-on');
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(heading);
  });
}

export function initScrollProgress() {
  const bar = document.querySelector('.scrollprogress');
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

export function initContactForm(fallbackEmail = '') {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');
  if (!form || !status) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.className = 'contact-status';
    status.textContent = 'Sending...';
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim()
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        status.className = 'contact-status error';
        status.textContent = result.error || 'Could not send message. Please try again.';
        return;
      }
      status.className = 'contact-status success';
      status.textContent = result.message || 'Thanks! Your message was saved.';
      form.reset();
    } catch {
      status.className = 'contact-status error';
      status.textContent = fallbackEmail
        ? `Backend is offline (static mode). Please email ${fallbackEmail} directly.`
        : 'Backend is offline. Run `npm start` to enable direct form submissions.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
