export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="nav-logo" style={{ marginBottom: 14, display: 'block' }}>TrustEat</span>
          <p>Verified restaurant reviews powered by GPS check-in and AI moderation. No fake reviews. Ever.</p>
        </div>
        <div className="footer-col">
          <h5>Discover</h5>
          <ul>
            <li><a href="#">Nearby Restaurants</a></li>
            <li><a href="#">Top TrustScores</a></li>
            <li><a href="#">Pakistani Cuisine</a></li>
            <li><a href="#">Fine Dining</a></li>
            <li><a href="#">Cafes &amp; Brunch</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Platform</h5>
          <ul>
            <li><a href="#">How It Works</a></li>
            <li><a href="#">GPS Verification</a></li>
            <li><a href="#">AI Moderation</a></li>
            <li><a href="#">TrustScore System</a></li>
            <li><a href="#">API Docs</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Company</h5>
          <ul>
            <li><a href="#">About TrustEat</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">© 2025 TrustEat. All rights reserved.</div>
        <div className="social-links">
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
