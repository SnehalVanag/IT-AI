import { useState, useRef, useEffect } from 'react'
import './App.css'
import finaiLogo from './assets/finai-logo.svg'
import advisorIllustration from './assets/advisor-illustration.svg'
import reactLogo from './assets/react.svg'
import protocolIcon from './assets/protocol-icon.svg'
import explainableIcon from './assets/explainable-icon.svg'
import safetyIcon from './assets/safety-icon.svg'
import securityIcon from './assets/security-icon.svg'

function App() {
  const slides = [
    { id: 1, title: 'Fin Advisor', img: advisorIllustration },
    { id: 2, title: 'Fin Literacy', img: reactLogo },
    { id: 3, title: 'Explainable AI', img: explainableIcon }
  ]

  function Carousel({ slides, interval = 4500 }) {
    const [index, setIndex] = useState(0)
    const timeoutRef = useRef(null)
    const startX = useRef(0)

    useEffect(() => {
      // auto-advance
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        setIndex((i) => (i + 1) % slides.length)
      }, interval)
      return () => clearTimeout(timeoutRef.current)
    }, [index, slides.length, interval])

    const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)
    const next = () => setIndex((i) => (i + 1) % slides.length)

    const handleTouchStart = (e) => {
      startX.current = e.touches[0].clientX
      clearTimeout(timeoutRef.current)
    }
    const handleTouchEnd = (e) => {
      const dx = e.changedTouches[0].clientX - startX.current
      if (dx > 50) prev()
      else if (dx < -50) next()
    }

    return (
      <div className="carousel" onMouseEnter={() => clearTimeout(timeoutRef.current)} onMouseLeave={() => {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(() => setIndex((i) => (i + 1) % slides.length), interval)
      }}>
        <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          {slides.map((s) => (
            <div className="carousel-slide" key={s.id}>
              <img src={s.img} alt={s.title} />
            </div>
          ))}
        </div>

        <button className="carousel-arrow left" onClick={prev} aria-label="Previous slide">‹</button>
        <button className="carousel-arrow right" onClick={next} aria-label="Next slide">›</button>

        <div className="carousel-dots">
          {slides.map((_, i) => (
            <button key={i} className={`dot ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)} aria-label={`Go to slide ${i + 1}`}></button>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="app">
      {/* Navigation Bar */}
      <header className="navbar">
        <div className="container">
          <div className="logo">
            <img src={finaiLogo} alt="FinAi Logo" />
          </div>
          <nav className="nav-menu">
            <ul>
              <li><a href="#">Home</a></li>
              <li className="dropdown">
                <a href="#">Financial Services</a>
              </li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Our Team</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </nav>
          <button className="login-btn">Log in</button>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-content">
              {/* <div className="hero-text">
                <h1 className="hero-title">All-in-One<br />Financial App</h1>
                <p className="hero-subtitle">India's 1st AI Financial OS for Youth's.</p>
                <button className="cta-btn">Coming Soon</button>
              </div> */}
                <div className="advisor-card">
                  {/* show only the carousel image, hide the text/content */}
                  <div className="advisor-image advisor-image--only">
                    <Carousel slides={slides} />
                  </div>
                </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <div className="features-icons">
              <div className="feature-item">
                <img src={protocolIcon} alt="Protocol-Governed AI" />
                <p>Protocol-Governed AI</p>
              </div>
              <div className="feature-item">
                <img src={explainableIcon} alt="Explainable AI" />
                <p>Explainable AI</p>
              </div>
              <div className="feature-item">
                <img src={safetyIcon} alt="India's AI Safety" />
                <p>India's AI Safety</p>
              </div>
              <div className="feature-item">
                <img src={securityIcon} alt="CERT-IN security" />
                <p>CERT-IN security</p>
              </div>
            </div>
            
            <h2 className="freedom-heading">Financial Freedom is real Freedom</h2>
            
            <div className="service-pills">
              <button className="service-pill">
                <span className="pill-icon">📊</span>
                Fin Advisor
              </button>
              <button className="service-pill">
                <span className="pill-icon">📚</span>
                Fin Literacy
              </button>
              <button className="service-pill">
                <span className="pill-icon">📈</span>
                Fin Score
              </button>
              <button className="service-pill">
                <span className="pill-icon">🤖</span>
                Fin AI
              </button>
              <button className="service-pill">
                <span className="pill-icon">📊</span>
                Fin Advisor
              </button>
              <button className="service-pill">
                <span className="pill-icon">📚</span>
                Fin Literacy
              </button>
            </div>
            
            <div className="service-pills second-row">
              <button className="service-pill">
                <span className="pill-icon">🛡️</span>
                Fraud Shield
              </button>
              <button className="service-pill">
                <span className="pill-icon">💳</span>
                Credits & Loans
              </button>
              <button className="service-pill">
                <span className="pill-icon">💰</span>
                Investment Coach
              </button>
              <button className="service-pill">
                <span className="pill-icon">🔍</span>
                Insurance Analyzer
              </button>
              <button className="service-pill">
                <span className="pill-icon">🏦</span>
                Retirement
              </button>
            </div>
            
            <h3 className="plan-heading">Plan | Grow | Learn | Protect.</h3>
          </div>
        </section>

        <section class="features">
  <div class="container">
    <header class="features-header">
      <h2>Your money. Your data. Full-stack protection.</h2>
      <p class="lead">Built with security and compliance at the core.</p>
    </header>

    <div class="feature-grid">
      <article class="feature-card">
        <div class="icon-pill">
          <img src="src/assets/security-icon.svg" alt="lock" />
        </div>
        <h3>End-to-end encryption</h3>
        <p>Your data is secured with bank-grade encryption</p>
      </article>

      <article class="feature-card">
        <div class="icon-pill">
          <img src="src/assets/protocol-icon.svg" alt="compliance" />
        </div>
        <h3>RBI, SEBI, IRDAI, PFRDA compliance-ready</h3>
        <p>Built to meet all regulatory requirements</p>
      </article>

      <article class="feature-card">
        <div class="icon-pill">
          <img src="src/assets/explainable-icon.svg" alt="integrations" />
        </div>
        <h3>Licensed partner integrations</h3>
        <p>We integrate licensed providers via secure APIs &amp; SDKs.</p>
      </article>

      <article class="feature-card">
        <div class="icon-pill">
          <img src="src/assets/safety-icon.svg" alt="AI" />
        </div>
        <h3>Explainable AI + guardrails</h3>
        <p>Every AI decision can be explained and is safely bounded</p>
      </article>
    </div>
  </div>
</section>


{/* <!-- Featured logos --> */}
<section class="featured-logos">
  <div class="container">
    <h2 class="section-title centered">We Featured In</h2>

    <div class="logos-row">
      <figure class="logo-pill"><img src="src/assets/press-placeholder.png" alt="press" /></figure>
      <figure class="logo-pill"><img src="src/assets/dailybeat.png" alt="Daily Beat" /></figure>
      <figure class="logo-pill"><img src="src/assets/cxo.png" alt="CXO" /></figure>
      <figure class="logo-pill"><img src="src/assets/fox.png" alt="Fox Interviewer" /></figure>
      <figure class="logo-pill"><img src="src/assets/midday.png" alt="mid-day" /></figure>
      <figure class="logo-pill"><img src="src/assets/theeconom.png" alt="The Economist" /></figure>
    </div>
  </div>
</section>

{/* <!-- Problems / Why money is complicated --> */}
<section class="problems">
  <div class="container">
    <h2 class="section-title centered highlight">Why does money feel complicated<br/>for Youth's?</h2>

    <div class="problems-grid">
      <article class="problem-card">
        <div class="left">
          <div class="icon-pill"><img src="src/assets/advisor-illustration.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>Too many apps, zero clarity</h4>
        </div>
      </article>

      <article class="problem-card">
        <div class="left">
          <div class="icon-pill"><img src="src/assets/finai-logo.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>&lt;6% invest in SIPs</h4>
        </div>
      </article>

      <article class="problem-card">
        <div class="left">
          <div class="icon-pill"><img src="src/assets/security-icon.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>&lt;4% have effective insurance</h4>
        </div>
      </article>

      <article class="problem-card">
        <div class="left">
          <div class="icon-pill"><img src="src/assets/explainable-icon.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>Fraud risks = high</h4>
        </div>
      </article>

      <article class="problem-card">
        <div class="left">
          <div class="icon-pill"><img src="src/assets/protocol-icon.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>&lt;10% have formal credit access</h4>
        </div>
      </article>

      <article class="problem-card">
        <div class="left">
          <div class="icon-pill"><img src="src/assets/safety-icon.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>No AI Awareness</h4>
        </div>
      </article>
    </div>
  </div>
</section>

<footer class="site-footer-dark">
  <div class="container footer-inner">
    <div class="col about">
      <div class="brand">
        <div class="brand-icon"> 
          {/* <!-- optional small svg badge --> */}
          <img src="src/assets/finai-logo.svg" alt="Atkind AI" />
        </div>
        <h3>Atkind AI</h3>
      </div>
      <p class="muted">Empowering learners to master Artificial Intelligence with world-class online courses and industry-ready projects.</p>

      <div class="socials">
        <a href="#" aria-label="facebook" class="social"><img src="src/assets/social-fb.svg" alt="" /></a>
        <a href="#" aria-label="twitter" class="social"><img src="src/assets/social-twitter.svg" alt="" /></a>
        <a href="#" aria-label="linkedin" class="social"><img src="src/assets/social-linkedin.svg" alt="" /></a>
        <a href="#" aria-label="github" class="social"><img src="src/assets/social-github.svg" alt="" /></a>
        <a href="#" aria-label="instagram" class="social"><img src="src/assets/social-instagram.svg" alt="" /></a>
      </div>

      <div class="newsletter">
        <h4>Stay Updated</h4>
        <p class="muted small">Subscribe to our newsletter to get the latest AI courses, tutorials, and offers.</p>
        <form class="subscribe-form" onsubmit="event.preventDefault(); alert('Subscribed!')">
          <input type="email" placeholder="Enter your email" aria-label="Email" required />
          <button class="btn">Subscribe</button>
        </form>
      </div>
    </div>

    <div class="col links">
      <h5>Courses</h5>
      <ul>
        <li><a href="#">AI Basics</a></li>
        <li><a href="#">Machine Learning</a></li>
        <li><a href="#">Deep Learning</a></li>
        <li><a href="#">Computer Vision</a></li>
      </ul>
    </div>

    <div class="col links">
      <h5>Resources</h5>
      <ul>
        <li><a href="#">Documentation</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Case Studies</a></li>
        <li><a href="#">Community</a></li>
      </ul>
    </div>

    <div class="col links">
      <h5>Company</h5>
      <ul>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Press Kit</a></li>
        <li><a href="#">Partners</a></li>
      </ul>
    </div>

    <div class="col links">
      <h5>Support</h5>
      <ul>
        <li><a href="#">Help Center</a></li>
        <li><a href="#">Contact Us</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms of Service</a></li>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    <div class="container">
      <p class="muted">© <span id="footer-year"></span> Atkind AI. All rights reserved.</p>
    </div>
  </div>
</footer>

<script>
  document.getElementById('footer-year').textContent = new Date().getFullYear();
</script>
      </main>
    </div>
  )
}

export default App
