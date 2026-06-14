const factors = [
  { name: 'GPS-Verified Reviews', val: '94%', width: '94%' },
  { name: 'AI Content Scan Pass Rate', val: '91%', width: '91%' },
  { name: 'Reviewer Trust Rank Average', val: '82%', width: '82%' },
  { name: 'Community Flag Rate (inverted)', val: '97%', width: '97%' },
  { name: 'Recency Weighting', val: '88%', width: '88%' },
]

export default function TrustSection() {
  return (
    <section className="trust-section" id="trust-section">
      <div className="trust-inner">
        <span className="section-tag">Scoring System</span>
        <h2 className="section-title">How TrustScore Works</h2>
        <p className="section-desc">
          Not just stars — a weighted score built from every signal that proves a review is real.
        </p>
        <div className="gold-line" />

        <div className="trust-layout">
          <div className="ts-factors">
            {factors.map((f) => (
              <div className="ts-factor" key={f.name}>
                <div className="tf-header">
                  <span className="tf-name">{f.name}</span>
                  <span className="tf-val">{f.val}</span>
                </div>
                <div className="tf-bar">
                  <div className="tf-fill" style={{ width: f.width }} />
                </div>
              </div>
            ))}

            <div className="trust-formula">
              <div className="tf-formula-label">MVP Formula</div>
              <div className="tf-formula-code">
                trustScore =<br />
                &nbsp;&nbsp;(<span className="c-green">verifiedReviews</span> × <span className="c-gold">0.7</span>) +<br />
                &nbsp;&nbsp;(<span className="c-blue">aiApprovedReviews</span> × <span className="c-gold">0.2</span>) +<br />
                &nbsp;&nbsp;(<span className="c-green">lowFlagRate</span> × <span className="c-gold">0.1</span>)
              </div>
            </div>
          </div>

          <div className="ts-visual">
            <div className="ts-circle">
              <div className="ts-circle-inner">
                <span className="ts-big">94</span>
                <span className="ts-small">TrustScore</span>
              </div>
            </div>
            <div className="ts-restaurant-name">Monal Restaurant</div>
            <div className="ts-sub">Based on 218 verified reviews</div>
            <div className="ts-pills">
              <span className="ts-pill pill-green">✓ GPS Verified</span>
              <span className="ts-pill pill-blue">🤖 AI Scanned</span>
              <span className="ts-pill pill-amber">⭐ 4.8 avg rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
