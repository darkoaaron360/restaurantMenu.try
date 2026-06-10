/* ══════════════════════════════════════════════════════════
   NOIR & EMBER — app.js
   Premium Digital Restaurant Menu
   ES6+ · Intersection Observer · Weather API · Cart system
   ══════════════════════════════════════════════════════════ */

'use strict';

/* ─── MENU DATA ──────────────────────────────────────────── */
const MENU_ITEMS = [
  // STARTERS
  {
    id: 1,
    title: 'Ember-Seared Scallops',
    category: 'starters',
    price: 24,
    tags: ['chef', 'popular'],
    img: 'https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=600&q=80',
    description: 'Pan-seared diver scallops over cauliflower velouté, brown butter, capers, and a citrus gremolata. A dish of pure contrast — ocean sweetness meets char.',
    weatherType: null,
  },
  {
    id: 2,
    title: 'Chilled Gazpacho',
    category: 'starters',
    price: 14,
    tags: ['veg', 'cold', 'new'],
    img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80',
    description: 'Roasted heirloom tomato and pepper gazpacho, cucumber ribbons, herb oil, and whipped ricotta. Served ice-cold — the perfect summer opener.',
    weatherType: 'hot',
  },
  {
    id: 3,
    title: 'Truffle Arancini',
    category: 'starters',
    price: 18,
    tags: ['veg', 'popular'],
    img: 'https://images.unsplash.com/photo-1572441713132-c542fc4fe282?w=600&q=80',
    description: 'Crispy risotto croquettes filled with black truffle, fontina cheese, and wild mushroom ragù. Served with a roasted garlic aioli.',
    weatherType: null,
  },
  {
    id: 4,
    title: 'Spiced Bone Broth',
    category: 'starters',
    price: 12,
    tags: ['spicy', 'gluten-free'],
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
    description: 'Long-simmered beef bone broth, toasted chilli, ginger, star anise, and scallion oil. Soul-restoring warmth in every sip.',
    weatherType: 'cold',
  },

  // MAINS
  {
    id: 5,
    title: 'Dry-Aged Duck Breast',
    category: 'mains',
    price: 48,
    tags: ['chef', 'popular'],
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
    description: 'Seven-day dry-aged duck, cherry jus, celeriac purée, pickled red cabbage, and wilted chard. A masterclass in restraint and depth.',
    weatherType: null,
  },
  {
    id: 6,
    title: 'Lobster Linguine',
    category: 'mains',
    price: 56,
    tags: ['popular', 'new'],
    img: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&q=80',
    description: 'Cold-water lobster tail, fresh linguine, bisque butter, cherry tomato confit, chervil, and a bracing splash of brandy.',
    weatherType: null,
  },
  {
    id: 7,
    title: 'Miso Black Cod',
    category: 'mains',
    price: 44,
    tags: ['gluten-free', 'chef'],
    img: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600&q=80',
    description: 'Sake-miso marinated black cod, dashi broth, edamame, pickled daikon, and black sesame. Three days of patience in one sublime dish.',
    weatherType: 'cold',
  },
  {
    id: 8,
    title: 'Grilled Summer Ratatouille',
    category: 'mains',
    price: 32,
    tags: ['veg', 'gluten-free', 'new'],
    img: 'https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?w=600&q=80',
    description: 'Grilled courgette, aubergine, pepper and tomato stacked over saffron polenta, with a basil-walnut pistou and aged balsamic.',
    weatherType: 'hot',
  },
  {
    id: 9,
    title: 'Wagyu Bavette',
    category: 'mains',
    price: 72,
    tags: ['chef', 'popular', 'spicy'],
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
    description: 'A4 wagyu bavette, bone marrow butter, crispy shallots, watercress salad, and a chimichurri with house-dried chillies. Bold and unforgettable.',
    weatherType: null,
  },

  // DESSERTS
  {
    id: 10,
    title: 'Champagne Granita',
    category: 'desserts',
    price: 16,
    tags: ['cold', 'new', 'veg'],
    img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80',
    description: 'Brut champagne and yuzu granita, candied zest, lychee pearls, and micro mint. Light, effervescent, and perfectly refreshing.',
    weatherType: 'hot',
  },
  {
    id: 11,
    title: 'Warm Chocolate Fondant',
    category: 'desserts',
    price: 18,
    tags: ['popular', 'veg'],
    img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
    description: 'Dark valrhona chocolate fondant, sea salt caramel core, vanilla Chantilly, and roasted cocoa nib tuile. The definitive ending to a cold night.',
    weatherType: 'cold',
  },
  {
    id: 12,
    title: 'Elderflower Panna Cotta',
    category: 'desserts',
    price: 15,
    tags: ['veg', 'gluten-free', 'chef'],
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
    description: 'Silken elderflower panna cotta, wild strawberry compote, pink pepper meringue, and rose water glaze. Ethereal in its delicacy.',
    weatherType: null,
  },

  // DRINKS
  {
    id: 13,
    title: 'Smoked Negroni',
    category: 'drinks',
    price: 18,
    tags: ['popular', 'chef'],
    img: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=80',
    description: 'Gin, Campari, and sweet vermouth stirred over cherry wood smoke, expressed orange peel, and a single obsidian ice sphere.',
    weatherType: null,
  },
  {
    id: 14,
    title: 'Cold Brew Tonic',
    category: 'drinks',
    price: 9,
    tags: ['cold', 'veg', 'new'],
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
    description: 'Single-origin 24-hour cold brew coffee, premium tonic water, cardamom syrup, and a dried orange wheel. The civilised summer afternoon.',
    weatherType: 'hot',
  },
  {
    id: 15,
    title: 'Spiced Apple Toddy',
    category: 'drinks',
    price: 14,
    tags: ['spicy', 'new'],
    img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
    description: 'Calvados, pressed apple, cinnamon bark, clove, and a rosemary sprig. A warming hug on any rainy evening.',
    weatherType: 'rainy',
  },
  {
    id: 16,
    title: 'Yuzu Gin Fizz',
    category: 'drinks',
    price: 16,
    tags: ['cold', 'popular'],
    img: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=600&q=80',
    description: 'Hendricks gin, fresh yuzu juice, elderflower cordial, cucumber soda, and a salted rim. Light, aromatic, and endlessly drinkable.',
    weatherType: 'hot',
  },
];

