import { showToast } from './utils.js'

let cart = JSON.parse(localStorage.getItem('ff_cart') || '[]')

function save() {
  localStorage.setItem('ff_cart', JSON.stringify(cart))
}

export function getCart() { return cart }

export function addToCart(product) {
  const existing = cart.find(i => i.id === product.id)
  if (existing) existing.qty++
  else cart.push({ ...product, qty: 1 })
  save()
  renderCart()
  openCart()
  showToast(`🛒 ${product.name} added to cart!`)
}

export function changeQty(id, delta) {
  const item = cart.find(i => i.id === id)
  if (!item) return
  item.qty += delta
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id)
  save()
  renderCart()
}

export function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id)
  save()
  renderCart()
}

export function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0)
  document.getElementById('cartCount').textContent = count

  const itemsEl = document.getElementById('cartItems')
  const footerEl = document.getElementById('cartFooter')

  if (!cart.length) {
    itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>'
    footerEl.style.display = 'none'
    return
  }

  footerEl.style.display = 'block'
  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" loading="lazy"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
        </div>
      </div>
      <button class="cart-item-del" data-id="${item.id}">✕</button>
    </div>
  `).join('')

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  document.getElementById('cartTotal').textContent = '$' + total.toLocaleString()

  itemsEl.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => changeQty(Number(btn.dataset.id), Number(btn.dataset.delta)))
  })
  itemsEl.querySelectorAll('.cart-item-del').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)))
  })
}

export function openCart() {
  document.getElementById('cartSidebar').classList.add('open')
  document.getElementById('cartOverlay').classList.add('open')
}

export function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open')
  document.getElementById('cartOverlay').classList.remove('open')
}

export function toggleCart() {
  const open = document.getElementById('cartSidebar').classList.contains('open')
  open ? closeCart() : openCart()
}
