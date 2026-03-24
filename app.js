// ================================================================
//  SIYADA x Al Nafidha — AI Product Directory
//  Main Application Module
// ================================================================

import { CATEGORIES, TECH_LANDSCAPE } from './data/categories.js';
import { FEATURED_PRODUCTS } from './data/featured.js';
import { USE_CASES_1 } from './data/usecases-1.js';
import { USE_CASES_2 } from './data/usecases-2.js';
import { USE_CASES_3 } from './data/usecases-3.js';
import { SUCCESS_STORIES, TIERS, GOVERNANCE, NEXT_STEPS, DEAL_FLOW, PARTNERSHIP_SNAPSHOT } from './data/meta.js';

// ----------------------------------------------------------------
//  Data Setup
// ----------------------------------------------------------------
const USE_CASES = [...USE_CASES_1, ...USE_CASES_2, ...USE_CASES_3];
const ALL_PRODUCTS = [...FEATURED_PRODUCTS, ...USE_CASES];

// ----------------------------------------------------------------
//  Helper Functions
// ----------------------------------------------------------------

/** Extract all unique industries from ALL_PRODUCTS. Industries are comma-separated. */
function getUniqueIndustries() {
  const set = new Set();
  ALL_PRODUCTS.forEach(p => {
    if (p.industry) {
      p.industry.split(',').forEach(i => {
        const trimmed = i.trim();
        if (trimmed) set.add(trimmed);
      });
    }
  });
  return [...set].sort((a, b) => a.localeCompare(b));
}

/** Extract all unique tech tags from USE_CASES keyTech field. */
function getUniqueTechTags() {
  const set = new Set();
  USE_CASES.forEach(p => {
    if (p.keyTech) {
      p.keyTech.split(',').forEach(t => {
        const trimmed = t.trim();
        if (trimmed) set.add(trimmed);
      });
    }
  });
  // Also include featured products keyTech if present
  FEATURED_PRODUCTS.forEach(p => {
    if (p.keyTech) {
      p.keyTech.split(',').forEach(t => {
        const trimmed = t.trim();
        if (trimmed) set.add(trimmed);
      });
    }
  });
  return [...set].sort((a, b) => a.localeCompare(b));
}

/** Find a category by its id. */
function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id) || { id: 'unknown', name: 'Unknown', icon: '?', color: '#64748b', description: '' };
}

/** Map color hex to CSS variable-friendly name for data-color attributes. */
function colorToName(hex) {
  const map = {
    '#a855f7': 'purple',
    '#3b82f6': 'blue',
    '#f59e0b': 'amber',
    '#6366f1': 'indigo',
    '#10b981': 'emerald',
    '#0891b2': 'cyan',
    '#ec4899': 'pink',
    '#84cc16': 'lime',
    '#ef4444': 'red',
    '#f97316': 'orange',
    '#d946ef': 'purple',
    '#14b8a6': 'emerald',
    '#0ea5e9': 'cyan',
    '#22d3ee': 'cyan',
    '#dc2626': 'red',
    '#8b5cf6': 'purple'
  };
  return map[hex] || 'emerald';
}

/**
 * Filter products by the given filter criteria.
 * filters = { search, category, industries[], techTags[], complexity, stackType, sort }
 */