/* ─── WEATHER CONFIG ─────────────────────────────────────── */
// Replace with your OpenWeatherMap API key for live data.
// If blank or on localhost, the app gracefully falls back to a simulation.
const OWM_API_KEY = '';
const OWM_CITY    = 'London';

const WEATHER_PROFILES = {
  hot: {
    label: 'Sunny & Warm',
    icon: '☀️',
    message: 'It\'s a warm one — the chef recommends cooling starters, chilled drinks & light mains to match the heat.',
    tagline: 'hot',
  },
  cold: {
    label: 'Cold Outside',
    icon: '🌨',
    message: 'A chilly day calls for comfort — the chef has prepared warming broths, rich mains & indulgent desserts.',
    tagline: 'cold',
  },
  rainy: {
    label: 'Rainy Evening',
    icon: '🌧',
    message: 'Rain brings cravings for warmth — tonight\'s pairings lean into spiced toddies, braises & chocolate.',
    tagline: 'rainy',
  },
  cloudy: {
    label: 'Overcast',
    icon: '☁️',
    message: 'A moody sky suits our boldest flavours. The chef suggests the duck, miso cod, or aged wagyu tonight.',
    tagline: null,
  },
  default: {
    label: 'Perfect Evening',
    icon: '🌤',
    message: 'A beautiful evening — explore the full menu at your leisure. The chef stands ready.',
    tagline: null,
  },
};

/* ─── STATE ──────────────────────────────────────────────── */
const state = {
  currentFilter: 'all',
  searchQuery: '',
  cart: [],
  weatherProfile: null,
  weatherFeaturedIds: new Set(),
  activeModalItemId: null,
};

