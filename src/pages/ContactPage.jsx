import React from 'react'

export default function ContactPage() {
  return (
    <div className="container" style={{ padding: '80px 20px' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: 40 }}>Contact Us</h1>
        <form style={{ display: 'grid', gap: 20 }}>
          <input type="text" placeholder="Your Name" style={{ padding: 12, border: '1px solid var(--border)' }} />
          <input type="email" placeholder="Your Email" style={{ padding: 12, border: '1px solid var(--border)' }} />
          <textarea placeholder="Message" rows="5" style={{ padding: 12, border: '1px solid var(--border)' }}></textarea>
          <button type="button" className="btn btn-accent" style={{ padding: 15 }}>Send Message</button>
        </form>
      </div>
    </div>
  )
}
