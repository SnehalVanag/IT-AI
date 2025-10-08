import { useState, useRef, useEffect } from 'react'
import './App.css'
import finaiLogo from './assets/finai-logo.svg'
import img1 from './assets/img1.png'
import img2 from './assets/img2.png'
import protocolIcon from './assets/protocol-icon.svg'
import img3 from './assets/img3.png'
import safetyIcon from './assets/safety-icon.svg'
import securityIcon from './assets/security-icon.svg'
import TeamSection from './TeamSection'

// Movable, infinite looping tag carousel component
function TagCarousel({ tags = [], speed = 0.6 }) {
  const containerRef = useRef(null)
  const rafRef = useRef(null)
  const isHovering = useRef(false)
  const isDragging = useRef(false)
  const dragStartX = useRef(0)
  const scrollStart = useRef(0)

  // Start the auto-scroll loop
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const step = () => {
      const half = container.scrollWidth / 2
      if (!isHovering.current && !isDragging.current) {
        container.scrollLeft += speed
        if (container.scrollLeft >= half) container.scrollLeft -= half
        if (container.scrollLeft <= 0) container.scrollLeft += half
      }
      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [tags, speed])

  // Pointer/touch drag handling
  const onPointerDown = (e) => {
    isDragging.current = true
    dragStartX.current = e.clientX
    scrollStart.current = containerRef.current.scrollLeft
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!isDragging.current) return
    const dx = e.clientX - dragStartX.current
    containerRef.current.scrollLeft = scrollStart.current - dx
  }
  const onPointerUp = (e) => {
    isDragging.current = false
    try { e.currentTarget.releasePointerCapture?.(e.pointerId) } catch (err) {}
  }

  return (
    <div
      className="tag-carousel"
      onMouseEnter={() => (isHovering.current = true)}
      onMouseLeave={() => (isHovering.current = false)}
      aria-hidden={false}
    >
      <div
        className="tag-track"
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {tags.concat(tags).map((label, i) => (
          <button key={`${label}-${i}`} className="tag-item" type="button">
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

function App() {
  const slides = [
    { id: 1, title: 'Fin Advisor', img: img1 },
    { id: 2, title: 'Fin Literacy', img: img2 },
    { id: 3, title: 'Explainable AI', img: img3 }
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
                <a href="#">ATKind Services</a>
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
                  <div >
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
                <img src={protocolIcon} alt="Explainable AI" />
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
            
            <h2 className="freedom-heading">Master the Future of AI</h2>
            
            <div className="service-pills">
              {/* Replaced the static pills with a movable, infinite TagCarousel */}
              <TagCarousel tags={[
                'Large Language Models',
                'Transformer Architecture',
                'Fine-tuning & Optimization',
                'Prompt Engineering',
                'Vector Databases',
                'Generative AI Applications'
              ]} />
            </div>
            
            {/* <div className="service-pills second-row">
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
            </div> */}
            
            <h3 className="plan-heading">Plan | Grow | Learn | Protect.</h3>
          </div>
        </section>

  {/* Team section */}
  <TeamSection />

        <section className="features">
          <div className="container">
            <header className="features-header">
              <h2>Decode the Architecture Behind Modern AI.</h2>
              <p className="lead">Built with security and compliance at the core.</p>
            </header>

            <div className="feature-grid" role="list">
                 <article style={{ background: "linear-gradient(90deg, #7f2bb6, #b23b6f)" }} className="feature-card" role="listitem" tabIndex={0} aria-labelledby="feat-2">
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div className="icon-pill" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" stroke="#0B1220" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 id="feat-2">Large Language Models</h3>
                </div>
                <p>Master cutting-edge LLMs including GPT, BERT, and T5 architectures</p>
                <a className="learn-link" href="#" aria-label="Learn more about Transformer Architecture">Learn more <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l6 7-6 7" stroke="#0B1220" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
              </article>
               <article className="feature-card" role="listitem" tabIndex={0} aria-labelledby="feat-2">
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div className="icon-pill" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" stroke="#0B1220" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 id="feat-2">Transformer Architecture</h3>
                </div>
                <p>Deep dive into attention mechanisms and transformer implementations</p>
                <a className="learn-link" href="#" aria-label="Learn more about Transformer Architecture">Learn more <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l6 7-6 7" stroke="#0B1220" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
              </article>

              <article className="feature-card" role="listitem" tabIndex={0} aria-labelledby="feat-2">
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div className="icon-pill" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" stroke="#0B1220" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 id="feat-2">Transformer Architecture</h3>
                </div>
                <p>Deep dive into attention mechanisms and transformer implementations</p>
                <a className="learn-link" href="#" aria-label="Learn more about Transformer Architecture">Learn more <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l6 7-6 7" stroke="#0B1220" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
              </article>

              <article className="feature-card" role="listitem" tabIndex={0} aria-labelledby="feat-3">
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div className="icon-pill" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M16 18l6-6-6-6M8 6L2 12l6 6" stroke="#0B1220" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 id="feat-3">Fine-tuning &amp; Optimization</h3>
                </div>
                <p>Learn model optimization, quantization, and deployment strategies</p>
                <a className="learn-link" href="#" aria-label="Learn more about Fine-tuning & Optimization">Learn more <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l6 7-6 7" stroke="#0B1220" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
              </article>

              <article style={{ background: "linear-gradient(90deg, #7f2bb6, #b23b6f)" }} className="feature-card" role="listitem" tabIndex={0} aria-labelledby="feat-4">
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div className="icon-pill" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#0B1220" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 id="feat-4">Prompt Engineering</h3>
                </div>
                <p>Develop expertise in crafting effective prompts for various use cases</p>
                <a className="learn-link" href="#" aria-label="Learn more about Prompt Engineering">Learn more <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l6 7-6 7" stroke="#0B1220" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
              </article>

              <article style={{ background: "linear-gradient(90deg, #7f2bb6, #b23b6f)" }} className="feature-card" role="listitem" tabIndex={0} aria-labelledby="feat-5">
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div className="icon-pill" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="7" rx="8" ry="3" stroke="#0B1220" strokeWidth="1.4"/><path d="M4 7v6c0 1.7 3.6 3 8 3s8-1.3 8-3V7" stroke="#0B1220" strokeWidth="1.4" strokeLinecap="round"/></svg>
                  </div>
                  <h3 id="feat-5">Vector Databases</h3>
                </div>
                <p>Work with embeddings, semantic search, and RAG implementations</p>
                <a className="learn-link" href="#" aria-label="Learn more about Vector Databases">Learn more <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l6 7-6 7" stroke="#0B1220" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
              </article>

              {/* <article className="feature-card" role="listitem" tabIndex={0} aria-labelledby="feat-6">
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div className="icon-pill" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.5 3L17 8l-3 1.5L12 13l-1.5-3L7 8l3-1.5L12 3zM5 20l.7-1.6L8 17l-1.3-.4L6 15l-.7 1.6L4 18l1 2z" stroke="#0B1220" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 id="feat-6">Generative AI Applications</h3>
                </div>
                <p>Build real-world applications with LLMs and generative models</p>
                <a className="learn-link" href="#" aria-label="Learn more about Generative AI Applications">Learn more <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l6 7-6 7" stroke="#0B1220" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
              </article> */}
            </div>
          </div>

{/* <!-- Featured logos --> */}
        </section>


                {/* Tools / Tech cards section */}
                


        {/* <!-- Featured logos --> */}
        <section class="featured-logos">
  <div class="container">
    <h2 class="section-title centered">Technologies You'll Master</h2>

    {/* <div class="logos-row">
      <figure class="logo-pill"><img src="src/assets/press-placeholder.png" alt="press" /></figure>
      <figure class="logo-pill"><img src="src/assets/dailybeat.png" alt="Daily Beat" /></figure>
      <figure class="logo-pill"><img src="src/assets/cxo.png" alt="CXO" /></figure>
      <figure class="logo-pill"><img src="src/assets/fox.png" alt="Fox Interviewer" /></figure>
      <figure class="logo-pill"><img src="src/assets/midday.png" alt="mid-day" /></figure>
      <figure class="logo-pill"><img src="src/assets/theeconom.png" alt="The Economist" /></figure>
    </div> */}
      <section className="tools-section">
                  <div className="container">
                    <header className="tools-header">
                      {/* <h2 class="section-title centered">Tools & Frameworks</h2> */}
                      <p className="lead">Learn the industry-standard tools and frameworks used by leading AI companies. Build real-world skills with hands-on practice.</p>
                    </header>

                    <div className="tools-grid">
                      {[
                        { title: 'Python', desc: 'Primary programming language for AI/ML development', pop: 95, badge: 'Core' },
                        { title: 'TensorFlow', desc: 'Production-ready deep learning framework', pop: 90, badge: 'Advanced' },
                        { title: 'PyTorch', desc: 'Research-focused deep learning library', pop: 92, badge: 'Advanced' },
                        { title: 'Hugging Face', desc: 'Transformers and NLP model hub', pop: 88, badge: 'Specialized' },
                        { title: 'Scikit-learn', desc: 'Classical machine learning algorithms', pop: 85, badge: 'Core' },
                        { title: 'Pandas', desc: 'Data manipulation and analysis', pop: 93, badge: 'Core' },
                        { title: 'NumPy', desc: 'Numerical computing foundation', pop: 94, badge: 'Core' },
                        { title: 'LangChain', desc: 'LLM application development framework', pop: 82, badge: 'Specialized' }
                      ].map((t) => (
                        <article key={t.title} className="tool-card">
                          <div className="tool-top">
                            <div className="tool-icon" aria-hidden="true">
                              {/* placeholder square icon */}
                              <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="#0B1220" strokeWidth="1"/></svg>
                            </div>
                            <div className={`tool-badge badge-${t.badge.toLowerCase()}`}>{t.badge}</div>
                          </div>
                          <h4>{t.title}</h4>
                          <p className="tool-desc">{t.desc}</p>
                          <div className="popularity">
                            <div className="pop-label">Popularity</div>
                            <div className="pop-row">
                              <div className="pop-bar"><div className="pop-fill" style={{width: `${t.pop}%`}}></div></div>
                              <div className="pop-value">{t.pop}%</div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>
  </div>
</section>

{/* <!-- Problems / Why money is complicated --> */}
<section class="problems">
  <div class="container">
    <h2 class="section-title centered highlight">Your Roadmap to AI Mastery
</h2>

    <div class="problems-grid" >
      <article class="problem-card" style={{ background: "linear-gradient(90deg, #7f2bb6, #b23b6f)" }}>
        <div class="left" >
          <div class="icon-pill"><img src="src/assets/advisor-illustration.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>Foundations</h4>
        </div>
      </article>

      <article class="problem-card" style={{ background: "linear-gradient(90deg, #7f2bb6, #b23b6f)" }}>
        <div class="left">
          <div class="icon-pill"><img src="src/assets/finai-logo.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>Machine Learning</h4>
        </div>
      </article>

      <article class="problem-card" style={{ background: "linear-gradient(90deg, #7f2bb6, #b23b6f)" }}>
        <div class="left">
          <div class="icon-pill"><img src="src/assets/security-icon.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>Deep Learning</h4>
        </div>
      </article>

      <article class="problem-card" style={{ background: "linear-gradient(90deg, #7f2bb6, #b23b6f)" }}>
        <div class="left">
          <div class="icon-pill"><img src="src/assets/explainable-icon.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>LLMs & NLP</h4>
        </div>
      </article>

      <article class="problem-card" style={{ background: "linear-gradient(90deg, #7f2bb6, #b23b6f)" }}>
        <div class="left">
          <div class="icon-pill"><img src="src/assets/protocol-icon.svg" alt="" /></div>
        </div>
        <div class="right">
          <h4>Mastery</h4>
        </div>
      </article>

      <article class="problem-card" style={{ background: "linear-gradient(90deg, #7f2bb6, #b23b6f)" }}>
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
    <h2 class="section-title centered highlight">Your Roadmap to AI Mastery
</h2>
        {/* Services / Cards section (Credits, Investment, Insurance, etc) */}
        <section className="services-section">
          <div className="container">
            <div className="services-grid">
              {[{
                title: 'AI Content Generator',
                desc: 'GPT-powered content generation platform with fine-tuned models for marketing copy, blog posts, and social media content.',
                cta: 'View Project'
              },{
                title: 'Medical Image Classifier',
                desc: 'CNN-based diagnostic tool for detecting diseases from X-rays and MRI scans with 98% accuracy.',
                cta: 'View Project'
              },{
                title: 'Smart Chatbot Assistant',
                desc: 'Context-aware customer service bot using RAG and vector databases for instant, accurate responses.',
                cta: 'View Project'
              },{
                title: 'Voice Clone Studio',
                desc: 'Text-to-speech system with custom voice cloning capabilities using transformer architectures.',
                cta: 'View Project '
              },{
                title: 'Real-time Object Detector',
                desc: 'YOLO-based real-time detection system for security and surveillance applications.',
                cta: 'View Project'
              },{
                title: 'Stock Predictor AI',
                desc: 'LSTM-based stock market prediction with sentiment analysis from news and social media.',
                cta: 'View Project'
              }].map((s) => (
                <article key={s.title} className="service-card">
                  <div className="service-card-body">
                    <div className="service-media" aria-hidden="true">
                      {/* illustrative placeholder */}
                      <svg width="84" height="64" viewBox="0 0 84 64" fill="none"><rect x="2" y="2" width="80" height="60" rx="8" fill="#fff" stroke="#eee"/></svg>
                    </div>
                    <h4>{s.title}</h4>
                    <p className="service-desc">{s.desc}</p>
                    <button className="service-cta">{s.cta} <span aria-hidden>›</span></button>
                  </div>
                  <div className="service-footer" aria-hidden="true"></div>
                </article>
              ))}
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
