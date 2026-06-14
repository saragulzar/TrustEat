const resultCards = [
  {
    type: 'safe',
    status: '✓ Safe',
    confidence: '97% Confidence',
    text: '"The biryani was fragrant and the service attentive. Came here for our anniversary and the staff made it feel special. The view from the terrace at sunset is unbeatable."',
    bar: '97%',
  },
  {
    type: 'suspicious',
    status: '⚠ Suspicious',
    confidence: '41% Confidence',
    text: '"Good food good service good ambiance. Would recommend to everyone. Very nice place to eat. Food is tasty. Staff helpful."',
    bar: '41%',
  },
  {
    type: 'spam',
    status: '✕ Spam',
    confidence: '8% Confidence',
    text: '"Best restaurant in all of Pakistan!! Order now and get 20% off!! Must visit!! Click here for more info and follow our page!! 5 stars always!!"',
    bar: '8%',
  },
]

const flags = [
  { icon: '🔁', name: 'Copied Text', desc: 'Detects reviews pasted or paraphrased from other platforms.' },
  { icon: '🤖', name: 'Bot Pattern', desc: 'Identifies formulaic or machine-generated review structures.' },
  { icon: '📣', name: 'Spam Language', desc: 'Catches promotional text, links, and marketing patterns.' },
  { icon: '📉', name: 'Sentiment Anomaly', desc: 'Flags extreme outlier sentiment inconsistent with the visit.' },
]

export default function AiSection() {
  return (
    <section className="ai-section" id="ai-section">
      <div className="ai-inner">
        <span className="section-tag">AI Intelligence</span>
        <h2 className="section-title">OpenAI Moderation Engine</h2>
        <p className="section-desc">
          Every review is instantly scanned by GPT-4 for spam, copied text, and suspicious sentiment
          before it ever goes live.
        </p>
        <div className="gold-line" />

        <div className="ai-layout">
          <div>
            <div className="ai-terminal">
              <div className="ai-terminal-bar">
                <div className="t-dot" />
                <div className="t-dot" />
                <div className="t-dot" />
                <span className="t-title">openai_moderation.js — review scan</span>
              </div>
              <div className="ai-terminal-body">
                <div className="t-line"><span className="t-prompt">$</span><span className="t-text">POST /api/reviews — incoming review</span></div>
                <div className="t-line"><span className="t-prompt">→</span><span className="t-text dim">gps_verified: true (dist: 94m)</span></div>
                <div className="t-line"><span className="t-prompt">→</span><span className="t-text dim">sending to OpenAI moderation…</span></div>
                <div className="t-line"><span className="t-prompt">✓</span><span className="t-text green">ai_confidence_score: 0.97</span></div>
                <div className="t-line"><span className="t-prompt">✓</span><span className="t-text green">result: SAFE</span></div>
                <div className="t-line"><span className="t-prompt">✓</span><span className="t-text green">spam_detected: false</span></div>
                <div className="t-line"><span className="t-prompt">✓</span><span className="t-text green">copied_text: false</span></div>
                <div className="t-line"><span className="t-prompt">✓</span><span className="t-text green">review posted with VERIFIED badge</span></div>
                <br />
                <div className="t-line"><span className="t-prompt">$</span><span className="t-text">POST /api/reviews — incoming review</span></div>
                <div className="t-line"><span className="t-prompt">→</span><span className="t-text dim">gps_verified: true (dist: 88m)</span></div>
                <div className="t-line"><span className="t-prompt">→</span><span className="t-text dim">sending to OpenAI moderation…</span></div>
                <div className="t-line"><span className="t-prompt">⚠</span><span className="t-text warn">ai_confidence_score: 0.41</span></div>
                <div className="t-line"><span className="t-prompt">⚠</span><span className="t-text warn">result: SUSPICIOUS</span></div>
                <div className="t-line"><span className="t-prompt">⚠</span><span className="t-text warn">generic_phrasing: true</span></div>
                <div className="t-line"><span className="t-prompt">→</span><span className="t-text dim">flagged for community review</span></div>
                <div className="t-line"><span className="t-prompt t-cursor">_</span></div>
              </div>
            </div>

            <div className="ai-flags">
              {flags.map((f) => (
                <div className="ai-flag" key={f.name}>
                  <div className="ai-flag-icon">{f.icon}</div>
                  <div>
                    <div className="ai-flag-name">{f.name}</div>
                    <div className="ai-flag-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ai-result-cards">
            {resultCards.map((card) => (
              <div className={`ai-result-card ${card.type}`} key={card.type}>
                <div className="ai-rc-header">
                  <div className={`ai-rc-status ${card.type}`}>{card.status}</div>
                  <div className="ai-rc-confidence">{card.confidence}</div>
                </div>
                <p className="ai-rc-text">{card.text}</p>
                <div className="ai-rc-bar-wrap">
                  <div className={`ai-rc-bar ${card.type}`} style={{ width: card.bar }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
