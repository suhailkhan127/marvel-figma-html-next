import type { Metadata } from "next";
import ConsultationForm from "@/components/forms/ConsultationForm";

export const metadata: Metadata = {
  title: "FAQs | Cost of Braces | Marvel Orthodontics",
  description: "Answers to the questions we are asked most often about orthodontic treatment, from cost and treatment time to consultations and Invisalign.",
  alternates: { canonical: "/new-patients/faqs" },
};

export default function NewPatientsFaqsPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Orthodontic FAQs</h1>
                <p>Starting orthodontic treatment is a big decision and it's natural that you would have questions. Here are some of the questions we are regularly asked by our patients to help you feel more informed about your treatment.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/new-patients-faqs/faq-1.jpg" alt="Orthodontic FAQs" /></div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/sbs-2.jpg" alt="Invisalign aligner case" /></div>
            <div className="split__body">
                <h2 className="sec-head">What is <b>Invisalign?</b></h2>
                <p>Invisalign is an orthodontic treatment that straightens teeth without the use of wires or brackets.</p>
                <p>Instead, patients wear custom-made plastic aligners that fit snugly over their teeth. Most people receive numbered aligners that they can change out approximately every two weeks. For the best results, we suggest wearing the aligners for at least 22 hours each day.</p>
                <p>This treatment corrects issues like crooked teeth, overbites, underbites, and malocclusion.</p>
            </div>
        </div>
    </div>
</section>


<section className="benefits">
    <div className="container-lg">
        <div className="benefits__card">
            <h2 className="sec-head">Benefits of <b>Invisalign</b></h2>
            <p className="benefits__intro">This innovative system features a series of clear, custom-made aligners that gradually move teeth to a new improved position. It is an attractive option for adults and teenagers who may feel self-conscious about sporting more obvious metal braces with their unsightly brackets and wires.</p>
            <div className="benefits__grid">
                <div className="bitem"><h5>Discreet</h5><p>Invisalign aligners are virtually invisible when worn and designed to fit seamlessly into your daily life. Only you need to know you are having orthodontic treatment!</p></div>
                <div className="bitem"><h5>Comfortable</h5><p>The custom-made aligners are made with comfort in mind, with no metal or sharp wires to irritate your skin. Accurate and precise scans promise a secure, comfortable fit.</p></div>
                <div className="bitem"><h5>Innovative</h5><p>Invisalign uses the latest digital technology in every step, from the 3D scanning used to capture accurate images of your teeth to the SmartTrack material engineered to straighten teeth with maximum comfort.</p></div>
                <div className="bitem"><h5>Removable</h5><p>The clear aligners are completely removable, allowing you to eat and drink whatever you choose. You can also brush your teeth as normal, easily maintaining your excellent oral hygiene.</p></div>
                <div className="bitem"><h5>Effective</h5><p>Invisalign is a gradual and gentle treatment, slowly moving the positions of your teeth. It can be used on a range of issues, including misalignment, gaps and overcrowding.</p></div>
            </div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split split--rev">
            <div className="split__media"><img src="/images/sbs-3.jpg" alt="Treatment" /></div>
            <div className="split__body">
                <h2 className="sec-head">What to expect<br /><b>during treatment</b></h2>
                <p>Our team will take photographs, digital X-rays, and digital scans of your teeth to begin your treatment. From there, we will design a treatment plan. We'll send these plans to the lab to fabricate your customised aligners.</p>
                <p>The lab uses advanced 3D computer imaging and manufacturing techniques to make the aligners. The process ensures that your aligners will deliver precise results.</p>
                <p>Once your aligners arrive, we will distribute several of them to you at a time. You can visit our clinic every eight to twelve weeks to receive new aligners. We'll also assess your progress to determine if any adjustments are necessary.</p>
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
            <h2 className="sec-head">Orthodontic <b>FAQs</b></h2>
            <p className="ifaq__intro">Starting orthodontic treatment is a big decision and it's natural that you would have questions. Here are some of the questions we are regularly asked by our patients.</p>
            <div className="acc">
                <div className="acc__item open">
                    <button className="acc__q">What is an orthodontist? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Orthodontists are dental specialists who focus on preventing, diagnosing, and treating issues related to teeth, jaws, and facial irregularities. They are experts in various treatments for straightening crooked teeth, correcting misaligned bites, and aligning the jaws.</p><p>To become an orthodontist, one must first complete a 5-year degree in general dentistry, then gain at least 2 years of experience as a general dentist. Following this, they undergo an additional 3 years (5,000 hours) of specialised postgraduate training in orthodontics.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">What is orthodontics? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Orthodontics is a specialist field of dentistry which focuses on the alignment of your teeth and jaws. This can include straightening teeth and correcting misaligned bites and facial asymmetry. Orthodontic treatment uses appliances such as braces, clear aligners, expanders etc.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">What is early intervention or early orthodontic treatment? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Early intervention is orthodontic treatment when a child is around 8-10 years old. This is the ideal age for an orthodontist to identify abnormalities early in your child's life when their teeth and jaws are easier to manipulate, before more serious problems start to develop.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Who should I see for orthodontic treatment? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>If you're thinking of getting orthodontic treatment, then it should ideally be performed by a registered Specialist Orthodontist. Orthodontists are specifically trained for this and have the skills and expertise to properly diagnose, assess, and treat your smile safely.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Do I need a referral to see an orthodontist? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>No, you don't need a referral from your general dentist to see an orthodontist. You can book an appointment with an orthodontist at any time.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Do I need orthodontic treatment? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>If you have problems with your bite or have misaligned teeth, then orthodontic treatment could benefit you. Orthodontists can correct misaligned and painful bites, tooth movement caused by thumb sucking, and even some forms of sleep apnoea.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">What is the best age to have orthodontic treatment? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>There isn't a fixed age to have orthodontic treatment as everyone is different and grows at different rates. Seeing an orthodontist early can determine the best time to treat specific orthodontic problems, whether it be as a child, teenager, or adult.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Is my child too young for orthodontic treatment? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>The Australian Society of Orthodontists recommends children have an orthodontic assessment at the age of around 7-8. This is a good age to start monitoring and helps the orthodontist to determine if there are any problems developing.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Am I too old for orthodontic treatment? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Definitely not! With the advancement in technology and increasing awareness of the health benefits of straighter teeth, Orthodontics is no longer just for children and teens. Recent years have seen a significant increase in the number of adults wanting treatment for themselves.</p><p>Orthodontic treatment is definitely suitable for all ages. If you didn't have access to treatment when you were younger or your teeth started shifting later in life, there is no age limit for getting straighter teeth!</p><p>However, getting treated as an adult could be more complicated due to fillings, crowns, missing teeth, or other dental issues. So all the more reason to make sure your Specialist Orthodontist fully assesses your oral health and flags any concerns with you.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Does orthodontic treatment hurt? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>No, treatment doesn't hurt. Modern orthodontic appliances are neatly fitted to your teeth with minimal discomfort. Expect some level of soreness during the first week while you get adjusted. However, soon you'll be so used to your appliance that you may even forget it's there.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">How long does orthodontic treatment take? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Treatment time can vary depending on many factors and is specific to each individual patient. Some patients only require minor work so it could only take 6 months. However, the majority of patients can expect a treatment time of between 12 months to 24 months.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">How much does orthodontic treatment cost? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Treatment costs will vary depending on the complexity and severity of your orthodontic issue.</p><p>We understand orthodontic treatment is a considered investment, so we're here to make it as affordable and achievable. We offer different deposit arrangements, payment plans spread over the length of your treatment, and flexible finance options.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Do you offer Invisalign® treatment? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Of course. Our Specialist Orthodontists are very experienced in providing Invisalign® treatment to patients of all ages.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">What can I expect at my orthodontic consultation? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Your initial consultation will take around 45 minutes and will be with a Specialist Orthodontist.</p><p>Upon arrival, you will be taken into a private consultation room where photo records of your teeth and face will be taken. This is followed by X-rays of your teeth if you don't already have them. Then our lovely orthodontist will sit down with you to address any concerns you may have before a comprehensive assessment of your teeth, gums, face, and bite. Then the orthodontist will walk you through the findings and determine the best treatment option suitable for you.</p></div>
                </div>
                <div className="acc__item">
                    <button className="acc__q">Do you have a fast treatment option for special occasions? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></button>
                    <div className="acc__a"><p>Yes we do. We find some of our patients wanting to straighten their teeth in a shorter time period to be ready for their big wedding day, birthday, or other special occasions.</p><p>Although typically the results won't be as perfect if patients underwent a full comprehensive treatment, we can offer a fast 6-12 months option that'll still see a significant improvement. Feel free to speak with us to see if this option is suitable for you.</p></div>
                </div>
            </div>
        </div>
    </div>
