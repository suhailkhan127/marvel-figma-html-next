import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Journey | Free Invisalign® Consults | Marvel Orthodontics",
  description: "See what to expect at every step of your treatment journey with Marvel Orthodontics, from your first consultation through to aftercare.",
  alternates: { canonical: "/new-patients/patient-journey" },
};

export default function NewPatientsPatientJourneyPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Your patient journey</h1>
                <p>We want you to feel informed through every step of your treatment journey at Marvel Orthodontics. Here is what to expect throughout your treatment process.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/new-patients-patient-journey/Your-patient-journey-hero-02.jpg" alt="Your patient journey" /></div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/sbs-2.jpg" alt="Invisalign aligner case" /></div>
            <div className="split__body">
                <h2 className="sec-head">First <b>Consultation</b></h2>
                <p>A free Invisalign® consultation with our Treatment Coordinator is available, while a full orthodontic consultation with a Specialist Orthodontist costs $149.</p>
                <p>During your consultation we will assess your smile to determine the best treatment for you.</p>
                <p>These are no-obligation consultations, but if you are ready to begin we can get you started straight away!</p>
            </div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split split--rev">
            <div className="split__media"><img src="/images/sbs-3.jpg" alt="Treatment" /></div>
            <div className="split__body">
                <h2 className="sec-head">Fitting &amp;<br /><b>treatment</b></h2>
                <p>Next, we schedule an appointment to fit your appliance. The fitting of braces or aligners is painless, but you may experience some discomfort for a few days following.</p>
                <p>Throughout your treatment you'll need to visit us every six to eight weeks for adjustment appointments so we can track your progress, tighten your braces, or provide new aligners.</p>
                <p>Gradually, these adjustments will help move your teeth into their proper alignment.</p>
            </div>
        </div>
    </div>
</section>


<section className="videoband">
    <div className="container-lg">
        <div className="videoband__inner" style={{ backgroundImage: "url('/images/video-img.jpg')" }}>
            <a href="#" className="videoplay">
                <span className="videoplay__btn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
                <span>Play Video</span>
            </a>
        </div>
    </div>
</section>


<section className="container-lg section">
    <div className="split bgcolor">
        <div className="split__media"><img src="/images/new-patients-patient-journey/Have-more-questions-sbs.jpg" alt="Aftercare" /></div>
        <div className="split__body">
            <h2 className="sec-head"><b>Aftercare</b></h2>
            <p>After your treatment is complete, we will provide you with custom retainers.</p>
            <p>Wearing these retainers as directed is crucial to ensure your teeth stay in their new positions.</p>
            <p>We will guide you on how and when to wear your retainers so your new smile lasts for years to come.</p>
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
                    <h2>Ready to start <b>your smile journey?</b></h2>
                    <p>You don't have to with Invisalign! Here at Marvel Orthodontics, we are pleased to offer you a clear alternative to braces. Our specialists have helped many happy clients straighten their teeth.</p>
                    <a href="/book-a-consultation" className="btn btn-two">BOOK A CONSULTATION</a>
                </div>
            </div>
        </div>
    </section>
</div>


<section className="follow">
    <div className="container">
        <div className="follow__head">
            <h2 className="sec-head">Follow <b>Us</b></h2>
            <p className="lead">Keep up with our friendly team on social media!</p>
        </div>
        <div className="follow__grid">
            <img src="/images/new-patients-patient-journey/marvel_insta-01.jpg" alt="" /><img src="/images/new-patients-patient-journey/marvel_insta-02.jpg" alt="" /><img src="/images/new-patients-patient-journey/marvel_insta-03.jpg" alt="" /><img src="/images/new-patients-patient-journey/marvel_insta-04.jpg" alt="" /><img src="/images/new-patients-patient-journey/marvel_insta-05.jpg" alt="" />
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
