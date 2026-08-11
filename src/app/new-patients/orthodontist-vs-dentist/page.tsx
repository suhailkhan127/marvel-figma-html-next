import type { Metadata } from "next";
import ConsultationForm from "@/components/forms/ConsultationForm";

export const metadata: Metadata = {
  title: "Orthodontist vs Dentist | NSW Specialist Orthodontists | Marvel Orthodontics",
  description: "Learn the difference between an orthodontist and a dentist, and why a Specialist Orthodontist is the safest choice for straightening your smile.",
  alternates: { canonical: "/new-patients/orthodontist-vs-dentist" },
};

export default function NewPatientsOrthodontistVsDentistPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Orthodontist vs dentist</h1>
                <p>Orthodontists and dentists both play important roles in the health of your smile. But what are those roles? Discover how our Specialist Orthodontists work together with general dentists to ensure your smile is beautiful and healthy.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/new-patients-orthodontist-vs-dentist/ortho-vs-dentist-1.jpg" alt="Orthodontist vs dentist" /></div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/new-patients-orthodontist-vs-dentist/ortho-vs-dentist-2.jpg" alt="What's the difference between an orthodontist and dentist?" /></div>
            <div className="split__body">
                <h2 className="sec-head">What's the difference between an <b>orthodontist and dentist?</b></h2>
                <p>A Specialist Orthodontist is a Doctor of Dental Surgery who has completed a minimum of three years of post-graduate training and holds a Master of Orthodontics (MOrth), and is a member of professional orthodontic bodies such as the Australian Society of Orthodontists (ASO).</p>
                <p>Orthodontists fit orthodontic appliances such as braces and Invisalign aligners. Some general dentists may fit braces and Invisalign, but they are not specialists in orthodontics.</p>
                <p>A general dentist provides six-month check ups, fillings and extractions, cleaning and polishing, and advises on the overall oral health of your teeth and gums.</p>
            </div>
        </div>
    </div>
</section>


<section className="benefits">
    <div className="container-lg">
        <div className="benefits__card">
            <h2 className="sec-head">What sets an orthodontist <b>apart</b></h2>
            <p className="benefits__intro">Here is how a Specialist Orthodontist's experience and training compares.</p>
            <div className="benefits__grid">
                <div className="bitem"><h5>Tooth movement experts</h5><p>Is specifically trained in the movement of teeth and bite issues.</p></div>
                <div className="bitem"><h5>Full facial assessment</h5><p>Recommends and treats patients after assessing your overall facial profile.</p></div>
                <div className="bitem"><h5>Latest technology</h5><p>Uses the latest in orthodontic technology for the benefit of patients.</p></div>
                <div className="bitem"><h5>Ongoing training</h5><p>Attends regular training on developments in the orthodontic industry.</p></div>
                <div className="bitem"><h5>TIO Network member</h5><p>Is a member of The Invisible Orthodontist (TIO) Network, demonstrating further commitment to invisible orthodontic treatment.</p></div>
            </div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split split--rev">
            <div className="split__media"><img src="/images/new-patients-orthodontist-vs-dentist/ortho-vs-dentist-3.jpg" alt="Qualifications of an orthodontist" /></div>
            <div className="split__body">
                <h2 className="sec-head">Qualifications of an<br /><b>orthodontist</b></h2>
                <p>Orthodontics is a specialised branch of dentistry. To become a Specialist Orthodontist, one must first complete general dental training, followed by at least two years of vocational training and an additional three years of postgraduate study focused on orthodontics.</p>
                <p>Only after completing this rigorous education and training can a Specialist Orthodontist assess the overall alignment of your teeth, jaws, and facial symmetry to develop a personalised treatment plan.</p>
                <p>Dentists who have not undergone this extensive training are not considered specialists in orthodontics; they can only claim to have a 'special interest' in the field.</p>
            </div>
        </div>
    </div>
</section>


<section className="videoband">
    <div className="container-lg">
        <div className="videoband__inner" style={{ backgroundImage: "url('/images/video-img.jpg')" }}>
            <a href="#" className="videoplay">
                <span className="videoplay__btn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
                <span>Play Video</span>
            </a>
        </div>
    </div>
