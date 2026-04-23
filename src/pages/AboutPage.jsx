import React from 'react'

export default function AboutPage() {
  return (
    <div className="container" style={{ padding: '80px 20px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ marginBottom: 30 }}>About Glowing</h1>
        <p style={{ fontSize: 18, lineHeight: 1.6, color: 'var(--text)', marginBottom: 20 }}>
          At Glowing, we believe that beauty is inspired by real life. Our mission is to provide clean, non-toxic, and effective skincare and cosmetics that celebrate your natural self.
        </p>
        <p style={{ color: 'var(--text-light)' }}>
          Founded in 2021, we have grown from a small boutique to a global community of beauty enthusiasts who care about what they put on their skin.
        </p>
      </div>
    </div>
  )
}
