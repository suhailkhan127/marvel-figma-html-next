import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Female-Led Orthodontic Clinic | Marvel Orthodontics",
  description:
    "At Marvel Orthodontics, our mission is to create smiles by providing the best patient experience through personalised care and treatment excellence.",
  alternates: {
    canonical: "https://www.marvelorthodontics.com.au/about-us",
  },
};

export default function AboutUsPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>About Us</h1>
                <p>At Marvel Orthodontics, our mission is to create smiles by providing the best patient experience through personalised care and treatment excellence. We are a specialist practice treating patients of all ages across Gordon, Turramurra, Killara, Pymble, St Ives, Hurstville and surrounding areas.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/about-us/about-us.jpg" alt="About Marvel Orthodontics" /></div>
        </div>
    </div>
</section>


<section className="team-page">
    <div className="container-lg">
        <div className="team-page__grid">
            <div className="tpcard">
                <img className="tpcard__img" src="/images/about-us/Meet-our-orthodontists-cta.jpg" alt="Meet Our Orthodontists" />
                <div className="tpcard__body">
                    <h3>Meet Our Orthodontists</h3>
                    <p>Our Specialist Orthodontists are experts in orthodontics, who will tailor your treatment plan to your individual needs to help you create your dream smile.</p>
                    <a href="/about-us/meet-our-orthodontists" className="btn btn-outline">Discover More</a>
                </div>
            </div>
            <div className="tpcard">
                <img className="tpcard__img" src="/images/about-us/Meet-our-team-cta.jpg" alt="Meet Our Team" />
                <div className="tpcard__body">
                    <h3>Meet Our Team</h3>
                    <p>Our highly specialised and professional team want to get to know you, understand your goals, answer your questions, and address any concerns you may have. They genuinely care about each and every one of our patients.</p>
                    <a href="/about-us/meet-our-team" className="btn btn-outline">Discover More</a>
                </div>
            </div>
            <div className="tpcard">
                <img className="tpcard__img" src="/images/about-us/our-community.jpg" alt="Our Community" />
                <div className="tpcard__body">
                    <h3>Our Community</h3>
                    <p>Learn how we give back to our community at Marvel Orthodontics.</p>
                    <a href="/about-us/our-community" className="btn btn-outline">Discover More</a>
                </div>
            </div>
        </div>
    </div>
</section>


<section className="follow">
    <div className="container">
        <div className="follow__head">
            <h2 className="sec-head">Follow <b>Us</b></h2>
            <p className="lead">Keep up with our friendly team on social media!</p>
        </div>
        <div className="follow__grid">
            <img src="/images/insta-1.jpg" alt="" /><img src="/images/insta-2.jpg" alt="" /><img src="/images/insta-3.jpg" alt="" /><img src="/images/insta-4.jpg" alt="" /><img src="/images/insta-5.jpg" alt="" />
        </div>
        <div className="follow__foot">
            <a href="#" className="btn btn-outline"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 3h4a1 1 0 011 1v3h-3v2h3l-.5 3H15v7h-3v-7H9V9h3V6a3 3 0 013-3z" /></svg>Follow Us on Facebook</a>
            <a href="#" className="btn btn-outline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>Follow Us on Instagram</a>
            <div className="nav-arrows">
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg></a>
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
            </div>
        </div>
    </div>
</section>
    </>
  );
}
