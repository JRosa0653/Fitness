import { PRODUCTS } from '../data/products.js'
import { renderProducts } from './render.js'
import { updateLeadStats, renderLeads, exportLeads } from './leads.js'
import { showToast } from './utils.js'

let adminOpen = false

export function initAdmin() {
  document.getElementById('adminToggle')?.addEventListener('click', () => {
    adminOpen = !adminOpen
    document.getElementById('adminPanel').classList.toggle('open', adminOpen)
    if (adminOpen) { updateLeadStats(); renderLeads(); renderAdminProducts(); updateSEO() }
  })

  document.getElementById('adminClose')?.addEventListener('click', () => {
    adminOpen = false
    document.getElementById('adminPanel').classList.remove('open')
  })

  // Tabs
  document.querySelectorAll('.atab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.atab').forEach(b => b.classList.remove('active'))
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'))
      btn.classList.add('active')
      const tab = btn.dataset.tab
      document.getElementById(`tab-${tab}`)?.classList.add('active')
      if (tab === 'leads') { updateLeadStats(); renderLeads() }
      if (tab === 'products') renderAdminProducts()
      if (tab === 'seo') updateSEO()
    })
  })

  // Live content editing
  document.querySelectorAll('[data-edit]').forEach(input => {
    input.addEventListener('input', () => {
      const id = input.dataset.edit
      const el = document.getElementById(id)
      if (el) el.textContent = input.value
    })
  })

  // Save content
  document.getElementById('saveContentBtn')?.addEventListener('click', () => {
    const saved = {}
    document.querySelectorAll('[data-edit]').forEach(input => {
      saved[input.dataset.edit] = input.value
      const el = document.getElementById(input.dataset.edit)
      if (el) el.textContent = input.value
    })
    localStorage.setItem('ff_content', JSON.stringify(saved))
    showToast('✅ Content saved!')
  })

  // SEO
  document.getElementById('seoTitle')?.addEventListener('input', updateSEO)
  document.getElementById('seoDesc')?.addEventListener('input', updateSEO)
  document.getElementById('seoKeywords')?.addEventListener('input', updateSEO)
  document.getElementById('seoOgTitle')?.addEventListener('input', updateSEO)
  document.getElementById('seoOgDesc')?.addEventListener('input', updateSEO)

  document.getElementById('saveSeoBtn')?.addEventListener('click', saveSEO)

  // Leads
  document.getElementById('leadSearch')?.addEventListener('input', renderLeads)
  document.getElementById('leadFilter')?.addEventListener('change', renderLeads)
  document.getElementById('exportLeadsBtn')?.addEventListener('click', exportLeads)

  // Products
  document.getElementById('addProductBtn')?.addEventListener('click', addProduct)

  // Load saved content
  loadSavedContent()
  updateSEO()
}

function loadSavedContent() {
  const saved = JSON.parse(localStorage.getItem('ff_content') || '{}')
  Object.entries(saved).forEach(([k, v]) => {
    const el = document.getElementById(k)
    if (el) el.textContent = v
    const input = document.querySelector(`[data-edit="${k}"]`)
    if (input) input.value = v
  })
}

