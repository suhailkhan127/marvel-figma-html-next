import type { Metadata } from "next";
import DentistReferralForm from "@/components/forms/DentistReferralForm";

export const metadata: Metadata = {
  title: "Dentist Referrals | Refer A Patient | Marvel Orthodontics",
  description:
    "Refer a patient to Marvel Orthodontics. Complete our referral form and we'll keep you fully informed throughout your patient's orthodontic treatment.",
  alternates: { canonical: "/dentist-referrals" },
};

export default function DentistReferralsPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Dentist Referrals</h1>
                <p>At Marvel Orthodontics, we value the trust you place in us when referring your patients for orthodontic care. If you have a patient who requires an orthodontic opinion or ongoing treatment, we invite you to complete the referral form below. We understand how important communication is when coordinating shared care. That&apos;s why we keep referring dentists fully informed throughout the treatment process.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/dentist-referrals/dentist-referrals.jpg" alt="Dentist Referrals" /></div>
        </div>
    </div>
</section>


<section className="rform">
    <div className="container">
        <DentistReferralForm />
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
                    <h2>Straighten Your Smile With <b>A Clear Alternative To Braces</b></h2>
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
