import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Form | Medical History Form | Marvel Orthodontics",
  description: "Complete your medical history form before your first visit to Marvel Orthodontics so we can prepare for your appointment and get to know your dental history.",
  alternates: { canonical: "/new-patients/patient-form" },
};

export default function NewPatientsPatientFormPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Medical history form for new patients</h1>
                <p>Please complete the form below before your first visit. It helps us prepare for your appointment and get to know a little about your dental history and needs.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/cta-3.jpg" alt="Patient Form" /></div>
        </div>
    </div>
</section>


<section className="rform">
    <div className="container">
        <form action="#" method="post">
            <div className="rform__group">
                <div className="rform__legend">Patient Details</div>
                <div className="rform__grid">
                    <input type="text" name="given_name" placeholder="Given Name*" required />
                    <input type="text" name="surname" placeholder="Surname" />
                    <div>
                        <p style={{ marginBottom: "12px", color: "#6E6E6E" }}>Date of Birth</p>
                        <div className="rform__dob">
                            <select name="dob_day"><option value="">Day</option></select>
                            <select name="dob_month"><option value="">Month</option></select>
                            <select name="dob_year"><option value="">Year</option></select>
                        </div>
                    </div>
                    <input type="tel" name="mobile" placeholder="Mobile" style={{ alignSelf: "end" }} />
                    <input type="text" name="address" className="rform__full" placeholder="Adress" />
                    <input type="text" name="postcode" placeholder="Postcode" />
                    <input type="email" name="email" placeholder="E-Mail" />
                    <input type="text" name="occupation" placeholder="Occupation" />
                    <input type="text" name="general_dentist" placeholder="General Dentist" />
                    <input type="text" name="dental_practice" className="rform__full" placeholder="General Dental Practice" />
                </div>
            </div>

            <div className="rform__group">
                <div className="rform__legend">Dental History</div>
                <div className="rform__grid">
                    <div className="rform__q">
                        <p>Have you previously worn orthodontic appliances or had orthodontic treatment?</p>
                        <div className="rform__radios"><label className="opt"><input type="radio" name="q1" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="q1" /><span>No</span></label></div>
                    </div>
                    <div className="rform__q">
                        <p>Have you ever had an accident involving teeth or jaw?*</p>
                        <div className="rform__radios"><label className="opt"><input type="radio" name="q2" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="q2" /><span>No</span></label></div>
                    </div>
                    <input type="text" name="q1_details" placeholder="If yes, please give details" />
                    <input type="text" name="q2_details" placeholder="If yes, please give details" />
                    <div className="rform__q">
                        <p>Is there a possibility that you could be pregnant?*</p>
                        <div className="rform__radios"><label className="opt"><input type="radio" name="q3" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="q3" /><span>No</span></label></div>
                    </div>
                    <div className="rform__q">
                        <p>I certify that the above medical history is accurate at this time. If there are future changes, I will inform the practice.</p>
                        <div className="rform__radios"><label className="opt"><input type="radio" name="q4" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="q4" /><span>No</span></label></div>
                    </div>
                </div>
            </div>

            <div className="rform__group">
                <div className="rform__legend">Practice Related</div>
                <p style={{ color: "#6E6E6E", marginBottom: "14px" }}>How did you hear about us?*</p>
                <div className="rform__checks">
                    <label className="opt"><input type="checkbox" name="hear" defaultValue="Dentist" /><span>Dentist</span></label>
                    <label className="opt"><input type="checkbox" name="hear" defaultValue="Google" /><span>Google</span></label>
                    <label className="opt"><input type="checkbox" name="hear" defaultValue="Family/friends" /><span>Family/friends</span></label>
                    <label className="opt"><input type="checkbox" name="hear" defaultValue="Facebook" /><span>Facebook</span></label>
                    <label className="opt"><input type="checkbox" name="hear" defaultValue="Social Media" /><span>Social Media</span></label>
                    <label className="opt"><input type="checkbox" name="hear" defaultValue="Ads" /><span>Ads</span></label>
                    <label className="opt"><input type="checkbox" name="hear" defaultValue="Others" /><span>Others</span></label>
                </div>
                <div className="rform__grid" style={{ marginBottom: "26px" }}>
                    <input type="text" name="hear_details" className="rform__full" placeholder="If yes, please give details" />
                </div>
                <div className="rform__grid">
                    <div className="rform__q">
                        <p>Have any of your family members had treatment with us?</p>
                        <div className="rform__radios"><label className="opt"><input type="radio" name="q5" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="q5" /><span>No</span></label></div>
                    </div>
                    <div className="rform__q">
                        <p>Do you have Private Health Insurance?</p>
                        <div className="rform__radios"><label className="opt"><input type="radio" name="q6" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="q6" /><span>No</span></label></div>
                    </div>
                    <input type="text" name="q5_details" placeholder="Parent/guardian name if under 18 years of age" />
                    <input type="text" name="q6_details" placeholder="If yes, please give details" />
                </div>
            </div>

            <div className="rform__submit">
                <button type="submit" className="btn btn-outline">Submit</button>
                <p className="rform__note">For further information about how we use your data, please see our <a href="/privacy-policy/">privacy policy</a>.</p>
            </div>
        </form>
    </div>
</section>
    </>
  );
}
