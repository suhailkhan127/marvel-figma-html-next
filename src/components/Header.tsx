import NavLinks from "./NavLinks";
import { utilityLinks, headerCta } from "@/data/navigation";

const Chev = () => (
  <svg className="chev" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Header() {
  const { dentistReferrals, mandarin, gordon, hurstville } = utilityLinks;

  return (
    <>
      {/* Top utility bar */}
      <div className="topbar">
        <div className="container">
          <a href={dentistReferrals.href} className="topbar__ref">
            <img src="/images/icons/icon-dentist.svg" alt="" />
            {dentistReferrals.label}
          </a>
          <div className="topbar__right">
            <div className="topbar__phones">
              <a href={`tel:${gordon.tel}`}>
                <img src="/images/icons/icon-phone.svg" alt="" />
                Gordon <b>{gordon.display}</b>
              </a>
            </div>
            <div className="topbar__phones">
              <a href={`tel:${hurstville.tel}`}>
                <img src="/images/icons/icon-phone.svg" alt="" />
                Hurstville <b>{hurstville.display}</b>
              </a>
            </div>
            <a href={mandarin.href} className="topbar__lang">
              <img src="/images/icons/icon-lang.svg" alt="" />
              {mandarin.label}
            </a>
          </div>
        </div>
      </div>

      {/* Header / nav */}
      <header className="header">
        <div className="container">
          <a href="/" className="logo">
            <img src="/images/logo.svg" alt="Marvel Orthodontics" />
          </a>
          <div className="nav-backdrop" data-close-nav></div>
          <nav className="nav" id="nav">
            <a href="#" className="nav-close" data-close-nav aria-label="Close menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </a>
            <NavLinks />
          </nav>
          <div className="header__actions">
            <div className="book-cta">
              <a href={headerCta.href} className="btn btn-grad header__cta">
                {headerCta.label}
                <Chev />
              </a>
              <div className="book-cta__sub">
                {headerCta.children.map((c) => (
                  <a href={c.href} key={c.href}>
                    {c.label}
                  </a>
                ))}
              </div>
            </div>
            <a href={`tel:${gordon.tel}`} className="btn btn-grad header__call">
              Call Us
              <Chev />
            </a>
            <button className="burger" id="burger" aria-label="Menu">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
