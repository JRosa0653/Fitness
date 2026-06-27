import { saveLead } from './leads.js'

const REPLIES = {
  home: 'For a home gym under $500 I recommend: Resistance Bands ($59) + Kettlebell Set ($129) + Yoga Mat ($49) + Pull-Up Bar ($189) = $426 total! 💪 All ship free.',
  cardio: 'For cardio I recommend our Treadmill T900 ($1,299) for serious training, or Resistance Bands ($59) for low-impact. What\'s your preference?',
  dumbbell: 'Dumbbells are great for isolation. Our PowerBlock Adjustable set ($349) replaces 28 pairs! Kettlebells are better for functional strength. Many athletes use both. 🏋️',
  beginner: 'Perfect for beginners: Resistance Band Kit ($59) + Kettlebell Set ($129). Covers 95% of beginner exercises and ships free! 🎯',
  weight: 'For weight loss, cardio + resistance training is the winning combo. Try our Treadmill T900 + Resistance Bands. 🔥',
  barbell: 'Our Pro Olympic Barbell ($249) is commercial-grade with a 2,200 lb capacity — perfect for squats, deadlifts, and bench press. Want me to add it to cart?',
  default: [
    "Great question! FitForce has top-rated gear for every fitness level. What's your main goal?",
    "I'd love to help! Tell me your fitness goals and budget and I'll find the perfect gear.",
    "Excellent! Let me help you find the right equipment. What type of training do you do?",
  ],
}

function getReply(msg) {
  const m = msg.toLowerCase()
  if (m.includes('home') || m.includes('500') || m.includes('budget')) return REPLIES.home
  if (m.includes('cardio') || m.includes('treadmill') || m.includes('running')) return REPLIES.cardio
  if (m.includes('dumbbell') || m.includes('kettlebell') || m.includes('vs')) return REPLIES.dumbbell
  if (m.includes('beginner') || m.includes('start')) return REPLIES.beginner
  if (m.includes('weight loss') || m.includes('fat') || m.includes('lose')) return REPLIES.weight
  if (m.includes('barbell') || m.includes('squat')) return REPLIES.barbell
  const r = REPLIES.default
  return r[Math.floor(Math.random() * r.length)]
}

function appendMsg(text, type) {
  const msgs = document.getElementById('chatMsgs')
  const div = document.createElement('div')
  div.className = `msg msg-${type}`
  div.innerHTML = `<div class="bubble">${text}</div>`
  msgs.appendChild(div)
  msgs.scrollTop = msgs.scrollHeight
}

function sendMsg(text) {
  const val = text || document.getElementById('chatInput')?.value.trim()
  if (!val) return
  saveLead({ type: 'chat', name: val.substring(0, 40), email: '' })
  appendMsg(val, 'user')
  if (document.getElementById('chatInput')) document.getElementById('chatInput').value = ''
  document.getElementById('chatChips').style.display = 'none'
  setTimeout(() => appendMsg(getReply(val), 'bot'), 600)
}

export function initChat() {
  let open = false

  const toggle = () => {
    open = !open
    document.getElementById('chatWindow').classList.toggle('open', open)
  }

  document.getElementById('chatToggle')?.addEventListener('click', toggle)
  document.getElementById('chatClose')?.addEventListener('click', toggle)

  document.getElementById('chatSend')?.addEventListener('click', () => sendMsg())
  document.getElementById('chatInput')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMsg()
  })

  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      if (!open) { open = true; document.getElementById('chatWindow').classList.add('open') }
      sendMsg(chip.dataset.q)
    })
  })
}
