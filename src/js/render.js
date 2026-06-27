import { CATEGORIES, PRODUCTS, TESTIMONIALS } from '../data/products.js'
import { addToCart } from './cart.js'
import { saveLead } from './leads.js'
import { stars, showToast } from './utils.js'

let activeCat = 'All'

export function renderCategories() {
  const row = document.getElementById('catsRow')
  if (!row) return
  row.innerHTML = CATEGORIES.map((c, i) => `
    <div class="cat-pill${i === 0 ? ' active' : ''}" data-cat="${c.name}">
      <div class="cat-icon">${c.icon}</div>
      <div class="cat-name">${c.name}</div>
    </div>
  `).join('')

  row.querySelectorAll('.cat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      row.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'))
      pill.classList.add('active')
      activeCat = pill.dataset.cat
      filterProducts()
    })
  })
}

export function renderProducts(list) {
  const grid = document.getElementById('productsGrid')
  if (!grid) return
  const products = list || PRODUCTS

  if (!products.length) {
    grid.innerHTML = '<p style="color:var(--gray);font-size:14px;padding:2rem 0">No products found.</p>'
    return
  }

  grid.innerHTML = products.map(p => `
    <div class="prod-card" data-id="${p.id}">
      <div class="prod-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<span class="prod-badge badge-${p.badge}">${p.badge.toUpperCase()}</span>` : ''}
        <button class="prod-wish" data-id="${p.id}" aria-label="Add to wishlist">
          <i class="ti ti-heart"></i>
        </button>
      </div>
      <div class="prod-body">
        <div class="prod-name">${p.name}</div>
        <div class="prod-brand">${p.brand}</div>
        <div class="stars">${stars(p.rating)} <span style="font-size:10px;color:var(--gray)">(${p.reviews})</span></div>
        <div class="prod-footer">
          <div>
            <span class="prod-price">$${p.price}</span>
            ${p.oldPrice ? `<span class="prod-old">$${p.oldPrice}</span>` : ''}
          </div>
          <button class="add-btn" data-id="${p.id}" aria-label="Add to cart">
            <i class="ti ti-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('')

  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation()
      const product = PRODUCTS.find(p => p.id === Number(btn.dataset.id))
      if (product) addToCart(product)
    })
  })

  grid.querySelectorAll('.prod-wish').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation()
      btn.classList.toggle('active')
      const on = btn.classList.contains('active')
      saveLead({ type: 'wishlist', name: `Product #${btn.dataset.id}`, email: '' })
      showToast(on ? '❤️ Added to wishlist!' : '💔 Removed from wishlist')
    })
  })

  // Fade-in animation
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)' }
    })
  }, { threshold: 0.08 })

  grid.querySelectorAll('.prod-card').forEach(card => {
    card.style.opacity = '0'
    card.style.transform = 'translateY(16px)'
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.15s'
    observer.observe(card)
  })
}

export function filterProducts() {
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase()
  let list = [...PRODUCTS]
  if (activeCat !== 'All') list = list.filter(p => p.category === activeCat)
  if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
  renderProducts(list)
}

export function renderTestimonials() {
  const grid = document.getElementById('testiGrid')
  if (!grid) return
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testi-card">
      <div class="testi-head">
        <div class="testi-avatar"><img src="${t.avatar}" alt="${t.name}" loading="lazy"/></div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-role">${t.role}</div>
        </div>
        <div class="testi-rating">${stars(t.rating)}</div>
      </div>
      <div class="testi-text"><span class="quote-mark">"</span>${t.text}</div>
    </div>
  `).join('')
}
