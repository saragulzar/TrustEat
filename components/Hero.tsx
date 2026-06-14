export default function Hero() {
  return (
    <section className="hero">
      <span className="hero-sub">The Review Platform That Actually Trusts You</span>
      <h1>
        Taste The Exact Quality
        <br />
        You Were Promised
      </h1>
      <p className="hero-desc">
        Fake reviews are everywhere. Ours aren't. Every TrustEat review comes from a diner who was
        physically there — verified by GPS, screened by AI.
      </p>
      <button className="hero-btn">Explore Restaurants</button>
      <div className="hero-stats">
        <div className="hero-stat">
          <span>12K+</span>
          <small>Verified Reviews</small>
        </div>
        <div className="hero-stat">
          <span>98%</span>
          <small>Spam Blocked</small>
        </div>
        <div className="hero-stat">
          <span>340+</span>
          <small>Restaurants</small>
        </div>
      </div>
    </section>
  )
}
