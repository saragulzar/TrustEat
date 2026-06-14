'use client'

import { useState } from 'react'

export default function AuthSection() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section className="auth-section" id="auth-section">
      <div className="auth-inner">
        <span className="section-tag">Your Account</span>
        <h2 className="section-title">Join TrustEat</h2>
        <p className="section-desc">
          Create your account to submit verified reviews and build your reviewer trust rank.
        </p>
        <div className="gold-line" />

        <div className="auth-layout">
          <div className="auth-visual">
            <img
              className="auth-img"
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80"
              alt="Restaurant"
            />
            <div className="auth-img-overlay" />
          </div>

          <div className="auth-form-box">
            <div className="auth-tabs">
              <button
                className={`auth-tab${activeTab === 0 ? ' active' : ''}`}
                onClick={() => setActiveTab(0)}
              >
                Sign Up
              </button>
              <button
                className={`auth-tab${activeTab === 1 ? ' active' : ''}`}
                onClick={() => setActiveTab(1)}
              >
                Login
              </button>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="you@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="Min. 8 characters" />
            </div>
            {activeTab === 0 && (
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input className="form-input" type="password" placeholder="Repeat password" />
              </div>
            )}
            <button className="form-submit">
              {activeTab === 0 ? 'Create Account' : 'Sign In'}
            </button>
            <div className="form-divider">
              <span>or continue with</span>
            </div>
            <button
              style={{
                width: '100%',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'var(--white)',
                padding: 13,
                fontFamily: 'Lato, sans-serif',
                fontSize: 13,
                cursor: 'pointer',
                transition: 'border-color 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
              onMouseOver={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(201,168,76,0.4)')
              }
              onMouseOut={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.15)')
              }
            >
              <svg style={{ width: 18, height: 18 }} viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
            <p className="form-note">
              By signing up you agree to our <a href="#">Terms of Service</a> and{' '}
              <a href="#">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
