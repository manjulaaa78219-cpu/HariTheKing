import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'

type Product = {
  id: string
  name: string
  category: 'OTT' | 'Music' | 'AI & Dev' | 'Productivity'
  duration: string
  price: string
  originalPrice: string
  badge: string
  accent: string
  features: string[]
}

const STORE = {
  name: 'HariTheKing',
  upiId: 'hari160@fam',
  telegramHandle: '@Shanofficial_671',
  telegramUrl: 'https://t.me/Shanofficial_671',
  proofsUrl: 'https://t.me/+7UupWiipnFA4MDA1',
}

const PRODUCTS: Product[] = [
  { id: 'yt', name: 'YouTube Premium', category: 'OTT', duration: '1 Month', price: '₹49', originalPrice: '₹149', badge: 'BESTSELLER', accent: '#ef4444', features: ['Ad-free Videos & YT Music', 'Background Play + Downloads', 'Activated on Your Own Mail'] },
  { id: 'prime', name: 'Amazon Prime Video', category: 'OTT', duration: '1 Month', price: '₹69', originalPrice: '₹299', badge: '4K UHD', accent: '#0ea5e9', features: ['4K Ultra HD + Dolby Audio', 'TV, Laptop & Mobile Support', 'Instant Private Profile'] },
  { id: 'netflix', name: 'Netflix 4K UHD', category: 'OTT', duration: '1 Month', price: '₹149', originalPrice: '₹649', badge: 'HOT DEAL', accent: '#e11d48', features: ['4K HDR + Spatial Audio', 'Dedicated PIN-Locked Profile', 'Full 30-Day Replacement'] },
  { id: 'hotstar', name: 'JioHotstar Super 4K', category: 'OTT', duration: '1 Month', price: '₹79', originalPrice: '₹299', badge: 'LIVE SPORTS', accent: '#2563eb', features: ['Live Cricket & Movies in 4K', 'Ad-Free Entertainment', 'Fast OTP / Direct Login'] },
  { id: 'sonyliv', name: 'SonyLIV Premium', category: 'OTT', duration: '1 Month', price: '₹59', originalPrice: '₹299', badge: 'VALUE', accent: '#f59e0b', features: ['Live Sports & Originals', 'Full HD Streaming', 'Quick Telegram Activation'] },
  { id: 'spotify', name: 'Spotify Premium', category: 'Music', duration: '1 Month', price: '₹49', originalPrice: '₹119', badge: 'POPULAR', accent: '#22c55e', features: ['Ad-Free Lossless Music', 'Offline Song Downloads', 'Your Own Account Upgrade'] },
  { id: 'applemusic', name: 'Apple Music', category: 'Music', duration: '1 Month', price: '₹49', originalPrice: '₹99', badge: 'LOSSLESS', accent: '#ec4899', features: ['Spatial Audio & Dolby Atmos', 'Android & iOS Support', 'Instant Activation'] },
  { id: 'chatgpt', name: 'ChatGPT Plus', category: 'AI & Dev', duration: '1 Month', price: '₹249', originalPrice: '₹1,950', badge: 'AI PRO', accent: '#10b981', features: ['GPT-5 & Reasoning Models', 'Image Gen & File Analysis', 'Fast Priority Access'] },
  { id: 'perplexity', name: 'Perplexity Pro', category: 'AI & Dev', duration: '1 Year', price: '₹299', originalPrice: '₹16,500', badge: '1 YR DEAL', accent: '#06b6d4', features: ['Pro Search + Deep Research', 'Claude & GPT Model Switch', '12-Month Full Warranty'] },
  { id: 'cursor', name: 'Cursor / GitHub Pro', category: 'AI & Dev', duration: '1 Month', price: '₹199', originalPrice: '₹1,650', badge: 'DEV PACK', accent: '#8b5cf6', features: ['AI Code Autocomplete & Agent', 'All Top Coding Models', 'Instant Setup Support'] },
  { id: 'canva', name: 'Canva Pro', category: 'Productivity', duration: '1 Year', price: '₹99', originalPrice: '₹3,999', badge: 'CREATOR', accent: '#a855f7', features: ['100M+ Premium Templates', 'Background Remover & Magic AI', 'Direct Invite to Your Mail'] },
  { id: 'm365', name: 'Microsoft 365 + 1TB', category: 'Productivity', duration: '1 Year', price: '₹199', originalPrice: '₹4,899', badge: '1TB CLOUD', accent: '#3b82f6', features: ['Word, Excel, PowerPoint', '1TB OneDrive Cloud Storage', 'Works on 5 Devices'] },
]

