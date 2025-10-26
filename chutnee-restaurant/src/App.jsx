import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' })

    document.querySelectorAll('.animated-element').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div>
      {/* Routes scaffold for future pages; Home comp renders full landing sections */}
      <Routes>
        <Route path="/" element={<div className="container section"><h1 className="animated-element">ChutNee</h1><p className="animated-element">Scaffold ready. Components coming next.</p></div>} />
      </Routes>
    </div>
  )
}

export default App