function filterProducts(products, filters) {
  let result = products.slice();

  // Search — case-insensitive across multiple fields
  if (filters.search && filters.search.trim()) {
    const q = filters.search.trim().toLowerCase();
    result = result.filter(p => {
      const fields = [
        p.name,
        p.description,
        p.industry,
        p.keyTech,
        p.wowFactor,
        p.buyerPersona,
        p.realVersion,
        p.n8nVersion
      ];
      return fields.some(f => f && f.toLowerCase().includes(q));
    });
  }

  // Category filter
  if (filters.category && filters.category !== 'all') {
    result = result.filter(p => p.category === filters.category);
  }

  // Industries filter — match if product industry contains any selected industry
  if (filters.industries && filters.industries.length > 0) {
    result = result.filter(p => {
      if (!p.industry) return false;
      const productIndustries = p.industry.split(',').map(i => i.trim().toLowerCase());
      return filters.industries.some(fi => productIndustries.includes(fi.toLowerCase()));
    });
  }

  // Tech tags filter — match if product keyTech contains any selected tag
  if (filters.techTags && filters.techTags.length > 0) {
    result = result.filter(p => {
      if (!p.keyTech) return false;
      const productTech = p.keyTech.split(',').map(t => t.trim().toLowerCase());
      return filters.techTags.some(ft => productTech.includes(ft.toLowerCase()));
    });
  }

  // Complexity filter
  if (filters.complexity && filters.complexity !== 'all') {
    result = result.filter(p => p.complexity === filters.complexity);
  }

  // Stack type filter
  if (filters.stackType && filters.stackType !== 'all') {
    if (filters.stackType === 'microsoft') {
      result = result.filter(p => p.msStack && p.msStack.trim().length > 0);
    } else if (filters.stackType === 'open') {
      result = result.filter(p => p.openStack && p.openStack.trim().length > 0);
    }
  }

  // Sort
  if (filters.sort === 'name') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (filters.sort === 'complexity') {
    const order = { 'Low': 1, 'Medium': 2, 'High': 3 };
    result.sort((a, b) => (order[a.complexity] || 2) - (order[b.complexity] || 2));
  } else {
    // "featured" — isFeatured first, then by id
    result.sort((a, b) => {
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return (a.id || 0) - (b.id || 0);
    });
  }

  return result;
}

/** Truncate text to maxLen characters, adding ellipsis if needed. */
function truncate(text, maxLen) {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trimEnd() + '...';
}

/** Escape HTML special characters. */
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/** Simple debounce. */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ----------------------------------------------------------------
//  State
// ----------------------------------------------------------------
let state = {
  search: '',
  category: 'all',
  industries: [],
  techTags: [],
  complexity: 'all',
  stackType: 'all',
  sort: 'featured',
  visibleCount: 24,
  expandedCard: null,
  activeTier: 'whitelabel',
  activeTab: 'frameworks'
};

// ----------------------------------------------------------------
//  Render: Hero Stats
// ----------------------------------------------------------------
function renderHeroStats() {
  const el = document.getElementById('heroStats');
  if (!el) return;

  const stats = [
    { label: 'SOLUTIONS', value: '133+', sub: 'Across 16 categories', color: '#a855f7' },
    { label: 'CATEGORIES', value: '16', sub: 'From RAG to APA', color: '#10b981' },
    { label: 'TECHNOLOGIES', value: '50+', sub: 'Frameworks & tools', color: '#0891b2' },
    { label: 'SUCCESS STORIES', value: '13', sub: 'Azure AI proof points', color: '#f59e0b' }
  ];

  el.innerHTML = stats.map(s => `
    <div class="stat-box" style="border-top-color: ${s.color}">
      <div class="stat-label">${escapeHtml(s.label)}</div>
      <div class="stat-value" style="color: ${s.color}">${escapeHtml(s.value)}</div>
      <div class="stat-sub">${escapeHtml(s.sub)}</div>
    </div>
  `).join('');
}

// ----------------------------------------------------------------
//  Render: Tech Landscape
// ----------------------------------------------------------------
function renderTechLandscape() {
  const tabsEl = document.getElementById('techTabs');
  const gridEl = document.getElementById('techGrid');
  if (!tabsEl || !gridEl) return;

  // Render tabs
  tabsEl.innerHTML = TECH_LANDSCAPE.map(section => {
    const isActive = state.activeTab === section.id;
    const colorName = colorToName(section.color);
    return `<button class="tab-btn${isActive ? ' active' : ''}" data-color="${colorName}" data-tab="${section.id}">${section.icon} ${escapeHtml(section.title)}</button>`;
  }).join('');

  // Render grid for active section
  const activeSection = TECH_LANDSCAPE.find(s => s.id === state.activeTab);
  if (!activeSection) return;

  gridEl.innerHTML = activeSection.items.map(item => `
    <div class="tech-card">
      <div class="tech-card-name">${escapeHtml(item.name)}</div>
      <div class="tech-card-meta">${escapeHtml(item.developer)}${item.repo ? ' &middot; ' + escapeHtml(item.repo) : ''}</div>
      <div class="tech-card-desc">${escapeHtml(item.keyStrength)}</div>
      <div style="margin-top:6px;font-size:10px;color:var(--text-muted)">${escapeHtml(item.bestFor)}</div>
    </div>
  `).join('');

  // Wire up tab clicks
  tabsEl.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      renderTechLandscape();
    });
  });
}