/* ─── DOM REFERENCES ─────────────────────────────────────── */
const $ = id => document.getElementById(id);
const menuGrid     = $('menuGrid');
const filterBar    = $('filterBar');
const searchInput  = $('searchInput');
const searchClear  = $('searchClear');
const resultsCount = $('resultsCount');
const emptyState   = $('emptyState');
const cartBtn      = $('cartBtn');
const cartCount    = $('cartCount');
const cartDrawer   = $('cartDrawer');
const cartOverlay  = $('cartOverlay');
const cartClose    = $('cartClose');
const cartItems    = $('cartItems');
const cartTotal    = $('cartTotal');
const cartFooter   = $('cartFooter');
const cartEmpty    = $('cartEmpty');
const modalOverlay = $('modalOverlay');
const itemModal    = $('itemModal');
const modalClose   = $('modalClose');
const loader       = $('loader');
const siteHeader   = $('siteHeader');
const weatherBanner = $('weatherBanner');
const weatherIcon  = $('weatherIcon');
const weatherMessage = $('weatherMessage');
const weatherTemp  = $('weatherTemp');

/* ═══════════════════════════════════════════════════════════
   LOADER
   ═══════════════════════════════════════════════════════════ */
function hideLoader() {
  setTimeout(() => {
    loader.classList.add('hidden');
    revealHero();
  }, 1800);
}

/* ═══════════════════════════════════════════════════════════
   HERO REVEAL
   ═══════════════════════════════════════════════════════════ */
function revealHero() {
  const elements = [
    { el: document.querySelector('.hero-eyebrow'), delay: 0   },
    { el: document.querySelector('.hero-title'),   delay: 150 },
    { el: document.querySelector('.hero-sub'),     delay: 300 },
    { el: document.querySelector('.hero-cta'),     delay: 450 },
  ];
  elements.forEach(({ el, delay }) => {
    if (!el) return;
    setTimeout(() => el.classList.add('visible'), delay);
  });
}

/* ═══════════════════════════════════════════════════════════
   HEADER SCROLL BEHAVIOUR
   ═══════════════════════════════════════════════════════════ */
function initHeader() {
  const onScroll = () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ═══════════════════════════════════════════════════════════
   WEATHER ENGINE
   ═══════════════════════════════════════════════════════════ */

  /** Classify OWM weather ID into our profiles */
function classifyWeather(weatherId, tempC) {
  if (weatherId >= 200 && weatherId < 700) return 'rainy';  // storm/rain/drizzle/snow
  if (tempC >= 24) return 'hot';
  if (tempC <= 10) return 'cold';
  if (weatherId >= 801) return 'cloudy';
  return 'default';
}

/** Fallback: simulate weather deterministically using hour of day */
function simulateWeather() {
  const hour = new Date().getHours();
  const month = new Date().getMonth(); // 0-11
  const simTemp = (month >= 5 && month <= 8) ? 26 : (month >= 10 || month <= 2) ? 6 : 15;

  let type;
  if (simTemp >= 24) type = 'hot';
  else if (simTemp <= 10) type = 'cold';
  else if (hour >= 18 || hour <= 7) type = 'rainy';
  else type = 'default';

  return { type, tempC: simTemp, simulated: true };
}

async function fetchWeather() {
  if (!OWM_API_KEY) return simulateWeather();

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(OWM_CITY)}&appid=${OWM_API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('OWM fetch failed');
    const data = await res.json();

    const tempC      = Math.round(data.main.temp);
    const weatherId  = data.weather[0].id;
    const type       = classifyWeather(weatherId, tempC);
    return { type, tempC, simulated: false };
  } catch (e) {
    console.warn('[Weather] Falling back to simulation:', e.message);
    return simulateWeather();
  }
}

