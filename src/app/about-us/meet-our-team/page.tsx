import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet Our Team | Personalised Orthodontic Care | Marvel Orthodontics",
  description:
    "Meet the team that assists our Specialist Orthodontists in creating your beautiful new smile. Each team member is chosen for their friendly patient manner and dedication to excellence.",
  alternates: {
    canonical: "https://www.marvelorthodontics.com.au/about-us/meet-our-team",
  },
};

export default function AboutUsMeetOurTeamPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Meet our team</h1>
                <p>Meet the team that assists our Specialist Orthodontists in creating your beautiful new smile. Each team member is chosen for their friendly patient manner and dedication to excellence.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/about-us-meet-our-team/Meet-our-team.jpg" alt="Meet our team" /></div>
        </div>
    </div>
</section>


<section className="team team-page">
    <div className="container">
        <div className="team__grid">
            <div className="tmcard" data-name="Patrick" data-img="/images/about-us-meet-our-team/Patrick.jpg" data-qual="Practice Manager" data-bio="Patrick collaborates with Marvel's staff to deliver optimal patient care and experience. With a background in various organisational sizes, he applies his experience to the practice. Patrick aims to make Marvel Orthodontics excellent for both patients and staff.||He recognises orthodontics' positive impact on patient health, confidence and well-being. Outside work, Patrick enjoys cooking experiments and Netflix viewing.">
                <img src="/images/about-us-meet-our-team/Patrick.jpg" alt="Patrick" /><div className="tmcard__body"><h3>Patrick</h3><div className="role">Practice Manager</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div>
            </div>
            <div className="tmcard" data-name="Our Hygienists" data-img="/images/about-us-meet-our-team/Our-hygienists.jpg" data-qual="Dental Hygienists" data-bio="Dental hygienists work alongside our Specialist Orthodontists during treatment, providing education on dental health, plaque control and appliance care. They collaborate with Dr Jessica Li and Dr Jenny Doan to ensure optimal outcomes.||They change elastics, size bands, take impressions and perform orthodontic cleaning after appliance removal. Many hygienists hold dual qualifications as dental therapists and hygienists.">
                <img src="/images/about-us-meet-our-team/Our-hygienists.jpg" alt="Our hygienists" /><div className="tmcard__body"><h3>Our Hygienists</h3><div className="role">Dental Hygienists</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div>
            </div>
            <div className="tmcard" data-name="Our Treatment Coordinators" data-img="/images/about-us-meet-our-team/Our-Treatment-Coordinators.jpg" data-qual="Treatment Coordinators" data-bio="They meet new patients during initial consultations, taking records and notes alongside our Specialist Orthodontists. They coordinate appointments, answer treatment questions and bring dental field experience, communication skills, positive attitudes and a warm demeanour.">
                <img src="/images/about-us-meet-our-team/Our-Treatment-Coordinators.jpg" alt="Our treatment coordinators" /><div className="tmcard__body"><h3>Our Treatment Coordinators</h3><div className="role">Treatment Coordinators</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div>
            </div>
            <div className="tmcard" data-name="Our Dental Nurses" data-img="/images/about-us-meet-our-team/Our-dental-nurses.jpg" data-qual="Dental Nurses" data-bio="Trained in orthodontic dental assisting, they ensure patient comfort and relaxation. Functions include chairside assisting, retainer making and sterilising. Many hold additional qualifications and skills.">
                <img src="/images/about-us-meet-our-team/Our-dental-nurses.jpg" alt="Our dental nurses" /><div className="tmcard__body"><h3>Our Dental Nurses</h3><div className="role">Dental Nurses</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div>
            </div>
            <div className="tmcard" data-name="Our Receptionists" data-img="/images/about-us-meet-our-team/Our-receptionists.jpg" data-qual="Reception Team" data-bio="As your first point of contact, our receptionists are friendly communicators handling general inquiries, scheduling visits, answering queries and maintaining appointment flow.">
                <img src="/images/about-us-meet-our-team/Our-receptionists.jpg" alt="Our receptionists" /><div className="tmcard__body"><h3>Our Receptionists</h3><div className="role">Reception Team</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div>
            </div>
        </div>
    </div>
</section>


<div className="tmodal" id="team-modal">
    <div className="tmodal__overlay" data-close-modal></div>
    <div className="tmodal__panel">
        <a href="#" className="tmodal__close" data-close-modal aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg></a>
        <div className="tmodal__img"><img src="/images/about-us-meet-our-team/Patrick.jpg" alt="" /></div>
        <div className="tmodal__body">
            <h3 id="tmName">Patrick</h3>
            <div className="tmodal__quals" id="tmQual">Practice Manager</div>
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
                    <h2>See these <b>friendly faces in person</b></h2>
                    <p>Book your first consultation with our team in Gordon or Hurstville to start your smile journey today.</p>
                    <a href="/book-a-consultation" className="btn btn-two">BOOK A CONSULTATION</a>
                </div>
            </div>
        </div>
    </section>
</div>
    </>
  );
}
