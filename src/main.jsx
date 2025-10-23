import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// 🧠 Scroll Reveal Hook
function ScrollRevealSetup() {
  useEffect(() => {
    const elements = document.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.15 })

    elements.forEach(el => observer.observe(el))

    // Cleanup observer on unmount
    return () => observer.disconnect()
  }, [])

  return null
}

// 🚀 Root render with ScrollReveal enabled globally
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ScrollRevealSetup />
    <App />
  </StrictMode>,
)