// ----------------------------------------------------------------
//  Render: Filters
// ----------------------------------------------------------------
function renderFilters() {
  renderCategoryFilter();
  renderIndustryFilter();
  renderTechFilter();
  renderComplexityFilter();
  renderStackFilter();
}

function renderCategoryFilter() {
  const el = document.getElementById('categoryFilter');
  if (!el) return;

  const isAllActive = state.category === 'all';
  let html = `<button class="filter-pill${isAllActive ? ' active' : ''}" data-cat="all">All</button>`;

  CATEGORIES.forEach(cat => {
    const isActive = state.category === cat.id;
    const colorName = colorToName(cat.color);
    html += `<button class="filter-pill${isActive ? ' active' : ''}" data-color="${colorName}" data-cat="${cat.id}">${cat.icon} ${escapeHtml(cat.name)}</button>`;
  });

  el.innerHTML = html;

  el.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      state.visibleCount = 24;
      renderCategoryFilter();
      renderCatalog();
    });
  });
}

function renderIndustryFilter() {
  const el = document.getElementById('industryFilter');
  if (!el) return;

  const industries = getUniqueIndustries();
  el.innerHTML = industries.map(ind => {
    const isActive = state.industries.includes(ind);
    return `<button class="filter-pill${isActive ? ' active' : ''}" data-industry="${escapeHtml(ind)}">${escapeHtml(ind)}</button>`;
  }).join('');

  el.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const ind = btn.dataset.industry;
      const idx = state.industries.indexOf(ind);
      if (idx >= 0) {
        state.industries.splice(idx, 1);
      } else {
        state.industries.push(ind);
      }
      state.visibleCount = 24;
      renderIndustryFilter();
      renderCatalog();
    });
  });
}

function renderTechFilter() {
  const el = document.getElementById('techFilter');
  if (!el) return;

  const tags = getUniqueTechTags();
  el.innerHTML = tags.map(tag => {
    const isActive = state.techTags.includes(tag);
    return `<button class="filter-pill${isActive ? ' active' : ''}" data-tech="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`;
  }).join('');

  el.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.dataset.tech;
      const idx = state.techTags.indexOf(tag);
      if (idx >= 0) {
        state.techTags.splice(idx, 1);
      } else {
        state.techTags.push(tag);
      }
      state.visibleCount = 24;
      renderTechFilter();
      renderCatalog();
    });
  });
}

function renderComplexityFilter() {
  const el = document.getElementById('complexityFilter');
  if (!el) return;

  const options = ['all', 'Low', 'Medium', 'High'];
  const labels = { all: 'All', Low: 'Low', Medium: 'Medium', High: 'High' };

  el.innerHTML = options.map(opt => {
    const isActive = state.complexity === opt;
    return `<button class="filter-radio${isActive ? ' active' : ''}" data-complexity="${opt}">${labels[opt]}</button>`;
  }).join('');

  el.querySelectorAll('.filter-radio').forEach(btn => {
    btn.addEventListener('click', () => {
      state.complexity = btn.dataset.complexity;
      state.visibleCount = 24;
      renderComplexityFilter();
      renderCatalog();
    });
  });
}

function renderStackFilter() {
  const el = document.getElementById('stackFilter');
  if (!el) return;

  const options = [
    { value: 'all', label: 'All' },
    { value: 'microsoft', label: 'Microsoft' },
    { value: 'open', label: 'Open Source' }
  ];

  el.innerHTML = options.map(opt => {
    const isActive = state.stackType === opt.value;
    return `<button class="filter-radio${isActive ? ' active' : ''}" data-stack="${opt.value}">${opt.label}</button>`;
  }).join('');

  el.querySelectorAll('.filter-radio').forEach(btn => {
    btn.addEventListener('click', () => {
      state.stackType = btn.dataset.stack;
      state.visibleCount = 24;
      renderStackFilter();
      renderCatalog();
    });
  });
}

