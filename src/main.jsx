import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="/" aria-label="CyberShield Campus home">
          <span className="brand-mark" aria-hidden="true">C</span>
          CyberShield <span>Campus</span>
        </a>
        <a className="header-link" href="#learn">Explore learning</a>
      </header>

      <section className="hero">
        <p className="eyebrow">CYBER AWARENESS STARTS HERE</p>
        <h1>Build safer habits.<br /><span>Protect your campus.</span></h1>
        <p className="intro">
          Practical guidance to help students and campus communities stay
          secure, confident, and one step ahead online.
        </p>
        <a className="button" href="#learn">Start learning <span aria-hidden="true">→</span></a>
      </section>

      <section className="learning" id="learn" aria-labelledby="learning-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR SECURITY TOOLKIT</p>
            <h2 id="learning-title">Small steps. Stronger security.</h2>
          </div>
          <p>Explore the essentials for a safer digital life.</p>
        </div>
        <div className="cards">
          <article className="card">
            <span className="card-number">01</span>
            <h3>Spot the suspicious</h3>
            <p>Recognize phishing attempts, fake links, and common online scams.</p>
          </article>
          <article className="card">
            <span className="card-number">02</span>
            <h3>Secure your accounts</h3>
            <p>Use strong passphrases and multi-factor authentication to protect access.</p>
          </article>
          <article className="card">
            <span className="card-number">03</span>
            <h3>Share with care</h3>
            <p>Keep personal information and devices safer on campus and online.</p>
          </article>
        </div>
      </section>
      <footer>Stay curious. Stay secure. <span>© CyberShield Campus</span></footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
