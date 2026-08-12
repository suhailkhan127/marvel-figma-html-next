import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Treatments | Spark Aligner Providers NSW | Marvel Orthodontics",
  description: "Marvel Orthodontics offers the latest orthodontic treatments in Sydney - Invisalign, Spark aligners, braces and child orthodontics - at affordable price points.",
  alternates: { canonical: "/treatments" },
};

export default function TreatmentsPage() {
  return (
    <>
      <section className="inset-hero">
        <div className="container">
          <div className="inset-hero__grid">
            <div className="inset-hero__body">
              <h1>Treatments</h1>
              <p>Marvel Orthodontics takes pride in staying at the cutting edge of orthodontic advancements. We offer the latest orthodontic options at affordable price points so the whole family has something to smile about.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/treatments/treatment.jpg" alt="Orthodontic treatments at Marvel Orthodontics" /></div>
          </div>
        </div>
      </section>

      <section className="treat section">
        <div className="container">
          <div className="treat__head">
            <h2 className="sec-head"><b>Treatment Options</b></h2>
            <p className="lead">From virtually invisible Invisalign® and Spark aligners to modern braces and early child orthodontics, we offer a treatment to suit every smile and every age.</p>
          </div>
          <div className="treat__grid">
            <a href="/treatments/invisalign" className="tcard"><img src="/images/treatments/invisalign-cta.jpg" alt="Invisalign" /><div className="tcard__body"><h3>Invisalign®</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments/spark-aligners" className="tcard"><img src="/images/treatments/spark-cta.jpg" alt="Spark Aligners" /><div className="tcard__body"><h3>Spark aligners</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments/braces" className="tcard"><img src="/images/treatments/braces.jpg" alt="Braces" /><div className="tcard__body"><h3>Braces</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments/child-orthodontics" className="tcard"><img src="/images/treatments/child-treatment.jpg" alt="Child orthodontics" /><div className="tcard__body"><h3>Child orthodontics</h3><span className="btn btn-outline-white">Discover</span></div></a>
          </div>
          <div className="treat__foot">
            <div className="nav-arrows">
              <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg></a>
              <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
            </div>
          </div>
        </div>
      </section>

      <section className="follow">
        <div className="container">
          <div className="follow__head">
            <h2 className="sec-head">Follow <b>Us</b></h2>
            <p className="lead">Keep up with our friendly team on social media!</p>
          </div>
          <div className="follow__grid">
            <img src="/images/treatments/marvel_insta-01.jpg" alt="" /><img src="/images/treatments/marvel_insta-02.jpg" alt="" /><img src="/images/treatments/marvel_insta-03.jpg" alt="" /><img src="/images/treatments/marvel_insta-04.jpg" alt="" /><img src="/images/treatments/marvel_insta-05.jpg" alt="" />
          </div>
          <div className="follow__foot">
            <a href="#" className="btn btn-outline"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 3h4a1 1 0 011 1v3h-3v2h3l-.5 3H15v7h-3v-7H9V9h3V6a3 3 0 013-3z" /></svg>Follow Us on Facebook</a>
            <a href="#" className="btn btn-outline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>Follow Us on Instagram</a>
            <div className="nav-arrows">
              <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg></a>
              <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
