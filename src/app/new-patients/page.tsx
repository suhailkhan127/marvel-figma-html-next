import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Patient Information & First Visit Guide | Marvel Orthodontics",
  description: "At Marvel Orthodontics we take your comfort seriously every step of the way. Explore resources to help you feel confident choosing us for your orthodontic treatment.",
  alternates: { canonical: "/new-patients" },
};

export default function NewPatientsPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>New Patients</h1>
                <p>At Marvel Orthodontics, we take your comfort seriously every step of the way through treatment. We want you to feel fully informed during your journey with us, so here are some resources to help you feel confident in choosing us for your treatment.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/new-patients/new-patient.jpg" alt="New Patients" /></div>
        </div>
    </div>
</section>


<section className="treat section">
    <div className="container">
        <div className="treat__head">
            <h2 className="sec-head"><b>Treatments</b></h2>
            <p className="lead">At Marvel Orthodontics, we combine specialist expertise with a warm, personalised approach — helping patients of all ages across our Gordon and Hurstville clinics achieve healthy, confident smiles.</p>
        </div>
        <div className="treat__grid">
            <a href="/new-patients/patient-journey" className="tcard"><img src="/images/new-patients/patient-journey.jpg" alt="Patient Journey" /><div className="tcard__body"><h3>Patient Journey</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/new-patients/problems-we-can-solve" className="tcard"><img src="/images/new-patients/problems-we-can-solve-cta.jpg" alt="Problems We Can Solve" /><div className="tcard__body"><h3>Problems We Can Solve</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/new-patients/orthodontist-vs-dentist" className="tcard"><img src="/images/new-patients/ortho-vs-dentist-cta.jpg" alt="Orthodontist vs Dentist" /><div className="tcard__body"><h3>Orthodontist vs Dentist</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/new-patients/faqs" className="tcard"><img src="/images/new-patients/faq.jpg" alt="FAQs" /><div className="tcard__body"><h3>FAQs</h3><span className="btn btn-outline-white">Discover</span></div></a>
        </div>
        <div className="treat__foot">
            <a href="/treatments" className="btn btn-outline">Discover More</a>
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
            <img src="/images/new-patients/marvel_insta-01.jpg" alt="" /><img src="/images/new-patients/marvel_insta-02.jpg" alt="" /><img src="/images/new-patients/marvel_insta-03.jpg" alt="" /><img src="/images/new-patients/marvel_insta-04.jpg" alt="" /><img src="/images/new-patients/marvel_insta-05.jpg" alt="" />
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
