const steps = [
  {
    num: '01',
    title: 'Tap "Write a Review"',
    desc: "The review form is locked by default. Tapping the button initiates the GPS check via the browser's Geolocation API.",
    pill: 'navigator.geolocation',
  },
  {
    num: '02',
    title: 'Location Coordinates Captured',
    desc: 'Your browser sends latitude and longitude to the backend. No data is stored beyond the review transaction.',
    pill: '{ lat, lng } → API',
  },
  {
    num: '03',
    title: 'Haversine Distance Calculation',
    desc: "The backend calculates the great-circle distance between your coordinates and the restaurant's stored coordinates.",
    pill: 'distance ≤ 150m → ✓ Pass',
  },
  {
    num: '04',
    title: 'Verified Badge Assigned',
    desc: 'Reviews that pass GPS receive a "Verified Visit" badge. Failed checks return a clear message — no silent rejection.',
    pill: 'is_gps_verified = true',
  },
]

export default function GpsSection() {
  return (
    <section className="gps-section" id="gps-section">
      <div className="gps-inner">
        <span className="section-tag">Location Intelligence</span>
        <h2 className="section-title">GPS Verification System</h2>
        <p className="section-desc">
          No visit, no review. Our GPS engine confirms you were physically at the restaurant before a
          single word can be submitted.
        </p>
        <div className="gold-line" />

        <div className="gps-layout">
          <div className="gps-visual">
            <img
              className="gps-map-bg"
              src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&q=80"
              alt="Map"
            />
            <div className="gps-overlay">
              <div className="gps-ring" />
              <div className="gps-ring" />
              <div className="gps-ring" />
              <div className="gps-center-pin" />
            </div>
            <div className="gps-radius-label">
              <strong>Verified Radius</strong>
              <span>User confirmed within 150m · Review unlocked</span>
            </div>
          </div>

          <div className="gps-steps">
            {steps.map((s) => (
              <div className="gps-step" key={s.num}>
                <div className="gps-step-num">{s.num}</div>
                <div className="gps-step-body">
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                  <span className="pill">{s.pill}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="gps-status-bar">
          <div className="gsb-item active">
            <div className="gsb-icon">📍</div>
            <div className="gsb-title">Location Granted</div>
            <div className="gsb-desc">Browser permission received. Coordinates obtained successfully.</div>
          </div>
          <div className="gsb-item active">
            <div className="gsb-icon">📐</div>
            <div className="gsb-title">Distance Verified</div>
            <div className="gsb-desc">User is within the accepted 150m radius of the restaurant.</div>
          </div>
          <div className="gsb-item pending">
            <div className="gsb-icon">✍️</div>
            <div className="gsb-title">Review Unlocked</div>
            <div className="gsb-desc">Form is now active. Awaiting review text submission.</div>
          </div>
        </div>
      </div>
    </section>
  )
}