</section>


<section className="ifaq">
    <div className="container-lg">
        <div className="ifaq__card">
            <h2 className="sec-head">Invisalign <b>FAQ</b></h2>
            <p className="ifaq__intro">Have a question about treatment, costs or getting started? Our friendly team is always happy to help.</p>
            <div className="acc">
                <div className="acc__item">
                    <button className="acc__q">Will my teeth be straight after treatment? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Yes — once your treatment plan is complete and you wear your retainers as directed, your teeth will be straightened to the position mapped out in your personalised plan.</p></div>
                </div>
                <div className="acc__item open">
                    <button className="acc__q">How do I look after my aligners? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>The best way to clean your aligners is by brushing and rinsing them in lukewarm water and using special cleaning tablets. After eating it is important that you brush your teeth before you re-insert your aligners. This has two benefits; it keeps your teeth clean and stops food discolouring the aligners.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Is Invisalign treatment painful? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Invisalign is a gentle treatment. You may feel mild pressure for a day or two when switching to a new set of aligners — this is normal and shows the aligners are working.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">What should I do if I lose or break an aligner? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Contact our clinic as soon as possible. In most cases we'll advise you to move to your next set of aligners or wear your previous set while we arrange a replacement.</p></div>
                </div>
            </div>
        </div>
    </div>
</section>


<section className="container-lg section">
    <div className="split bgcolor">
        <div className="split__media"><img src="/images/new-patients-orthodontist-vs-dentist/ortho-vs-dentist-4.jpg" alt="The Invisible Orthodontist Network" /></div>
        <div className="split__body">
            <h2 className="sec-head">The Invisible<br /><b>Orthodontist Network</b></h2>
            <p>At Marvel Orthodontics, we are members of The Invisible Orthodontist network (TIO). This is a worldwide network of orthodontists dedicated to providing patients with the best orthodontic outcomes through the use of invisible techniques.</p>
            <p>Because we stay at the cutting edge of invisible treatments, we are highly experienced in both Invisalign® treatment and Spark treatment.</p>
            <p>We attend regular continuing education to ensure we provide the best experience and results for our patients.</p>
        </div>
    </div>

</section>


<section className="treat section">
    <div className="container">
        <div className="treat__head">
            <h2 className="sec-head"><b>Treatments</b></h2>
            <p className="lead">At Marvel Orthodontics, we combine specialist expertise with a warm, personalised approach — helping patients of all ages across our Gordon and Hurstville clinics achieve healthy, confident smiles.</p>
        </div>
        <div className="treat__grid">
            <a href="/treatments" className="tcard"><img src="/images/cta-1.jpg" alt="Invisalign" /><div className="tcard__body"><h3>Invisalign</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments" className="tcard"><img src="/images/cta-2.jpg" alt="Spark Aligners" /><div className="tcard__body"><h3>Spark Aligners</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments" className="tcard"><img src="/images/cta-3.jpg" alt="Braces" /><div className="tcard__body"><h3>Braces</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments" className="tcard"><img src="/images/cta-4.jpg" alt="Children Orthodontics" /><div className="tcard__body"><h3>Children Orthodontics</h3><span className="btn btn-outline-white">Discover</span></div></a>
        </div>
        <div className="treat__foot">
            <a href="/treatments" className="btn btn-outline">Discover More</a>
            <div className="nav-arrows">
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg></a>
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
            </div>
        </div>
    </div>
</section>

 
<section className="smiles section container-lg" id="smiles">
    <div className="container">
        <div className="smiles__head">
            <h2 className="sec-head">Marvellous <b>Smiles</b></h2>
            <p className="lead">At Marvel Orthodontics, we combine specialist expertise with a warm, personalised approach — helping patients of all ages across our Gordon and Hurstville clinics achieve healthy, confident smiles.</p>
        </div>
        <div className="smiles__grid">
            
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>Treatment</span><strong>Spark Aligners</strong></div>
                    <div><span>Duration</span><strong>12 Months</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>Treatment</span><strong>Children Orthodontics</strong></div>
                    <div><span>Duration</span><strong>24 Months</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>Treatment</span><strong>Invisalign</strong></div>
                    <div><span>Duration</span><strong>24 Months</strong></div>
                </div>
            </div>
        </div>
        <div className="smiles__foot">
            <a href="#" className="btn btn-outline">Discover More</a>
            <div className="nav-arrows">
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg></a>
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
            </div>
        </div>
    </div>
