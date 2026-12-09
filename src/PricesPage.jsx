import { useEffect, useMemo, useState } from "react";
import BrandMark from "./BrandMark.jsx";

const purities = ["24K", "22K", "18K"];
const currencyFormatters = {
  INR: new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }),
};

function formatPrice(value, currency) {
  const formatter = currencyFormatters[currency];
  return formatter ? formatter.format(value) : `${value} ${currency}`;
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.6" />
      <path d="m13.2 13.2 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ArrowUpRight() {
  return <span aria-hidden="true" className="arrow-up-right">↗</span>;
}

function PricesPage({ BrandMark }) {
  const [market, setMarket] = useState(null);
  const [purity, setPurity] = useState("22K");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("low");
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPrices() {
      try {
        const response = await fetch("/api/prices");
        if (!response.ok) {
          throw new Error(`Price request failed with status ${response.status}`);
        }
        const data = await response.json();
        if (active) {
          setMarket(data);
          setLoadError("");
        }
      } catch {
        if (active) {
          setLoadError("We couldn't load store prices. Please refresh to try again.");
        }
      }
    }

    loadPrices();
    return () => {
      active = false;
    };
  }, []);

  const stores = market?.stores ?? [];
  const matchingStores = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return stores
      .filter((store) => store.name.toLowerCase().includes(normalizedQuery))
      .sort((left, right) => {
        const difference = left.pricePerGram[purity] - right.pricePerGram[purity];
        return sortOrder === "low" ? difference : -difference;
      });
  }, [purity, query, sortOrder, stores]);
  const bestPrice = matchingStores.length
    ? Math.min(...matchingStores.map((store) => store.pricePerGram[purity]))
    : null;

  return (
    <main className="prices-page">
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <nav aria-label="Main navigation" className="main-nav">
            <a className="active" href="#compare">Compare prices</a>
            <a href="#how-it-works">How it works</a>
          </nav>
          <a className="header-signin" href="/login">
            Sign in <ArrowUpRight />
          </a>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="hero-eyebrow"><span /> THE CLEARER WAY TO BUY GOLD</span>
            <h1>Know the rate.<br /><span>Choose with confidence.</span></h1>
            <p>
              Compare sample gold prices from different stores in one place.
              No guesswork, just a clearer starting point for your next purchase.
            </p>
            <a className="hero-cta" href="#compare">
              Compare store prices <span aria-hidden="true">↓</span>
            </a>
            <div className="hero-assurance">
              <span className="assurance-icon" aria-hidden="true">✓</span>
              <span>Transparent rates, side by side</span>
            </div>
          </div>

          <div aria-label="Illustration of gold price comparison" className="hero-art" role="img">
            <div className="art-glow" />
            <div className="art-ring art-ring-one" />
            <div className="art-ring art-ring-two" />
            <div className="art-coin">
              <span>G</span>
              <small>GOLDMATE</small>
            </div>
            <div className="art-price-card">
              <div className="art-card-top">
                <span className="art-store-dot" />
                <span>STORE RATE</span>
                <span className="art-card-k">22K</span>
              </div>
              <strong>₹12,557<span> / g</span></strong>
              <div className="art-card-foot"><span /> Sample price</div>
            </div>
            <span className="art-sparkle art-sparkle-one">✦</span>
            <span className="art-sparkle art-sparkle-two">✳</span>
          </div>
        </div>
      </section>

      <section className="comparison-section" id="compare">
        <div className="section-heading">
          <div>
            <span className="section-kicker">GOLD PRICE CHECK</span>
            <h2>Compare store prices</h2>
            <p>Choose your gold purity to see the sample rate per gram.</p>
          </div>
          <div className="sample-label"><span /> Demo prices · Not live quotes</div>
        </div>

        <div className="compare-toolbar">
          <div aria-label="Gold purity" className="purity-tabs" role="group">
            {purities.map((option) => (
              <button
                aria-pressed={purity === option}
                className={purity === option ? "purity-tab selected" : "purity-tab"}
                key={option}
                onClick={() => setPurity(option)}
                type="button"
              >
                {option}
                {option === "22K" && <span>POPULAR</span>}
              </button>
            ))}
          </div>
          <div className="compare-controls">
            <label className="search-control">
              <SearchIcon />
              <span className="visually-hidden">Search stores</span>
              <input
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search stores"
                type="search"
                value={query}
              />
            </label>
            <label className="sort-control">
              <span>Sort by</span>
              <select onChange={(event) => setSortOrder(event.target.value)} value={sortOrder}>
                <option value="low">Lowest price</option>
                <option value="high">Highest price</option>
              </select>
            </label>
          </div>
        </div>

        <div className="results-caption">
          <span>{loadError ? "PRICE DATA UNAVAILABLE" : "STORE COMPARISON"}</span>
          <span>Price per gram · {purity} gold</span>
        </div>

        {loadError ? (
          <div className="empty-results" role="alert">{loadError}</div>
        ) : !market ? (
          <div aria-live="polite" className="empty-results">Loading sample prices…</div>
        ) : matchingStores.length === 0 ? (
          <div className="empty-results">No stores match “{query}”. Try another search.</div>
        ) : (
          <div className="store-list">
            {matchingStores.map((store, index) => {
              const price = store.pricePerGram[purity];
              const isBest = price === bestPrice;
              return (
                <article className={isBest ? "store-row best-store" : "store-row"} key={store.id}>
                  <div className="store-identity">
                    <span className="store-rank">{String(index + 1).padStart(2, "0")}</span>
                    <span className="store-monogram">{store.name.slice(0, 1)}</span>
                    <div className="store-name-wrap">
                      <h3>{store.name}</h3>
                      <p>{store.location}</p>
                    </div>
                    {isBest && <span className="best-badge"><span>✦</span> LOWEST SAMPLE RATE</span>}
                  </div>
                  <div className="store-price">
                    <strong>{formatPrice(price, market.currency)}</strong>
                    <span>per gram · {purity}</span>
                  </div>
                  <div className="store-difference">
                    {isBest ? (
                      <span className="difference-best">Best sample price</span>
                    ) : (
                      <span>+{formatPrice(price - bestPrice, market.currency)} vs. lowest</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="comparison-disclaimer">
          Sample prices are for demonstration only and are not live store offers.
          Actual prices can change and may exclude making charges, taxes, and delivery.
        </p>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-heading">
          <span className="section-kicker">SIMPLE BY DESIGN</span>
          <h2>A little more clarity goes a long way.</h2>
        </div>
        <div className="how-steps">
          <article>
            <span className="step-number">01</span>
            <h3>Pick your purity</h3>
            <p>Switch between 24K, 22K, and 18K to see the rate you need.</p>
          </article>
          <article>
            <span className="step-number">02</span>
            <h3>Compare stores</h3>
            <p>See sample per-gram prices together and sort by lowest rate.</p>
          </article>
          <article>
            <span className="step-number">03</span>
            <h3>Choose informed</h3>
            <p>Check final charges with the retailer before you decide.</p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <BrandMark />
        <span>Clarity for every carat.</span>
        <span>© 2026 GoldMate</span>
      </footer>
    </main>
  );
}

export default PricesPage;
