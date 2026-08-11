import type { Metadata } from "next";
import ConsultationForm from "@/components/forms/ConsultationForm";

export const metadata: Metadata = {
  title: "Orthodontic Consultation | Specialist Consult | Marvel Orthodontics",
  description:
    "Book an orthodontic consultation with a Marvel Orthodontics Specialist Orthodontist. For $149 including x-rays you receive a custom treatment plan for your smile.",
  alternates: { canonical: "/book-a-consultation/orthodontic-consultation" },
};

export default function BookAConsultationOrthodonticConsultationPage() {
  return (
    <>
      <section className="book-hero">
    <div className="container">
        <div className="book-hero__form">
            <h1 className="h1">Book an orthodontic consultation</h1>
            <p>During your orthodontic consultation, you will meet with a Specialist Orthodontist and receive a custom treatment plan for your smile. This consultation costs $149 including x-rays.</p>
            <ConsultationForm pageName="book-a-consultation/orthodontic-consultation" thanks="/thank-you" submitLabel="Book your consultation" />
        </div>
    </div>
    <div className="book-hero__media"><img src="/images/book-a-consultation-orthodontic-consultation/hero-booking.png" alt="Book an orthodontic consultation" /></div>
</section>


<section className="happens">
    <div className="container">
        <div className="happens__head">
            <h2 className="sec-head">What happens <b>during your consultation?</b></h2>
            <p className="lead">Dr Jessica Li and Dr Jenny Doan have years of experience putting smiles on the faces of patients in New South Wales.</p>
        </div>
        <div className="happens__grid">
            <div className="hitem"><img src="/images/icons/happens-01.svg" alt="" /><p>When you visit our practice you will be given a warm welcome by our reception staff.</p></div>
            <div className="hitem"><img src="/images/icons/happens-02.svg" alt="" /><p>A Treatment Coordinator will take records and x-rays of your smile to help determine which type of treatment could benefit you most.</p></div>
            <div className="hitem"><img src="/images/icons/happens-03.svg" alt="" /><p>You will have one-on-one time with a Specialist Orthodontist to go over your records and create your custom treatment plan.</p></div>
            <div className="hitem"><img src="/images/icons/happens-04.svg" alt="" /><p>You will have time to ask your Treatment Coordinator any questions you have about treatment or our flexible payment plans.</p></div>
        </div>
        <div className="happens__btn">
            <a href="/contact-us" className="btn btn-grad">Book a Consultation</a>
        </div>
    </div>
</section>


<section className="section" style={{ background: "#FEF3EF" }}>
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/book-a-consultation-orthodontic-consultation/Specialist-Orthodontists.jpg" alt="Marvel Orthodontics Specialist Orthodontists" /></div>
            <div className="split__body">
                <h2 className="sec-head">Prefer a free<br /><b>Invisalign&reg; consultation?</b></h2>
                <p>Considering clear aligners? Book a free, no-obligation Invisalign&reg; consultation with our team in Gordon or Hurstville.</p>
                <a href="/book-a-consultation/free-invisalign-consultation" className="btn btn-outline">Discover More</a>
            </div>
        </div>
    </div>
</section>
    </>
  );
}
