import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orthodontic Consultation | Sydney Orthodontist 悉尼整牙专家 | Marvel",
  description:
    "立即预约正畸咨询，悉尼专业牙齿矫正专家 Marvel Orthodontics 为您服务。我们的华人正畸专家李医生将为您量身定制专属的矫正方案。",
  alternates: { canonical: "/orthodontic-consultation-mandarin" },
};

export default function OrthodonticConsultationMandarinPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>立即预约正畸咨询，悉尼专业牙齿矫正专家 Marvel Orthodontics 为您服务。</h1>
                <p>我们的正畸专家李医生将在整个正畸过程中陪伴您。</p>
            </div>
            <div className="inset-hero__media"><img src="/images/orthodontic-consultation-mandarin/chinese-booking.jpg" alt="Marvel Orthodontics 正畸咨询" /></div>
        </div>
    </div>
</section>


<section className="section">
    <div className="container">
        <div className="split">
            <div className="split__media"><img src="/images/orthodontic-consultation-mandarin/dr-1.png" alt="李洁西卡医生" /></div>
            <div className="split__body">
                <h2 className="sec-head">李洁西卡医生 <b>正畸专科医生</b></h2>
                <p>洁西卡小时候戴过牙套，这段经历让她对正畸治疗能够带来的巨大改变充满热情。她非常希望能帮助您实现属于自己的笑容蜕变！</p>
                <p><a href="/about-us/meet-our-orthodontists">认识我们的医生</a></p>
            </div>
        </div>
    </div>
</section>