// ----------------------------------------------------------------
//  Render: Catalog (main product grid)
// ----------------------------------------------------------------
function renderCatalog() {
  const gridEl = document.getElementById('productGrid');
  const countEl = document.getElementById('resultsCount');
  const moreBtn = document.getElementById('showMoreBtn');
  if (!gridEl) return;

  const filtered = filterProducts(ALL_PRODUCTS, {
    search: state.search,
    category: state.category,
    industries: state.industries,
    techTags: state.techTags,
    complexity: state.complexity,
    stackType: state.stackType,
    sort: state.sort
  });

  // Update results count
  if (countEl) {
    countEl.innerHTML = `Showing <span>${filtered.length}</span> solution${filtered.length !== 1 ? 's' : ''}`;
  }

  // Slice for lazy load
  const visible = filtered.slice(0, state.visibleCount);

  // Render cards
  gridEl.innerHTML = visible.map(product => {
    if (product.isFeatured) {
      return renderFeaturedCard(product);
    } else {
      return renderUseCaseCard(product);
    }
  }).join('');

  // Show/hide "Show More" button
  if (moreBtn) {
    if (filtered.length > state.visibleCount) {
      moreBtn.style.display = 'block';
      moreBtn.textContent = `Show More (${filtered.length - state.visibleCount} remaining)`;
    } else {
      moreBtn.style.display = 'none';
    }
  }

  // Wire card clicks via event delegation
  gridEl.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Prevent toggling when clicking links inside, if any
      const id = card.dataset.id;
      if (!id) return;
      const numId = parseInt(id, 10);
      if (state.expandedCard === numId) {
        state.expandedCard = null;
      } else {
        state.expandedCard = numId;
      }
      renderCatalog();
    });
  });
}