</section>


<section className="container-lg section">
    <div className="split bgcolor">
        <div className="split__media"><img src="/images/new-patients-faqs/faq-2.jpg" alt="Orthodontic FAQs" /></div>
        <div className="split__body">
            <h2 className="sec-head">How to look<br /><b>after your Invisalign</b></h2>
            <p>To experience the best results, you will need to wear your aligners for most of each day of treatment.</p>
            <p>Every morning, we advise that you take them out and thoroughly clean both your teeth and aligners.</p>
            <p>You need to remove your aligners throughout the day to eat. Just be sure to wash them out with water before putting them back in again. When possible, brush your teeth or wash your mouth out with water before putting your aligners back on.</p>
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
                    <h3>STILL HAVE QUESTIONS?</h3>
                    <h2>Still have <b>questions?</b></h2>
                    <p>We are happy to answer them! Reach out to our team online or via phone or ask us in person during your initial consultation in Gordon or Hurstville.</p>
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
                <ConsultationForm variant="rform" pageName="new-patients/faqs" thanks="/thank-you" submitLabel="Book a Consultation" />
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
            <img src="/images/new-patients-faqs/marvel_insta-01.jpg" alt="" /><img src="/images/new-patients-faqs/marvel_insta-02.jpg" alt="" /><img src="/images/new-patients-faqs/marvel_insta-03.jpg" alt="" /><img src="/images/new-patients-faqs/marvel_insta-04.jpg" alt="" /><img src="/images/new-patients-faqs/marvel_insta-05.jpg" alt="" />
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
