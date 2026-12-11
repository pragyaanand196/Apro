function FourPetalIcon({ className, color = 'currentColor', outline = false }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 10.6C13.8 8.4 10.2 5.5 7.4 7.4C5.5 10.2 8.4 13.8 10.6 16C8.4 18.2 5.5 21.8 7.4 24.6C10.2 26.5 13.8 23.6 16 21.4C18.2 23.6 21.8 26.5 24.6 24.6C26.5 21.8 23.6 18.2 21.4 16C23.6 13.8 26.5 10.2 24.6 7.4C21.8 5.5 18.2 8.4 16 10.6Z"
        fill={outline ? 'none' : color}
        stroke={outline ? color : 'none'}
        strokeWidth={outline ? '2.2' : '0'}
        strokeLinejoin="round"
      />
    </svg>
  )
}

function FourPointStar({ className, color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 3C17.4 11.2 20.8 14.6 29 16C20.8 17.4 17.4 20.8 16 29C14.6 20.8 11.2 17.4 3 16C11.2 14.6 14.6 11.2 16 3Z"
        fill={color}
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function RoundedTriangle({ filled, className }) {
  return (
    <svg viewBox="0 0 24 22" className={className} aria-hidden="true">
      <path
        d="M10.4 2.8C11.1 1.6 12.9 1.6 13.6 2.8L21.4 16.5C22.1 17.7 21.2 19.2 19.8 19.2H4.2C2.8 19.2 1.9 17.7 2.6 16.5L10.4 2.8Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke={filled ? 'none' : 'currentColor'}
        strokeWidth={filled ? '0' : '1.4'}
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function App() {
  return (
    <div className="page-shell">
      <div className="main-card">
        <header className="navbar">
          <a href="#top" className="brand">
            <svg className="brand-mark" viewBox="0 0 38 24" aria-hidden="true">
              <circle cx="12.5" cy="12" r="10.2" fill="#151515" />
              <path d="M24.2 2.4A9.6 9.6 0 0 1 24.2 21.6Z" fill="#151515" />
            </svg>
            <span className="brand-text">apro</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#products">Products</a>
            <a href="#resources">Resources</a>
            <a href="#pricing">Pricing</a>
            <a href="#blog">Blog</a>
          </nav>

          <div className="nav-actions">
            <a href="#login" className="nav-login">Log in</a>
            <button type="button" className="btn-demo">Request a demo</button>
            <button type="button" className="btn-apply">Apply now</button>
          </div>
        </header>

        <main className="content-area">
          <section className="hero">
            <h1>Manage all spend and cash with Apro</h1>
            <p>
              The powerful business banking platform backed by an award-winning
              <br />
              customer support team.
            </p>
          </section>

          <section className="features-grid">
            <div className="left-column">
              <div className="checking-visual">
                <div className="decor-pill">
                  <FourPetalIcon className="pill-petal" color="#FFFFFF" />
                </div>

                <div className="decor-squircle">
                  <FourPointStar className="squircle-star" color="#1B3037" />
                </div>

                <div className="accounts-panel">
                  <div className="accounts-header">
                    <div className="accounts-header-top">
                      <span>All Accounts</span>
                      <svg className="chevron-up" viewBox="0 0 12 8" aria-hidden="true">
                        <path
                          d="M1.5 6.2L6 1.8L10.5 6.2"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="accounts-total">$ 254,783.37</div>
                  </div>
                  <div className="accounts-body">
                    <div className="account-row">
                      <div>
                        <div className="account-name">Checking</div>
                        <div className="account-amount">$ 34,764.42</div>
                      </div>
                      <FourPetalIcon className="row-petal" color="#151515" outline />
                    </div>
                    <div className="account-row">
                      <div>
                        <div className="account-name">Checking</div>
                        <div className="account-amount">$ 34,764.42</div>
                      </div>
                      <FourPetalIcon className="row-petal" color="#151515" />
                    </div>
                  </div>
                </div>
              </div>

              <span className="pill-tag tag-blue">Send money</span>
              <h2 className="section-title">Business Checking Accounts</h2>
              <p className="section-desc">
                Manage your operating cash without annoying ACH fees
                <br />
                and enjoy 24/7 customer support.
              </p>
            </div>

            <div className="right-column">
              <div className="credit-section">
                <div className="credit-top-row">
                  <div className="credit-visual">
                    <div className="oval-dark">
                      <RoundedTriangle filled className="oval-triangle-filled" />
                      <RoundedTriangle filled={false} className="oval-triangle-outline" />
                    </div>
                    <div className="oval-light">
                      <FourPetalIcon className="oval-petal" color="#231914" />
                    </div>
                  </div>

                  <div className="card-balance-box">
                    <div className="card-balance-label">Card Balance</div>
                    <div className="triangle-meter" aria-hidden="true">
                      <RoundedTriangle filled className="meter-tri active" />
                      <RoundedTriangle filled className="meter-tri active" />
                      <RoundedTriangle filled className="meter-tri active" />
                      <RoundedTriangle filled className="meter-tri active" />
                      <RoundedTriangle filled className="meter-tri active" />
                      <RoundedTriangle filled className="meter-tri active" />
                      <RoundedTriangle filled className="meter-tri muted" />
                      <RoundedTriangle filled className="meter-tri muted" />
                      <RoundedTriangle filled className="meter-tri muted" />
                    </div>
                    <div className="balance-metrics">
                      <div>
                        <div className="metric-value">$ 7,880</div>
                        <div className="metric-label">Spent</div>
                      </div>
                      <div>
                        <div className="metric-value">$ 3,430</div>
                        <div className="metric-label">Remaining</div>
                      </div>
                    </div>
                  </div>
                </div>

                <span className="pill-tag tag-gray">Control Spend</span>
                <h2 className="section-title">Business Credit Cards</h2>
                <p className="section-desc">
                  Stop non-compliant spend in real time and automate
                  <br />
                  your expense accounting.
                </p>
              </div>

              <hr className="right-divider" />

              <div className="treasury-section">
                <div className="treasury-left">
                  <div className="treasury-visual">
                    <FourPointStar className="emerald-star" color="#DCEBDC" />
                    <FourPetalIcon className="emerald-petal" color="#DCEBDC" />
                    <FourPointStar className="emerald-star" color="#DCEBDC" />
                  </div>
                  <div className="treasury-balance-card">
                    <div className="treasury-card-top">
                      <span>Card Balance</span>
                      <span className="three-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </span>
                    </div>
                    <div className="treasury-amount">$ 254,783.37</div>
                  </div>
                </div>

                <div className="treasury-right">
                  <span className="pill-tag tag-green">Earn yield</span>
                  <h2 className="section-title">Apro Treasury</h2>
                  <p className="section-desc">
                    Earn up to 5.30%* yield on your
                    <br />
                    cash with Apro Treasury.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
