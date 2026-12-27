function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeMultilineWithItalic(value = '') {
  // Allow only simple <i>...</i> tags and line breaks inside mockup headlines
  return escapeHtml(value)
    .replaceAll('&lt;i&gt;', '<i>')
    .replaceAll('&lt;/i&gt;', '</i>')
    .replaceAll('\n', '<br/>');
}

function safeHref(url = '') {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('mailto:')
  ) {
    return escapeHtml(trimmed);
  }
  return '';
}

function buildMailto(email = '', subject = 'Project inquiry') {
  if (!email) return '#contact';
  return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}`;
}

function buildGmailCompose(email = '', subject = 'Project inquiry') {
  if (!email) return '#contact';
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`;
}

function renderInstagramSvg() {
  return `<svg viewBox="0 0 48 48" aria-hidden="true">
    <rect fill="none" height="32" rx="9" stroke="currentColor" stroke-width="3" width="32" x="8" y="8"></rect>
    <circle cx="24" cy="24" fill="none" r="8" stroke="currentColor" stroke-width="3"></circle>
    <circle cx="34" cy="14" fill="currentColor" r="2"></circle>
  </svg>`;
}

function renderGithubSvg() {
  return `<svg viewBox="0 0 48 48" aria-hidden="true">
    <path fill="currentColor" d="M24 8a16 16 0 0 0-5.06 31.18c.8.15 1.1-.35 1.1-.77v-2.7c-4.45.97-5.4-2.14-5.4-2.14-.72-1.85-1.78-2.34-1.78-2.34-1.45-1 .11-.98.11-.98 1.6.12 2.45 1.65 2.45 1.65 1.43 2.44 3.74 1.73 4.65 1.32.14-1.03.56-1.74 1.01-2.14-3.55-.4-7.28-1.78-7.28-7.9 0-1.74.62-3.17 1.64-4.29-.16-.4-.71-2.03.16-4.23 0 0 1.34-.43 4.4 1.64a15.3 15.3 0 0 1 8 0c3.05-2.07 4.4-1.64 4.4-1.64.87 2.2.32 3.83.16 4.23 1.02 1.12 1.64 2.55 1.64 4.29 0 6.14-3.74 7.5-7.3 7.9.58.5 1.08 1.46 1.08 2.95v4.37c0 .43.3.93 1.1.77A16 16 0 0 0 24 8Z"/>
  </svg>`;
}

function renderAppIcon(app, monogram) {
  if (app.iconType === 'instagram') return renderInstagramSvg();
  if (app.iconType === 'github') return renderGithubSvg();
  if (app.iconType === 'monogram') return escapeHtml(monogram);
  return escapeHtml(app.iconText || '✳');
}

function renderProjectArt(project) {
  const themeClass = ['cream', 'sage', 'lilac', 'peach'].includes(project.theme)
    ? project.theme
    : 'cream';
  const artLabel = `<small class="artlabel">${escapeHtml(project.artLabel || '')}</small>`;
  const floatNote = project.floatNote
    ? `<div class="floatnote">${escapeHtml(project.floatNote)}</div>`
    : '';
  const concept = `<small class="concept">${escapeHtml(project.conceptLabel || 'Concept illustration')}</small>`;

  if (project.mockupType === 'board') {
    const items = Array.isArray(project.boardItems) ? project.boardItems : [];
    return `
      <div class="art showcase ${themeClass}" aria-label="${escapeHtml(project.title)} preview">
        ${artLabel}
        <div class="mock board">
          <small>${escapeHtml(project.mockupEyebrow || '')}</small>
          <div class="boardgrid">${items.map((item) => `<b>${escapeHtml(item)}</b>`).join('')}</div>
        </div>
        ${floatNote}
        ${concept}
      </div>`;
  }

  if (project.mockupType === 'tags') {
    const tags = Array.isArray(project.tags) ? project.tags : [];
    return `
      <div class="art showcase ${themeClass}" aria-label="${escapeHtml(project.title)} preview">
        ${artLabel}
        <div class="mock paper">
          <small>${escapeHtml(project.mockupEyebrow || '')}</small>
          <strong>${escapeMultilineWithItalic(project.mockupHeadline || '')}</strong>
          <div class="tags">${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
        </div>
        ${floatNote}
        ${concept}
      </div>`;
  }

  if (project.mockupType === 'phone') {
    return `
      <div class="art showcase ${themeClass}" aria-label="${escapeHtml(project.title)} preview">
        ${artLabel}
        <div class="phone">
          <small>${escapeHtml(project.mockupEyebrow || '')}</small>
          <strong>${escapeMultilineWithItalic(project.mockupHeadline || '')}</strong>
          <div class="play">▶</div>
          <small>${escapeHtml(project.mockupFooter || '')}</small>
        </div>
        ${floatNote}
        ${concept}
      </div>`;
  }

  // Default: paper mockup
  return `
    <div class="art showcase ${themeClass}" aria-label="${escapeHtml(project.title)} preview">
      ${artLabel}
      <div class="mock paper">
        <small>${escapeHtml(project.mockupEyebrow || '')}</small>
        <strong>${escapeMultilineWithItalic(project.mockupHeadline || '')}</strong>
        <div class="rulelines"></div>
        <em>${escapeHtml(project.mockupFooter || '')}</em>
      </div>
      ${floatNote}
      ${concept}
    </div>`;
}

