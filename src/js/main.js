import '../css/main.css'
import { renderCategories, renderProducts, renderTestimonials, filterProducts } from './render.js'
import { renderCart, toggleCart, closeCart } from './cart.js'
import { saveLead, updateLeadStats, renderLeads } from './leads.js'
import { initChat } from './chat.js'
import { initAdmin } from './admin.js'
import { showToast, on } from './utils.js'

// ── INIT ──────────────────────────────────────────────
renderCategories()
renderProducts()
renderTestimonials()
renderCart()
updateLeadStats()
renderLeads()
initChat()
initAdmin()

// ── CART ──────────────────────────────────────────────
on('cartBtn', 'click', toggleCart)
on('cartClose', 'click', closeCart)
on('cartOverlay', 'click', closeCart)
on('checkoutBtn', 'click', () => showToast('🚀 Checkout coming soon!'))

// ── SEARCH ────────────────────────────────────────────
on('searchInput', 'input', filterProducts)

// ── NEWSLETTER / LEAD CAPTURE ─────────────────────────
document.getElementById('nlForm')?.addEventListener('submit', e => {
  e.preventDefault()
  const name = document.getElementById('leadName').value.trim()
  const email = document.getElementById('leadEmail').value.trim()
  if (!name || !email) return
  saveLead({ type: 'newsletter', name, email })
  document.getElementById('leadName').value = ''
  document.getElementById('leadEmail').value = ''
  showToast('🎉 Subscribed! Welcome to FitForce.')
})

// ── LANGUAGE SWITCHER ─────────────────────────────────
const T = {
  en: { btn1: 'Shop Now', btn2: 'Explore Categories', nl: 'Get fit. Stay informed.' },
  es: { btn1: 'Comprar Ahora', btn2: 'Ver Categorías', nl: 'Ponte en forma. Mantente informado.' },
  fr: { btn1: 'Acheter', btn2: 'Explorer', nl: 'Restez en forme. Restez informé.' },
  de: { btn1: 'Kaufen', btn2: 'Erkunden', nl: 'Fit bleiben. Informiert bleiben.' },
  pt: { btn1: 'Comprar Agora', btn2: 'Ver Categorias', nl: 'Fique em forma. Fique informado.' },
}
document.getElementById('langSelect')?.addEventListener('change', e => {
  const t = T[e.target.value] || T.en
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v }
  set('heroBtn1', t.btn1)
  set('heroBtn2', t.btn2)
  set('nlTitle', t.nl)
})

// ── MOBILE NAV ────────────────────────────────────────
on('hamburger', 'click', () => {
  document.getElementById('mobileNav').classList.toggle('open')
})
document.querySelectorAll('.mobile-nav a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('mobileNav').classList.remove('open'))
})

// ── BACK TO TOP ───────────────────────────────────────
on('backTop', 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
window.addEventListener('scroll', () => {
  document.getElementById('backTop')?.classList.toggle('visible', window.scrollY > 400)
}, { passive: true })

// ── SCROLL FADE for static sections ──────────────────
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1'
      e.target.style.transform = 'translateY(0)'
    }
  })
}, { threshold: 0.08 })

document.querySelectorAll('.why-card, .testi-card, .cat-pill').forEach(el => {
  el.style.opacity = '0'
  el.style.transform = 'translateY(16px)'
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.15s'
  obs.observe(el)
})
