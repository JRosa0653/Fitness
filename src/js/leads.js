import { showToast } from './utils.js'

let leads = JSON.parse(localStorage.getItem('ff_leads') || '[]')

function save() {
  localStorage.setItem('ff_leads', JSON.stringify(leads))
}

export function saveLead(lead) {
  const now = new Date()
  leads.unshift({
    ...lead,
    id: Date.now(),
    timestamp: now.toISOString(),
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  })
  save()
  updateLeadStats()
  renderLeads()
}

export function updateLeadStats() {
  const total = leads.length
  const today = leads.filter(l => l.date === new Date().toLocaleDateString()).length
  const newsletters = leads.filter(l => l.type === 'newsletter').length
  const convRate = total > 0 ? Math.round((newsletters / total) * 100) : 0

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val }
  set('totalLeads', total)
  set('todayLeads', today)
  set('convRate', convRate + '%')
}

export function renderLeads() {
  const container = document.getElementById('leadsTable')
  if (!container) return

  const q = (document.getElementById('leadSearch')?.value || '').toLowerCase()
  const type = document.getElementById('leadFilter')?.value || ''

  const filtered = leads.filter(l => {
    const matchQ = !q || (l.name || '').toLowerCase().includes(q) || (l.email || '').toLowerCase().includes(q)
    const matchT = !type || l.type === type
    return matchQ && matchT
  })

  if (!filtered.length) {
    container.innerHTML = '<p style="font-size:11px;color:var(--gray);text-align:center;padding:1rem">No leads yet — submit the form or chat!</p>'
    return
  }

  container.innerHTML = filtered.map(l => `
    <div class="lead-row">
      <div class="lead-row-top">
        <span class="lead-name">${l.name || l.value || ''}</span>
        <span class="lead-badge lt-${l.type}">${l.type}</span>
      </div>
      ${l.email ? `<div class="lead-email">${l.email}</div>` : ''}
      <div class="lead-time">${l.date || ''} ${l.time || ''}</div>
    </div>
  `).join('')
}

export function exportLeads() {
  const rows = [['Name', 'Email', 'Type', 'Date', 'Time']]
  leads.forEach(l => rows.push([l.name || '', l.email || '', l.type || '', l.date || '', l.time || '']))
  const csv = rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = 'fitforce-leads.csv'; a.click()
  URL.revokeObjectURL(url)
}
