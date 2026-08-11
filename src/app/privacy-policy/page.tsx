import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Marvel Orthodontics",
  description: "Privacy Policy for Marvel Orthodontics.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section legal">
      <div className="container">
        <h1 className="sec-head">Privacy Policy</h1>

        <p>This privacy policy sets out how Marvel Orthodontics uses and protects any information that you provide when you use this website. We are committed to ensuring that your privacy is protected. This policy became effective on July 4, 2023, and may be updated from time to time.</p>

        <h2>What we collect</h2>
        <p>We may collect the following information:</p>
        <ul>
          <li>Name and contact details, including address, email and phone number</li>
          <li>Employment information, such as your organisation and job title</li>
          <li>Demographic data, such as location, age and gender</li>
          <li>Preferences and interests</li>
          <li>Survey and offer-related information</li>
        </ul>
        <p>For treatment patients, we may also collect:</p>
        <ul>
          <li>Health information, including referrals, dental and medical history, consultations and treatments</li>
          <li>Medicare and health fund details</li>
          <li>Billing and account information</li>
        </ul>

        <h2>What we do with the information we gather</h2>
        <p>We require this information to understand your needs and provide you with a better service, and in particular for the following reasons:</p>
        <ul>
          <li>To provide our services and treatments</li>
          <li>To manage the practice</li>
          <li>To improve our products and services</li>
          <li>To send promotional communications via email</li>
          <li>To conduct market research</li>
          <li>To customise your website experience</li>
        </ul>

        <h2>Security</h2>
        <p>We take all reasonable and appropriate steps to ensure that your personal information is protected against misuse, interference and loss, and unauthorised access. Data is retained only as required by law; thereafter, it is de-identified or destroyed.</p>

        <h2>How we use cookies</h2>
        <p>Cookies help us analyse web traffic and tailor the website experience to your needs. You can choose to decline cookies in your browser settings, though this may limit your ability to use some features of the website.</p>

        <h2>Links to other websites</h2>
        <p>Our website may contain links to other websites of interest. Marvel Orthodontics is not responsible for the content or privacy practices of any third-party websites linked from our site.</p>

        <h2>Controlling your personal information</h2>
        <ul>
          <li>You may opt out of direct marketing when completing forms on our website</li>
          <li>You may email reception@marvelorthodontics.com.au to change your preferences</li>
          <li>You may request details of the personal information we hold (identity verification is required, and a fee may apply)</li>
          <li>You may ask us to correct any information that is inaccurate</li>
        </ul>
        <p>We will not share your personal information with third parties without your permission or unless required to do so by law.</p>

        <h2>Complaints</h2>
        <p>Written complaints should be submitted to the practice. If you are not satisfied with our response, your complaint can be escalated to the Office of the Australian Information Commissioner.</p>

        <h2>Contact Us</h2>
        <p>Marvel Orthodontics<br />Ground Floor, 774 Pacific Hwy, Gordon NSW 2072<br />Email: reception@marvelorthodontics.com.au<br />Phone: (02) 9570 8804</p>
      </div>
    </section>
  );
}