function renderFeaturedCard(product) {
  const cat = getCategoryById(product.category);
  const isExpanded = state.expandedCard === product.id;
  const complexityClass = product.complexity ? product.complexity.toLowerCase() : 'medium';
  const cardColor = product.color || cat.color;

  const n8nText = isExpanded ? escapeHtml(product.n8nVersion || '') : escapeHtml(truncate(product.n8nVersion || '', 80));
  const realText = isExpanded ? escapeHtml(product.realVersion || '') : escapeHtml(truncate(product.realVersion || '', 100));

  const marketsHtml = (product.markets || []).map(m => `<span class="market-tag">${escapeHtml(m)}</span>`).join('');

  let detailsHtml = '';
  if (isExpanded) {
    detailsHtml = `
      <div class="card-details">
        <div class="pain-point">
          <div class="pain-label">CLIENT PAIN POINT</div>
          <div class="pain-text">${escapeHtml(product.painPoint || '')}</div>
        </div>
        <div class="detail-grid">
          <div>
            <div class="detail-item-label" style="color:var(--amber)">WHO BUYS THIS</div>
            <div class="detail-item-value">${escapeHtml(product.buyerPersona || '')}</div>
          </div>
          <div>
            <div class="detail-item-label" style="color:var(--emerald)">DELIVERY EFFORT</div>
            <div class="detail-item-value">${escapeHtml(product.effort || '')} &middot; ${escapeHtml(product.complexity || '')} complexity</div>
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="product-card featured${isExpanded ? ' expanded' : ''}" data-id="${product.id}" style="border-left-color: ${cardColor}">
      <div class="card-header">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="card-icon" style="background:${cardColor}12;border:1px solid ${cardColor}20">${product.icon || cat.icon}</div>
          <div>
            <div class="card-title">${escapeHtml(product.name)}</div>
            <div class="card-category" style="color:${cat.color}">${cat.icon} ${escapeHtml(cat.name)}</div>
          </div>
        </div>
        <div class="card-badges">
          <span class="featured-badge">&#9733; FEATURED</span>
          <span class="complexity-badge ${complexityClass}">${escapeHtml(product.complexity || '')}</span>
          <span style="font-size:9px;color:var(--text-muted);font-family:var(--font-mono)">${escapeHtml(product.effort || '')}</span>
        </div>
      </div>
      <div class="n8n-vs-real">
        <div class="n8n-box">
          <div class="box-label" style="color:var(--text-muted)">N8N / ZAPIER VERSION</div>
          <div class="box-text" style="color:var(--text-muted)">${n8nText}</div>
        </div>
        <div class="real-box">
          <div class="box-label" style="color:var(--emerald)">WHAT WE BUILD</div>
          <div class="box-text" style="color:var(--text-secondary)">${realText}</div>
        </div>
      </div>
      <div class="card-footer">
        <div class="card-markets">${marketsHtml}</div>
        <span class="card-expand${isExpanded ? ' open' : ''}">&#9660;</span>
      </div>
      ${detailsHtml}
    </div>`;
}

function renderUseCaseCard(product) {
  const cat = getCategoryById(product.category);
  const isExpanded = state.expandedCard === product.id;
  const complexityClass = product.complexity ? product.complexity.toLowerCase() : 'medium';

  const techTags = product.keyTech ? product.keyTech.split(',').map(t => `<span class="card-tag">${escapeHtml(t.trim())}</span>`).join('') : '';
  const industryTag = product.industry ? `<span class="card-tag" style="background:rgba(16,185,129,0.08);color:var(--emerald)">${escapeHtml(product.industry)}</span>` : '';

  const wowText = isExpanded ? escapeHtml(product.wowFactor || '') : escapeHtml(truncate(product.wowFactor || '', 60));

  let detailsHtml = '';
  if (isExpanded) {
    detailsHtml = `
      <div class="card-details">
        <div class="wow-box">
          <div class="box-label" style="color:var(--purple)">WOW FACTOR</div>
          <div class="box-text" style="color:var(--text-secondary)">${escapeHtml(product.wowFactor || '')}</div>
        </div>
        <div class="stack-grid">
          <div class="stack-box ms">
            <div class="box-label" style="color:#3b82f6">MICROSOFT STACK</div>
            <div class="box-text" style="color:var(--text-secondary)">${escapeHtml(product.msStack || '')}</div>
          </div>
          <div class="stack-box open">
            <div class="box-label" style="color:var(--emerald)">OPEN / FLEXIBLE STACK</div>
            <div class="box-text" style="color:var(--text-secondary)">${escapeHtml(product.openStack || '')}</div>
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="product-card${isExpanded ? ' expanded' : ''}" data-id="${product.id}">
      <div class="card-header">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="card-icon" style="background:${cat.color}12;border:1px solid ${cat.color}20">${cat.icon}</div>
          <div>
            <div class="card-title">#${product.id}. ${escapeHtml(product.name)}</div>
            <div class="card-category" style="color:${cat.color}">${cat.icon} ${escapeHtml(cat.name)}</div>
          </div>
        </div>
        <div class="card-badges">
          <span class="complexity-badge ${complexityClass}">${escapeHtml(product.complexity || '')}</span>
        </div>
      </div>
      <div class="card-description${isExpanded ? ' expanded' : ''}">${escapeHtml(product.description || '')}</div>
      <div class="card-tags">
        ${techTags}
        ${industryTag}
      </div>
      <div class="card-footer">
        <span style="font-size:10px;color:var(--text-muted)">${wowText}</span>
        <span class="card-expand${isExpanded ? ' open' : ''}">&#9660;</span>
      </div>
      ${detailsHtml}
    </div>`;
}

// ----------------------------------------------------------------
//  Render: Partnership
// ----------------------------------------------------------------
function renderPartnership() {
  renderTierCards();
  renderTierDetail();
  renderDealFlow();
}

function renderTierCards() {
  const el = document.getElementById('tiersGrid');
  if (!el) return;

  el.innerHTML = TIERS.map(tier => {
    const isActive = state.activeTier === tier.id;
    return `
      <div class="tier-card${isActive ? ' active' : ''}" data-tier="${tier.id}" style="border-color:${isActive ? tier.color : 'var(--border)'}">
        <div class="tier-card-header">
          <span class="tier-card-icon">${tier.icon}</span>
          <span class="tier-card-name" style="color:${isActive ? tier.color : 'var(--text-primary)'}">${escapeHtml(tier.name)}</span>
        </div>
        <div class="tier-card-desc">${escapeHtml(tier.tagline)}</div>
        <div style="font-size:11px;color:var(--text-secondary);line-height:1.5">${escapeHtml(tier.desc)}</div>
      </div>`;
  }).join('');

  el.querySelectorAll('.tier-card').forEach(card => {
    card.addEventListener('click', () => {
      state.activeTier = card.dataset.tier;
      renderTierCards();
      renderTierDetail();
    });
  });
}

function renderTierDetail() {
  const el = document.getElementById('tierDetail');
  if (!el) return;

  const tier = TIERS.find(t => t.id === state.activeTier);
  if (!tier) {
    el.innerHTML = '';
    return;
  }

  el.innerHTML = `
    <div class="tier-detail-box" style="background:rgba(${hexToRgb(tier.color)},0.03);border:1px solid rgba(${hexToRgb(tier.color)},0.12);border-radius:14px;">
      <h4 style="color:${tier.color}">Commercial Model</h4>
      <p style="font-size:12px;color:var(--text-secondary);line-height:1.6">${escapeHtml(tier.model)}</p>
    </div>
    <div class="tier-detail-box" style="background:rgba(${hexToRgb(tier.color)},0.03);border:1px solid rgba(${hexToRgb(tier.color)},0.12);border-radius:14px;">
      <h4 style="color:${tier.color}">Value for Al Nafidha</h4>
      <p style="font-size:12px;color:var(--text-secondary);line-height:1.6">${escapeHtml(tier.value)}</p>
    </div>`;
}

/** Convert hex color to RGB string for rgba() usage. */
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

function renderDealFlow() {
  const el = document.getElementById('dealFlowSteps');
  if (!el) return;

  el.innerHTML = DEAL_FLOW.map((step, i) => {
    const stepHtml = `
      <div class="deal-step">
        <div class="deal-step-icon" style="background:rgba(${hexToRgb(step.color)},0.1);color:${step.color}">${step.icon}</div>
        <div class="deal-step-label">${escapeHtml(step.label)}</div>
        <div style="font-size:9px;color:var(--text-muted)">${escapeHtml(step.sub)}</div>
      </div>`;

    const arrowHtml = i < DEAL_FLOW.length - 1 ? `<div class="deal-step-arrow">&#8594;</div>` : '';

    return stepHtml + arrowHtml;
  }).join('');
}

// ----------------------------------------------------------------
//  Render: Success Stories
// ----------------------------------------------------------------
function renderSuccessStories() {
  const carousel = document.getElementById('storiesCarousel');
  if (!carousel) return;

  carousel.innerHTML = SUCCESS_STORIES.map(story => `
    <div class="story-card">
      <div class="story-customer">${escapeHtml(story.customer)}</div>
      <div class="story-industry">${escapeHtml(story.industry)} &middot; ${escapeHtml(story.country)}</div>
      <div class="story-solution">${escapeHtml(story.solution)}</div>
      <div class="story-impact">${escapeHtml(story.impact)}</div>
    </div>
  `).join('');

  // Wire scroll arrows
  const leftBtn = document.getElementById('storiesLeft');
  const rightBtn = document.getElementById('storiesRight');

  if (leftBtn) {
    leftBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -360, behavior: 'smooth' });
    });
  }
  if (rightBtn) {
    rightBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: 360, behavior: 'smooth' });
    });
  }
}

