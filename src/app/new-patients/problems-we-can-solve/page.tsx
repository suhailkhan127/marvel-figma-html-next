import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Problems We Can Solve | Orthodontic Issues | Marvel Orthodontics",
  description: "From crowding and spacing to overbites, underbites and openbites, discover the common orthodontic problems the team at Marvel Orthodontics can treat.",
  alternates: { canonical: "/new-patients/problems-we-can-solve" },
};

export default function NewPatientsProblemsWeCanSolvePage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Orthodontic problems we can solve</h1>
                <p>At Marvel Orthodontics we have the experience to treat even complex orthodontic issues. Here are some of the most common orthodontic problems our team can fix.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/new-patients-problems-we-can-solve/problems-we-can-solve-1.jpg" alt="Orthodontic problems we can solve" /></div>
        </div>
    </div>
</section>


<section className="benefits">
    <div className="container-lg">
        <div className="benefits__card">
            <h2 className="sec-head">Common orthodontic <b>issues</b></h2>
            <p className="benefits__intro">Here are some of the most common orthodontic problems our team can fix.</p>
            <div className="benefits__grid">
                <div className="bitem"><h5>Crowding</h5><p>Occasionally, your mouth may not have enough space for all your teeth to align correctly, leading to crowding and overlapping. This is a common orthodontic concern that we address at Marvel Orthodontics.</p></div>
                <div className="bitem"><h5>Spacing</h5><p>Spacing is the opposite of crowding and happens when there's extra space between your teeth. Our team can address these gaps with simple orthodontic treatments, which also help prevent gum disease.</p></div>
                <div className="bitem"><h5>Overbite</h5><p>An overbite happens when your upper jaw extends further than your lower jaw, causing your upper teeth to jut out when you bite down. We can assist by encouraging growth in your lower jaw to better align it with your upper jaw, helping to correct the positioning of your teeth.</p></div>
                <div className="bitem"><h5>Underbite</h5><p>This is the reverse of an overbite and occurs when your lower jaw and teeth extend beyond your upper jaw and teeth. This misalignment can disrupt proper chewing and digestion, but our team is here to assist!</p></div>
                <div className="bitem"><h5>Openbite</h5><p>At Marvel Orthodontics, we often see openbites, where your teeth don't come together when you bite. This condition can usually be corrected with orthodontic appliances, or in more severe cases where jaw growth has stopped, with jaw surgery.</p></div>
            </div>
        </div>
    </div>
</section>


<div className="container-lg section">
    <section className="sbs_form sbs_form--card" style={{ backgroundImage: "url(/images/bg-form.jpg)" }}>
        <div className="flex cnt">
            <div className="img">
                <img data-src="/images/new-patients-problems-we-can-solve/Do-any-of-these-look-familiar.jpg" alt="Do any of these look familiar?" src="/images/new-patients-problems-we-can-solve/Do-any-of-these-look-familiar.jpg" />
            </div>
            <div className="txt-wrap">
                <div className="txt">
                    <h3>BOOK A CONSULTATION</h3>
                    <h2>Do any of these <b>look familiar?</b></h2>
                    <p>If so, we'd be happy to help! Book a consultation with our friendly team in Gordon or Hurstville today.</p>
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
            <img src="/images/new-patients-problems-we-can-solve/marvel_insta-01.jpg" alt="" /><img src="/images/new-patients-problems-we-can-solve/marvel_insta-02.jpg" alt="" /><img src="/images/new-patients-problems-we-can-solve/marvel_insta-03.jpg" alt="" /><img src="/images/new-patients-problems-we-can-solve/marvel_insta-04.jpg" alt="" /><img src="/images/new-patients-problems-we-can-solve/marvel_insta-05.jpg" alt="" />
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