async function initWeather() {
  const { type, tempC, simulated } = await fetchWeather();
  const profile = WEATHER_PROFILES[type] || WEATHER_PROFILES.default;
  state.weatherProfile = { type, profile, tempC, simulated };

  // Update banner UI
  weatherIcon.textContent   = profile.icon;
  weatherMessage.textContent = profile.message;
  weatherTemp.textContent   = `${tempC}°C`;
  weatherBanner.classList.add(type);

  // Animate banner in
  weatherBanner.style.opacity = '0';
  weatherBanner.style.transform = 'translateY(-2rem) scale(0.98)';
  requestAnimationFrame(() => {
    weatherBanner.style.transition = 'opacity 0.7s ease 0.3s, transform 0.7s cubic-bezier(0.34,1.1,0.64,1) 0.3s';
    weatherBanner.style.opacity = '1';
    weatherBanner.style.transform = 'translateY(-2rem) scale(1)';
  });

  // Mark weather-relevant menu items
  if (profile.tagline) {
    state.weatherFeaturedIds = new Set(
      MENU_ITEMS
        .filter(item => item.weatherType === profile.tagline)
        .map(item => item.id)
    );
  }

  // Re-render to apply weather highlights
  renderMenu();
}

/* ═══════════════════════════════════════════════════════════
   TAG HELPERS
   ═══════════════════════════════════════════════════════════ */
const TAG_LABELS = {
  veg: 'Vegetarian', spicy: 'Spicy', cold: 'Chilled',
  new: 'New', popular: 'Popular', chef: 'Chef\'s Pick',
  'gluten-free': 'Gluten Free',
};
const TAG_CLASSES = {
  veg: 'tag-veg', spicy: 'tag-spicy', cold: 'tag-cold',
  new: 'tag-new', popular: 'tag-popular', chef: 'tag-chef',
  'gluten-free': 'tag-gluten-free',
};

function buildTagsHTML(tags) {
  return tags
    .map(t => `<span class="tag ${TAG_CLASSES[t] || ''}">${TAG_LABELS[t] || t}</span>`)
    .join('');
}

/* ═══════════════════════════════════════════════════════════
   MENU RENDERING
   ═══════════════════════════════════════════════════════════ */

/** Filter + search pipeline using ES6 array methods */
function getFilteredItems() {
  const query = state.searchQuery.trim().toLowerCase();
  return MENU_ITEMS
    .filter(item => {
      const categoryMatch = state.currentFilter === 'all' || item.category === state.currentFilter;
      const searchMatch   = !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some(t => t.toLowerCase().includes(query));
      return categoryMatch && searchMatch;
    })
    // Sort: weather-featured first
    .sort((a, b) => {
      const aFeat = state.weatherFeaturedIds.has(a.id) ? -1 : 0;
      const bFeat = state.weatherFeaturedIds.has(b.id) ? -1 : 0;
      return aFeat - bFeat;
    });
}

function createCardHTML(item, index) {
  const isWeatherFeatured = state.weatherFeaturedIds.has(item.id);
  const tagsHTML = buildTagsHTML(item.tags);
  const weatherRibbon = isWeatherFeatured
    ? `<div class="card-featured-ribbon">⭐ Tonight's Pick</div>`
    : '';

  return `
    <article
      class="menu-card ${isWeatherFeatured ? 'weather-featured' : ''}"
      data-id="${item.id}"
      style="transition-delay: ${Math.min(index * 55, 400)}ms"
      role="button"
      tabindex="0"
      aria-label="View ${item.title}"
    >
      <div class="card-img-wrap">
        <img
          class="card-img"
          src="${item.img}"
          alt="${item.title}"
          loading="lazy"
        />
        <div class="card-img-overlay"></div>
        <div class="card-price-badge">$${item.price}</div>
        ${weatherRibbon}
      </div>
      <div class="card-body">
        <div class="card-tags">${tagsHTML}</div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-desc">${item.description}</p>
        <div class="card-footer">
          <span class="card-category-label">${item.category}</span>
          <button
            class="card-add-btn"
            data-action="add-to-cart"
            data-id="${item.id}"
            aria-label="Add ${item.title} to order"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add
          </button>
        </div>
      </div>
    </article>
  `;
}

