import React from 'react'

export default function FaqPage() {
  const faqs = [
    { q: 'What is your shipping policy?', a: 'We offer free shipping on orders over $130.' },
    { q: 'How do I return a product?', a: 'You can return any product within 30 days for an exchange or refund.' },
    { q: 'Are your products vegan?', a: 'Yes, all our products are 100% vegan and cruelty-free.' },
  ]
  return (
    <div className="container" style={{ padding: '80px 20px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: 50 }}>Frequently Asked Questions</h1>
        <div style={{ display: 'grid', gap: 30 }}>
          {faqs.map(faq => (
            <div key={faq.q} style={{ borderBottom: '1px solid var(--border)', paddingBottom: 20 }}>
              <h3 style={{ marginBottom: 10 }}>{faq.q}</h3>
              <p style={{ color: 'var(--text)' }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
