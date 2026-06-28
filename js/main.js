/* =========================================================
   Wildflour Bakehouse — Shared JS
   Navigation, cart (localStorage), toast, render helpers
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Product catalog ---------- */
  const PRODUCTS = [
    {
      id: 'sourdough-country',
      name: 'Country Sourdough',
      category: 'breads',
      price: 9.5,
      unit: 'loaf',
      image: 'assets/sourdough.jpg',
      tag: { label: 'Bestseller', type: 'bestseller' },
      desc: 'A 24-hour fermented loaf with a crackly crust and an open, tangy crumb. Stone-baked in our hearth oven.'
    },
    {
      id: 'brioche-loaf',
      name: 'Honey Brioche Loaf',
      category: 'breads',
      price: 12.0,
      unit: 'loaf',
      image: 'assets/brioche.jpg',
      tag: { label: 'New', type: 'new' },
      desc: 'Buttery, pillowy and lightly sweet from local wildflower honey. Perfect for French toast.'
    },
    {
      id: 'rye-caraway',
      name: 'Dark Rye with Caraway',
      category: 'breads',
      price: 8.75,
      unit: 'loaf',
      image: 'assets/rye.jpg',
      desc: 'Dense and aromatic with a hint of molasses. Sliced thick, it loves smoked salmon and aged cheese.'
    },
    {
      id: 'croissant-classic',
      name: 'Classic Butter Croissant',
      category: 'pastries',
      price: 4.5,
      unit: 'each',
      image: 'assets/croissant.jpg',
      tag: { label: 'Bestseller', type: 'bestseller' },
      desc: 'Hand-laminated over three days with European butter. 81 flaky layers, golden and shatter-crisp.'
    },
    {
      id: 'pain-chocolat',
      name: 'Pain au Chocolat',
      category: 'pastries',
      price: 5.0,
      unit: 'each',
      image: 'assets/pain-chocolat.jpg',
      desc: 'Two batons of 70% Valrhona dark chocolate wrapped in our signature croissant dough.'
    },
    {
      id: 'almond-danish',
      name: 'Almond Cream Danish',
      category: 'pastries',
      price: 5.5,
      unit: 'each',
      image: 'assets/almond-danish.jpg',
      tag: { label: 'Fan Favorite', type: 'bestseller' },
      desc: 'Twice-baked with frangipane filling, vanilla pastry cream and toasted almond slices.'
    },
    {
      id: 'cinnamon-roll',
      name: 'Cardamom Cinnamon Roll',
      category: 'pastries',
      price: 6.0,
      unit: 'each',
      image: 'assets/cinnamon-roll.jpg',
      desc: 'Soft, gooey and laced with Vietnamese cinnamon. Generously frosted with cream-cheese glaze.'
    },
    {
      id: 'blueberry-muffin',
      name: 'Wild Blueberry Muffin',
      category: 'pastries',
      price: 4.25,
      unit: 'each',
      image: 'assets/blueberry-muffin.jpg',
      desc: 'Bursting with Maine wild blueberries and topped with a buttery streusel crumble.'
    },
    {
      id: 'chocolate-layer',
      name: 'Triple Chocolate Layer',
      category: 'cakes',
      price: 48.0,
      unit: '8" cake',
      image: 'assets/chocolate-cake.jpg',
      tag: { label: 'Order 48h', type: 'new' },
      desc: 'Three layers of dark chocolate sponge, ganache and whipped mascarpone. Serves 10–12.'
    },
    {
      id: 'lemon-pavlova',
      name: 'Lemon & Berry Pavlova',
      category: 'cakes',
      price: 42.0,
      unit: '9" pavlova',
      image: 'assets/pavlova.jpg',
      desc: 'Crisp meringue, lemon curd, vanilla cream and seasonal berries. A springtime classic.'
    },
    {
      id: 'carrot-cake',
      name: 'Spiced Carrot Cake',
      category: 'cakes',
      price: 38.0,
      unit: '8" cake',
      image: 'assets/carrot-cake.jpg',
      desc: 'Walnut and date cake with brown-butter cream cheese frosting and a hint of orange zest.'
    },
    {
      id: 'cookie-box-12',
      name: 'Artisan Cookie Box',
      category: 'treats',
      price: 28.0,
      unit: 'box of 12',
      image: 'assets/cookie-box.jpg',
      tag: { label: 'Great Gift', type: 'new' },
      desc: 'A dozen of our rotating cookies — brown butter snickerdoodle, sea-chocolate chip and more.'
    },
    {
      id: 'brownie-trio',
      name: 'Fudgy Brownie Trio',
      category: 'treats',
      price: 14.0,
      unit: 'box of 3',
      image: 'assets/brownie.jpg',
      desc: 'Dense, fudgy, finished with flaky Maldon salt. Made with 72% Belgian dark chocolate.'
    },
    {
      id: 'macaron-box',
      name: 'French Macarons',
      category: 'treats',
      price: 24.0,
      unit: 'box of 8',
      image: 'assets/macaron.jpg',
      desc: 'Eight delicate shells in seasonal flavors — pistachio, raspberry, vanilla, salted caramel.'
    }
  ];

  /* ---------- Cart (localStorage) ---------- */
  const CART_KEY = 'wildflour_cart_v1';

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function writeCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (_) {}
    document.dispatchEvent(new CustomEvent('cart:updated', { detail: { cart } }));
  }

  function addToCart(productId, qty) {
    qty = qty || 1;
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const cart = readCart();
    const existing = cart.find(line => line.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty });
    }
    writeCart(cart);
  }

  function setCartQty(productId, qty) {
    let cart = readCart();
    if (qty <= 0) {
      cart = cart.filter(line => line.id !== productId);
    } else {
      const line = cart.find(l => l.id === productId);
      if (line) line.qty = qty;
      else cart.push({ id: productId, qty });
    }
    writeCart(cart);
  }

  function removeFromCart(productId) {
    writeCart(readCart().filter(line => line.id !== productId));
  }

  function clearCart() {
    writeCart([]);
  }

  function cartCount() {
    return readCart().reduce((sum, l) => sum + l.qty, 0);
  }

  function cartSubtotal() {
    return readCart().reduce((sum, l) => {
      const p = PRODUCTS.find(p => p.id === l.id);
      return p ? sum + p.price * l.qty : sum;
    }, 0);
  }

  /* ---------- Toast ---------- */
  function showToast(message) {
    let toast = document.getElementById('site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <span class="toast-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </span>
      <span>${message}</span>
    `;
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  /* ---------- Cart badge render ---------- */
  function renderCartBadge() {
    const badges = document.querySelectorAll('[data-cart-badge]');
    const count = cartCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.setAttribute('data-count', count);
    });
  }

  /* ---------- Navigation toggle (mobile) ---------- */
  function initNavToggle() {
    const toggle = document.querySelector('[data-nav-toggle]');
    const links = document.querySelector('[data-nav-links]');
    if (!toggle || !links) return;
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', e => {
      if (e.target.matches('a')) links.classList.remove('is-open');
    });
  }

  /* ---------- Mark active nav link ---------- */
  function markActiveNav() {
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-nav-link]').forEach(link => {
      const href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ---------- Footer year ---------- */
  function setFooterYear() {
    const y = document.getElementById('footer-year');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Format currency ---------- */
  function formatPrice(amount) {
    return '$' + amount.toFixed(2);
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavToggle();
    markActiveNav();
    setFooterYear();
    renderCartBadge();
    document.addEventListener('cart:updated', renderCartBadge);
  });

  /* ---------- Expose API ---------- */
  window.Wildflour = {
    PRODUCTS,
    addToCart,
    setCartQty,
    removeFromCart,
    clearCart,
    readCart,
    cartCount,
    cartSubtotal,
    formatPrice,
    showToast
  };
})();