<section className="benefits">
    <div className="container-lg">
        <div className="benefits__card">
            <h2 className="sec-head">为什么选择 <b>Marvel Orthodontics？</b></h2>
            <p className="benefits__intro">我们提供量身定制的矫正计划和各种正畸器械选项，以满足您的需求，帮助您实现一直梦想的微笑。</p>
            <div className="benefits__grid">
                <div className="bitem"><h5>经验丰富</h5><p>我们的正畸医生在正畸方面拥有丰富的经验，无论是 Invisalign 还是传统牙套。</p></div>
                <div className="bitem"><h5>资深专家</h5><p>李医生在牙科行业拥有超过十年的经验。</p></div>
                <div className="bitem"><h5>灵活付款</h5><p>最适合您的付款方式将为您带来您一直梦想的微笑。</p></div>
                <div className="bitem"><h5>量身定制</h5><p>创造完美的微笑，一个单一的矫正计划或器械并不适合所有人。我们提供量身定制的矫正计划和各种正畸器械选项，以满足您的需求。</p></div>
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
        <div className="split__media"><img src="/images/sbs-4.jpg" alt="Caring for Invisalign" /></div>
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
            <h2 className="sec-head">见证牙齿的 <b>蜕变</b></h2>
            <p className="lead">以下是我们部分患者的正畸治疗前后对比，见证真实的笑容蜕变。</p>
        </div>
        <div className="smiles__grid">

            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-1-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-1-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Expander + Braces</strong></div>
                    <div><span>疗程</span><strong>24 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-2-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-2-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Braces</strong></div>
                    <div><span>疗程</span><strong>18 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-3-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-3-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Braces</strong></div>
                    <div><span>疗程</span><strong>20 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-4-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-4-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Expander + Braces</strong></div>
                    <div><span>疗程</span><strong>20 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-5-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-5-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Braces</strong></div>
                    <div><span>疗程</span><strong>18 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-6-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-6-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Braces</strong></div>
                    <div><span>疗程</span><strong>18 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-7-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-7-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Braces</strong></div>
                    <div><span>疗程</span><strong>20 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-8-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-8-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Twin Block + Braces</strong></div>
                    <div><span>疗程</span><strong>24 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-9-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-9-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Expander + Braces</strong></div>
                    <div><span>疗程</span><strong>14 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-10-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-10-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Braces</strong></div>
                    <div><span>疗程</span><strong>14 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-11-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-11-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Braces</strong></div>
                    <div><span>疗程</span><strong>18 个月</strong></div>
                </div>
            </div>
            <div className="bacard">
                <div className="bacard__media">
                    <img className="bacard__before" src="/images/orthodontic-consultation-mandarin/smile-gallery-12-before.jpg" alt="Before" />
                    <img className="bacard__after" src="/images/orthodontic-consultation-mandarin/smile-gallery-12-after.jpg" alt="After" />
                    <span className="bacard__divider"></span>
                    <span className="bacard__handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 7l-4 5 4 5M13 7l4 5-4 5" /></svg></span>
                    <span className="bacard__tag bacard__tag--b">Before</span>
                    <span className="bacard__tag bacard__tag--a">After</span>
                </div>
                <div className="bacard__meta">
                    <div><span>治疗方式</span><strong>Braces</strong></div>
                    <div><span>疗程</span><strong>18 个月</strong></div>
                </div>
            </div>
        </div>
        <div className="smiles__foot">
            <a href="/book-a-consultation" className="btn btn-outline">预约您的免费咨询</a>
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
                    <h3>预约咨询</h3>
                    <h2>你的微笑能成为 <b>我们的下一个转变吗？</b></h2>
                    <p>立即预约您的正畸咨询，与悉尼专业的牙齿矫正专家 Marvel Orthodontics 一起踏上微笑旅程。我们的华人正畸专家李医生将为您量身定制专属的矫正方案，帮助您自信绽放迷人笑容！</p>
                    <a href="/book-a-consultation" className="btn btn-two">预约您的免费咨询</a>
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
                    <h2>预约您的咨询</h2>
                    <p>我们的正畸专家李医生将在整个正畸过程中陪伴您。</p>
                </div>
                <form method="post" className="ajax_form rform" noValidate>
                            
                            <input type="hidden" name="custom14" defaultValue="" id="fPages_2" />
                            <input type="hidden" name="custom15" defaultValue="" id="fContent_2" />
                            <input type="hidden" name="custom16" defaultValue="" id="fSource_2" />
                            <input type="hidden" name="custom17" defaultValue="" id="fMedium_2" />
                            <input type="hidden" name="custom18" defaultValue="" id="fTerm_2" />
                            <input type="hidden" name="custom19" defaultValue="" id="fCampaign_2" />
                            <input type="hidden" name="custom20" defaultValue="" id="fClientId_2" />
                            
                            <div className="rform__grid">
                                <input type="text" name="firstname" className="validate[required] rform__full" placeholder="名字" title="请输入名字" required />
                                <input type="text" name="lastname" className="validate[required] rform__full" placeholder="姓氏" title="请输入姓氏" required />
                                <input type="email" name="email" className="validate[required,custom[email]] rform__full" placeholder="电子邮件" title="请输入有效的电子邮件地址" required />
                                <input type="tel" name="phone" className="validate[required,maxSize[20]] phone rform__full" inputMode="numeric" maxLength={20} placeholder="电话号码" title="请输入有效的电话号码" required />
                                <div className="rform__q rform__full">
                                    <p>首选诊所</p>
                                    <div className="rform__radios">
                                        <label className="opt"><input id="location-1" name="location" type="radio" /><span>Gordon</span></label>
                                        <label className="opt"><input id="location-2" name="location" type="radio" /><span>Hurstville</span></label>
                                    </div>
                                </div>
                            </div>
                            <button type="submit" className="btn btn-two">预约您的咨询</button>
                            <p className="privacy">如需了解我们如何使用您的数据的更多信息，请查看我们的 <a title="Privacy policy" href="/privacy-policy/" target="_blank">隐私政策</a>。 </p>
                       
                            <input type="hidden" name="thanks" defaultValue="/free-consultation-thank-you/" className="thanks" />
                            <div className="progress">
                                <div className="progress-bar-value"></div>
                            </div>
                        </form>
            </div>
        </div>
    </section>
</div>


<section className="follow">
    <div className="container">
        <div className="follow__head">
            <h2 className="sec-head">Follow <b>Us</b></h2>
            <p className="lead">在社交媒体上关注我们友善的团队！</p>
        </div>
        <div className="follow__grid">
            <img src="/images/orthodontic-consultation-mandarin/marvel_insta-01.jpg" alt="" /><img src="/images/orthodontic-consultation-mandarin/marvel_insta-02.jpg" alt="" /><img src="/images/orthodontic-consultation-mandarin/marvel_insta-03.jpg" alt="" /><img src="/images/orthodontic-consultation-mandarin/marvel_insta-04.jpg" alt="" /><img src="/images/orthodontic-consultation-mandarin/marvel_insta-05.jpg" alt="" />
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