</section>


<section className="reviews">
    <div className="container">
        <div className="reviews__head">
            <h2 className="sec-head">Have a look at our <b>latest reviews</b></h2>
            <p className="lead">At Marvel Orthodontics, we combine specialist expertise with a warm, personalised approach — helping patients of all ages across our Gordon and Hurstville clinics achieve healthy, confident smiles.</p>
        </div>
        <div className="reviews__grid">
            <div className="review">
                <div className="review__stars"><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /></div>
                <p>Our team takes the time to understand your goals and design a treatment plan that fits your smile, your lifestyle and your budget.</p>
                <div className="review__author"><img src="/images/team-2.jpg" alt="" />Roosevelt Dare</div>
            </div>
            <div className="review">
                <div className="review__stars"><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /></div>
                <p>From your first consultation to the day your braces or aligners come off, we are with you at every step of your smile journey.</p>
                <div className="review__author"><img src="/images/team-1.jpg" alt="" />Desiree Spinka</div>
            </div>
            <div className="review">
                <div className="review__stars"><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /></div>
                <p>Modern, comfortable treatment options for children, teens and adults — delivered by experienced specialist orthodontists.</p>
                <div className="review__author"><img src="/images/team-3.jpg" alt="" />Herman Macejkovic</div>
            </div>
            <div className="review">
                <div className="review__stars"><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /><img src="/images/icons/stars-icon.svg" alt="" /></div>
                <p>We are proud to create marvellous smiles for families right across Sydney.</p>
                <div className="review__author"><span className="review__ini">Y</span>Yvette Abbott</div>
            </div>
        </div>
    </div>
</section>



<section className="team">
    <div className="container">
        <div className="team__head">
            <h2 className="sec-head">Meet <b>the Team</b></h2>
            <p className="lead">Our specialist orthodontists combine years of experience with a genuine, caring approach to every patient.</p>
        </div>
        <div className="team__grid">
            <div className="tmcard"><img src="/images/team-1.jpg" alt="Dr. Jessica Li" /><div className="tmcard__body"><h3>Dr. Jessica Li</h3><div className="role">Orthodontist</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div></div>
            <div className="tmcard"><img src="/images/team-2.jpg" alt="Patrick" /><div className="tmcard__body"><h3>Patrick</h3><div className="role">Practice Manager</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div></div>
            <div className="tmcard"><img src="/images/team-3.jpg" alt="Leah" /><div className="tmcard__body"><h3>Leah</h3><div className="role">Dental Assistant</div><a href="#">Discover More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a></div></div>
        </div>
        <div className="team__foot">
            <a href="/about-us/meet-our-team" className="btn btn-outline">Discover More</a>
            <div className="nav-arrows">
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg></a>
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
            </div>
        </div>
    </div>
</section>


<div className="section">
    <section className="sbs_costs container-lg " style={{ backgroundImage: "url(/images/bg-costs.jpg)" }}>
        <div className="flex cnt">
            <div className="img">
                <img data-src="/images/sbs-5.png" alt="" src="/images/sbs-5.png" />
            </div>
            <div className="txt-wrap">
                <div className="txt">
                    <h3>Costs</h3>
                    <h2>Payment options</h2>
                    <p>At The Marvel Orthodontic Clinic, we offer the following payment options:</p>
    
                    <div className="icon_bar row">
                        <div className="col-6">
                            <div className="cost"><img src="/images/icons/cost-icon-1.svg" alt="" title="" /></div>
                            <p>Discounts for <strong>upcoming payments </strong></p>
                        </div>
                        <div className="col-6">
                            <div className="cost"><img src="/images/icons/cost-icon-2.svg" alt="" title="" /></div>
                            <p>Family <strong>discounts</strong></p>
                        </div>
                        <div className="col-6">
                            <div className="cost"><img src="/images/icons/cost-icon-3.svg" alt="" title="" /></div>
                            <p>Flexible interest-free <strong>payment options</strong></p>
                        </div>
                        <div className="col-6">
                            <div className="cost"><img src="/images/icons/cost-icon-4.svg" alt="" title="" /></div>
                            <p>affordable <strong>monthly payment</strong></p>
                        </div>
                    </div>
    
                    <a href="/cost" className="btn btn-outline">DISCOVER MORE</a>
                </div>
            </div>
        </div>
    </section>
