import { useState, type FormEvent } from 'react'
import { invitation } from './data/invitation'
import './App.css'

type Theme = 'light' | 'warm'

function App() {
  const [theme, setTheme] = useState<Theme>('light')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [responseMessage, setResponseMessage] = useState('')
  const [responseError, setResponseError] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setResponseMessage('')
    setResponseError(false)

    const form = event.currentTarget
    const formData = new FormData(form)
    const response = {
      name: String(formData.get('name') ?? '').trim(),
      attendance: String(formData.get('attendance') ?? ''),
      guests: Number(formData.get('guests') ?? 1),
      dietaryNotes: String(formData.get('dietaryNotes') ?? '').trim(),
    }

    const endpoint = import.meta.env.VITE_RSVP_ENDPOINT
    if (!endpoint) {
      setResponseError(true)
      setResponseMessage(
        'Online replies are not connected yet. Please email your RSVP to the address above.',
      )
      return
    }

    setIsSubmitting(true)
    try {
      const result = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(response),
      })

      if (!result.ok) {
        throw new Error(`RSVP request failed with status ${result.status}`)
      }

      setResponseMessage(`Thank you, ${response.name}. Your reply has been received.`)
      form.reset()
    } catch (error) {
      console.error('Unable to submit RSVP.', error)
      setResponseError(true)
      setResponseMessage(
        'We could not send your RSVP just now. Please email us directly instead.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="site-shell min-h-screen" data-theme={theme}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label={`${invitation.couple} home`}>
          <span>{invitation.initials}</span>
          <span className="wordmark-divider" aria-hidden="true" />
          <span className="wordmark-date">{invitation.shortDate}</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#celebration">The celebration</a>
          <a href="#schedule">Schedule</a>
          <a href="#rsvp">RSVP</a>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme((current) => (current === 'light' ? 'warm' : 'light'))}
          aria-label={`Switch to ${theme === 'light' ? 'warm' : 'light'} surface`}
          title={`Switch to ${theme === 'light' ? 'warm' : 'light'} surface`}
        >
          <span className="theme-dot" aria-hidden="true" />
          <span>{theme === 'light' ? 'Light' : 'Warm'}</span>
        </button>
      </header>

      <main>
        <section className="hero-section page-width" id="home">
          <div className="hero-copy">
            <p className="eyebrow">{invitation.announcement}</p>
            <h1>
              A day for
              <br />
              <span>our forever.</span>
            </h1>
            <p className="hero-intro">
              With full hearts, we invite you to celebrate the beginning of our next
              chapter.
            </p>
            <div className="hero-meta">
              <span>{invitation.date}</span>
              <span className="meta-divider" aria-hidden="true" />
              <span>{invitation.location}</span>
            </div>
            <a className="text-link" href="#celebration">
              Join us <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero-image-wrap">
            <img
              className="hero-image"
              src={invitation.heroImage}
              alt="A couple celebrating their wedding outdoors"
            />
            <div className="image-caption">
              <span>Save the date</span>
              <span>{invitation.shortDate}</span>
            </div>
          </div>
          <div className="hero-footer" aria-hidden="true">
            <span>Made with love, for our favourite people</span>
            <span className="scroll-cue">Scroll to explore <span>↓</span></span>
          </div>
        </section>

        <section className="celebration-section section-border" id="celebration">
          <div className="page-width celebration-grid">
            <div className="section-label">
              <span className="section-index">01</span>
              <span>The celebration</span>
            </div>
            <div className="celebration-copy">
              <p className="eyebrow">Together with our families</p>
              <h2>
                {invitation.names[0]}
                <span className="ampersand"> &amp; </span>
                {invitation.names[1]}
              </h2>
              <p className="celebration-description">{invitation.message}</p>
              <div className="venue-details">
                <div>
                  <span className="detail-label">When</span>
                  <p>{invitation.date}</p>
                  <p>{invitation.timeRange}</p>
                </div>
                <div>
                  <span className="detail-label">Where</span>
                  <p>{invitation.venue.name}</p>
                  <p>{invitation.venue.address}</p>
                </div>
              </div>
              <a
                className="text-link directions-link"
                href={invitation.venue.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Get directions <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="schedule-section page-width" id="schedule">
          <div className="section-label">
            <span className="section-index">02</span>
            <span>A little timeline</span>
          </div>
          <div className="schedule-content">
            <div className="schedule-heading">
              <div>
                <p className="eyebrow">The day, at a glance</p>
                <h2>Made for being together.</h2>
              </div>
              <p className="schedule-note">
                Come as you are. Stay as long as you like.
              </p>
            </div>
            <ol className="timeline">
              {invitation.schedule.map((item) => (
                <li className="timeline-item" key={item.time}>
                  <span className="timeline-time">{item.time}</span>
                  <span className="timeline-marker" aria-hidden="true" />
                  <div className="timeline-copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="rsvp-section section-border" id="rsvp">
          <div className="page-width rsvp-grid">
            <div className="rsvp-intro">
              <div className="section-label">
                <span className="section-index">03</span>
                <span>Save your seat</span>
              </div>
              <p className="eyebrow">We hope you can make it</p>
              <h2>It wouldn’t be the same without you.</h2>
              <p className="rsvp-note">
                Kindly reply by <strong>{invitation.rsvpDeadline}</strong>. For anything
                else, write to{' '}
                <a href={`mailto:${invitation.email}`}>{invitation.email}</a>.
              </p>
            </div>
            <form className="rsvp-form" onSubmit={handleSubmit}>
              <label className="form-field">
                <span>Your name</span>
                <input
                  autoComplete="name"
                  name="name"
                  placeholder="First and last name"
                  required
                />
              </label>
              <div className="form-row">
                <label className="form-field">
                  <span>Will you be joining us?</span>
                  <select defaultValue="yes" name="attendance">
                    <option value="yes">Joyfully accepts</option>
                    <option value="no">Regretfully declines</option>
                  </select>
                </label>
                <label className="form-field guest-field">
                  <span>Guests</span>
                  <select defaultValue="1" name="guests">
                    {Array.from({ length: invitation.maxGuests }, (_, index) => (
                      <option key={index + 1} value={index + 1}>
                        {index + 1}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="form-field">
                <span>Dietary notes <span className="optional">(optional)</span></span>
                <input
                  name="dietaryNotes"
                  placeholder="Allergies or dietary requirements"
                />
              </label>
              <button className="submit-button" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending your reply…' : 'Send your reply'}
                <span aria-hidden="true">↗</span>
              </button>
              <p
                className={`form-message${responseError ? ' is-error' : ''}`}
                aria-live="polite"
                role={responseError ? 'alert' : 'status'}
              >
                {responseMessage}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="wordmark footer-wordmark" href="#home">
          <span>{invitation.initials}</span>
          <span className="wordmark-divider" aria-hidden="true" />
          <span className="wordmark-date">{invitation.shortDate}</span>
        </a>
        <p>We can’t wait to celebrate with you.</p>
        <a className="back-to-top" href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </div>
  )
}

export default App
