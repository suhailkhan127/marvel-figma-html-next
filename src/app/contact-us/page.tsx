import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Two Convenient Locations | Marvel Orthodontics",
  description:
    "If you have a question about orthodontic treatment or would like to schedule an appointment, reach out to the team at Marvel Orthodontics in Gordon and Hurstville.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUsPage() {
  return (
    <>
      <section className="visit visit--plain section">
    <div className="container">
        <div className="visit__wrap">
            <div className="visit__info">
                <h2 className="sec-head">Visit <b>Us</b></h2>
                <p>If you have a question or concern about orthodontic treatment, or would like to schedule an appointment, please reach out to the team at Marvel Orthodontics.</p>
                <div className="locpick" id="locpick">
                    <button className="locpick__toggle" id="locToggle"><span>Select a Location</span><svg className="chev" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <ul className="locpick__menu">
                        <li><button type="button" data-loc="gordon" data-map="https://www.google.com/maps?q=774+Pacific+Hwy+Gordon+NSW+2072&output=embed">Gordon</button></li>
                        <li><button type="button" data-loc="hurtsville" data-map="https://www.google.com/maps?q=Hurstville+NSW+2220&output=embed">Hurtsville</button></li>
                    </ul>
                </div>
                <div className="visit__detail" data-loc-detail="gordon">
                    <h4>Marvel Orthodontics <b>Gordon</b></h4>
                    <ul>
                        <li><img src="/images/icons/icon-pin.svg" alt="" />Ground Floor, 774 Pacific Hwy, Gordon NSW 2072</li>
                        <li><img src="/images/icons/icon-phone.svg" alt="" /><a href="tel:0291221900">(02) 9122 1900</a></li>
                        <li><img src="/images/icons/icon-open.svg" alt="" /><a href="https://maps.google.com/?q=774+Pacific+Hwy+Gordon+NSW+2072" target="_blank" rel="noopener">Open in Google Maps</a></li>
                    </ul>
                </div>
                <div className="visit__detail" data-loc-detail="hurtsville" hidden>
                    <h4>Marvel Orthodontics <b>Hurstville</b></h4>
                    <ul>
                        <li><img src="/images/icons/icon-pin.svg" alt="" />45 Dora St, Hurstville NSW 2220</li>
                        <li><img src="/images/icons/icon-phone.svg" alt="" /><a href="tel:0295708804">(02) 9570 8804</a></li>
                        <li><img src="/images/icons/icon-open.svg" alt="" /><a href="https://maps.google.com/?q=Hurstville+NSW+2220" target="_blank" rel="noopener">Open in Google Maps</a></li>
                    </ul>
                </div>
            </div>
            <div className="visit__map">
                <iframe id="visitMap" src="https://www.google.com/maps?q=774+Pacific+Hwy+Gordon+NSW+2072&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                <img className="visit__marker" src="/images/map-marker.png" alt="Marvel Orthodontics" />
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
