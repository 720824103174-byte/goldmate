import { useState } from "react";

function BrandMark() {
  return (
    <a className="brand" href="/" aria-label="GoldMate home">
      <span className="brand-icon" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M7.3 12.4 16 7l8.7 5.4L16 17.8l-8.7-5.4Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M7.3 17.2 16 22.6l8.7-5.4M7.3 12.4v7.2L16 25l8.7-5.4v-7.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>goldmate</span>
    </a>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="4" width="15" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="m3.5 5.5 6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3.5" y="8.5" width="13" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="12.8" r="1" fill="currentColor" />
    </svg>
  );
}

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      setMessage(result.message || "Sign-in is unavailable right now.");
    } catch {
      setMessage("Couldn't reach GoldMate. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="login-card" aria-label="GoldMate sign in">
        <aside className="welcome-panel">
          <div className="welcome-top">
            <BrandMark />
            <span className="member-note">YOUR GOLD, IN GOOD COMPANY</span>
          </div>

          <div className="welcome-copy">
            <span className="eyebrow"><span /> A CLEARER WAY TO BUY GOLD</span>
            <h1>Good decisions<br />are worth their weight.</h1>
            <p>
              One thoughtful place to compare gold prices from different stores
              and make your next move with confidence.
            </p>
          </div>

          <div className="gold-illustration" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="coin">
              <span className="coin-inner">
                <span className="coin-symbol">G</span>
                <span className="coin-line" />
                <span className="coin-caption">GOLDMATE</span>
              </span>
            </div>
            <span className="sparkle sparkle-one">✳</span>
            <span className="sparkle sparkle-two">✦</span>
            <span className="sparkle sparkle-three">✧</span>
          </div>

          <div className="welcome-bottom">
            <span className="bottom-mark">✳</span>
            <span>Clarity for every carat.</span>
            <span className="bottom-rule" />
          </div>
        </aside>

        <section className="form-panel">
          <div className="mobile-brand"><BrandMark /></div>
          <div className="form-content">
            <span className="form-kicker">WELCOME BACK</span>
            <h2>Sign in to GoldMate</h2>
            <p className="form-intro">Pick up where your gold journey left off.</p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="email">Email address</label>
              <div className="input-wrap">
                <MailIcon />
                <input
                  autoComplete="email"
                  id="email"
                  name="email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={email}
                />
              </div>

              <div className="password-label">
                <label htmlFor="password">Password</label>
                <span className="password-hint">Keep it private</span>
              </div>
              <div className="input-wrap">
                <LockIcon />
                <input
                  autoComplete="current-password"
                  id="password"
                  name="password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                />
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="visibility-button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <div className="form-options">
                <label className="remember-option">
                  <input name="remember" type="checkbox" />
                  <span>Remember me</span>
                </label>
                <span className="help-note">Need help signing in?</span>
              </div>

              <button className="submit-button" disabled={isSubmitting} type="submit">
                {isSubmitting ? "Signing in..." : "Sign in"}
                <span aria-hidden="true">→</span>
              </button>
              <p aria-live="polite" className="status-message" role="status">{message}</p>
            </form>

            <div className="form-divider"><span>YOUR ACCOUNT, YOUR WAY</span></div>
            <p className="privacy-note">
              <span aria-hidden="true">◇</span>
              Your details stay yours. We never share your sign-in information.
            </p>
          </div>
          <footer className="form-footer">
            <span>© 2026 GoldMate</span>
            <span>Thoughtful gold shopping starts here.</span>
          </footer>
        </section>
      </section>
    </main>
  );
}

export default App;
