import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Family-Friendly Sydney Orthodontist | Marvel Orthodontics",
  description:
    "Marvel Orthodontics — Invisalign®, braces, Spark Aligners and child orthodontics in Gordon and Hurstville, Sydney. Creating marvellous smiles for the whole family.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 className="hero__title"><strong>Creating Marvellous Smiles</strong> – Your Trusted Sydney Orthodontist</h1>
          <a href="/book-a-consultation" className="btn btn-grad">Book a Consultation</a>
        </div>
      </section>

      <section className="reasons container-lg">
        <div className="">
          <div className="reasons__card container">
            <div className="reasons__intro">
              <h2 className="sec-head">Reasons to choose <b>Marvel Orthodontics</b></h2>
              <p>Discover why families and patients across Sydney trust Marvel Orthodontics for their orthodontic care. From expert treatments to personalised service, here are just some of the reasons to start your smile journey with us today.</p>
            </div>
            <div className="reasons__grid">
              <div className="reason"><img src="/images/icons/why-icon-1.svg" alt="" /><h5> <b>Evening Appointments</b>at Marvel, Gordon</h5></div>
              <div className="reason"><img src="/images/icons/why-icon-2.svg" alt="" /><h5> <b>Female, Mandarin-Speaking</b> Orthodontists</h5></div>
              <div className="reason"><img src="/images/icons/why-icon-3.svg" alt="" /><h5><b>Interest-Free</b> Payment Plans</h5></div>
              <div className="reason"><img src="/images/icons/why-icon-4.svg" alt="" /><h5><b>Personalised </b>Treatment Plans</h5></div>
              <div className="reason"><img src="/images/icons/why-icon-5.svg" alt="" /><h5><b>2 Convenient </b>Locations in Sydney</h5></div>
              <div className="reason"><img src="/images/icons/why-icon-6.svg" alt="" /><h5><b>Experienced and </b>Caring Team</h5></div>
            </div>
          </div>
        </div>
      </section>

      <section className="treat section">
        <div className="container">
          <div className="treat__head">
            <h2 className="sec-head"><b>Treatments</b></h2>
            <p className="lead">At Marvel Orthodontics, we provide advanced orthodontic solutions tailored for all ages, from children to adults. Whether you&rsquo;re looking for Invisalign® or clear aligners, braces, or orthodontic solutions for children, we offer expert care at affordable prices across our two convenient Sydney locations.</p>
          </div>
          <div className="treat__grid">
            <a href="/treatments/invisalign" className="tcard"><img src="/images/cta-1.jpg" alt="Invisalign®" /><div className="tcard__body"><h3>Invisalign®</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments/braces" className="tcard"><img src="/images/braces.jpg" alt="Braces" /><div className="tcard__body"><h3>Braces</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments/child-orthodontics" className="tcard"><img src="/images/cta-4.jpg" alt="Child Orthodontics" /><div className="tcard__body"><h3>Child Orthodontics</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments/spark-aligners" className="tcard"><img src="/images/cta-2.jpg" alt="Spark Aligners" /><div className="tcard__body"><h3>Spark Aligners</h3><span className="btn btn-outline-white">Discover</span></div></a>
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

      <section className="section">
        <div className="">
          <section className="sbs_bg_img container-lg" style={{ backgroundImage: "url(/images/bg-sbs-1.jpg)" }}>
            <div className="flex cnt">
              <div className="txt-wrap">
                <div className="txt">
                  <h3>Problems We Solve</h3>
                  <h2>See how we can help <strong>your smile!</strong></h2>
                  <p>Learn about some of the orthodontic issues we treat at our practice.</p>
                  <a href="/new-patients/problems-we-can-solve" className="btn btn-outline">Problems We Solve</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="smiles section container-lg" id="smiles">
        <div className="container">
          <div className="smiles__head">
            <h2 className="sec-head">Marvellous <b>Smiles</b></h2>
            <p className="lead">See the difference orthodontic treatment can make in a smile!</p>
          </div>
          <div className="smiles__grid">
            <div className="bacard">
              <div className="bacard__media">
                <img className="bacard__before" src="/images/smile-gallery-1-before.jpg" alt="Before" />
                <img className="bacard__after" src="/images/smile-gallery-1-after.jpg" alt="After" />
                <span className="bacard__divider"></span>
                <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                <span className="bacard__tag bacard__tag--b">Before</span>
                <span className="bacard__tag bacard__tag--a">After</span>
              </div>
              <div className="bacard__meta">
                <div><span>Treatment</span><strong>Expander + Braces</strong></div>
                <div><span>Duration</span><strong>24 Months</strong></div>
              </div>
            </div>
            <div className="bacard">
              <div className="bacard__media">
                <img className="bacard__before" src="/images/smile-gallery-2-before.jpg" alt="Before" />
                <img className="bacard__after" src="/images/smile-gallery-2-after.jpg" alt="After" />
                <span className="bacard__divider"></span>
                <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                <span className="bacard__tag bacard__tag--b">Before</span>
                <span className="bacard__tag bacard__tag--a">After</span>
              </div>
              <div className="bacard__meta">
                <div><span>Treatment</span><strong>Braces</strong></div>
                <div><span>Duration</span><strong>18 Months</strong></div>
              </div>
            </div>
            <div className="bacard">
              <div className="bacard__media">
                <img className="bacard__before" src="/images/smile-gallery-3-before.jpg" alt="Before" />
                <img className="bacard__after" src="/images/smile-gallery-3-after.jpg" alt="After" />
                <span className="bacard__divider"></span>
                <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                <span className="bacard__tag bacard__tag--b">Before</span>
                <span className="bacard__tag bacard__tag--a">After</span>
              </div>
              <div className="bacard__meta">
                <div><span>Treatment</span><strong>Braces</strong></div>
                <div><span>Duration</span><strong>20 Months</strong></div>
              </div>
            </div>
          </div>
          <div className="smiles__foot">
            <a href="/marvellous-smiles" className="btn btn-outline">Discover More</a>
            <div className="nav-arrows">
              <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg></a>
              <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
            </div>
          </div>
        </div>
      </section>

      <div className="section">
        <section className="sbs_costs container-lg " style={{ backgroundImage: "url(/images/bg-costs.jpg)" }}>
          <div className="flex cnt">
            <div className="img">
              <img data-src="/images/sbs-5.png" alt="" src="/images/sbs-5.png" />
            </div>
            <div className="txt-wrap">
              <div className="txt">
                <h3>Costs</h3>
                <h2>Your treatment, <strong>your way</strong></h2>
                <p>We do everything we can to make treatment fit into your budget at Marvel Orthodontics.</p>

                <div className="icon_bar row">
                  <div className="col-6">
                    <div className="cost"><img src="/images/icons/cost-icon-1.svg" alt="" title="" /></div>
                    <p>Discounts for <strong>upfront payment</strong></p>
                  </div>
                  <div className="col-6">
                    <div className="cost"><img src="/images/icons/cost-icon-2.svg" alt="" title="" /></div>
                    <p>Family <strong>discounts</strong></p>
                  </div>
                  <div className="col-6">
                    <div className="cost"><img src="/images/icons/cost-icon-3.svg" alt="" title="" /></div>
                    <p>Flexible interest-free <strong>payment plans</strong></p>
                  </div>
                  <div className="col-6">
                    <div className="cost"><img src="/images/icons/cost-icon-4.svg" alt="" title="" /></div>
                    <p>Affordable <strong>monthly payments</strong></p>
                  </div>
                </div>

                <a href="/cost" className="btn btn-outline">Costs</a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="docs section" id="docs">
        <div className="container-lg">
          <div className="docs__head">
            <h2 className="sec-head">Meet <b>the Doctors</b></h2>
            <p className="lead">Get to know the two incredible women behind the beautiful smiles at our practices in Gordon and Hurstville, Sydney.</p>
          </div>
          <div className="docs__grid">
            <div className="doccard">
              <div className="doccard__body">
                <h3>Dr. Jessica Li</h3>
                <div className="role">Specialist Orthodontist</div>
                <p>Jessica had braces as a child, and it made her passionate about the powerful transformations orthodontics can achieve. She would love to help you achieve your own smile transformation!</p>
                <a href="/about-us/meet-our-orthodontists" className="btn btn-outline-white">Discover More</a>
              </div>
              <div className="doccard__photo"><img src="/images/dr-1.png" alt="Dr. Jessica Li" /></div>
            </div>
            <div className="doccard">
              <div className="doccard__body">
                <h3>Dr. Jenny Doan</h3>
                <div className="role">Specialist Orthodontist</div>
                <p>Jenny loves nothing more than putting a smile on your face. She thoroughly enjoys interacting with her patients and working with you to help you achieve your very best smile.</p>
                <a href="/about-us/meet-our-orthodontists" className="btn btn-outline-white">Discover More</a>
              </div>
              <div className="doccard__photo"><img src="/images/dr-2.png" alt="Dr. Jenny Doan" /></div>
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
                <h3>Book a Consultation</h3>
                <h2>Start your smile journey - <strong>your way!</strong></h2>
                <p>At Marvel Orthodontics, we provide free Invisalign® consultations and comprehensive orthodontic consultations, conveniently available at both of our Sydney locations.</p>
                <a href="/book-a-consultation" className="btn btn-two">Book a Consultation</a>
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
            <img src="/images/insta-1.jpg" alt="" />
            <img src="/images/insta-2.jpg" alt="" />
            <img src="/images/insta-3.jpg" alt="" />
            <img src="/images/insta-4.jpg" alt="" />
            <img src="/images/insta-5.jpg" alt="" />
          </div>
          <div className="follow__foot">
            <a href="#" className="btn btn-outline">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 3h4a1 1 0 011 1v3h-3v2h3l-.5 3H15v7h-3v-7H9V9h3V6a3 3 0 013-3z" /></svg>
              Follow Us on Facebook</a>
            <a href="#" className="btn btn-outline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
              Follow Us on Instagram</a>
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
