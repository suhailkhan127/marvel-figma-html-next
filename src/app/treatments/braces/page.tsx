import type { Metadata } from "next";
import ConsultationForm from "@/components/forms/ConsultationForm";

export const metadata: Metadata = {
  title: "Braces in Sydney, Hurstville & Gordon | Marvel Orthodontics",
  description: "Marvel Orthodontics provides metal and clear braces in Sydney, Hurstville and Gordon, tailoring each treatment plan to give you a beautifully aligned smile.",
  alternates: { canonical: "/treatments/braces" },
};

export default function TreatmentsBracesPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Dental Braces in Sydney, Hurstville and Gordon</h1>
                <p>At Marvel Orthodontics, we specialise in providing braces in Sydney, Hurstville and Gordon, tailoring each treatment plan to suit your unique needs. Whether you're addressing crowding, spacing, or bite issues, braces remain one of the most reliable ways to achieve a beautifully aligned smile.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/treatments-braces/braces-hero.jpg" alt="Dental braces in Sydney" /></div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/treatments-braces/How-do-braces-work.jpg" alt="How do braces work" /></div>
            <div className="split__body">
                <h2 className="sec-head">How do <b>braces work?</b></h2>
                <p>Braces are a highly effective orthodontic solution designed to gradually move your teeth into their ideal positions. Using a combination of brackets and wires, braces apply gentle, consistent pressure to shift your teeth over time. This process not only improves alignment but also enhances your overall oral health.</p>
                <p>At Marvel Orthodontics, we specialise in providing braces in Sydney, Hurstville and Gordon, tailoring each treatment plan to suit your unique needs. Whether you're addressing crowding, spacing, or bite issues, braces remain one of the most reliable ways to achieve a beautifully aligned smile.</p>
            </div>
        </div>
    </div>
</section>


<section className="benefits">
    <div className="container-lg">
        <div className="benefits__card">
            <h2 className="sec-head">Problems braces <b>can treat</b></h2>
            <p className="benefits__intro">Braces are a great option for patients of all ages. This is because braces are very effective at addressing a wide range of orthodontic issues.</p>
            <div className="benefits__grid">
                <div className="bitem"><h5>Crooked teeth</h5><p>Crooked or overcrowded teeth can be gradually guided into a straighter, healthier position.</p></div>
                <div className="bitem"><h5>Irregular spacing</h5><p>Braces close and correct irregular spacing in between teeth for an even smile.</p></div>
                <div className="bitem"><h5>Irregular bites</h5><p>Overbite, underbite and crossbite issues can be corrected with braces.</p></div>
                <div className="bitem"><h5>Protruding teeth</h5><p>Protruding upper teeth can be brought back into a natural, aligned position.</p></div>
                <div className="bitem"><h5>Asymmetry</h5><p>Braces help address asymmetry to create a more balanced smile.</p></div>
            </div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split split--rev">
            <div className="split__media"><img src="/images/treatments-braces/braces-2.jpg" alt="What to expect during treatment with braces" /></div>
            <div className="split__body">
                <h2 className="sec-head">What to expect<br /><b>during treatment with braces</b></h2>
                <p>Before starting your braces journey, we'll conduct a thorough assessment of your smile to design a treatment plan tailored to your specific needs. Once your braces are fitted, you'll visit one of our Sydney practices - either in Hurstville or Gordon - every four to eight weeks for adjustments and to monitor your progress. This ensures your treatment stays on track, helping you achieve a beautifully aligned smile.</p>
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
            <h2 className="sec-head">Types of <b>braces</b></h2>
            <p className="ifaq__intro">Marvel Orthodontics in Sydney offers a range of braces to suit your needs. At your initial consultation we can talk you through the options best suited to your smile.</p>
            <div className="acc">
                <div className="acc__item">
                    <button className="acc__q">Metal braces <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Metal braces tend to be what most people think of when they think of orthodontic treatment. These braces consist of small metal brackets attached to your individual teeth with an archwire connecting them. Metal braces are an effective treatment for major and minor orthodontic cases. At your initial consultation with us we can talk you through your treatment options, and if metal braces are one of them, we will explain further how this method works.</p></div>
                </div>
                <div className="acc__item open">
                    <button className="acc__q">Clear braces <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Clear braces are a discreet orthodontic treatment option which work the same way as traditional metal braces do. The difference is that clear braces use tooth-coloured brackets that blend in beautifully with the colour of your smile. Clear braces are a popular choice among our adult patients across Sydney because it is not immediately obvious that you are wearing braces. This is particularly beneficial for many patients in client-facing jobs.</p></div>
                </div>
            </div>
        </div>
    </div>
</section>


<section className="container-lg section">
    <div className="split bgcolor">
        <div className="split__media"><img src="/images/treatments-braces/brace-3.jpg" alt="How to look after your braces" /></div>
        <div className="split__body">
            <h2 className="sec-head">How to look<br /><b>after your braces</b></h2>
            <p>Patients with braces must follow a strict oral hygiene routine. Gently brush each bracket and floss between them to remove food particles and prevent plaque buildup. Neglecting proper hygiene can lead to an increased risk of cavities and permanent white spots on your teeth.</p>
            <p>On the day your braces are fitted, we will provide detailed guidance on what foods to avoid. Generally, it's best to steer clear of sticky and hard foods, such as bubblegum and popcorn, as these can damage or dislodge your brackets.</p>
        </div>
    </div>

</section>


<section className="treat section">
    <div className="container">
        <div className="treat__head">
            <h2 className="sec-head"><b>Treatments</b></h2>
            <p className="lead">Marvel Orthodontics takes pride in staying at the cutting edge of orthodontic advancements. We offer the latest orthodontic options at affordable price points so the whole family has something to smile about.</p>
        </div>
        <div className="treat__grid">
            <a href="/treatments/invisalign" className="tcard"><img src="/images/cta-1.jpg" alt="Invisalign" /><div className="tcard__body"><h3>Invisalign</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments/spark-aligners" className="tcard"><img src="/images/cta-2.jpg" alt="Spark Aligners" /><div className="tcard__body"><h3>Spark Aligners</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments/braces" className="tcard"><img src="/images/cta-3.jpg" alt="Braces" /><div className="tcard__body"><h3>Braces</h3><span className="btn btn-outline-white">Discover</span></div></a>
            <a href="/treatments/child-orthodontics" className="tcard"><img src="/images/cta-4.jpg" alt="Children Orthodontics" /><div className="tcard__body"><h3>Children Orthodontics</h3><span className="btn btn-outline-white">Discover</span></div></a>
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
                    <h2>Book your orthodontic <b>consultation today</b></h2>
                    <p>Ready to transform your smile? Visit Marvel Orthodontics in Gordon or Hurstville, Sydney to discover the best braces option for you. Book your consultation now and take the first step towards a confident, beautifully aligned smile!</p>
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
                    <p>Visit Marvel Orthodontics in Gordon or Hurstville, Sydney to discover the best braces option for you.</p>
                </div>
                <ConsultationForm variant="rform" pageName="treatments/braces" thanks="/thank-you" submitLabel="Book a Consultation" />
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
            <img src="/images/treatments-braces/marvel_insta-01.jpg" alt="" /><img src="/images/treatments-braces/marvel_insta-02.jpg" alt="" /><img src="/images/treatments-braces/marvel_insta-03.jpg" alt="" /><img src="/images/treatments-braces/marvel_insta-04.jpg" alt="" /><img src="/images/treatments-braces/marvel_insta-05.jpg" alt="" />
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