// ----------------------------------------------------------------
//  Render: Governance
// ----------------------------------------------------------------
function renderGovernance() {
  const el = document.getElementById('governanceGrid');
  if (!el) return;

  el.innerHTML = GOVERNANCE.map(gov => `
    <div class="governance-card">
      <div class="governance-card-header">
        <span class="governance-card-icon">${gov.icon}</span>
        <span class="governance-card-title" style="color:${gov.color}">${escapeHtml(gov.title)}</span>
      </div>
      ${gov.items.map(item => `
        <div class="governance-item">
          <div class="governance-dot" style="background:${gov.color}"></div>
          <div class="governance-text">${escapeHtml(item)}</div>
        </div>
      `).join('')}
    </div>
  `).join('');
}

// ----------------------------------------------------------------
//  Render: Next Steps
// ----------------------------------------------------------------
function renderNextSteps() {
  renderRoadmapTimeline();
  renderPartnershipSnapshot();
}

function renderRoadmapTimeline() {
  const el = document.getElementById('roadmapTimeline');
  if (!el) return;

  el.innerHTML = NEXT_STEPS.map((step, i) => `
    <div class="timeline-step reveal">
      <div class="step-indicator">
        <div class="step-number" style="background:${step.color}">${step.step}</div>
        ${i < NEXT_STEPS.length - 1 ? '<div class="step-line"></div>' : ''}
      </div>
      <div class="step-content">
        <div class="step-title">${escapeHtml(step.title)}</div>
        <div class="step-when" style="background:rgba(${hexToRgb(step.color)},0.1);color:${step.color}">${escapeHtml(step.when)}</div>
        <div class="step-desc">${escapeHtml(step.desc)}</div>
      </div>
    </div>
  `).join('');
}

