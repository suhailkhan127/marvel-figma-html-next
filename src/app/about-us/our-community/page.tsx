import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Community | Local Charities | Marvel Orthodontics",
  description:
    "At Marvel Orthodontics, we believe a marvellous smile goes beyond the treatment room. Through financial support, volunteering and educational outreach, we proudly contribute to causes that matter.",
  alternates: {
    canonical: "https://www.marvelorthodontics.com.au/about-us/our-community",
  },
};

export default function AboutUsOurCommunityPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Our Community</h1>
                <p>At Marvel Orthodontics, we believe that a marvellous smile goes beyond the treatment room. We believe that by supporting local initiatives, we can help create brighter futures and stronger connections.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/about-us-our-community/Marvel-Orthodontics-1.jpg" alt="Marvel Orthodontics in the community" /></div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/about-us-our-community/Marvel-Orthodontics-4.jpg" alt="Marvel Orthodontics giving back" /></div>
            <div className="split__body">
                <h2 className="sec-head">Giving back to <b>our community</b></h2>
                <p>Through financial support, volunteering, and educational outreach, we proudly contribute to causes that matter.</p>
                <p>From local schools to community events, we're dedicated to spreading smiles—on and off the treatment chair.</p>
            </div>
        </div>
    </div>
</section>


<section className="benefits">
    <div className="container-lg">
        <div className="benefits__card">
            <h2 className="sec-head">Our community <b>initiatives</b></h2>
            <p className="benefits__intro">From local schools to community events, we're proud to support the causes that matter to the families we care for. Here are some of the initiatives we're involved in.</p>
            <div className="benefits__grid">
                <div className="bitem"><h5>Sydney Children's Hospital Christmas Toy Drive</h5><p>Making a difference in children's lives lights us up. Through the Sydney Children's Hospital Christmas Toy Drive, we help brighten the holidays for children facing tough challenges. Each gift is a token of love and support from our patients and staff, and we're honoured to bring a smile to their faces during this special time of year.</p></div>
                <div className="bitem"><h5>Levi's Project's Chrissy Trees for a Cause</h5><p>We sponsor and volunteer for Levi's Project's Chrissy Trees for a Cause, helping raise funds for paediatric brain cancer research through the sale of Christmas trees.</p></div>
                <div className="bitem"><h5>Supporting Local Schools and Families</h5><p>We proudly contribute to the Abbotsleigh Foundation, Normanhurst Public's Family Fun Day, and the St Ives Public School Auction.</p></div>
                <div className="bitem"><h5>Partnering with Smiles2U</h5><p>We support Smiles2U through sponsorship that funds care packages for children and families in hospitals.</p></div>
            </div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split split--rev">
            <div className="split__media"><img src="/images/about-us-our-community/Supporting-Local-Schools-and-Families.jpg" alt="Supporting local schools and families" /></div>
            <div className="split__body">
                <h2 className="sec-head">Supporting local<br /><b>schools and families</b></h2>
                <p>We love being part of the communities we serve. Marvel Orthodontics proudly contributes to the Abbotsleigh Foundation, Normanhurst Public's Family Fun Day, and the St Ives Public School Auction.</p>
                <p>By backing local schools and family events, we help create brighter futures and stronger connections close to home.</p>
            </div>
        </div>
    </div>
</section>


<section className="container-lg section">
    <div className="split bgcolor">
        <div className="split__media"><img src="/images/about-us-our-community/Want-to-learn-more.jpg" alt="Want to learn more" /></div>
        <div className="split__body">
            <h2 className="sec-head">Want to<br /><b>learn more?</b></h2>
            <p>We're always looking to connect with local organisations and causes that share our passion for community.</p>
            <p>If you'd like to partner with us or learn more about our community initiatives, we'd love to hear from you.</p>
            <p>Get in touch at <a href="mailto:community@marvelorthodontics.com.au">community@marvelorthodontics.com.au</a>.</p>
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
