import type { Metadata } from "next";
import ConsultationForm from "@/components/forms/ConsultationForm";

export const metadata: Metadata = {
  title: "Book a Consultation | Two Convenient Locations | Marvel Orthodontics",
  description:
    "Two great ways to begin your smile journey with Marvel Orthodontics: a free Invisalign consultation or a comprehensive orthodontic consultation in Gordon and Hurstville.",
  alternates: { canonical: "/book-a-consultation" },
};

export default function BookAConsultationPage() {
  return (
    <>
      <section className="book-hero">
    <div className="container">
        <div className="book-hero__form">
            <h1 className="h1">Book A Consultation</h1>
            <p>There are two great ways to begin your smile journey with Marvel Orthodontics - both designed to help you feel informed, confident, and supported from the very first step.</p>
            <ConsultationForm pageName="book-a-consultation" thanks="/thank-you" submitLabel="Book a Consultation" />
        </div>
    </div>
    <div className="book-hero__media"><img src="/images/book-a-consultation/book-a-consultation.jpg" alt="Book a consultation with Marvel Orthodontics" /></div>
</section>


<section className="happens">
    <div className="container">
        <div className="happens__head">
            <h2 className="sec-head">What happens <b>at your appointment?</b></h2>
            <p className="lead">Here is what you can expect when you visit us for your consultation.</p>
        </div>
        <div className="happens__grid">
            <div className="hitem"><img src="/images/icons/happens-01.svg" alt="" /><p>Everything you need to feel informed and confident about your treatment.</p></div>
            <div className="hitem"><img src="/images/icons/happens-02.svg" alt="" /><p>We will get to know you, discuss your concerns and answer any questions you have about treatment.</p></div>
            <div className="hitem"><img src="/images/icons/happens-03.svg" alt="" /><p>Our orthodontist carries out a thorough examination and, where needed, takes digital scans or x-rays.</p></div>
            <div className="hitem"><img src="/images/icons/happens-04.svg" alt="" /><p>We talk you through your options, timeframes and costs so you can make a confident, informed decision.</p></div>
        </div>
        <div className="happens__btn">
            <a href="/contact-us" className="btn btn-grad">Book a Consultation</a>
        </div>
    </div>
</section>


<section className="section" style={{ background: "#FEF3EF" }}>
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/sbs-4.jpg" alt="See an orthodontist" /></div>
            <div className="split__body">
                <h2 className="sec-head">Prefer to see<br /><b>an orthodontist?</b></h2>
                <p>Prefer to see a specialist orthodontist first? We are happy to arrange a comprehensive consultation at either clinic.</p>
                <a href="/contact-us" className="btn btn-outline">Discover More</a>
            </div>
        </div>
    </div>
</section>
    </>
  );
}
