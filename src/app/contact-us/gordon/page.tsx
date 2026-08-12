import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Gordon Orthodontist, North Sydney | Marvel Orthodontics",
  description:
    "Marvel Orthodontics' Gordon practice offers braces and Invisalign for all ages, with flexible morning and evening appointments and Mandarin-speaking support.",
  alternates: { canonical: "/contact-us/gordon" },
};

export default function ContactUsGordonPage() {
  return (
    <>
      <section className="visit visit--plain section">
    <div className="container">
        <div className="visit__wrap">
            <div className="visit__info">
                <div className="loc-info">
                    <h2>Marvel Orthodontics <b>Gordon</b></h2>
                    <p>Marvel Orthodontics&apos; Gordon practice is conveniently located off the A1, between Moree St. and St Johns Ave, making it easily accessible for families across North Sydney. We&apos;re proud to offer flexible morning and evening appointments, so you can fit orthodontic care into your busy schedule.</p>
                    <ul>
                        <li><img src="/images/icons/icon-pin.svg" alt="" />Ground Floor, 774 Pacific Hwy,<br />Gordon NSW 2072</li>
                        <li><img src="/images/icons/icon-phone.svg" alt="" /><a href="tel:0291221900">(02) 9122 1900</a></li>
                        <li><img src="/images/icons/icon-email.svg" alt="" /><a href="mailto:reception@marvelorthodontics.com.au">reception@marvelorthodontics.com.au</a></li>
                        <li><img src="/images/icons/icon-time.svg" alt="" />Mon - Fri    8:00 AM - 6:00 PM</li>
                        <li><img src="/images/icons/icon-open.svg" alt="" /><a href="https://maps.google.com/?q=774+Pacific+Hwy+Gordon+NSW+2072" target="_blank" rel="noopener">Open in Google Maps</a></li>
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
                    <li>Ample free council parking (2P) near the rear, access via Moree St</li>
                    <li>Gordon Centre car park, access via Moree St</li>
                    <li>Wade Lane car park near Gordon station</li>
                    <li>Free street parking (1P-2P) on Moree St or St Johns Ave</li>
                </ul>
            </div>
            <div className="gh">
                <img src="/images/icons/location-2.svg" alt="" />
                <h5>Train</h5>
                <p>Gordon Station can be found on the T1 North Shore line and T9 Northern line. Our practice is just a short 4 mins stroll across from the station.</p>
            </div>
            <div className="gh">
                <img src="/images/icons/location-3.svg" alt="" />
                <h5>Bus</h5>
                <p>All of the following services stop on Pacific Highway within a 2 mins walk from our practice. 195, 196, 197, 560, 562.</p>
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
