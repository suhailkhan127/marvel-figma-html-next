import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Braces & Invisalign® Cost Sydney | Marvel Orthodontics",
  description:
    "Flexible, transparent pricing for braces and Invisalign® in Sydney. Metal & clear braces from $129.58 per fortnight, Invisalign® from $124.56 per fortnight, with interest-free payment plans.",
  alternates: { canonical: "/cost" },
};

export default function CostPage() {
  return (
    <>
      <section className="inset-hero">
    <div className="container">
        <div className="inset-hero__grid">
            <div className="inset-hero__body">
                <h1>Invisalign® &amp; Braces Costs in Sydney Made Affordable</h1>
                <p>At Marvel Orthodontics, we believe that achieving your dream smile shouldn&apos;t come with financial stress. Located in Gordon and Hurstville, we offer flexible, transparent pricing for braces and Invisalign® in Sydney — because a healthy, confident smile is an investment worth making. With personalised payment plans, we make orthodontic care accessible to families across Killara, Pymble, St Ives, Kogarah, Penshurst, Allawah, and surrounding areas.</p>
            </div>
            <div className="inset-hero__media"><img src="/images/cost/cost.jpg" alt="Invisalign and Braces Costs in Sydney Made Affordable" /></div>
        </div>
    </div>
</section>


<section className="happens">
    <div className="container">
        <div className="happens__head">
            <h2 className="sec-head"><b>Transparent costs for braces &amp; Invisalign® in Sydney</b></h2>
            <p className="lead">At Marvel Orthodontics, we understand that every smile is unique. That&apos;s why we create bespoke treatment plans and provide costs tailored to your specific orthodontic needs. During your initial consultation, we&apos;ll provide you with a clear, all-inclusive quote, so you&apos;ll know exactly what to expect — no hidden surprises.</p>
        </div>
        <div className="happens__grid">
            <div className="hitem"><img src="/images/icons/happens-01.svg" alt="" /><p><strong>Braces cost in Sydney.</strong> Metal braces are a reliable, cost-effective solution starting from $129.58 per fortnight. Clear braces are a discreet option for adults and teens who want subtle treatment, also starting at $129.58 per fortnight.</p></div>
            <div className="hitem"><img src="/images/icons/happens-02.svg" alt="" /><p><strong>Invisalign® cost in Sydney.</strong> Our Invisalign® clear aligner pricing starts at just $124.56 per fortnight, with interest-free payment plans available — a nearly invisible, removable and fully customised way to straighten your teeth.</p></div>
            <div className="hitem"><img src="/images/icons/happens-03.svg" alt="" /><p><strong>All-inclusive pricing with zero surprises.</strong> Your treatment plan includes a fully customised plan, all brackets, aligners and adjustments, post-treatment retainers to maintain results, and ongoing support and follow-up care — no hidden fees, ever.</p></div>
            <div className="hitem"><img src="/images/icons/happens-04.svg" alt="" /><p><strong>Flexible payment options for every budget.</strong> Choose interest-free payment plans, tailored deposits with payment over up to 24 months, and upfront and family discounts. Your financial plan is as personalised as your treatment.</p></div>
        </div>
    </div>
</section>


<section className="calc">
    <div className="container-lg">
        <div className="calc__card">
            <h2 className="sec-head"><b>Orthodontic Budget Calculator</b></h2>
            <div className="calc__grid">
                <div className="calc__controls">
                    <span className="calc__label">Payment Frequency</span>
                    <div className="calc__freq">
                        <button type="button" data-freq="monthly" className="active">Monthly</button>
                        <button type="button" data-freq="biweekly">Fortnightly</button>
                        <button type="button" data-freq="weekly">Weekly</button>
                    </div>

                    <div className="calc__field">
                        <span className="calc__label">Cost of treatment</span>
                        <div className="calc__box"><span className="sym">$</span><input type="number" id="calcCost" defaultValue="6000" min="2000" max="12000" step="100" /></div>
                        <input type="range" id="calcCostR" className="calc__range" min="2000" max="12000" step="100" defaultValue="6000" />
                    </div>

                    <div className="calc__field">
                        <span className="calc__label">Deposit $ / %</span>
                        <div className="calc__box"><span className="sym">$</span><input type="number" id="calcDep" defaultValue="1500" min="0" max="5000" step="100" /></div>
                        <input type="range" id="calcDepR" className="calc__range" min="0" max="5000" step="100" defaultValue="1500" />
                    </div>

                    <div className="calc__field">
                        <span className="calc__label">Repayment Timeframe (Monthly)</span>
                        <div className="calc__box"><img className="ico" src="/images/icons/icon-calc.svg" alt="" /><span id="calcTimeLabel">6 Months</span><input type="hidden" id="calcTime" defaultValue="6" /></div>
                        <input type="range" id="calcTimeR" className="calc__range" min="3" max="36" step="1" defaultValue="6" />
                    </div>
                </div>

                <div className="calc__result">
                    <div className="calc__opts">
                        <div className="calc__opt active" data-opt="monthly"><small>Option 1</small><b>Pay Monthly</b></div>
                        <div className="calc__opt" data-opt="full"><small>Option 2</small><b>Pay In Full</b></div>
                    </div>
                    <div className="calc__price" id="calcPrice">$750</div>
                    <div className="calc__per" id="calcPer">Per Month</div>
                    <div className="calc__instal">
                        <b id="calcInst">Total 6 Instalments</b>
                        <p>This is an estimate only. During your consultation we&apos;ll provide a transparent, all-inclusive quote tailored to your treatment plan.</p>
                    </div>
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
                    <h2>Ready to discover your <b>braces cost in Sydney?</b></h2>
                    <p>Don&apos;t let uncertainty hold you back from the smile you deserve. Book your initial consultation at Marvel Orthodontics today and discover how affordable braces or Invisalign® prices in Sydney can transform your smile and confidence.</p>
                    <a href="/book-a-consultation" className="btn btn-two">BOOK A CONSULTATION</a>
                </div>
            </div>
        </div>
    </section>
</div>


<section className="follow section">
    <div className="container">
        <div className="follow__head">
            <h2 className="sec-head">Follow <b>Us</b></h2>
            <p className="lead">Keep up with our friendly team on social media!</p>
        </div>
        <div className="follow__grid">
            <img src="/images/cost/marvel_insta-01.jpg" alt="" /><img src="/images/cost/marvel_insta-02.jpg" alt="" /><img src="/images/cost/marvel_insta-03.jpg" alt="" /><img src="/images/cost/marvel_insta-04.jpg" alt="" /><img src="/images/cost/marvel_insta-05.jpg" alt="" />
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
