export function showToast(msg) {
  const el = document.getElementById('toast')
  if (!el) return
  el.textContent = msg
  el.classList.add('show')
  setTimeout(() => el.classList.remove('show'), 2800)
}

export function stars(n) {
  return '★'.repeat(n) + '☆'.repeat(5 - n)
}

export function on(id, event, fn) {
  const el = document.getElementById(id)
  if (el) el.addEventListener(event, fn)
}

export function qs(selector) {
  return document.querySelector(selector)
}

export function qsa(selector) {
  return document.querySelectorAll(selector)
}