const FAQS = [
  { q: 'How fast will I get my subscription after paying?', a: 'Orders are activated within 5 to 15 minutes after you share your 12-digit UPI UTR / payment screenshot on Telegram (@Shanofficial_671).' },
  { q: 'Are these genuine subscriptions with warranty?', a: 'Yes! Every plan comes with full validity support and instant replacement warranty throughout your subscription period.' },
  { q: 'Can I activate YouTube Premium or Spotify on my own email?', a: 'Yes, YouTube Premium, Spotify, Canva Pro, and several other plans are activated directly on your own email ID.' },
  { q: 'Where can I check real customer proofs before ordering?', a: 'Click "Join Proofs Channel" above or visit our official Telegram proofs channel to see daily live activation screenshots and buyer feedback.' },
  { q: 'What payment methods are accepted?', a: 'You can pay via GPay, PhonePe, Paytm, FamApp, or any UPI app using our UPI ID hari160@fam.' },
]

function App() {
  const [category, setCategory] = useState<string>('All')
  const [selected, setSelected] = useState<Product | null>(null)
  const [copied, setCopied] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const categories = ['All', 'OTT', 'Music', 'AI & Dev', 'Productivity']
  const filtered = category === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)

  const copyUpi = () => {
    navigator.clipboard.writeText(STORE.upiId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #1e1b4b 0%, #090d16 45%, #05070d 100%)', color: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif', margin: 0 }}>
      {/* Navbar */}
      <header style={{ position: 'sticky', top: 0, zIndex: 40, backdropFilter: 'blur(14px)', background: 'rgba(9, 13, 22, 0.82)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto', padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6, #3b82f6)', padding: '6px 11px', borderRadius: '10px', fontWeight: 900, fontSize: '15px' }}>👑</span>
            <span style={{ fontSize: '21px', fontWeight: 900, background: 'linear-gradient(90deg, #fff, #c4b5fd, #67e8f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {STORE.name}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a href={STORE.proofsUrl} target="_blank" rel="noreferrer" style={{ padding: '8px 14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.18)', color: '#e2e8f0', textDecoration: 'none', fontSize: '13px', fontWeight: 600 }}>
              ✓ Live Proofs
            </a>
            <a href={STORE.telegramUrl} target="_blank" rel="noreferrer" style={{ padding: '8px 16px', borderRadius: '10px', background: 'linear-gradient(135deg, #8b5cf6, #ec4899)', color: '#fff', textDecoration: 'none', fontSize: '13px', fontWeight: 700 }}>
              Contact DM
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section style={{ maxWidth: '1140px', margin: '0 auto', padding: '56px 20px 36px', textAlign: 'center' }}>
        <span style={{ display: 'inline-block', background: 'rgba(139, 92, 246, 0.16)', border: '1px solid rgba(167, 139, 250, 0.35)', color: '#c4b5fd', padding: '6px 16px', borderRadius: '999px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em' }}>
          ⚡ INSTANT DELIVERY ON TELEGRAM
        </span>
        <h1 style={{ fontSize: 'clamp(34px, 6vw, 56px)', fontWeight: 900, lineHeight: 1.12, margin: '20px 0 14px' }}>
          Premium subscriptions,{' '}
          <span style={{ background: 'linear-gradient(90deg, #f472b6, #a855f7, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            king-size savings.
          </span>
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '17px', maxWidth: '640px', margin: '0 auto 28px', lineHeight: 1.6 }}>
          Official OTT, Music, AI & Productivity plans at unbeatable Indian prices with full validity replacement warranty.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '34px' }}>
          <a href="#plans" style={{ padding: '13px 26px', borderRadius: '12px', background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: '#fff', textDecoration: 'none', fontWeight: 800, fontSize: '15px' }}>
            Browse 12 Plans
          </a>
          <a href={STORE.proofsUrl} target="_blank" rel="noreferrer" style={{ padding: '13px 24px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', color: '#f8fafc', textDecoration: 'none', fontWeight: 700, fontSize: '15px' }}>
            View Customer Proofs ↗
          </a>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', maxWidth: '760px', margin: '0 auto' }}>
          {['1,500+ Happy Buyers', '5-Min Fast Delivery', 'Full Replacement Warranty'].map((stat) => (
            <div key={stat} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '12px', fontSize: '13px', fontWeight: 700, color: '#cbd5e1' }}>
              ✦ {stat}
            </div>
          ))}
        </div>
      </section>

      {/* Filter & Products */}
      <section id="plans" style={{ maxWidth: '1140px', margin: '0 auto', padding: '24px 20px 56px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: '9px 18px',
                borderRadius: '999px',
                border: category === cat ? 'none' : '1px solid rgba(255,255,255,0.14)',
                background: category === cat ? 'linear-gradient(135deg, #8b5cf6, #ec4899)' : 'rgba(255,255,255,0.04)',
                color: '#fff',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))', gap: '18px' }}>
          {filtered.map((p) => (
            <div key={p.id} style={{ background: 'linear-gradient(180deg, rgba(30,41,59,0.72), rgba(15,23,42,0.92))', border: `1px solid ${p.accent}55`, borderRadius: '18px', padding: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 800, padding: '4px 10px', borderRadius: '999px', background: `${p.accent}25`, color: p.accent }}>{p.badge}</span>
                  <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>{p.duration}</span>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 800, margin: '6px 0' }}>{p.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '14px' }}>
                  <span style={{ fontSize: '30px', fontWeight: 900, color: '#fff' }}>{p.price}</span>
                  <span style={{ fontSize: '14px', color: '#64748b', textDecoration: 'line-through' }}>{p.originalPrice}</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', fontSize: '13px', color: '#cbd5e1', lineHeight: 1.9 }}>
                  {p.features.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => { setSelected(p); setCopied(false) }}
                style={{ width: '100%', padding: '12px', borderRadius: '12px', border: 'none', background: `linear-gradient(135deg, ${p.accent}, #8b5cf6)`, color: '#fff', fontWeight: 800, fontSize: '14px', cursor: 'pointer' }}
              >
                Buy Now — {p.price}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section style={{ maxWidth: '1140px', margin: '0 auto', padding: '20px 20px 56px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 900, marginBottom: '24px' }}>How It Works (3 Simple Steps)</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          {[
            { step: 'STEP 01', title: 'Pick Plan & Copy UPI', desc: `Choose your plan and copy our official UPI ID: ${STORE.upiId}` },
            { step: 'STEP 02', title: 'Pay & Note 12-Digit UTR', desc: 'Complete payment via GPay, PhonePe, Paytm or FamApp and copy the UTR number.' },
            { step: 'STEP 03', title: 'Send Receipt on Telegram', desc: `DM screenshot + UTR to ${STORE.telegramHandle} for 5-minute activation.` },
          ].map((item) => (
            <div key={item.step} style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.14), rgba(56,189,248,0.08))', border: '1px solid rgba(167,139,250,0.28)', borderRadius: '16px', padding: '22px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#38bdf8' }}>{item.step}</span>
              <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '8px 0' }}>{item.title}</h3>
              <p style={{ fontSize: '14px', color: '#cbd5e1', margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Proofs & Reviews */}
      <section style={{ maxWidth: '1140px', margin: '0 auto', padding: '10px 20px 56px' }}>
        <div style={{ background: 'linear-gradient(135deg, #4f46e5, #9333ea, #db2777)', borderRadius: '20px', padding: '32px 24px', textAlign: 'center', marginBottom: '22px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 900, margin: '0 0 10px' }}>Verified Proofs & Live Delivery Channel</h2>
          <p style={{ color: '#f3e8ff', fontSize: '15px', maxWidth: '600px', margin: '0 auto 20px' }}>
            Check 1,500+ real activation screenshots, UTR confirmations, and customer reviews on Telegram before you buy.
          </p>
          <a href={STORE.proofsUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-block', background: '#fff', color: '#1e1b4b', padding: '12px 24px', borderRadius: '12px', fontWeight: 800, textDecoration: 'none', fontSize: '14px' }}>
            Join Proofs Channel ↗
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          {[
            { name: 'Karthik R. • Chennai', plan: 'YouTube + Spotify', text: 'Activated on my personal Gmail within 4 minutes! Legit seller, renewing every month.' },
            { name: 'Sneha M. • Bengaluru', plan: 'ChatGPT Plus + Canva', text: 'Super smooth UPI checkout and instant response on Telegram. Saved thousands.' },
            { name: 'Arjun V. • Hyderabad', plan: 'Prime Video 4K', text: '4K UHD working cleanly on my Smart TV. Best pricing and zero issues.' },
          ].map((rev) => (
            <div key={rev.name} style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px' }}>
              <div style={{ color: '#facc15', fontSize: '14px', marginBottom: '8px' }}>★★★★★</div>
              <p style={{ fontSize: '14px', color: '#e2e8f0', lineHeight: 1.6, margin: '0 0 12px' }}>"{rev.text}"</p>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#fff' }}>{rev.name}</div>
              <div style={{ fontSize: '12px', color: '#38bdf8' }}>Verified Buyer • {rev.plan}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ maxWidth: '820px', margin: '0 auto', padding: '10px 20px 64px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 900, marginBottom: '22px' }}>Frequently Asked Questions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {FAQS.map((item, idx) => (
            <div key={item.q} style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', overflow: 'hidden' }}>
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                style={{ width: '100%', padding: '16px 20px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontWeight: 700, fontSize: '15px', display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}
              >
                <span>{item.q}</span>
                <span>{openFaq === idx ? '−' : '+'}</span>
              </button>
              {openFaq === idx && (
                <div style={{ padding: '0 20px 16px', fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 }}>{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.1)', background: '#05070d', padding: '32px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: '18px', fontWeight: 900, marginBottom: '8px' }}>👑 {STORE.name} Digital Store</div>
        <div style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '12px' }}>
          Official UPI: <strong style={{ color: '#38bdf8' }}>{STORE.upiId}</strong> • Telegram Support: <strong style={{ color: '#f472b6' }}>{STORE.telegramHandle}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '13px' }}>
          <a href={STORE.telegramUrl} target="_blank" rel="noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Order DM</a>
          <a href={STORE.proofsUrl} target="_blank" rel="noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Proofs Channel</a>
          <a href="#plans" style={{ color: '#cbd5e1', textDecoration: 'none' }}>All Plans</a>
        </div>
      </footer>

      {/* Floating Telegram Button */}
      <a
        href={STORE.telegramUrl}
        target="_blank"
        rel="noreferrer"
        style={{ position: 'fixed', right: '20px', bottom: '20px', zIndex: 50, background: 'linear-gradient(135deg, #0ea5e9, #2563eb)', color: '#fff', padding: '13px 18px', borderRadius: '999px', fontWeight: 800, fontSize: '14px', textDecoration: 'none', boxShadow: '0 10px 25px rgba(37,99,235,0.45)' }}
      >
        ✈ Chat on Telegram
      </a>

      {/* UPI Checkout Modal */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.78)', zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: '#0f172a', border: '1px solid rgba(167,139,250,0.4)', borderRadius: '20px', maxWidth: '420px', width: '100%', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '12px', fontWeight: 800, color: '#38bdf8' }}>INSTANT UPI CHECKOUT</span>
              <button onClick={() => setSelected(null)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '20px', cursor: 'pointer' }}>✕</button>
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: 900, margin: '0 0 4px' }}>{selected.name}</h3>
            <div style={{ fontSize: '28px', fontWeight: 900, color: '#f472b6', marginBottom: '16px' }}>{selected.price} <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 500 }}>({selected.duration})</span></div>

            <div style={{ background: '#1e293b', borderRadius: '12px', padding: '14px', marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>1. Copy Official UPI ID & Pay {selected.price}:</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <code style={{ fontSize: '16px', fontWeight: 800, color: '#38bdf8' }}>{STORE.upiId}</code>
                <button onClick={copyUpi} style={{ background: copied ? '#22c55e' : '#8b5cf6', color: '#fff', border: 'none', borderRadius: '8px', padding: '7px 12px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>
                  {copied ? '✓ Copied!' : 'Copy UPI'}
                </button>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: 1.5, marginBottom: '16px' }}>
              2. After paying <strong>{selected.price}</strong>, click below to send your payment screenshot & 12-digit UTR on Telegram for instant activation.
            </p>

            <a
              href={`${STORE.telegramUrl}?text=${encodeURIComponent(`Hi HariTheKing! I paid ${selected.price} for ${selected.name} (${selected.duration}) to ${STORE.upiId}. Here is my payment screenshot & UTR:`)}`}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'block', textAlign: 'center', background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: '#fff', textDecoration: 'none', padding: '13px', borderRadius: '12px', fontWeight: 800, fontSize: '14px' }}
            >
              Send Payment Proof on Telegram ↗
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
