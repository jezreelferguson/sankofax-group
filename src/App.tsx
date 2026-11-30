import { useEffect, useState } from 'react'
import Presentation from './Presentation'
import './App.css'

const ArrowIcon = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg
    aria-hidden="true"
    className="arrow-icon"
    viewBox="0 0 20 20"
    fill="none"
  >
    {diagonal ? (
      <path d="M5 15 15 5M6 5h9v9" />
    ) : (
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    )}
  </svg>
)

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  if (window.location.pathname.replace(/\/+$/, '') === '/present') {
    return <Presentation />
  }

  return (
    <div className="site-shell">
      <div className="announcement-bar">
        <span className="announcement-dot" />
        An African food group with a bigger appetite.
        <a href="#brands">
          Explore the portfolio <ArrowIcon diagonal />
        </a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="SankofaX home" onClick={closeMenu}>
          <span className="brand-symbol" aria-hidden="true">
            <img className="brand-mark" src="/images/logo/sankofax.png" alt="" />
          </span>
          <span className="brand-name">Sankofa<span>X</span></span>
        </a>

        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#approach" onClick={closeMenu}>Our point of view</a>
          <a href="#brands" onClick={closeMenu}>Food brands</a>
          <a href="#team" onClick={closeMenu}>The team</a>
          {/* <a href="/present">Co-founder deck</a> */}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Get in touch <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-copy">
            <div className="eyebrow"><span /> A home for African food</div>
            <h1>A richer future<br />for <em>African food.</em></h1>
            <p className="hero-intro">
              SankofaX Group is shaping a portfolio of food brands with local roots, their own point of view, and room to travel.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#brands">
                Explore our food brands <ArrowIcon />
              </a>
              <a className="text-link" href="#approach">What we believe <ArrowIcon /></a>
            </div>
            <div className="hero-note">
              <span className="note-mark">✳</span>
              <span><strong>Rooted in Ghana</strong><br />Made with the wider table in mind.</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="The SankofaX food story">
            <div className="hero-photo" role="img" aria-label="A colourful spread of fresh food" />
            <div className="photo-wash" />
            <div className="photo-caption">
              <span className="caption-kicker">Good food has a future</span>
              <strong>Rooted here.<br />Ready for anywhere.</strong>
              <span className="caption-line" />
            </div>
            <div className="round-stamp" aria-label="Culture, craft, community">
              <span>Culture · Craft · Community · </span>
              <b>✳</b>
            </div>
            <div className="image-index"><span>01</span> / SANKOFAX GROUP</div>
          </div>
          <div className="hero-bottomline">
            <span>GOOD FOOD. DISTINCT STORIES. ROOM TO GROW.</span>
            <a href="#approach" aria-label="Scroll to our point of view"><span className="scroll-line" /> Scroll to explore</a>
            <span>ACCRA, GHANA <span className="location-spark">✳</span></span>
          </div>
        </section>

        <div className="brand-marquee" aria-label="Food with culture, craft, and community">
          <div className="brand-marquee-track" aria-hidden="true">
            {Array.from({ length: 2 }, (_, index) => (
              <span className="marquee-set" key={index}>
                <span>Food with a point of view</span><i>✳</i><span>Made for real life</span><i>✳</i><span>Rooted here, open everywhere</span><i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="manifesto-section" id="approach">
          <div className="section-label light-label"><span>01 / OUR POINT OF VIEW</span><span className="label-rule" /></div>
          <div className="manifesto-content">
            <div className="manifesto-heading" data-reveal="left">
              <p className="eyebrow eyebrow-light">A group with room to grow</p>
              <h2>Different food.<br /><em>One bigger table.</em></h2>
            </div>
            <div className="manifesto-description" data-reveal="right">
              <p>
                We bring good ideas from the kitchen into the world with care: thoughtful products, memorable identities, and the practical foundations that let each one find its people.
              </p>
              <a className="light-link" href="#brands">See what we’re shaping <ArrowIcon /></a>
              <div className="manifesto-motif" aria-hidden="true">S<span>×</span></div>
            </div>
          </div>
          <div className="three-steps" aria-label="How we develop a food brand">
            <div className="step-item"><span className="step-number">01</span><span>Find a real appetite</span><span className="step-symbol">↗</span></div>
            <div className="step-item"><span className="step-number">02</span><span>Give it a clear identity</span><span className="step-symbol">↗</span></div>
            <div className="step-item"><span className="step-number">03</span><span>Build it to last</span><span className="step-symbol">✳</span></div>
          </div>
        </section>

        <section className="brands-section" id="brands">
          <div className="section-label"><span>02 / THE FOOD BRANDS</span><span className="label-rule" /></div>
          <div className="brands-heading" data-reveal="up">
            <div>
              <p className="eyebrow"><span /> A growing food portfolio</p>
              <h2>Good food.<br />Distinct <em>brands.</em></h2>
            </div>
            <p>Each food product will have its own brand identity. Names and product details will be shared as each brand is ready.</p>
          </div>
          <div className="brand-grid">
            <article className="brand-card" data-reveal="up">
              <div className="brand-card-image brand-logo-stage">
                <img className="portfolio-brand-logo" src="/images/logo/sankofax-reshape-Artboard-1.jpg" alt="SankofaX Group logo shown as temporary portfolio artwork" loading="lazy" decoding="async" />
              </div>
              <div className="brand-card-copy"><p className="brand-card-kicker">BRAND 01 · IDENTITY IN DEVELOPMENT</p><h3>Food brand</h3><p>Name and product details will be introduced as this brand takes shape.</p></div>
              <span className="brand-card-index">01</span>
            </article>
            <article className="brand-card" data-reveal="up">
              <div className="brand-card-image brand-logo-stage">
                <img className="portfolio-brand-logo" src="/images/logo/sankofax-reshape-Artboard-1.jpg" alt="SankofaX Group logo shown as temporary portfolio artwork" loading="lazy" decoding="async" />
              </div>
              <div className="brand-card-copy"><p className="brand-card-kicker">BRAND 02 · IDENTITY IN DEVELOPMENT</p><h3>Food brand</h3><p>Name and product details will be introduced as this brand takes shape.</p></div>
              <span className="brand-card-index">02</span>
            </article>
            <article className="brand-card" data-reveal="up">
              <div className="brand-card-image brand-logo-stage">
                <img className="portfolio-brand-logo" src="/images/logo/sankofax-reshape-Artboard-1.jpg" alt="SankofaX Group logo shown as temporary portfolio artwork" loading="lazy" decoding="async" />
              </div>
              <div className="brand-card-copy"><p className="brand-card-kicker">BRAND 03 · IDENTITY IN DEVELOPMENT</p><h3>Food brand</h3><p>Name and product details will be introduced as this brand takes shape.</p></div>
              <span className="brand-card-index">03</span>
            </article>
          </div>
          <p className="portfolio-note"><span>PORTFOLIO PLACEHOLDERS</span> The SankofaX Group logo is temporary artwork. Individual food-brand names and logos will be added when confirmed.</p>
        </section>

        <section className="people-section team-section" id="team">
          <div className="section-label"><span>03 / THE PEOPLE</span><span className="label-rule" /></div>
          <div className="team-heading" data-reveal="up">
            <div>
              <p className="eyebrow"><span /> Built by people who care about the details</p>
              <h2>The right mix<br />makes <em>all the difference.</em></h2>
            </div>
            <div className="team-intro">
              <p>Good food businesses need more than a good recipe. We’re bringing together the people who can make the product, the experience, and the way the work gets done stronger.</p>
              <span>THE FOUNDING TEAM IS TAKING SHAPE</span>
            </div>
          </div>
          <div className="team-grid">
            <article className="team-card team-card-operator" data-reveal="up">
              <div className="team-card-top"><span>01 / PRODUCT &amp; OPERATIONS</span><span className="team-glyph">✳</span></div>
              <div className="team-portrait">
                <img src="/images/team/ceo.png" alt="Illustrative portrait for the CEO and product operations role" loading="lazy" decoding="async" />
                <span>Anokye J.A Ferguson</span>
              </div>
              <h3>CEO / Product &amp; Operations</h3>
              <p>Shape the vision, bring good ideas to life, and build the partnerships and daily practices that keep the business moving.</p>
              <span className="team-card-footer">VISION · PRODUCT · OPERATIONS</span>
            </article>
            <article className="team-card team-card-story" data-reveal="up">
              <div className="team-card-top"><span>02 / SYSTEMS &amp; TECHNOLOGY</span><span className="team-glyph">✳</span></div>
              <div className="team-portrait">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&amp;fit=crop&amp;w=800&amp;q=85" alt="Illustrative portrait for the CTO and systems role" loading="lazy" decoding="async" />
                <span>ROLE PROFILE</span>
              </div>
              <h3>CTO / Systems &amp; Technology</h3>
              <p>Build the tools and simple data practices that help teams learn from the work and make each operation stronger.</p>
              <span className="team-card-footer">SYSTEMS · DATA · SCALE</span>
            </article>
            <article className="team-card team-card-systems" data-reveal="up">
              <div className="team-card-top"><span>03 / BRAND &amp; MARKETING</span><span className="team-glyph">✳</span></div>
              <div className="team-portrait">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=800&amp;q=85" alt="Illustrative portrait for the brand and marketing role" loading="lazy" decoding="async" />
                <span>ROLE PROFILE</span>
              </div>
              <h3>CCD / Brand &amp; Marketing Lead</h3>
              <p>Give each food brand a distinct voice, create thoughtful stories, and grow lasting connections with customers.</p>
              <span className="team-card-footer">IDENTITY · CONTENT · GROWTH</span>
            </article>
          </div>
          <p className="team-note">Portraits are representative imagery; these profiles describe the roles we’re building toward, not named or appointed team members.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-label"><span>04 / CONTACT</span><span className="label-rule" /></div>
          <div className="contact-content" data-reveal="up">
            <div className="contact-heading">
              <p className="eyebrow"><span /> Let’s start a conversation</p>
              <h2>Good things begin<br />with <em>a hello.</em></h2>
            </div>
            <div className="contact-detail">
              <p>Interested in a partnership, joining the founding team, or learning more about SankofaX? We’d love to hear from you.</p>
              <a className="contact-email" href="mailto:sankofaxgroup@gmail.com?subject=Hello%20SankofaX">
                sankofaxgroup@gmail.com <ArrowIcon diagonal />
              </a>
              <span>PARTNERSHIPS · CO-FOUNDER ENQUIRIES · GENERAL</span>
            </div>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-pattern" aria-hidden="true">✳ &nbsp; ✳ &nbsp; ✳</div>
          <p className="eyebrow eyebrow-light">There’s a seat for what comes next</p>
          <h2>Many flavours.<br /><em>One big future.</em></h2>
          <p className="closing-copy">We’re creating more ways to enjoy, share, and celebrate African food. This is the first page, not the whole story.</p>
          <a className="button button-light" href="#team">Meet the people shaping it <ArrowIcon diagonal /></a>
          <span className="closing-footnote">SANKOFAX GROUP · ROOTED IN GHANA</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top" aria-label="SankofaX, back to top">
          <span className="brand-symbol" aria-hidden="true"><img className="brand-mark" src="/images/logo/sankofax.png" alt="" /></span>
          <span className="brand-name">Sankofa<span>X</span></span>
        </a>
        <span className="footer-tagline">A home for food brands with a point of view.</span>
        <a className="back-to-top" href="#top">Back to top <span>↑</span></a>
        <span className="copyright">© {new Date().getFullYear()} SankofaX Group</span>
      </footer>
    </div>
  )
}

export default App
