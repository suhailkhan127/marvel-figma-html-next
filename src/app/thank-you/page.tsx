import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You — Marvel Orthodontics",
  description: "",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <section className="section" style={{ background: "#FEF3EF" }}>
    <div className="container">
        <h1 className="h1" style={{ color: "#C2866D", marginBottom: "26px" }}>Thank You For Your Assessment Request</h1>
        <p style={{ maxWidth: "760px", marginBottom: "22px" }}>We will give you a call within 24 working hours to confirm a convenient time and date for your free assessment.</p>
        <p style={{ maxWidth: "760px", marginBottom: "22px" }}>In the meantime, watch this quick welcome video from our specialist orthodontist and check out some of our amazing smile transformations below:</p>
        <p style={{ maxWidth: "760px" }}>We look forward to getting you started on your smile journey!<br />Talk soon,</p>
    </div>
</section>


<section className="videoband">
    <div className="container">
        <div className="videoband__inner" style={{ backgroundImage: "url('/images/video-img.jpg')" }}>
            <a href="#" className="videoplay">
                <span className="videoplay__btn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
                <span>Play Video</span>
            </a>
        </div>
    </div>
</section>


<section className="happens">
    <div className="container">
        <div className="happens__head">
            <h2 className="sec-head">What happens <b>at your appointment?</b></h2>
            <p className="lead">Here is what you can expect when you visit us for your consultation.</p>
        </div>
        <div className="happens__grid">
            <div className="hitem"><img src="/images/icons/happens-01.svg" alt="" /><p>Everything you need to feel informed and confident about your treatment.</p></div>
            <div className="hitem"><img src="/images/icons/happens-02.svg" alt="" /><p>Our friendly team guides you through every step, from your first visit to your final result.</p></div>
            <div className="hitem"><img src="/images/icons/happens-03.svg" alt="" /><p>Book your visit at whichever clinic is most convenient for you.</p></div>
            <div className="hitem"><img src="/images/icons/happens-04.svg" alt="" /><p>We talk you through your options, timeframes and costs so you can make a confident, informed decision.</p></div>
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
    </>
  );
}
