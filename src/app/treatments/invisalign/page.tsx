import type { Metadata } from "next";
import ConsultationForm from "@/components/forms/ConsultationForm";

export const metadata: Metadata = {
  title: "Invisalign® in Sydney & Hurstville | Marvel Orthodontics",
  description: "Invisalign® treatment at Marvel Orthodontics in Sydney offers a virtually invisible way to straighten your smile with clear, removable aligners.",
  alternates: { canonical: "/treatments/invisalign" },
};

export default function TreatmentsInvisalignPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Straighten Your Smile with Invisalign® in Sydney</h1>
                <p>Want to straighten your smile discreetly? Invisalign® treatment at Marvel Orthodontics in Sydney offers a virtually invisible way to achieve a beautifully aligned smile. These clear aligners work without metal brackets or wires, so you can transform your smile with confidence - no one will even notice!</p>
            </div>
            <div className="inset-hero__media"><img src="/images/treatments-invisalign/invisalign-1.jpg" alt="Straighten Your Smile with Invisalign in Sydney" /></div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/treatments-invisalign/sbs-2.jpg" alt="Invisalign aligner" /></div>
            <div className="split__body">
                <h2 className="sec-head">What is <b>Invisalign® treatment?</b></h2>
                <p>Invisalign® treatment is a modern and discreet way to straighten your teeth using a series of custom-made clear aligners. These aligners are designed specifically for your unique smile and are virtually invisible - perfect for busy parents, professionals, and teens who want to keep their orthodontic journey private.</p>
                <p>One of the biggest advantages of Invisalign® aligners is their removability. Whether you're enjoying meals with your family, attending a meeting, or helping your kids with their schoolwork, you can take them out as needed. Just be sure to wear them for the recommended 22 hours a day to stay on track with your treatment.</p>
                <p>At Marvel Orthodontics in Sydney, with practices in Hurstville and Gordon, we'll guide you through every step of your Invisalign® journey to ensure a seamless and effective treatment experience.</p>
            </div>
        </div>
    </div>
</section>


<section className="benefits">
    <div className="container-lg">
        <div className="benefits__card">
            <h2 className="sec-head">Key benefits of <b>Invisalign® treatment</b></h2>
            <p className="benefits__intro">This innovative system features a series of clear, custom-made aligners that gradually move teeth to a new improved position. It is an attractive option for adults and teenagers who may feel self-conscious about sporting more obvious metal braces with their unsightly brackets and wires.</p>
            <div className="benefits__grid">
                <div className="bitem"><h5>Discreet</h5><p>Invisalign® aligners are virtually invisible so no one needs to know about your treatment.</p></div>
                <div className="bitem"><h5>Convenient</h5><p>You can switch to a new set of aligners from home instead of coming in for regular adjustment appointments.</p></div>
                <div className="bitem"><h5>Removable</h5><p>You can take your aligners out for meals, important events, and brushing and flossing.</p></div>
                <div className="bitem"><h5>Versatile</h5><p>Invisalign® aligners can be used to treat orthodontic issues from simple to complex in patients of all ages.</p></div>
                <div className="bitem"><h5>Comfortable</h5><p>The smooth plastic of the aligners won't irritate the inside of your mouth.</p></div>
            </div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split split--rev">
            <div className="split__media"><img src="/images/treatments-invisalign/How-does-Invisalign_r_-work.jpg" alt="How does Invisalign treatment work" /></div>
            <div className="split__body">
                <h2 className="sec-head">How does Invisalign®<br /><b>treatment work?</b></h2>
                <p>At Marvel Orthodontics, your Invisalign® journey starts with precision. When you come into our Hurstville or Gordon practice, our team will take photographs, X-rays, and digital scans of your teeth to create a custom treatment plan tailored to your unique smile. This plan is then sent to the lab, where your bespoke aligners are carefully crafted.</p>
                <p>Once your aligners are ready, you'll receive several sets at a time, each designed to gradually guide your teeth into alignment. Simply switch to the next set of aligners every one to two weeks from the comfort of your home, and watch your smile transform. With our expert care and flexible support, Invisalign® treatment has never been easier for families and professionals in Sydney!</p>
            </div>
        </div>
    </div>
</section>


<section className="videoband">
    <div className="container-lg">
        <div className="videoband__inner" style={{ backgroundImage: "url('/images/treatments-invisalign/video-img.jpg')" }}>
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
            <h2 className="sec-head">Types of <b>Invisalign® treatment</b></h2>
            <p className="ifaq__intro">Marvel Orthodontics offers a range of Invisalign® treatment options in Sydney, tailored to your needs and the complexity of your case.</p>
            <div className="acc">
                <div className="acc__item">
                    <button className="acc__q">Invisalign® Comprehensive <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>This is the full version of Invisalign® treatment used to fix moderate to major orthodontic problems. It is used to treat both teens and adults and usually takes between 12 - 24 months to complete.</p></div>
                </div>
                <div className="acc__item open">
                    <button className="acc__q">Fast Invisalign® treatment <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>There are two treatment options for minor orthodontic cases affecting the front six teeth. Invisalign® Lite can get great results in as little as six months; Invisalign® Express uses the same method but can get results in as little as three months.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Invisalign® First <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>This version of Invisalign® treatment is designed for children. At Marvel Orthodontics we encourage children to come in for an early orthodontic consultation. If, at this consultation, they present signs of potential orthodontic issues, we can take a proactive approach and provide some preliminary treatment using Invisalign® First aligners.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Is Invisalign® treatment right for me? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Invisalign® aligners can be used to treat orthodontic issues from simple to complex in patients of all ages. Book a free Invisalign® assessment at our Hurstville or Gordon practice to find out if it is the perfect fit for you.</p></div>
                </div>
            </div>
        </div>
    </div>
</section>


<section className="container-lg section">
    <div className="split bgcolor">
        <div className="split__media"><img src="/images/treatments-invisalign/sbs-4.jpg" alt="How to look after your Invisalign aligners" /></div>
        <div className="split__body">
            <h2 className="sec-head">How to look<br /><b>after your Invisalign® aligners</b></h2>
            <p>To experience the best results, you will need to wear your aligners for most of each day of treatment. Every morning, we advise that you take your aligners out and thoroughly clean both your teeth and aligners.</p>
            <p>You need to remove your aligners throughout the day to eat. Just be sure to wash them out with water before putting them back in again. When possible, brush your teeth or wash your mouth out with water before putting your aligners back on.</p>
            <p>When not wearing your aligners, make sure to place them in their designated case so they don't become lost or damaged.</p>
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
                    <h2>Achieve your dream smile <b>in secret!</b></h2>
                    <p>Ready to transform your smile discreetly? Book a free Invisalign® assessment at either of our two practices in Sydney, conveniently located in Hurstville and Gordon, and discover if Invisalign® treatment is the perfect fit for you.</p>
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
                    <p>Book a free Invisalign® assessment at either of our two practices in Sydney.</p>
                </div>
                <ConsultationForm variant="rform" pageName="treatments/invisalign" thanks="/thank-you" submitLabel="Book a Consultation" />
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
            <img src="/images/treatments-invisalign/marvel_insta-01.jpg" alt="" /><img src="/images/treatments-invisalign/marvel_insta-02.jpg" alt="" /><img src="/images/treatments-invisalign/marvel_insta-03.jpg" alt="" /><img src="/images/treatments-invisalign/marvel_insta-04.jpg" alt="" /><img src="/images/treatments-invisalign/marvel_insta-05.jpg" alt="" />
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