function renderHeading(plain, italic) {
  if (!italic) return escapeHtml(plain || '');
  return `${escapeHtml(plain || '')} <i>${escapeHtml(italic)}</i>`;
}

export function renderPortfolio(root, data) {
  const { profile, navigation, socials, heroApps, identityStrip } = data;
  const mailto = buildMailto(profile.email, profile.emailSubject || `Project inquiry — ${profile.name}`);
  const gmailUrl = buildGmailCompose(profile.email, profile.emailSubject || `Project inquiry — ${profile.name}`);

  document.title = `${profile.name} — ${profile.roleTitle}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && profile.metaDescription) {
    metaDesc.setAttribute('content', profile.metaDescription);
  }

  const socialLinks = Object.values(socials || {}).filter((s) => s && s.url && safeHref(s.url));

  const heroFootLinks = [
    ...socialLinks.map(
      (s) => `<a href="${safeHref(s.url)}" rel="noopener noreferrer" target="_blank">${escapeHtml(s.label)}</a>`
    ),
    `<a href="${escapeHtml(mailto)}">Email</a>`
  ].join('');

  const footerLinks = socialLinks
    .map(
      (s) => `<a href="${safeHref(s.url)}" rel="noopener noreferrer" target="_blank">${escapeHtml(s.label)} ↗</a>`
    )
    .join(' · ');

  const work = data.workSection || {};
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const about = data.aboutSection || {};
  const services = data.servicesSection || {};
  const build = data.buildSection || {};
  const process = data.processSection || {};
  const contact = data.contactSection || {};

  const filtersHtml = (work.filters || [{ id: 'all', label: 'All' }])
    .map(
      (f, idx) =>
        `<button type="button" aria-pressed="${idx === 0 ? 'true' : 'false'}" data-filter="${escapeHtml(f.id)}">${escapeHtml(f.label)}</button>`
    )
    .join('');

  const projectsHtml = projects
    .map((p) => {
      const liveHref = safeHref(p.liveUrl);
      const repoHref = safeHref(p.repoUrl);
      const extraLinks =
        liveHref || repoHref
          ? `<div class="project-links">
              ${liveHref ? `<a href="${liveHref}" rel="noopener noreferrer" target="_blank">View live ↗</a>` : ''}
              ${repoHref ? `<a href="${repoHref}" rel="noopener noreferrer" target="_blank">Source code ↗</a>` : ''}
            </div>`
          : '';
      const anchorAttr = p.anchorId ? ` id="${escapeHtml(p.anchorId)}"` : '';
      return `
        <article class="project reveal" data-kind="${escapeHtml(p.kind || 'strategy')}"${anchorAttr}>
          ${renderProjectArt(p)}
          <div class="meta">
            <span>${escapeHtml(p.meta || '')}</span>
            <span>${escapeHtml(p.year || '')}</span>
          </div>
          <h3>${escapeHtml(p.title || '')}</h3>
          <p class="serif">${escapeHtml(p.tagline || '')}</p>
          <details>
            <summary>Explore project <span>+</span></summary>
            <div class="detail">
              <p>${escapeHtml(p.description || '')}</p>
              ${p.contribution ? `<p><strong>My contribution</strong><br/>${escapeHtml(p.contribution)}</p>` : ''}
              ${extraLinks}
            </div>
          </details>
        </article>`;
    })
    .join('');

  const buildCardsHtml = (build.cards || [])
    .map((c) => {
      const ctaHref = safeHref(c.ctaHref) || mailto;
      if (c.type === 'lab') {
        return `
          <article class="project">
            <div class="art lab-art">
              <span class="lab-symbol">${escapeHtml(c.symbol || '</>')}</span>
              <span class="lab-note">${escapeHtml(c.note || '')}</span>
            </div>
            <h3>${escapeHtml(c.title || '')}</h3>
            <p>${escapeHtml(c.description || '')}</p>
            ${c.ctaLabel ? `<a href="${escapeHtml(ctaHref)}">${escapeHtml(c.ctaLabel)}</a>` : ''}
          </article>`;
      }
      return `
        <article class="project">
          <div class="art browser-art">
            <div class="mini-browser">
              <div class="browser-bar">● ● ● <span>${escapeHtml(profile.browserLabel || 'portfolio / web')}</span></div>
              <div class="browser-body">
                <span>✳</span>
                <strong>${escapeHtml(c.browserHeadline || 'Ideas, meet the internet.')}</strong>
                <div class="mini-lines"></div>
              </div>
            </div>
          </div>
          <h3>${escapeHtml(c.title || '')}</h3>
          <p>${escapeHtml(c.description || '')}</p>
          ${c.ctaLabel ? `<a href="${escapeHtml(ctaHref)}">${escapeHtml(c.ctaLabel)}</a>` : ''}
        </article>`;
    })
    .join('');

  root.innerHTML = `
    <section aria-label="Interactive portfolio homepage" class="desktop" id="home">
      <div class="deskbar">
        <nav aria-label="Main navigation">
          <a class="monogram" href="#home">${escapeHtml(profile.monogram || 'yn.')}</a>
          ${(navigation || [])
            .map((item) => `<a href="${safeHref(item.href) || '#home'}">${escapeHtml(item.label)}</a>`)
            .join('')}
        </nav>
        <div class="deskstatus">
          <span id="deskclock"></span>
          <span>${escapeHtml(profile.statusTag || '')}</span>
          <a class="deskcta" href="#contact">Contact me ↗</a>
        </div>
      </div>

      <div class="deskcenter">
        <div aria-live="polite" class="bubble">${escapeHtml(profile.avatar?.defaultGreeting || 'welcome!')}</div>
        <button aria-label="${escapeHtml(profile.avatar?.ariaLabel || 'Say hello')}" class="avatar" type="button">
          <img alt="${escapeHtml(profile.avatar?.alt || 'Avatar portrait')}" src="${escapeHtml(profile.avatar?.src || 'assets/avatar.jpg')}" />
        </button>
        <p>${escapeHtml(profile.bio || '')}</p>
        <a class="explore" href="#work">${escapeHtml(profile.exploreCta || 'Explore my work ↓')}</a>
      </div>

      <div class="deskapps">
        ${(heroApps || [])
          .map((app) => {
            const href = safeHref(app.href) || '#work';
            const extAttrs = app.external ? ' rel="noopener noreferrer" target="_blank"' : '';
            return `
              <a class="deskapp ${escapeHtml(app.style || app.id || '')}" href="${href}"${extAttrs}>
                <span class="appicon">${renderAppIcon(app, profile.monogram || 'yn.')}</span>
                <span>${escapeHtml(app.label || '')}</span>
              </a>`;
          })
          .join('')}
      </div>

      <div class="deskfoot">
        <div>${heroFootLinks}</div>
      </div>
    </section>

    <div class="strip identity">
      ${(identityStrip || [])
        .map((item) => `<div><b>${escapeHtml(item.title)}</b><br/>${escapeHtml(item.subtitle)}</div>`)
        .join('')}
    </div>

    <section id="work">
      <div class="sectionhead">
        <div>
          <div class="eyebrow">${escapeHtml(work.eyebrow || '01 / Portfolio')}</div>
          <h2>${renderHeading(work.headingPlain, work.headingItalic)}</h2>
        </div>
        <div aria-label="Filter projects" class="filters">${filtersHtml}</div>
      </div>
      <div class="grid">${projectsHtml}</div>
      ${work.note ? `<p><small>${escapeHtml(work.note)}</small></p>` : ''}
    </section>

    <section class="about reveal" id="about">
      <div>
        <div class="eyebrow">${escapeHtml(about.eyebrow || '02 / About')}</div>
        <h2>${renderHeading(about.headingPlain, about.headingItalic)}</h2>
        ${(about.paragraphs || []).map((text) => `<p>${escapeHtml(text)}</p>`).join('')}
      </div>
      <div class="panel">
        <div class="eyebrow">${escapeHtml(about.panelEyebrow || 'Experience')}</div>
        ${(about.entries || [])
          .map((entry) => `<h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.description)}</p>`)
          .join('')}
      </div>
    </section>

    <section class="reveal" id="services">
      <div class="eyebrow">${escapeHtml(services.eyebrow || '03 / Collaborate')}</div>
      <h2>${escapeHtml(services.heading || 'What I can help with.')}</h2>
      ${(services.items || [])
        .map(
          (item, i) => `
            <details class="servicecard reveal" style="--delay:${(i + 1) * 70}ms">
              <summary>
                <span class="serviceicon">${escapeHtml(item.icon || '✳')}</span>
                <span class="servicetitle">
                  <small>${escapeHtml(item.code || `/0${i + 1}`)}</small>
                  <strong>${escapeHtml(item.title || '')}</strong>
                  <em>${escapeHtml(item.flow || '')}</em>
                </span>
                <span class="plus">+</span>
              </summary>
              <div class="servicebody">
                <p>${escapeHtml(item.description || '')}</p>
                <a href="${escapeHtml(mailto)}">${escapeHtml(services.ctaLabel || 'Discuss your project ↗')}</a>
              </div>
            </details>`
        )
        .join('')}
    </section>

    <section class="reveal" id="build">
      <div class="eyebrow">${escapeHtml(build.eyebrow || '04 / Beyond content')}</div>
      <h2>${renderHeading(build.headingPlain, build.headingItalic)}</h2>
      <p>${escapeHtml(build.intro || '')}</p>
      <div class="grid">${buildCardsHtml}</div>
    </section>

    <section class="reveal" id="process">
      <div class="eyebrow">${escapeHtml(process.eyebrow || '05 / How I work')}</div>
      <h2>${renderHeading(process.headingPlain, process.headingItalic)}</h2>
      <div class="grid process-grid">
        ${(process.steps || [])
          .map(
            (step) => `
              <article class="panel">
                <small>${escapeHtml(step.label)}</small>
                <h3>${escapeHtml(step.title)}</h3>
                <p>${escapeHtml(step.description)}</p>
              </article>`
          )
          .join('')}
      </div>
    </section>

    <section class="contact reveal" id="contact">
      <div class="eyebrow">${escapeHtml(contact.eyebrow || '06 / Say hello')}</div>
      <h2>${renderHeading(contact.headingPlain, contact.headingItalic)}</h2>
      <p>${escapeHtml(contact.description || '')}</p>
      <a class="pill" href="${escapeHtml(mailto)}">${escapeHtml(profile.email || 'you@example.com')} ↗</a>
      <a class="contact-secondary-link" href="${escapeHtml(gmailUrl)}" rel="noopener noreferrer" target="_blank">${escapeHtml(contact.gmailLabel || 'Compose in Gmail ↗')}</a>

      <details class="contact-form-details">
        <summary>${escapeHtml(contact.formToggleLabel || 'Send a message directly ↓')} <span>+</span></summary>
        <form class="contact-form" id="contactForm" novalidate>
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" required maxlength="120" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" required maxlength="180" />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="Tell me about your idea or project..." required minlength="5" maxlength="4000"></textarea>
          </label>
          <div>
            <button type="submit" class="pill">Send message ↗</button>
          </div>
          <p class="contact-status" id="contactStatus" aria-live="polite"></p>
        </form>
      </details>
    </section>

    <footer>
      <div>${footerLinks}</div>
    </footer>
  `;
}
