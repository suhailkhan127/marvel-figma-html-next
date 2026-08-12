import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Trusted Hurstville Orthodontist | Marvel Orthodontics",
  description:
    "Marvel Orthodontics' Hurstville practice offers personalised orthodontic care for all ages, including braces and Invisalign, with early appointments from 8am.",
  alternates: { canonical: "/contact-us/hurstville" },
};

export default function ContactUsHurstvillePage() {
  return (
    <>
      <section className="visit visit--plain section">
    <div className="container">
        <div className="visit__wrap">
            <div className="visit__info">
                <div className="loc-info">
                    <h2>Marvel Orthodontics <b>Hurstville</b></h2>
                    <p>Marvel Orthodontics&apos; Hurstville location near Queens Road and Hurstville Library offers early morning appointments from 8am. Our team provides personalised orthodontic care for all ages, including braces and Invisalign&reg;, with family-friendly service and Mandarin-speaking support.</p>
                    <ul>
                        <li><img src="/images/icons/icon-pin.svg" alt="" />45 Dora St,<br />Hurstville NSW 2220</li>
                        <li><img src="/images/icons/icon-phone.svg" alt="" /><a href="tel:0295708804">(02) 9570 8804</a></li>
                        <li><img src="/images/icons/icon-email.svg" alt="" /><a href="mailto:reception@marvelorthodontics.com.au">reception@marvelorthodontics.com.au</a></li>
                        <li><img src="/images/icons/icon-time.svg" alt="" />Mon - Fri    8:00 AM - 5:00 PM</li>
                        <li><img src="/images/icons/icon-open.svg" alt="" /><a href="https://maps.google.com/?q=45+Dora+St+Hurstville+NSW+2220" target="_blank" rel="noopener">Open in Google Maps</a></li>
                    </ul>
                </div>
            </div>
            <div className="visit__map">
                <iframe id="visitMap" src="https://www.google.com/maps?q=45+Dora+St+Hurstville+NSW+2220&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                <img className="visit__marker" src="/images/map-marker.png" alt="Marvel Orthodontics" />
            </div>
        </div>
    </div>
</section>


<section className="gethere">
    <div className="container">
        <div className="gethere__head">
            <h2 className="sec-head"><b>How To Get Here</b></h2>
        </div>
        <div className="gethere__grid">
            <div className="gh">
                <img src="/images/icons/location-1.svg" alt="" />
                <h5>Car Parking</h5>
                <ul>
                    <li>Free street parking on Dora St, Bond St, Dalcassia St, and Gordon St</li>
                </ul>
            </div>
            <div className="gh">
                <img src="/images/icons/location-2.svg" alt="" />
                <h5>Train</h5>
                <p>Hurstville Station is on the T4 Eastern Suburbs &amp; Illawarra Line and South Coast Line, less than a 10-minute walk from the practice. Exit onto Forest Road, head south, turn left on Queens Road, then right onto Dora Street.</p>
            </div>
            <div className="gh">
                <img src="/images/icons/location-3.svg" alt="" />
                <h5>Bus</h5>
                <p>Hurstville Oval, Dora St Stop: services 410, 450, 452, 970, M91, S115, S135, 940, 941. Dora St near Gordon St Stop: route 452 (Beverly Hills to Rockdale via Hurstville).</p>
            </div>
        </div>
    </div>
</section>


<div className="container-lg section">
    <section className="sbs_form" style={{ backgroundImage: "url(/images/bg-form.jpg)" }}>
        <div className="flex cnt">
            <div className="img">
                <img data-src="/images/sbs-6.png" alt="" src="/images/sbs-6.png" />
            </div>
            <div className="txt-wrap">
                <div className="txt">
                    <h3>BOOK A CONSULTATION</h3>
                    <h2>Meet our talented <b>specialists in person</b></h2>
                    <p>Book an orthodontic consultation in Gordon or Hurstville today to see what our Specialist Orthodontists can do for your smile.</p>
                    <a href="/book-a-consultation" className="btn btn-two">BOOK A CONSULTATION</a>
                </div>
            </div>
        </div>
    </section>
</div>
    </>
  );
}
