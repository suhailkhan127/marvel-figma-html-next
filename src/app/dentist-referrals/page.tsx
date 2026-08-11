import type { Metadata } from "next";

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
        <form action="#" method="post">
            <div className="rform__group">
                <div className="rform__legend">Dentist's Details</div>
                <div className="rform__grid">
                    <input type="text" name="dentist_name" placeholder="Dentist Name*" />
                    <input type="email" name="dentist_email" placeholder="Dentist Email*" />
                    <input type="tel" name="dentist_phone" placeholder="Dentist Phone*" />
                    <input type="text" name="practice_name" placeholder="Practice Name" />
                    <input type="text" name="practice_address" className="rform__full" placeholder="Practice Address*" required />
                </div>
            </div>

            <div className="rform__group">
                <div className="rform__legend">Patient Details</div>
                <div className="rform__grid">
                    <input type="text" name="first_name" placeholder="Patient First Name*" />
                    <input type="text" name="last_name" placeholder="Patient Last Name*" />
                    <input type="tel" name="phone" placeholder="Patient Phone*" />
                    <input type="email" name="email" placeholder="Patient Email*" />
                    <div>
                        <p className="rform__q" style={{ marginBottom: "12px", color: "#6E6E6E" }}>Date of Birth</p>
                        <div className="rform__dob">
                            <select name="dob_day"><option value="">Day</option></select>
                            <select name="dob_month"><option value="">Month</option></select>
                            <select name="dob_year"><option value="">Year</option></select>
                        </div>
                    </div>
                    <input type="text" name="guardian" placeholder="Parent or Guardian Name" style={{ alignSelf: "end" }} />
                    <input type="text" name="reason" className="rform__full" placeholder="Reason for Referral" />
                </div>
            </div>

            <p className="rform__filenote">Attach your patient X-rays, images, and reference material files here</p>
            <label className="rform__file">
                <input type="file" multiple />
                <span>Drop files here or,</span>
                <span className="btn btn-outline">Select Files</span>
            </label>

            <div className="rform__submit">
                <button type="submit" className="btn btn-outline">Submit</button>
                <p className="rform__note">For further information about how we use your data, please see our <a href="/privacy-policy">privacy policy</a>.</p>
            </div>
        </form>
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
