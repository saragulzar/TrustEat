'use client'

import { useState } from 'react'

const flowSteps = [
  { state: 'done', num: '✓', label: 'GPS Check', desc: 'Location confirmed within range' },
  { state: 'active', num: '02', label: 'Write Review', desc: 'Rating + review text submitted' },
  { state: 'pending', num: '03', label: 'AI Scan', desc: 'OpenAI GPT-4 moderation check' },
  { state: 'pending', num: '04', label: 'Published', desc: 'Badge assigned, review live' },
]

export default function SubmitSection() {
  const [sRating, setSRating] = useState(4)
  const [hoverRating, setHoverRating] = useState(0)

  return (
    <section className="submit-section">
      <div className="submit-inner">
        <span className="section-tag">The Pipeline</span>
        <h2 className="section-title">Submit a Verified Review</h2>
        <p className="section-desc">
          Every review travels through four stages before it earns its place on TrustEat.
        </p>
        <div className="gold-line" />

        <div className="submit-flow">
          {flowSteps.map((step) => (
            <div className={`sf-step ${step.state}`} key={step.label}>
              <div className="sf-num">{step.num}</div>
              <div className="sf-label">{step.label}</div>
              <div className="sf-desc">{step.desc}</div>
            </div>
          ))}
        </div>

        <div className="submit-form">
          <div className="gps-check-row">
            <div className="gps-check-left">
              <div className="live-dot" />
              <div className="gps-check-text">
                <strong>GPS Verified — You're Here</strong>
                <span>Monal Restaurant · 94m away · Review form unlocked</span>
              </div>
            </div>
            <div className="gps-check-dist">📍 33.7294° N, 73.0931° E</div>
          </div>

          <div className="submit-form-grid">
            <div>
              <label className="form-label">Restaurant</label>
              <input
                className="form-input"
                type="text"
                defaultValue="Monal Restaurant"
                readOnly
                style={{ opacity: 0.6 }}
              />
            </div>
            <div>
              <label className="form-label">Your Rating</label>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className={`s-star${i <= (hoverRating || sRating) ? ' on' : ''}`}
                    onClick={() => setSRating(i)}
                    onMouseEnter={() => setHoverRating(i)}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Your Review</label>
            <textarea
              className="wr-textarea"
              style={{ height: 130 }}
              placeholder="Share your honest experience. The more detail, the higher your reviewer trust rank grows."
            />
          </div>
          <button className="wr-submit">Submit for AI Screening →</button>
          <p className="wr-note" style={{ marginTop: 12 }}>
            Your review will be scanned by OpenAI GPT-4 before publishing. GPS coordinates are
            verified but never stored.
          </p>
        </div>
      </div>
    </section>
  )
}
