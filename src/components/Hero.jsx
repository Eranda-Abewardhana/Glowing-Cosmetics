import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const slides = [
  {
    bg: 'https://glowing.g5plus.net/main/wp-content/uploads/2021/10/bg-slider-01.jpg',
    label: 'Essential Items',
    heading: 'Beauty Inspired by Real Life',
    text: 'Made using clean, non-toxic ingredients, our products are designed for everyone.',
    btn: 'Shop Now',
    href: '/shop',
  },
  {
    bg: 'https://glowing.g5plus.net/main/wp-content/uploads/2021/10/bg-slider-02.jpg',
    label: 'Essential Items',
    heading: 'Get the Perfectly Hydrated Skin',
    text: 'Made using clean, non-toxic ingredients, our products are designed for everyone.',
    btn: 'Shop Now',
    href: '/shop',
  },
  {
    bg: 'https://glowing.g5plus.net/main/wp-content/uploads/2021/10/bg-slider-03.jpg',
    label: 'Essential Items',
    heading: 'Be Your Kind of Beauty',
    text: 'Made using clean, non-toxic ingredients, our products are designed for everyone.',
    btn: 'Shop Now',
    href: '/shop',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const goTo = useCallback((index) => {
    setCurrent((index + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 6000)
    return () => clearInterval(timer)
  }, [current, goTo])

  const slide = slides[current]

  return (
    <section className="hero" id="home" aria-label="Hero slider">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? 'hero-slide--active' : ''}`}
          style={{ backgroundImage: `url(${s.bg})` }}
          aria-hidden={i !== current}
        />
      ))}

      <div className="hero-overlay" />

      <div className="hero-content" key={current}>
        <div className="hero-content-inner">
          <span className="hero-label">{slide.label}</span>
          <h1 className="hero-heading">{slide.heading}</h1>
          <p className="hero-text">{slide.text}</p>
          <Link to={slide.href} className="btn btn-dark">{slide.btn}</Link>
        </div>
      </div>

      <button className="hero-nav hero-nav--prev" onClick={() => goTo(current - 1)} aria-label="Previous slide">
        <svg width="8" height="14" viewBox="0 0 8 14"><path stroke="currentColor" strokeWidth="1.5" fill="none" d="M7,1 L1,7 L7,13"/></svg>
      </button>
      <button className="hero-nav hero-nav--next" onClick={() => goTo(current + 1)} aria-label="Next slide">
        <svg width="8" height="14" viewBox="0 0 8 14"><path stroke="currentColor" strokeWidth="1.5" fill="none" d="M1,1 L7,7 L1,13"/></svg>
      </button>

      <div className="hero-dots" role="tablist">
        {slides.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            className={`hero-dot ${i === current ? 'hero-dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
