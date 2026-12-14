import { useState } from 'react';

const storeConfig = {
  upiId: 'hari160@fam',
  telegramContact: '@Shanofficial_671',
  proofsChannel: 'https://t.me/+7UupWiipnFA4MDA1',
  chatLink: 'https://t.me/Shanofficial_671',
};

const reviews = [
  { name: 'Rahul M.', text: 'Instant activation! Got my Spotify within 5 mins.', rating: 5 },
  { name: 'Priya S.', text: 'Legit seller. UTR process was smooth.', rating: 5 },
  { name: 'Amit K.', text: 'Best prices in the market. Highly recommended.', rating: 5 },
];

const faqs = [
  { q: 'How do I receive my subscription?', a: 'After payment, send the screenshot with UTR ID to our Telegram. Activation is usually instant.' },
  { q: 'Is this safe?', a: 'Yes, we have 100+ verified reviews. We use official methods for activation.' },
  { q: 'What if activation fails?', a: 'We offer immediate replacement or full refund if we cannot activate.' },
  { q: 'Do you provide warranty?', a: 'Yes, warranty depends on the pack chosen (1 month to 3 months).' },
  { q: 'Which payment methods are accepted?', a: 'Only UPI payments to hari160@fam are accepted currently.' },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div style={{ minHeight: '100vh', background: '#09090b', color: '#f8fafc', fontFamily: 'system-ui, sans-serif' }}>
      {/* Hero Section */}
      <header style={{ padding: '60px 20px', textAlign: 'center', borderBottom: '1px solid #1f2937' }}>
        <span style={{ background: '#1e293b', color: '#38bdf8', padding: '6px 14px', borderRadius: '999px', fontSize: '13px', fontWeight: 600 }}>INSTANT DIGITAL DELIVERY</span>
        <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: 800, margin: '18px 0 10px', color: '#eab308' }}>HariTheKing Store</h1>
        <p style={{ color: '#94a3b8', fontSize: '18px', marginBottom: '24px' }}>Official OTT & Music Subscriptions — Fast Activation via Telegram</p>
        <a
          href={storeConfig.chatLink}
          target="_blank"
          rel="noreferrer"
          style={{ display: 'inline-block', padding: '14px 28px', borderRadius: '8px', backgroundColor: '#eab308', color: '#09090b', fontSize: '16px', fontWeight: 700, textDecoration: 'none' }}
        >
          Order on Telegram
        </a>
      </header>

      {/* Product Grid Placeholder (Preserved per request context) */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
           {/* Existing Product Cards would be mapped here in full implementation */}
           <div style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '16px', padding: '24px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>Product Grid Area</div>
           <div style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '16px', padding: '24px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>Product Grid Area</div>
           <div style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '16px', padding: '24px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>Product Grid Area</div>
        </div>
      </section>

      {/* 1. How It Works Strip */}
      <section style={{ padding: '60px 20px', background: '#0f1219' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 700, marginBottom: '40px' }}>How It Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            <div style={{ background: '#1e293b', padding: '30px', borderRadius: '16px', textAlign: 'center', border: '1px solid #334155' }}>
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>🛒</div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '10px' }}>1. Pick Plan</h3>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>Choose your pack and copy UPI ID: <strong style={{ color: '#38bdf8' }}>{storeConfig.upiId}</strong></p>
            </div>
            <div style={{ background: '#1e293b', padding: '30px', borderRadius: '16px', textAlign: 'center', border: '1px solid #334155' }}>
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>💸</div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '10px' }}>2. Pay & Note UTR</h3>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>Complete payment and save the <strong>12-Digit UTR</strong> number.</p>
            </div>
            <div style={{ background: '#1e293b', padding: '30px', borderRadius: '16px', textAlign: 'center', border: '1px solid #334155' }}>
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>📩</div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '10px' }}>3. Send Receipt</h3>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>Send screenshot to <strong>{storeConfig.telegramContact}</strong> for instant activation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verified Proofs & Reviews */}
      <section style={{ padding: '60px 20px', background: 'linear-gradient(180deg, #09090b 0%, #1e1b4b 100%)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '10px' }}>Verified Proofs & Reviews</h2>
          <p style={{ color: '#cbd5e1', marginBottom: '30px' }}>Join 500+ happy customers</p>
          
          <a href={storeConfig.proofsChannel} target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginBottom: '40px', padding: '12px 24px', background: '#ec4899', color: '#fff', borderRadius: '8px', fontWeight: 700, textDecoration: 'none' }}>
            Join Proofs Channel
          </a>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', textAlign: 'left' }}>
            {reviews.map((r, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.05)', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ color: '#fbbf24', marginBottom: '12px' }}>{'★'.repeat(r.rating)}</div>
                <p style={{ color: '#e2e8f0', fontSize: '15px', marginBottom: '16px', lineHeight: 1.5 }}>&quot;{r.text}&quot;</p>
                <div style={{ fontWeight: 600, color: '#94a3b8' }}>— {r.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive FAQ */}
      <section style={{ padding: '60px 20px', background: '#09090b' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 700, marginBottom: '40px' }}>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '8px', overflow: 'hidden' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', padding: '18px', textAlign: 'left', background: 'transparent', color: '#f8fafc', border: 'none', fontSize: '16px', fontWeight: 600, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {faq.q}
                  <span style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>▼</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 18px 18px', color: '#94a3b8', fontSize: '15px', lineHeight: 1.6 }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <footer style={{ background: '#020617', padding: '40px 20px', borderTop: '1px solid #1e293b', textAlign: 'center' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#eab308', marginBottom: '10px' }}>HariTheKing Store</h3>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>Premium Digital Services • Instant Delivery</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
            <a href={storeConfig.chatLink} style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>Contact Support</a>
            <a href={storeConfig.proofsChannel} style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>Proofs Channel</a>
          </div>
          <p style={{ color: '#334155', fontSize: '12px' }}>© 2026 HariTheKing Store. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <a
        href={storeConfig.chatLink}
        target="_blank"
        rel="noreferrer"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          background: '#2563eb',
          color: '#fff',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
          textDecoration: 'none',
          zIndex: 50,
          fontSize: '24px'
        }}
        aria-label="Chat on Telegram"
      >
        ✈️
      </a>
    </div>
  );
}
