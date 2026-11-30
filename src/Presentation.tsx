import { useEffect, useState } from 'react'
import './Presentation.css'

const slideContent = [
  <div className="pitch-cover" key="cover">
    <div className="pitch-cover-copy">
      <p className="pitch-overline"><span /> A CO-FOUNDER CONVERSATION · GHANA</p>
      <h1>Food with roots.<br /><em>A future with scale.</em></h1>
      <p className="pitch-cover-intro">We’re building a modern African food company—one thoughtful brand, one strong system, one committed team at a time.</p>
      <div className="pitch-cover-signoff"><span>SANKOFAX GROUP</span><span>Culture × systems × scale</span></div>
    </div>
    <div className="pitch-cover-art" aria-hidden="true">
      <div className="pitch-cover-orbit pitch-cover-orbit-one" />
      <div className="pitch-cover-orbit pitch-cover-orbit-two" />
      <div className="pitch-cover-mark"><img src="/images/logo/sankofax.png" alt="" /></div>
      <span className="pitch-orbit-label pitch-orbit-label-top">ROOTED IN GHANA</span>
      <span className="pitch-orbit-label pitch-orbit-label-bottom">MADE TO GROW</span>
      <span className="pitch-cover-spark">✳</span>
    </div>
  </div>,
  <div className="pitch-layout pitch-opportunity" key="opportunity">
    <div className="pitch-copy-column">
      <p className="pitch-kicker">THE OPENING</p>
      <h2>Good food is the starting point.<br /><em>A great company is built around it.</em></h2>
      <p className="pitch-lede">Everyday African food has the familiarity, flavour and cultural meaning to inspire more. Our opportunity is to build brands and businesses that honour that value—and are designed to grow.</p>
      <span className="pitch-note">An ambition to validate with customers, not a claim of traction.</span>
    </div>
    <div className="pitch-opportunity-stack">
      <article><span>01</span><div><h3>Start with a real need</h3><p>Choose an everyday food offer people genuinely want.</p></div><b>↗</b></article>
      <article><span>02</span><div><h3>Give it a point of view</h3><p>Create a distinctive brand customers can recognize and return to.</p></div><b>↗</b></article>
      <article><span>03</span><div><h3>Build to repeat</h3><p>Make the product and the way we deliver it stronger over time.</p></div><b>↗</b></article>
    </div>
  </div>,
  <div className="pitch-layout pitch-company" key="company">
    <div className="pitch-company-heading">
      <p className="pitch-kicker">THE COMPANY</p>
      <h2>Not one product.<br /><em>A platform for food brands.</em></h2>
      <p className="pitch-lede">SankofaX turns local food ideas into customer-ready brands, supported by shared standards, practical systems and a team that learns by doing.</p>
    </div>
    <div className="pitch-brand-architecture" aria-label="SankofaX Group supports distinct food brands">
      <div className="pitch-parent-brand"><span className="pitch-parent-symbol">S<span>X</span></span><div><strong>SankofaX Group</strong><small>Shared systems · One long-term vision</small></div></div>
      <div className="pitch-brand-branches"><span /><span /><span /></div>
      <div className="pitch-child-brands"><div><b>01</b><span>Food brand<br />in development</span></div><div><b>02</b><span>Future brand<br />to be discovered</span></div><div><b>03</b><span>Future brand<br />to be discovered</span></div></div>
      <p>Brand names and product choices come from the work—not the slide deck.</p>
    </div>
  </div>,
  <div className="pitch-layout pitch-playbook">
    <div className="pitch-playbook-heading">
      <p className="pitch-kicker">THE PLAYBOOK</p>
      <h2>Start focused.<br /><em>Scale with proof.</em></h2>
      <p className="pitch-lede">A disciplined path from first offer to a repeatable business.</p>
    </div>
    <div className="pitch-steps">
      <article><span className="pitch-step-number">01</span><div><h3>Validate</h3><p>Put one focused food offer in front of customers. Learn what they choose, value and come back for.</p></div><span className="pitch-step-arrow">→</span></article>
      <article><span className="pitch-step-number">02</span><div><h3>Systemize</h3><p>Track sales, costs and feedback. Turn what works into simple, repeatable ways of operating.</p></div><span className="pitch-step-arrow">→</span></article>
      <article><span className="pitch-step-number">03</span><div><h3>Grow</h3><p>Strengthen the first brand, then explore products or locations when the fundamentals support it.</p></div><span className="pitch-step-arrow">✳</span></article>
    </div>
    <div className="pitch-playbook-foot"><span>NO GUESSWORK AS A GROWTH STRATEGY</span><span>LEARN → IMPROVE → EARN THE NEXT STEP</span></div>
  </div>,
  <div className="pitch-layout pitch-system">
    <div className="pitch-system-intro">
      <p className="pitch-kicker">OUR OPERATING EDGE</p>
      <h2>Most food businesses focus on the product.<br /><em>We’ll build around the product.</em></h2>
      <p className="pitch-lede">Our advantage is not a secret recipe. It’s the habits and infrastructure that help a good offer become a stronger business.</p>
    </div>
    <div className="pitch-system-grid">
      <article><span className="pitch-system-icon">↗</span><h3>Know the numbers</h3><p>Keep useful, simple records of sales, costs and demand.</p><small>01 / MEASURE</small></article>
      <article><span className="pitch-system-icon">▤</span><h3>Make work repeatable</h3><p>Document the key steps so quality doesn’t depend on memory.</p><small>02 / STANDARDIZE</small></article>
      <article><span className="pitch-system-icon">◎</span><h3>Listen and improve</h3><p>Bring customer feedback into decisions about product and service.</p><small>03 / LEARN</small></article>
      <article><span className="pitch-system-icon">✳</span><h3>Grow on purpose</h3><p>Expand only when people, processes and demand are ready.</p><small>04 / SCALE</small></article>
    </div>
  </div>,
  <div className="pitch-layout pitch-portfolio">
    <div className="pitch-portfolio-heading">
      <p className="pitch-kicker">THE LONG VIEW</p>
      <h2>One strong beginning.<br /><em>Many possibilities.</em></h2>
      <p className="pitch-lede">The portfolio is a direction, not a promise to launch everything at once.</p>
    </div>
    <div className="pitch-portfolio-grid">
      <article><span>01 / EXPLORE</span><b>Packaged<br />foods</b><i>↗</i></article>
      <article><span>02 / EXPLORE</span><b>Meals &<br />food service</b><i>↗</i></article>
      <article><span>03 / EXPLORE</span><b>Spices &<br />seasonings</b><i>↗</i></article>
      <article><span>04 / EXPLORE</span><b>Branded<br />food outlets</b><i>↗</i></article>
    </div>
    <p className="pitch-portfolio-note"><span>THE RULE:</span> Customer insight first. A clear business case next. Expansion when we’re ready.</p>
  </div>,
  <div className="pitch-layout pitch-founders">
    <div className="pitch-founders-heading">
      <p className="pitch-kicker">THE FOUNDING TEAM</p>
      <h2>Different strengths.<br /><em>One shared build.</em></h2>
      <p className="pitch-lede">We’re looking for 2–3 committed partners who want to shape the company—not just hold a title.</p>
    </div>
    <div className="pitch-role-list">
      <article><span className="pitch-role-index">01</span><div><small>THE BUILDER</small><h3>Systems & technology</h3><p>Tools, data, process design and practical automation as the business grows.</p></div><span className="pitch-role-mark">⌘</span></article>
      <article><span className="pitch-role-index">02</span><div><small>THE STORYTELLER</small><h3>Brand & growth</h3><p>Identity, content, customer understanding and thoughtful marketing.</p></div><span className="pitch-role-mark">✳</span></article>
      <article><span className="pitch-role-index">03</span><div><small>THE OPERATOR</small><h3>Product & operations</h3><p>Offer development, daily execution, quality and partnerships.</p></div><span className="pitch-role-mark">↗</span></article>
    </div>
    <p className="pitch-flex-note">Early-stage roles are hands-on and flexible. These are roles we’re building toward—not appointed positions.</p>
  </div>,
  <div className="pitch-layout pitch-partnership">
    <div className="pitch-partnership-heading">
      <p className="pitch-kicker">THE PARTNERSHIP</p>
      <h2>Co-founders,<br /><em>not employees or investors.</em></h2>
      <p className="pitch-lede">We want to build with people who bring initiative, trust and a long-term mindset.</p>
    </div>
    <div className="pitch-principles">
      <article><span>01</span><div><h3>Shared ownership</h3><p>Equity-based partnership, with terms discussed openly and documented together.</p></div></article>
      <article><span>02</span><div><h3>Shared responsibility</h3><p>Bring your expertise—and show up for the work beyond a job title.</p></div></article>
      <article><span>03</span><div><h3>Clear roles</h3><p>Agree on ownership areas, decisions and expectations before we commit.</p></div></article>
      <article><span>04</span><div><h3>Long-term commitment</h3><p>Build trust and learn through the early stages, not just the exciting moments.</p></div></article>
    </div>
    <div className="pitch-partnership-footer"><span>GOOD PARTNERSHIPS ARE BUILT ON CLARITY.</span><span>WE’LL PUT THE AGREEMENT IN WRITING.</span></div>
  </div>,
  <div className="pitch-layout pitch-roadmap">
    <div className="pitch-roadmap-heading">
      <p className="pitch-kicker">HOW WE GROW</p>
      <h2>Build the first business.<br /><em>Then build the next layer.</em></h2>
      <p className="pitch-lede">The team and operating model evolve as the business earns its next stage.</p>
    </div>
    <div className="pitch-roadmap-phases">
      <article><span>PHASE 01</span><h3>Prove the offer</h3><p>Work hands-on as a small founding team. Test customer demand and build the simplest useful operating system.</p><small>PRODUCT · CUSTOMER · CASH FLOW</small></article>
      <div className="pitch-roadmap-connector">→</div>
      <article><span>PHASE 02</span><h3>Strengthen the model</h3><p>Clarify leadership across product, systems, brand and outlet operations as the business earns its next stage.</p><small>PEOPLE · PROCESS · PERFORMANCE</small></article>
      <div className="pitch-roadmap-connector">→</div>
      <article><span>PHASE 03</span><h3>Expand the portfolio</h3><p>Explore new food brands and locations when the first model is understood and ready to repeat.</p><small>NEW BRANDS · NEW OUTLETS</small></article>
    </div>
    <p className="pitch-roadmap-note">No artificial deadlines. Progress is guided by evidence, readiness and the team’s capacity.</p>
  </div>,
  <div className="pitch-closing" key="closing">
    <div className="pitch-closing-copy">
      <p className="pitch-overline"><span /> THE NEXT CHAPTER STARTS WITH PEOPLE</p>
      <h2>Let’s build<br /><em>something that lasts.</em></h2>
      <p>Looking for a co-founder who sees the potential in African food—and wants to build the brand, systems and team to match.</p>
      <a className="pitch-email" href="mailto:sankofaxgroup@gmail.com?subject=Co-founder%20conversation%20%7C%20SankofaX">Start a co-founder conversation <span>↗</span></a>
    </div>
    <div className="pitch-closing-aside"><span className="pitch-closing-seal">S<span>X</span></span><span>SANKOFAX GROUP</span><small>ROOTED IN GHANA<br />BUILT FOR WHAT’S NEXT</small><a href="mailto:sankofaxgroup@gmail.com">sankofaxgroup@gmail.com</a></div>
  </div>,
]

