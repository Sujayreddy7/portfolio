import React from 'react'

const Footer = () => (
  <footer style={{ borderTop: '1px solid #1a1a1a', padding: '1.75rem 1.5rem' }} aria-label="Footer">
    <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
      <span style={{ fontSize: '0.8rem', color: '#3a3a3a' }}>
        © {new Date().getFullYear()} Sujay Reddy
      </span>
      <span style={{ fontSize: '0.8rem', color: '#3a3a3a' }}>
        Java · Python · Flutter
      </span>
    </div>
  </footer>
)

export default Footer