</div>


<section className="blog container-lg">
    <div className="">
        <div className="blog__card">
        <div className="blog__head">
            <h2 className="sec-head"><b>Blog</b></h2>
            <p className="lead">At Marvel Orthodontics, we combine specialist expertise with a warm, personalised approach — helping patients of all ages across our Gordon and Hurstville clinics achieve healthy, confident smiles.</p>
        </div>
        <div className="blog__grid">
            <a href="/about-us/blog" className="bcard">
                <img className="bcard__img" src="/images/blog-1.jpg" alt="" />
                <h3>Specialist orthodontic care, tailored to you.</h3>
                <p>At Marvel Orthodontics, we combine specialist expertise with a warm, personalised approach — helping patients of all ages across our Gordon and Hurstville clinics achieve healthy, confident smiles.</p>
                <span className="bcard__more">Read More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></span>
            </a>
            <a href="/about-us/blog" className="bcard">
                <img className="bcard__img" src="/images/blog-2.jpg" alt="" />
                <h3>Specialist orthodontic care, tailored to you.</h3>
                <p>At Marvel Orthodontics, we combine specialist expertise with a warm, personalised approach — helping patients of all ages across our Gordon and Hurstville clinics achieve healthy, confident smiles.</p>
                <span className="bcard__more">Read More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></span>
            </a>
        </div>
        <div className="blog__foot">
            <a href="/about-us/blog" className="btn btn-outline">Discover More</a>
            <div className="nav-arrows">
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg></a>
                <a href="#" className="nav-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
            </div>
        </div>
        </div>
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
                    <h2>Book an orthodontic <b>consultation today</b></h2>
                    <p>See what our Specialist Orthodontists can do for your smile during your one-on-one consultation with them in Gordon or Hurstville.</p>
                    <a href="/book-a-consultation" className="btn btn-two">BOOK A CONSULTATION</a>
                </div>
            </div>
        </div>
    </section>
</div>


<div className="container-lg section">
    <section className="sbs_form" style={{ backgroundImage: "url(/images/bg-form.jpg)" }}>
        <div className="flex cnt">
            <div className="img">
                <img data-src="/images/sbs-6.png" alt="" src="/images/sbs-6.png" />
            </div>
            <div className="txt-wrap">
                <div className="txt">
                    <h2>Book A Consultation</h2>
                    <p>You don't have to with Invisalign! Here at Marvel Orthodontics,</p>
                </div>
                <ConsultationForm variant="rform" pageName="new-patients/orthodontist-vs-dentist" thanks="/thank-you" submitLabel="Book a Consultation" />
            </div>
        </div>
    </section>
</div>


<section className="follow">
    <div className="container">
        <div className="follow__head">
            <h2 className="sec-head">Follow <b>Us</b></h2>
            <p className="lead">Keep up with our friendly team on social media!</p>
        </div>
        <div className="follow__grid">
            <img src="/images/new-patients-orthodontist-vs-dentist/marvel_insta-01.jpg" alt="" /><img src="/images/new-patients-orthodontist-vs-dentist/marvel_insta-02.jpg" alt="" /><img src="/images/new-patients-orthodontist-vs-dentist/marvel_insta-03.jpg" alt="" /><img src="/images/new-patients-orthodontist-vs-dentist/marvel_insta-04.jpg" alt="" /><img src="/images/new-patients-orthodontist-vs-dentist/marvel_insta-05.jpg" alt="" />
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