const slideNames = [
  'The proposition',
  'The opening',
  'The company',
  'The playbook',
  'Our operating edge',
  'The long view',
  'The founding team',
  'The partnership',
  'How we grow',
  'Join us',
]

function Presentation() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const originalTitle = document.title
    document.title = 'Co-founder Presentation | SankofaX Group'
    const updateFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', updateFullscreen)

    return () => {
      document.title = originalTitle
      document.removeEventListener('fullscreenchange', updateFullscreen)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.target instanceof HTMLElement && (event.target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName))) return

      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault()
        setActiveSlide((current) => Math.min(current + 1, slideContent.length - 1))
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        setActiveSlide((current) => Math.max(current - 1, 0))
      } else if (event.key === 'Home') {
        setActiveSlide(0)
      } else if (event.key === 'End') {
        setActiveSlide(slideContent.length - 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => undefined)
    } else {
      await document.documentElement.requestFullscreen().catch(() => undefined)
    }
  }

  const previousSlide = () => setActiveSlide((current) => Math.max(current - 1, 0))
  const nextSlide = () => setActiveSlide((current) => Math.min(current + 1, slideContent.length - 1))

  return (
    <main className="pitch-deck">
      <header className="pitch-header">
        <a className="pitch-brand" href="/" aria-label="SankofaX Group homepage">
          <span className="pitch-brand-mark"><img src="/images/logo/sankofax.png" alt="" /></span>
          <span>SANKOFAX <strong>GROUP</strong></span>
        </a>
        <span className="pitch-header-label">A CO-FOUNDER PRESENTATION</span>
        <div className="pitch-header-actions">
          <button type="button" onClick={() => window.print()} aria-label="Print or save presentation as PDF">Print / PDF</button>
          <button type="button" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}>{isFullscreen ? 'Exit full screen' : 'Present'} <span aria-hidden="true">⛶</span></button>
        </div>
      </header>

      <div className="pitch-stage" aria-live="polite" aria-atomic="true">
        {slideContent.map((content, index) => (
          <section
            className={`pitch-slide pitch-slide-${index + 1}${index === activeSlide ? ' is-active' : ''}`}
            key={slideNames[index]}
            aria-label={`Slide ${index + 1}: ${slideNames[index]}`}
            aria-hidden={index !== activeSlide}
          >
            {content}
            <span className="pitch-slide-number">{String(index + 1).padStart(2, '0')} <i>/</i> {String(slideContent.length).padStart(2, '0')}</span>
          </section>
        ))}
      </div>

      <nav className="pitch-controls" aria-label="Presentation navigation">
        <div className="pitch-progress-track" aria-hidden="true"><span style={{ width: `${((activeSlide + 1) / slideContent.length) * 100}%` }} /></div>
        <button className="pitch-control-arrow" type="button" onClick={previousSlide} disabled={activeSlide === 0} aria-label="Previous slide">←</button>
        <div className="pitch-pagination">
          <span className="pitch-current-slide">{String(activeSlide + 1).padStart(2, '0')}</span>
          <span className="pitch-pagination-divider">/</span>
          <span>{String(slideContent.length).padStart(2, '0')}</span>
          <span className="pitch-current-name">{slideNames[activeSlide]}</span>
        </div>
        <div className="pitch-slide-picker" aria-label="Choose a slide">
          {slideNames.map((name, index) => (
            <button
              className={index === activeSlide ? 'is-selected' : ''}
              key={name}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}: ${name}`}
              aria-current={index === activeSlide ? 'step' : undefined}
            />
          ))}
        </div>
        <button className="pitch-control-arrow pitch-control-next" type="button" onClick={nextSlide} disabled={activeSlide === slideContent.length - 1} aria-label="Next slide">→</button>
        <span className="pitch-key-hint">← → TO NAVIGATE</span>
      </nav>
    </main>
  )
}

export default Presentation