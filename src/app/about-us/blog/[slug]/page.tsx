import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Posts collected from the live blog (_Docs/blog-posts.md). Bodies are a content
// follow-up (only titles/URLs were captured) — the article renders the real title
// with a neutral intro until per-post copy is added.
type Post = { slug: string; title: string; img: string };
const POSTS: Post[] = [
  { slug: "do-braces-hurt-more-in-winter-comfort-tips-for-colder-months", title: "Do Braces Hurt More In Winter? Comfort Tips For Colder Months", img: "/images/about-us-blog/Marvel-01.jpg" },
  { slug: "invisalign-pricing-myths-discounts-negotiation-smart-ways-to-save", title: "Invisalign® Pricing Myths: Discounts, Negotiation and Smart Ways to Save", img: "/images/about-us-blog/Invisalign_r_-Costs-in-Sydney.jpg" },
  { slug: "will-my-teeth-move-back-if-i-do-not-wear-my-retainer", title: "Will My Teeth Move Back If I Do Not Wear My Retainer?", img: "/images/about-us-blog/Will-my-teeth-move-back-if-I-do-not-wear-my-retainer.jpg" },
  { slug: "is-invisalign-faster-than-braces-timelines-comfort-and-what-to-expect", title: "Is Invisalign® Faster Than Braces? Timelines, Comfort and What to Expect", img: "/images/about-us-blog/blog-invisalign-faster-than-braces.jpg" },
  { slug: "invisalign-costs-in-sydney-what-affects-price-and-your-payment-options", title: "Invisalign® Costs in Sydney: What Affects Price and Your Payment Options", img: "/images/about-us-blog/Invisalign_r_-Costs-in-Sydney.jpg" },
  { slug: "invisalign-vs-spark-aligners-which-right-you", title: "Invisalign® vs Spark Aligners: Which Is Right for You?", img: "/images/about-us-blog/Blog-Invisalign-vs-Spark.jpg" },
  { slug: "how-to-care-for-your-clear-aligners-your-complete-guide", title: "How To Care For Your Clear Aligners: Your Complete Guide", img: "/images/about-us-blog/care-for-clear-aligner.jpg" },
  { slug: "your-guide-to-early-orthodontic-treatment-why-timing-matters", title: "Your Guide To Early Orthodontic Treatment: Why Timing Matters", img: "/images/about-us-blog/early_ortho_treatment.jpg" },
  { slug: "clear-aligners-vs-braces-which-is-right-for-you", title: "Clear Aligners vs Braces: Which Orthodontic Solution Is Right For You?", img: "/images/about-us-blog/Blog-Invisalign-vs-Spark.jpg" },
];
const bySlug = (s: string) => POSTS.find((p) => p.slug === s);

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = bySlug(slug);
  if (!post) return { title: "Blog | Marvel Orthodontics" };
  return {
    title: `${post.title} | Marvel Orthodontics`,
    description: post.title,
    alternates: { canonical: `/about-us/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = bySlug(slug);
  if (!post) notFound();
  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <article className="article">
        <div className="container">
          <div className="article__wrap">
            <h1 className="article__title">{post.title}</h1>
            <p className="article__lead">Expert orthodontic advice from the specialist team at Marvel Orthodontics, Gordon &amp; Hurstville.</p>
            <img className="article__img" src={post.img} alt={post.title} />
            <div className="article__body">
              <p>Our specialist orthodontists share practical, evidence-based guidance to help you and your family make confident decisions about orthodontic treatment.</p>
              <p>Have a question about this topic or your own smile? Our friendly team is always happy to help — book a consultation at either of our two Sydney clinics and we&rsquo;ll talk you through your options.</p>
            </div>
            <a href="/about-us/blog" className="article__back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg> Back to Blog</a>
          </div>
        </div>
      </article>

      <section className="related">
        <div className="container">
          <div className="related__head">
            <h2 className="sec-head"><b>Related Posts</b></h2>
          </div>
          <div className="blog__grid">
            {related.map((p) => (
              <a key={p.slug} href={`/about-us/blog/${p.slug}`} className="bcard">
                <img className="bcard__img" src={p.img} alt={p.title} />
                <h3>{p.title}</h3>
                <span className="bcard__more">Read More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></span>
              </a>
            ))}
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
                <h3>Book a Consultation</h3>
                <h2>Ready to start <b>your smile journey?</b></h2>
                <p>At Marvel Orthodontics, we provide free Invisalign® consultations and comprehensive orthodontic consultations at both of our Sydney locations.</p>
                <a href="/book-a-consultation" className="btn btn-two">Book a Consultation</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
