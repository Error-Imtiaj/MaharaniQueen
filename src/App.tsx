import { useEffect, useState } from 'react'

const praises = [
  {
    title: 'Maharani Jii',
    text: 'You carry grace like it was made only for you—and somehow, you make my whole world feel royal.',
    position: 'dot-one',
  },
  {
    title: 'Noor',
    text: 'Your light does not simply enter a room. It stays behind, making everything feel warmer.',
    position: 'dot-two',
  },
  {
    title: 'Dil ki Rani',
    text: 'Of all the beautiful places my heart could wander, it chooses you. Every single time.',
    position: 'dot-three',
  },
  {
    title: 'Khoobsurat',
    text: 'Your beauty lives in your smile, your kindness, your courage—and in every little thing you do.',
    position: 'dot-four',
  },
  {
    title: 'Sukoon',
    text: 'In the noise of the world, you are my quiet. My comfort. My safest and sweetest place.',
    position: 'dot-five',
  },
  {
    title: 'Be-misaal',
    text: 'There is no one quite like you. Not in this city, not beneath these stars, not in any story.',
    position: 'dot-six',
  },
]

export default function App() {
  const [activePraise, setActivePraise] = useState<number | null>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePraise(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <main>
      <div className="ambient-stars" aria-hidden="true">
        {Array.from({ length: 28 }, (_, index) => (
          <i
            key={index}
            style={{
              top: `${(index * 29 + 7) % 94}%`,
              left: `${(index * 43 + 3) % 98}%`,
              animationDuration: `${3.8 + (index % 7) * 0.42}s`,
              animationDelay: `${-index * 0.27}s`,
            }}
          />
        ))}
      </div>
      <header className="site-header">
        <a className="monogram" href="#home" aria-label="Maharani, back to top">
          M
        </a>
        <p>A letter, made only for you</p>
        <a className="heart-link" href="#letter">
          My promise <span aria-hidden="true">↘</span>
        </a>
      </header>

      <section id="home" className="hero">
        <div className="eyebrow">For the one who rules my heart</div>
        <h1>
          Maharani <em>Jii</em>
        </h1>
        <p className="hero-copy">
          You are poetry dressed in courage, grace wrapped in laughter, and every beautiful thing I
          never knew I was waiting for.
        </p>
        <div className="scroll-cue">
          <span>Follow her enchanted dance</span>
          <i aria-hidden="true" />
        </div>
      </section>

      <section className="dance-stage" aria-label="A dancing portrait of Maharani">
        <div className="sticky-scene">
          <div className="arch arch-one" />
          <div className="arch arch-two" />
          <p className="side-note left-note">Grace in every step</p>
          <p className="side-note right-note">Light in every glance</p>

          <div className="queen-wrap">
            <div className="queen-halo" />
           <img
  src={`${import.meta.env.BASE_URL}maharani-queen.png`}
  alt="A queen in a cream, beige, and brown gown performing a graceful dance"
/>
            <div className="queen-shade" />
            <span className="magic-trail trail-one" />
            <span className="magic-trail trail-two" />
            <span className="magic-trail trail-three" />
          </div>

          <div className="praise-dots" aria-label="Compliments for Maharani">
            {praises.map((praise, index) => (
              <button
                className={`praise-dot ${praise.position}`}
                key={praise.title}
                onClick={() => setActivePraise(index)}
                aria-label={`Open a note: ${praise.title}`}
                aria-expanded={activePraise === index}
              >
                <span />
              </button>
            ))}
          </div>

          <div className="stage-caption">
            <span>01</span>
            <p>
              Six little jewels,
              <br />
              six reasons I adore you
            </p>
          </div>
        </div>
      </section>

      <section id="letter" className="letter-section">
        <div className="letter-ornament" aria-hidden="true">M</div>
        <p className="eyebrow">A royal decree from my heart</p>
        <blockquote>
          “If I had a flower for every time you made my world brighter, I would walk beside you in
          a garden that never ends.”
        </blockquote>
        <div className="signature">
          <span>Always yours,</span>
          <strong>Your biggest admirer</strong>
        </div>
        <p className="urdu">تم میری دنیا کی سب سے خوبصورت کہانی ہو</p>
      </section>

      <footer>
        <span>Made with devotion</span>
        <span className="footer-mark">M</span>
        <span>For my Maharani</span>
      </footer>

      {activePraise !== null && (
        <div className="card-backdrop" onMouseDown={() => setActivePraise(null)}>
          <article
            className="praise-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="praise-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button className="close-card" onClick={() => setActivePraise(null)} aria-label="Close note">
              ×
            </button>
            <div className="card-crown" aria-hidden="true">♛</div>
            <p>A little note for you</p>
            <h2 id="praise-title">{praises[activePraise].title}</h2>
            <div className="card-divider"><span /></div>
            <blockquote>{praises[activePraise].text}</blockquote>
            <small>{String(activePraise + 1).padStart(2, '0')} / {String(praises.length).padStart(2, '0')}</small>
          </article>
        </div>
      )}
    </main>
  )
}