function renderPartnershipSnapshot() {
  const el = document.getElementById('partnershipSnapshot');
  if (!el) return;

  el.innerHTML = `
    <div class="snapshot-label">PARTNERSHIP SNAPSHOT</div>
    ${PARTNERSHIP_SNAPSHOT.map(row => `
      <div class="snapshot-row">
        <span class="snapshot-key">${escapeHtml(row.label)}</span>
        <span class="snapshot-val">${escapeHtml(row.value)}</span>
      </div>
    `).join('')}
  `;
}

// ----------------------------------------------------------------
//  Event Wiring
// ----------------------------------------------------------------
function setupEventListeners() {
  // Search input — debounced
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      state.search = e.target.value;
      state.visibleCount = 24;
      state.expandedCard = null;
      renderCatalog();
    }, 300));
  }

  // Sort selector
  const sortFilter = document.getElementById('sortFilter');
  if (sortFilter) {
    sortFilter.addEventListener('change', (e) => {
      state.sort = e.target.value;
      state.visibleCount = 24;
      renderCatalog();
    });
  }

  // Clear all filters
  const clearBtn = document.getElementById('clearFilters');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.search = '';
      state.category = 'all';
      state.industries = [];
      state.techTags = [];
      state.complexity = 'all';
      state.stackType = 'all';
      state.sort = 'featured';
      state.visibleCount = 24;
      state.expandedCard = null;

      // Reset search input value
      const si = document.getElementById('searchInput');
      if (si) si.value = '';

      // Reset sort select
      const sf = document.getElementById('sortFilter');
      if (sf) sf.value = 'featured';

      renderFilters();
      renderCatalog();
    });
  }

  // Show More button
  const moreBtn = document.getElementById('showMoreBtn');
  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      state.visibleCount += 24;
      renderCatalog();
    });
  }

  // Navigation links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const sectionId = link.dataset.section;
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
      // Update active class
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Close mobile nav if open
      const navLinks = document.getElementById('navLinks');
      if (navLinks) navLinks.classList.remove('open');
    });
  });

  // Mobile hamburger
  const hamburger = document.getElementById('navHamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Mobile filter drawer
  const mobileToggle = document.getElementById('mobileFilterToggle');
  const drawer = document.getElementById('filterDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const overlay = document.getElementById('filterOverlay');
  const mobileContent = document.getElementById('mobileFilterContent');

  if (mobileToggle && drawer) {
    mobileToggle.addEventListener('click', () => {
      // Clone sidebar filter content into mobile drawer
      const sidebar = document.getElementById('filterSidebar');
      if (sidebar && mobileContent) {
        mobileContent.innerHTML = sidebar.innerHTML;
        // Re-wire event listeners inside mobile drawer
        wireDrawerFilters(mobileContent);
      }
      drawer.classList.add('open');
      if (overlay) overlay.classList.add('open');
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener('click', closeDrawer);
  }

  if (overlay) {
    overlay.addEventListener('click', closeDrawer);
  }
}

function closeDrawer() {
  const drawer = document.getElementById('filterDrawer');
  const overlay = document.getElementById('filterOverlay');
  if (drawer) drawer.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
}

/** Wire up filter events inside the mobile drawer. */
function wireDrawerFilters(container) {
  // Category pills
  container.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      state.visibleCount = 24;
      renderFilters();
      renderCatalog();
      refreshDrawerContent();
    });
  });

  // Industry pills
  container.querySelectorAll('[data-industry]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ind = btn.dataset.industry;
      const idx = state.industries.indexOf(ind);
      if (idx >= 0) {
        state.industries.splice(idx, 1);
      } else {
        state.industries.push(ind);
      }
      state.visibleCount = 24;
      renderFilters();
      renderCatalog();
      refreshDrawerContent();
    });
  });

  // Tech pills
  container.querySelectorAll('[data-tech]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.dataset.tech;
      const idx = state.techTags.indexOf(tag);
      if (idx >= 0) {
        state.techTags.splice(idx, 1);
      } else {
        state.techTags.push(tag);
      }
      state.visibleCount = 24;
      renderFilters();
      renderCatalog();
      refreshDrawerContent();
    });
  });

  // Complexity radios
  container.querySelectorAll('[data-complexity]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.complexity = btn.dataset.complexity;
      state.visibleCount = 24;
      renderFilters();
      renderCatalog();
      refreshDrawerContent();
    });
  });

  // Stack radios
  container.querySelectorAll('[data-stack]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.stackType = btn.dataset.stack;
      state.visibleCount = 24;
      renderFilters();
      renderCatalog();
      refreshDrawerContent();
    });
  });

  // Search input in drawer
  const searchInput = container.querySelector('#searchInput');
  if (searchInput) {
    // Avoid duplicate id — change it
    searchInput.id = 'drawerSearchInput';
    searchInput.value = state.search;
    searchInput.addEventListener('input', debounce((e) => {
      state.search = e.target.value;
      state.visibleCount = 24;
      state.expandedCard = null;
      // Sync the main search input
      const mainSearch = document.getElementById('searchInput');
      if (mainSearch) mainSearch.value = state.search;
      renderCatalog();
    }, 300));
  }

  // Sort filter in drawer
  const sortFilter = container.querySelector('#sortFilter');
  if (sortFilter) {
    sortFilter.id = 'drawerSortFilter';
    sortFilter.value = state.sort;
    sortFilter.addEventListener('change', (e) => {
      state.sort = e.target.value;
      state.visibleCount = 24;
      // Sync the main sort
      const mainSort = document.getElementById('sortFilter');
      if (mainSort) mainSort.value = state.sort;
      renderCatalog();
    });
  }

  // Clear filters in drawer
  const clearBtn = container.querySelector('.clear-filters-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.search = '';
      state.category = 'all';
      state.industries = [];
      state.techTags = [];
      state.complexity = 'all';
      state.stackType = 'all';
      state.sort = 'featured';
      state.visibleCount = 24;
      state.expandedCard = null;

      const si = document.getElementById('searchInput');
      if (si) si.value = '';
      const sf = document.getElementById('sortFilter');
      if (sf) sf.value = 'featured';

      renderFilters();
      renderCatalog();
      refreshDrawerContent();
    });
  }
}

/** Refresh the mobile drawer content to reflect current state. */
function refreshDrawerContent() {
  const mobileContent = document.getElementById('mobileFilterContent');
  const sidebar = document.getElementById('filterSidebar');
  if (mobileContent && sidebar) {
    mobileContent.innerHTML = sidebar.innerHTML;
    wireDrawerFilters(mobileContent);
  }
}

// ----------------------------------------------------------------
//  Scroll Reveal
// ----------------------------------------------------------------
function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// ----------------------------------------------------------------
//  Back to Top
// ----------------------------------------------------------------
function setupBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ----------------------------------------------------------------
//  Nav Highlight (IntersectionObserver)
// ----------------------------------------------------------------
function setupNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  if (sections.length === 0 || navLinks.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          if (link.dataset.section === id) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '-80px 0px -50% 0px'
  });

  sections.forEach(section => {
    observer.observe(section);
  });
}

// ----------------------------------------------------------------
//  Initialization
// ----------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  renderHeroStats();
  renderTechLandscape();
  renderFilters();
  renderCatalog();
  renderPartnership();
  renderSuccessStories();
  renderGovernance();
  renderNextSteps();
  setupEventListeners();
  setupScrollReveal();
  setupBackToTop();
  setupNavHighlight();
});
