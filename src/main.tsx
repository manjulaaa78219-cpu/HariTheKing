import React from 'react'
import ReactDOM from 'react-dom/client'

const plans = [
  { name: 'Basic Pack', price: '₹99', tag: 'Starter', items: ['YouTube Premium (1 Month)', 'Spotify Premium (1 Month)', 'Instant Telegram Activation'] },
  { name: 'Pro Pack', price: '₹199', tag: 'Most Popular', items: ['YouTube + Spotify Premium', 'Amazon Prime Video (1 Month)', 'Priority Support & Replacement'] },
  { name: 'Ultra Pack', price: '₹399', tag: 'All-in-One', items: ['All OTT + Music Bundle', '3 Months Validity', '24/7 Direct VIP Support'] },
]

function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#090d16', color: '#f8fafc', fontFamily: 'system-ui, sans-serif', padding: '40px 20px' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center' }}>
        <span style={{ background: '#1e293b', color: '#38bdf8', padding: '6px 14px', borderRadius: '999px', fontSize: '13px', fontWeight: 600 }}>
          INSTANT DIGITAL DELIVERY
        </span>
        <h1 style={{ fontSize: '40px', fontWeight: 800, margin: '18px 0 10px' }}>HariTheKing Store</h1>
        <p style={{ color: '#94a3b8', fontSize: '17px', marginBottom: '36px' }}>
          Official OTT & Music Subscriptions — Fast Activation via Telegram
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', textAlign: 'left' }}>
          {plans.map((p) => (
            <div key={p.name} style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '12px', color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase' }}>{p.tag}</span>
                <h2 style={{ fontSize: '22px', fontWeight: 700, margin: '8px 0' }}>{p.name}</h2>
                <div style={{ fontSize: '34px', fontWeight: 800, marginBottom: '16px' }}>{p.price}</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', color: '#cbd5e1', fontSize: '14px', lineHeight: 1.9 }}>
                  {p.items.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>
              <a
                href={`https://t.me/Shanofficial_671?text=${encodeURIComponent(`Hi, I want to order ${p.name} (${p.price}) from HariTheKing Store.`)}`}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'block', textAlign: 'center', background: '#2563eb', color: '#fff', textDecoration: 'none', padding: '12px', borderRadius: '10px', fontWeight: 700 }}
              >
                Order on Telegram
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