/** Cards exit (fade out), swap content, cards enter */
function renderMenu() {
  const items = getFilteredItems();

  // Update results count
  resultsCount.textContent = items.length === MENU_ITEMS.length
    ? ''
    : `${items.length} item${items.length !== 1 ? 's' : ''} found`;

  // Empty state
  emptyState.hidden = items.length > 0;
  menuGrid.hidden   = items.length === 0;

  // First call: direct render; subsequent: stagger exit then enter
  if (!menuGrid.dataset.rendered) {
    menuGrid.dataset.rendered = '1';
    menuGrid.innerHTML = items.map((item, i) => createCardHTML(item, i)).join('');
    scheduleCardReveal();
    return;
  }

  // Stagger exit existing cards
  const existingCards = [...menuGrid.querySelectorAll('.menu-card')];
  existingCards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 30}ms`;
    card.style.opacity         = '0';
    card.style.transform       = 'translateY(12px) scale(0.97)';
  });

  const exitDuration = Math.min(existingCards.length * 30 + 200, 400);

  setTimeout(() => {
    menuGrid.innerHTML = items.map((item, i) => createCardHTML(item, i)).join('');
    // Force a reflow so the initial hidden state is painted before we animate in
    menuGrid.getBoundingClientRect();
    scheduleCardReveal();
  }, exitDuration);
}

/** Reveal cards sequentially via IntersectionObserver + stagger */
function scheduleCardReveal() {
  const cards = menuGrid.querySelectorAll('.menu-card');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  cards.forEach(card => observer.observe(card));
}

/* ═══════════════════════════════════════════════════════════
   GLOBAL INTERSECTION OBSERVER (sections)
   ═══════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal-up');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════════════════════
   FILTER BAR
   ═══════════════════════════════════════════════════════════ */
function initFilters() {
  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.currentFilter = btn.dataset.filter;
    renderMenu();
  });
}

/* ═══════════════════════════════════════════════════════════
   SEARCH
   ═══════════════════════════════════════════════════════════ */
function initSearch() {
  let searchTimeout;

  searchInput.addEventListener('input', e => {
    state.searchQuery = e.target.value;
    searchClear.classList.toggle('visible', state.searchQuery.length > 0);

    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(renderMenu, 160);
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    searchClear.classList.remove('visible');
    renderMenu();
    searchInput.focus();
  });
}

/* ═══════════════════════════════════════════════════════════
   CART SYSTEM
   ═══════════════════════════════════════════════════════════ */
function addToCart(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;

  const existing = state.cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: itemId, qty: 1 });
  }

  updateCartUI();
  animateCartBadge();
}

function removeFromCart(itemId) {
  state.cart = state.cart.filter(c => c.id !== itemId);
  updateCartUI();
  renderCartItems();
}

function changeQty(itemId, delta) {
  const entry = state.cart.find(c => c.id === itemId);
  if (!entry) return;
  entry.qty = Math.max(0, entry.qty + delta);
  if (entry.qty === 0) removeFromCart(itemId);
  else {
    updateCartUI();
    renderCartItems();
  }
}

function updateCartUI() {
  const totalQty  = state.cart.reduce((sum, c) => sum + c.qty, 0);
  const totalCost = state.cart.reduce((sum, c) => {
    const item = MENU_ITEMS.find(i => i.id === c.id);
    return sum + (item ? item.price * c.qty : 0);
  }, 0);

  cartCount.textContent = totalQty;
  cartCount.classList.toggle('visible', totalQty > 0);
  cartTotal.textContent = `$${totalCost.toFixed(2)}`;
  cartFooter.hidden = state.cart.length === 0;
  cartEmpty.style.display = state.cart.length === 0 ? 'flex' : 'none';
}

function renderCartItems() {
  if (state.cart.length === 0) {
    cartItems.innerHTML = '';
    return;
  }
  cartItems.innerHTML = state.cart.map(entry => {
    const item = MENU_ITEMS.find(i => i.id === entry.id);
    if (!item) return '';
    return `
      <div class="cart-item" data-id="${item.id}">
        <img class="cart-item-img" src="${item.img}" alt="${item.title}" loading="lazy" />
        <div class="cart-item-body">
          <div class="cart-item-name">${item.title}</div>
          <div class="cart-item-price">$${(item.price * entry.qty).toFixed(2)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" data-action="qty-dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span class="qty-val">${entry.qty}</span>
            <button class="qty-btn" data-action="qty-inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-action="remove" data-id="${item.id}" aria-label="Remove">✕</button>
      </div>
    `;
  }).join('');
}

function animateCartBadge() {
  cartCount.style.transform = 'scale(1.5)';
  cartCount.style.transition = 'transform 0.15s ease';
  setTimeout(() => {
    cartCount.style.transform = '';
    cartCount.style.transition = '';
  }, 200);
}

function openCart() {
  renderCartItems();
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('visible');
  document.body.style.overflow = '';
}

function initCart() {
  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // Event delegation for cart drawer actions
  cartDrawer.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = parseInt(btn.dataset.id, 10);
    const action = btn.dataset.action;

    if (action === 'qty-inc')  changeQty(id, +1);
    if (action === 'qty-dec')  changeQty(id, -1);
    if (action === 'remove')   removeFromCart(id);
  });
}

/* ═══════════════════════════════════════════════════════════
   ITEM MODAL
   ═══════════════════════════════════════════════════════════ */
function openModal(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  state.activeModalItemId = itemId;

  $('modalImg').src        = item.img;
  $('modalImg').alt        = item.title;
  $('modalTitle').textContent = item.title;
  $('modalDesc').textContent  = item.description;
  $('modalPrice').textContent = `$${item.price}`;
  $('modalTags').innerHTML    = buildTagsHTML(item.tags);

  itemModal.classList.add('open');
  modalOverlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  itemModal.classList.remove('open');
  modalOverlay.classList.remove('visible');
  document.body.style.overflow = '';
  state.activeModalItemId = null;
}

function initModal() {
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);

  $('modalAddBtn').addEventListener('click', () => {
    if (state.activeModalItemId) {
      addToCart(state.activeModalItemId);
      closeModal();
      setTimeout(openCart, 300);
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   GLOBAL CLICK DELEGATION (menu grid)
   ═══════════════════════════════════════════════════════════ */
function initMenuGrid() {
  menuGrid.addEventListener('click', e => {
    // "Add" button
    const addBtn = e.target.closest('[data-action="add-to-cart"]');
    if (addBtn) {
      e.stopPropagation();
      addToCart(parseInt(addBtn.dataset.id, 10));
      // visual pulse
      addBtn.textContent = '✓ Added';
      addBtn.style.background = 'var(--c-gold)';
      addBtn.style.color = 'var(--c-bg)';
      addBtn.style.borderColor = 'var(--c-gold)';
      setTimeout(() => {
        addBtn.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add
        `;
        addBtn.style.background = '';
        addBtn.style.color = '';
        addBtn.style.borderColor = '';
      }, 1200);
      return;
    }

    // Card click → open modal
    const card = e.target.closest('.menu-card');
    if (card) {
      openModal(parseInt(card.dataset.id, 10));
    }
  });

  // Keyboard accessibility
  menuGrid.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.menu-card');
      if (card) {
        e.preventDefault();
        openModal(parseInt(card.dataset.id, 10));
      }
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   KEYBOARD SHORTCUTS
   ═══════════════════════════════════════════════════════════ */
function initKeyboard() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (itemModal.classList.contains('open')) closeModal();
      else if (cartDrawer.classList.contains('open')) closeCart();
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   BOOT
   ═══════════════════════════════════════════════════════════ */
async function init() {
  // 1. Initial render (no weather yet)
  renderMenu();

  // 2. Wire up interactions
  initHeader();
  initFilters();
  initSearch();
  initCart();
  initModal();
  initMenuGrid();
  initScrollReveal();
  initKeyboard();

  // 3. Load weather (async — enhances rendered cards after resolution)
  initWeather();

  // 4. Hide loader (min display time for polish)
  hideLoader();
}

// Kick off on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
