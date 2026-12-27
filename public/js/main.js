import { DEFAULT_PORTFOLIO_DATA } from './default-data.js';
import { renderPortfolio } from './render.js';
import {
  initAvatarBubble,
  initContactForm,
  initDeskClock,
  initFilters,
  initRevealAnimations,
  initScrollProgress,
  initWordReveal
} from './interactions.js';

async function loadPortfolioData() {
  try {
    const response = await fetch('/api/portfolio', { cache: 'no-store' });
    if (response.ok) {
      return await response.json();
    }
  } catch {
    // Static hosting fallback (e.g., GitHub Pages or opening index.html directly)
  }
  return DEFAULT_PORTFOLIO_DATA;
}

async function bootstrap() {
  const root = document.getElementById('app');
  if (!root) return;

  const data = await loadPortfolioData();
  renderPortfolio(root, data);

  initDeskClock(data.profile?.locale || 'en-IN', data.profile?.timezone || 'Asia/Kolkata');
  initAvatarBubble(data.profile?.avatar);
  initFilters();
  initRevealAnimations();
  initWordReveal();
  initScrollProgress();
  initContactForm(data.profile?.email || '');
}

bootstrap();
