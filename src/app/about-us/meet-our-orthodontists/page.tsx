import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet Our Orthodontists | Mandarin Speaking Orthodontists | Marvel",
  description:
    "Marvel Orthodontics is led by two highly experienced Specialist Orthodontists who put our patients' needs and comfort first in everything they do.",
  alternates: {
    canonical: "https://www.marvelorthodontics.com.au/about-us/meet-our-orthodontists",
  },
};

export default function AboutUsMeetOurOrthodontistsPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Meet our orthodontists</h1>
                <p>Marvel Orthodontics is led by two highly experienced Specialist Orthodontists who put our patients' needs and comfort first in everything that they do.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/about-us-meet-our-orthodontists/Meet-our-orthodontists.jpg" alt="Meet our orthodontists" /></div>
        </div>
    </div>
</section>


<section className="team team-page">
    <div className="container">
        <div className="team__grid">
            <div className="tmcard" data-name="Dr Jessica Li" data-img="/images/about-us-meet-our-orthodontists/Dr-Li.jpg" data-qual="BDS, DClinDent (Ortho), MRACDS (Ortho)" data-bio="Jessica graduated from the University of Otago with a Bachelor of Dental Surgery with Distinction. After completing her 5 years degree, she moved to Australia where she worked as a general dentist for 3 years before pursuing her passion in orthodontics for a further 3 years. Jessica completed her specialist training in Doctor of Clinical Dentistry in Orthodontics at the University of Sydney. There, she was awarded the Best Postgraduate Clinical Case by the Australasian Orthodontic Board.||Ever since Jessica had braces as a child, and saw first-hand the impact and transformation it had on others, she set her eyes on becoming an orthodontist so she too can make a positive change for others. She is deeply passionate about the field of orthodontics so it is no wonder she tap dances to work every morning.||Fluent in Mandarin Chinese. Professional memberships include the Australian Orthodontic Board (AOB), the Australian Society of Orthodontists (ASO), the Australian Dental Association (ADA), the Royal Australian College of Dental Surgeons (MRACDS) and the Sydney Orthodontic Alumni Society (President).">
                <img src="/images/about-us-meet-our-orthodontists/Dr-Li.jpg" alt="Dr Jessica Li" /><div className="tmcard__body"><h3>Dr Jessica Li</h3><div className="role">Specialist Orthodontist</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div>
            </div>
            <div className="tmcard" data-name="Dr Jenny Doan" data-img="/images/about-us-meet-our-orthodontists/Meet-Dr-Jenny-Doan-02jpg.jpg" data-qual="BMedSci, BDent (Hons), DClinDent (Ortho), MRACDS (Ortho)" data-bio="Dr Jenny Doan is a Specialist Orthodontist who thrives on perfecting beautiful smiles for her patients. Jenny gained her Bachelor of Dentistry with Honours from the University of Sydney in 2014. After graduating, she worked as a general dentist in both public and private practices for 6 years, gaining a wide range of experience through specialist department rotations at Sydney Dental Hospital. After taking a sabbatical year to travel the world extensively, Jenny returned home to complete her specialty training in Orthodontics at the University of Sydney.||Jenny thoroughly enjoys interacting and getting to know her patients, which in turn helps her to work together with them to achieve beautiful smiles! Outside of practice, Jenny can be found enjoying either end of the extreme - seeking the next adventure (hiking, scuba diving, snowboarding!) or just having a lazy day catnapping at home.||Professional memberships include the Australian Orthodontic Board (AOB), the Australian Society of Orthodontists (ASO) and the Australian Dental Association (ADA).">
                <img src="/images/about-us-meet-our-orthodontists/Meet-Dr-Jenny-Doan-02jpg.jpg" alt="Dr Jenny Doan" /><div className="tmcard__body"><h3>Dr Jenny Doan</h3><div className="role">Specialist Orthodontist</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div>
            </div>
        </div>
    </div>
</section>


<div className="tmodal" id="team-modal">
    <div className="tmodal__overlay" data-close-modal></div>
    <div className="tmodal__panel">
        <a href="#" className="tmodal__close" data-close-modal aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg></a>
        <div className="tmodal__img"><img src="/images/about-us-meet-our-orthodontists/Dr-Li.jpg" alt="" /></div>
        <div className="tmodal__body">
            <h3 id="tmName">Dr Jessica Li</h3>
            <div className="tmodal__quals" id="tmQual">BDS, DClinDent (Ortho), MRACDS (Ortho)</div>
            <div id="tmBio"></div>
        </div>
    </div>
</div>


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
