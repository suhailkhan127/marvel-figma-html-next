import type { Metadata } from "next";
import ConsultationForm from "@/components/forms/ConsultationForm";

export const metadata: Metadata = {
  title: "Free Invisalign® Consultation | NSW Invisalign® Providers | Marvel Orthodontics",
  description:
    "Take the first step towards your dream smile with a free, no-obligation Invisalign consultation at Marvel Orthodontics in Gordon and Hurstville.",
  alternates: { canonical: "/book-a-consultation/free-invisalign-consultation" },
};

export default function BookAConsultationFreeInvisalignConsultationPage() {
  return (
    <>
      <section className="book-hero">
    <div className="container">
        <div className="book-hero__form">
            <h1 className="h1">Book a free Invisalign&reg; consultation</h1>
            <p>Take the first step towards your dream smile with a free, no-obligation Invisalign&reg; consultation!</p>
            <ConsultationForm pageName="book-a-consultation/free-invisalign-consultation" thanks="/thank-you" submitLabel="Book your free consultation" />
        </div>
    </div>
    <div className="book-hero__media"><img src="/images/book-a-consultation-free-invisalign-consultation/invisalign-consult-hero.png" alt="Book a free Invisalign consultation" /></div>
</section>


<section className="happens">
    <div className="container">
        <div className="happens__head">
            <h2 className="sec-head">What will happen <b>during your Invisalign&reg; consultation</b></h2>
            <p className="lead">Here&apos;s what to expect when you visit us for your Invisalign&reg; consultation.</p>
        </div>
        <div className="happens__grid">
            <div className="hitem"><img src="/images/icons/happens-01.svg" alt="" /><p>Receive a warm welcome that helps you feel at home in our practice.</p></div>
            <div className="hitem"><img src="/images/icons/happens-02.svg" alt="" /><p>Be given a smile assessment with a Treatment Coordinator to discover if you could benefit from Invisalign&reg; treatment. We&apos;ll take some x-rays and digital photographs of your teeth during this assessment.</p></div>
            <div className="hitem"><img src="/images/icons/happens-03.svg" alt="" /><p>Experience our cutting-edge 3D scanner, which will create a digital model of your smile. It will also show you what your smile could look like at the end of Invisalign&reg; treatment.</p></div>
            <div className="hitem"><img src="/images/icons/happens-04.svg" alt="" /><p>Have time to ask any questions you might have about your treatment and our flexible payment options.</p></div>
        </div>
        <div className="happens__btn">
            <a href="/contact-us" className="btn btn-grad">Book a Consultation</a>
        </div>
    </div>
</section>


<section className="section" style={{ background: "#FEF3EF" }}>
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/book-a-consultation-free-invisalign-consultation/Specialist-Orthodontist.jpg" alt="Marvel Orthodontics Specialist Orthodontist" /></div>
            <div className="split__body">
                <h2 className="sec-head">Prefer to see<br /><b>an orthodontist?</b></h2>
                <p>Book an orthodontic consultation with our team in Gordon or Hurstville to speak with one of our specialists.</p>
                <a href="/book-a-consultation/orthodontic-consultation" className="btn btn-outline">Book an orthodontic consultation</a>
            </div>
        </div>
    </div>
</section>
    </>
  );
}
