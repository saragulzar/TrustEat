'use client'

import { useState } from 'react'
import Image from 'next/image'

const TABS = ['All', 'Pakistani', 'Chinese', 'Italian', 'Cafe', 'Fast Food', 'BBQ', 'Sort: TrustScore ↓']

const CARDS = [
  {
    name: 'Monal Restaurant',
    trust: 94,
    cuisine: 'Pakistani · Fine Dining',
    location: 'F-7, Islamabad',
    stars: '★★★★★',
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80',
    verified: true,
  },
  {
    name: 'Tuscany Bistro',
    trust: 88,
    cuisine: 'Italian · Casual',
    location: 'Blue Area, Islamabad',
    stars: '★★★★☆',
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80',
    verified: true,
  },
  {
    name: 'Dragon Palace',
    trust: 81,
    cuisine: 'Chinese · Dim Sum',
    location: 'G-11, Islamabad',
    stars: '★★★★☆',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
    verified: true,
  },
  {
    name: 'Café Flo',
    trust: 76,
    cuisine: 'Café · Brunch',
    location: 'E-7, Islamabad',
    stars: '★★★★☆',
    img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=700&q=80',
    verified: false,
  },
  {
    name: 'Savour BBQ',
    trust: 91,
    cuisine: 'BBQ · Pakistani',
    location: 'F-6, Islamabad',
    stars: '★★★★★',
    img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=80',
    verified: true,
  },
  {
    name: 'Noodle Box',
    trust: 73,
    cuisine: 'Chinese · Fast Casual',
    location: 'G-9, Islamabad',
    stars: '★★★☆☆',
    img: 'https://images.unsplash.com/photo-1488992783499-418eb1f62d08?w=700&q=80',
    verified: false,
  },
]

const LocationIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

export default function Discovery() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section className="discovery" id="discovery">
      <span className="section-tag">Explore</span>
      <h2 className="section-title">Discover Nearby Restaurants</h2>
      <p className="section-desc">
        Browse verified restaurants around you — sorted by the TrustScore that actually matters.
      </p>
      <div className="gold-line" />

      <div className="search-bar">
        <svg
          style={{ width: 18, height: 18, stroke: 'var(--gray)', fill: 'none', strokeWidth: 2, marginLeft: 18, flexShrink: 0 }}
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input type="text" placeholder="Search restaurants, cuisines, locations…" />
        <select>
          <option>All Cuisines</option>
          <option>Pakistani</option>
          <option>Chinese</option>
          <option>Italian</option>
          <option>Fast Food</option>
          <option>BBQ</option>
        </select>
        <button>Search</button>
      </div>

      <div className="filter-tabs">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            className={`tab${activeTab === i ? ' active' : ''}`}
            onClick={() => setActiveTab(i)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="restaurant-grid">
        {CARDS.map((card) => (
          <div className="r-card" key={card.name}>
            {card.verified && <span className="r-card-badge">✓ GPS Verified</span>}
            <img className="r-card-img" src={card.img} alt={card.name} />
            <div className="r-card-body">
              <div className="r-card-top">
                <div className="r-card-name">{card.name}</div>
                <div className="trust-badge">⬡ {card.trust} Trust</div>
              </div>
              <div className="r-card-cuisine">{card.cuisine}</div>
              <div className="r-card-meta">
                <div className="r-card-loc">
                  <LocationIcon />
                  {card.location}
                </div>
                <div className="r-card-stars">{card.stars}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
