import type { Metadata } from "next";
import PatientForm from "@/components/forms/PatientForm";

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
        <PatientForm />
    </div>
</section>
    </>
  );
}
