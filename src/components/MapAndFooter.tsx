"use client";

import { usePathname } from "next/navigation";
import { legalLinks } from "@/data/navigation";

// Pages that carry their own contact/booking blocks — hide the shared Visit-Us band there.
const HIDE_VISIT = ["/contact-us", "/book-a-consultation"];

export default function MapAndFooter() {
  const pathname = usePathname();
  const hideVisit = HIDE_VISIT.some((p) => pathname === p || pathname.startsWith(p + "/"));
  const year = new Date().getFullYear();

  return (
    <>
      {!hideVisit && (
        <section className="visit section">
          <div className="container-lg">
            <div className="visit__wrap">
              <div className="visit__info">
                <h2 className="sec-head">
                  Visit <b>Us!</b>
                </h2>
                <p>Choose the location nearest you from the drop-down list below.</p>

                <div className="locpick" id="locpick">
                  <button className="locpick__toggle" id="locToggle">
                    <span>Select a Location</span>
                    <svg className="chev" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  <ul className="locpick__menu">
                    <li>
                      <button type="button" data-loc="gordon" data-map="https://www.google.com/maps?q=774+Pacific+Hwy+Gordon+NSW+2072&output=embed">
                        Gordon
                      </button>
                    </li>
                    <li>
                      <button type="button" data-loc="hurstville" data-map="https://www.google.com/maps?q=Hurstville+NSW+2220&output=embed">
                        Hurstville
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="visit__detail" data-loc-detail="gordon">
                  <h4>
                    Marvel Orthodontics <b>Gordon</b>
                  </h4>
                  <ul>
                    <li>
                      <img src="/images/icons/icon-pin.svg" alt="" />
                      Ground Floor, 774 Pacific Hwy, Gordon NSW 2072
                    </li>
                    <li>
                      <img src="/images/icons/icon-phone.svg" alt="" />
                      <a href="tel:0291221900">(02) 9122 1900</a>
                    </li>
                    <li>
                      <img src="/images/icons/icon-email.svg" alt="" />
                      <a href="mailto:reception@marvelorthodontics.com.au">reception@marvelorthodontics.com.au</a>
                    </li>
                    <li>
                      <img src="/images/icons/icon-time.svg" alt="" />
                      <div className="visit__hours">
                        <strong>Opening Times</strong>
                        <span>Monday - Friday <b>08:00am – 6:00pm</b></span>
                        <span>Saturday - Sunday <b>Closed</b></span>
                      </div>
                    </li>
                    <li>
                      <img src="/images/icons/icon-open.svg" alt="" />
                      <a href="https://maps.google.com/?q=774+Pacific+Hwy+Gordon+NSW+2072" target="_blank" rel="noopener">
                        Open in Google Maps
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="visit__detail" data-loc-detail="hurstville" hidden>
                  <h4>
                    Marvel Orthodontics <b>Hurstville</b>
                  </h4>
                  <ul>
                    <li>
                      <img src="/images/icons/icon-pin.svg" alt="" />
                      45 Dora St, Hurstville NSW 2220
                    </li>
                    <li>
                      <img src="/images/icons/icon-phone.svg" alt="" />
                      <a href="tel:0295708804">(02) 9570 8804</a>
                    </li>
                    <li>
                      <img src="/images/icons/icon-email.svg" alt="" />
                      <a href="mailto:reception@marvelorthodontics.com.au">reception@marvelorthodontics.com.au</a>
                    </li>
                    <li>
                      <img src="/images/icons/icon-time.svg" alt="" />
                      <div className="visit__hours">
                        <strong>Opening Times</strong>
                        <span>Monday - Friday <b>08:00am – 5:00pm</b></span>
                        <span>Saturday - Sunday <b>Closed</b></span>
                      </div>
                    </li>
                    <li>
                      <img src="/images/icons/icon-open.svg" alt="" />
                      <a href="https://maps.google.com/?q=45+Dora+St+Hurstville+NSW+2220" target="_blank" rel="noopener">
                        Open in Google Maps
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="visit__map">
                <iframe
                  id="visitMap"
                  src="https://www.google.com/maps?q=774+Pacific+Hwy+Gordon+NSW+2072&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <img className="visit__marker" src="/images/map-marker.png" alt="Marvel Orthodontics" />
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__social">
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 3h4a1 1 0 011 1v3h-3v2h3l-.5 3H15v7h-3v-7H9V9h3V6a3 3 0 013-3z" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 00-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 001.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 001.8 1.8C4.7 19 12 19 12 19s7.3 0 8.8-.5a2.5 2.5 0 001.8-1.8C23 15.2 23 12 23 12zM9.8 15.3V8.7l6 3.3-6 3.3z" />
                </svg>
              </a>
            </div>
            <a href="/" className="footer__logo">
              <img src="/images/logo-tio.svg" alt="Marvel Orthodontics" />
            </a>
            <hr className="footer__divider" />
            <div className="footer__legal">
              {legalLinks.map((l) => (
                <a href={l.href} key={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
            <div className="footer__copy">
              <span>© Copyright {year}</span> 
              <span className="footer__brand"> &nbsp;|&nbsp; Marvel Orthodontics &nbsp;|&nbsp; </span>
              <span>All Rights Reserved</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
