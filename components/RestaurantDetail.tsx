'use client'

import { useState } from 'react'

const LocationIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const REVIEWS = [
  {
    initials: 'AK',
    name: 'Ahmed Khan',
    date: '3 days ago',
    stars: '★★★★★',
    text: 'Absolutely stunning view and the food is exceptional. The daal makhni is genuinely one of the best I\'ve had anywhere in Pakistan. Staff were attentive without being intrusive. Will definitely return.',
  },
  {
    initials: 'SR',
    name: 'Sara Rehman',
    date: '1 week ago',
    stars: '★★★★☆',
    text: 'Great ambiance and location. Food quality is consistently high. Slight wait times on weekends but completely worth it for the panoramic views. The grilled chicken tikka was perfectly spiced.',
  },
  {
    initials: 'UB',
    name: 'Usman Baig',
    date: '2 weeks ago',
    stars: '★★★★★',
    text: 'Took the family for a dinner celebration. The biryani was aromatic and the naan fresh out of the tandoor. Service quality matched the setting perfectly. TrustEat got it right on this one.',
  },
]

export default function RestaurantDetail() {
  const [wrRating, setWrRating] = useState(4)

  return (
    <section className="detail-section">
      <img
        className="detail-hero"
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80"
        alt="Monal Restaurant"
      />
      <div className="detail-content">
        <div className="detail-header">
          <div>
            <div className="detail-title">Monal Restaurant</div>
            <div className="detail-meta-row">
              <div className="detail-tag">Pakistani</div>
              <div className="detail-tag">Fine Dining</div>
              <div className="detail-loc">
                <LocationIcon />
                Daman-e-Koh Road, Islamabad
              </div>
            </div>
          </div>
          <div className="detail-right">
            <div className="big-trust">94</div>
            <div className="big-trust-label">TrustScore</div>
            <div className="big-trust-pills">
              <span className="dt-pill g">✓ GPS</span>
              <span className="dt-pill b">🤖 AI</span>
              <span className="dt-pill a">⭐ 4.8</span>
            </div>
          </div>
        </div>

        <div className="detail-body">
          {/* Reviews Column */}
          <div className="reviews-col">
            <div className="reviews-heading">Reviews — 218 Verified</div>

            {REVIEWS.map((r) => (
              <div className="review-item" key={r.name}>
                <div className="review-top">
                  <div className="reviewer-info">
                    <div className="reviewer-avatar">{r.initials}</div>
                    <div>
                      <div className="reviewer-name">{r.name}</div>
                      <div className="reviewer-date">{r.date}</div>
                    </div>
                  </div>
                  <div className="review-stars">{r.stars}</div>
                </div>
                <p className="review-text">{r.text}</p>
                <div className="review-badges">
                  <span className="rev-badge verified">✓ GPS Verified</span>
                  <span className="rev-badge ai">🤖 AI Approved</span>
                  <button className="flag-btn">⚑ Flag</button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="sidebar-col">
            <div className="map-mock">
              <img
                className="map-mock-img"
                src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=700&q=80"
                alt="Map"
              />
              <div className="map-pin" />
              <div className="map-label">📍 Daman-e-Koh Road, Islamabad</div>
            </div>

            <div className="write-review-box">
              <div className="wr-title">Write a Review</div>
              <div className="wr-gps-check">
                <div className="wr-gps-dot" />
                <div className="wr-gps-text">
                  GPS Verified — You're Here
                  <span>Within 150m of restaurant</span>
                </div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <div className="form-label">Your Rating</div>
                <div className="wr-stars-row">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className={`wr-star${i <= wrRating ? ' on' : ''}`}
                      onClick={() => setWrRating(i)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <textarea className="wr-textarea" placeholder="Share your honest experience…" />
              <button className="wr-submit">Submit Review</button>
              <p className="wr-note">Your review will be GPS-verified and AI-scanned before publishing.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