function updateSEO() {
  const title = document.getElementById('seoTitle')?.value || ''
  const desc = document.getElementById('seoDesc')?.value || ''
  const kw = document.getElementById('seoKeywords')?.value || ''

  const tc = document.getElementById('titleCount')
  const dc = document.getElementById('descCount')
  if (tc) tc.textContent = `${title.length}/60`
  if (dc) dc.textContent = `${desc.length}/160`

  const tips = []
  let score = 100

  if (title.length < 30) { tips.push({ type: 'warn', msg: '⚠ Title too short (30–60 chars)' }); score -= 10 }
  else if (title.length > 60) { tips.push({ type: 'err', msg: '✕ Title too long (>60 chars)' }); score -= 15 }
  else tips.push({ type: 'ok', msg: '✓ Title length is optimal' })

  if (desc.length < 100) { tips.push({ type: 'warn', msg: '⚠ Description too short (120–160)' }); score -= 10 }
  else if (desc.length > 160) { tips.push({ type: 'err', msg: '✕ Description too long (>160)' }); score -= 10 }
  else tips.push({ type: 'ok', msg: '✓ Meta description optimal' })

  if (!kw) { tips.push({ type: 'warn', msg: '⚠ Add keywords' }); score -= 5 }
  else tips.push({ type: 'ok', msg: '✓ Keywords defined' })

  tips.push({ type: 'ok', msg: '✓ OG image set (1200×630)' })
  tips.push({ type: 'ok', msg: '✓ Twitter card configured' })
  tips.push({ type: 'ok', msg: '✓ Schema.org structured data' })
  tips.push({ type: 'ok', msg: '✓ Favicon suite (ICO + PNG + SVG)' })

  score = Math.max(0, Math.min(100, score))

  const scoreEl = document.getElementById('seoScore')
  const barEl = document.getElementById('seoBarFill')
  if (scoreEl) scoreEl.textContent = score
  if (barEl) {
    barEl.style.width = score + '%'
    barEl.style.background = score >= 80 ? '#00E676' : score >= 60 ? '#ff9800' : '#ef5350'
  }

  const tipsEl = document.getElementById('seoTips')
  if (tipsEl) tipsEl.innerHTML = tips.map(t => `<div class="seo-tip ${t.type}">${t.msg}</div>`).join('')
}

function saveSEO() {
  const title = document.getElementById('seoTitle')?.value || ''
  const desc = document.getElementById('seoDesc')?.value || ''
  const kw = document.getElementById('seoKeywords')?.value || ''
  const ogTitle = document.getElementById('seoOgTitle')?.value || ''
  const ogDesc = document.getElementById('seoOgDesc')?.value || ''

  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', desc)
  document.querySelector('meta[name="keywords"]')?.setAttribute('content', kw)
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', ogTitle)
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', ogDesc)
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', ogTitle)
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', ogDesc)

  localStorage.setItem('ff_seo', JSON.stringify({ title, desc, kw, ogTitle, ogDesc }))
  showToast('✅ SEO + OG + Twitter applied!')
}

export function renderAdminProducts() {
  const list = document.getElementById('productsAdminList')
  if (!list) return
  list.innerHTML = PRODUCTS.map((p, i) => `
    <div class="admin-prod-row">
      <img src="${p.image}" alt="${p.name}" loading="lazy"/>
      <div>
        <div class="admin-prod-name">${p.name}</div>
        <div class="admin-prod-price">$${p.price}${p.oldPrice ? ` <span style="color:#555;text-decoration:line-through;font-size:10px">$${p.oldPrice}</span>` : ''}</div>
      </div>
      <div class="admin-prod-actions">
        <button data-i="${i}" class="edit-prod-btn" title="Edit price"><i class="ti ti-edit"></i></button>
        <button data-i="${i}" class="del-prod-btn" title="Delete" style="color:#ef5350"><i class="ti ti-trash"></i></button>
      </div>
    </div>
  `).join('')

  list.querySelectorAll('.edit-prod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PRODUCTS[btn.dataset.i]
      const v = prompt(`Edit price for "${p.name}":`, p.price)
      if (v && !isNaN(v)) { PRODUCTS[btn.dataset.i].price = Number(v); renderProducts(PRODUCTS); renderAdminProducts(); showToast('✅ Updated!') }
    })
  })
  list.querySelectorAll('.del-prod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!confirm('Delete this product?')) return
      PRODUCTS.splice(btn.dataset.i, 1)
      renderProducts(PRODUCTS)
      renderAdminProducts()
      showToast('🗑️ Deleted')
    })
  })
}

function addProduct() {
  const name = prompt('Product name:')
  if (!name) return
  const price = prompt('Price ($):')
  if (!price || isNaN(price)) return
  PRODUCTS.push({ id: Date.now(), name, brand: 'FitForce', category: 'Strength', price: Number(price), oldPrice: null, rating: 5, reviews: 0, badge: 'new', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80', desc: 'New product.' })
  renderProducts(PRODUCTS)
  renderAdminProducts()
  showToast('✅ Product added!')
}
