import Link from "next/link";

const icon = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo">
          TENON
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/#collection">Shop</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#workshop">Workshop</Link>
        </nav>
        <div className="icons">
          <Link href="/search" className="icon-btn" aria-label="Search">
            <svg {...icon}>
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4.2-4.2" />
            </svg>
          </Link>
          <button type="button" className="icon-btn" aria-label="Account" title="Coming soon" disabled>
            <svg {...icon}>
              <circle cx="12" cy="8.5" r="3.7" />
              <path d="M4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5" />
            </svg>
          </button>
          <button type="button" className="icon-btn" aria-label="Wishlist" title="Coming soon" disabled>
            <svg {...icon}>
              <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z" />
            </svg>
          </button>
          <button type="button" className="icon-btn" aria-label="Cart" title="Coming soon" disabled>
            <svg {...icon}>
              <path d="M4 5h2.4l1.6 9.2h9.6L19.5 8H7" />
              <circle cx="9.5" cy="18.5" r="1.2" />
              <circle cx="17" cy="18.5" r="1.2" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
