import React, { useEffect, useState, useRef, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import axios from "axios";
import "./blog.css";

gsap.registerPlugin(ScrollTrigger);

// VITE SAFE API
const API_URL = "http://localhost:5000/api/blogs";
const BACKEND_URL = "http://localhost:5000";
const getImageUrl = (image) => {
  if (!image) return "";
  if (typeof image !== "string") return "";
  if (image.startsWith("http://") || image.startsWith("https://") || image.startsWith("data:")) return image;
  return `${BACKEND_URL}${image.startsWith("/") ? "" : "/"}${image}`;
};

/* 3 SEO READY DEMO BLOGS - uses your business info */
const DEMO_BLOGS = [
  {
    _id: "demo1",
    title: "Why ARD is Mandatory in Every Lift - Shine Elevators Safety-First Approach",
    slug: "why-ard-mandatory-every-lift-safety",
    excerpt: "Power-cut stuck inside lift? ARD saves lives. Why Shine Elevators installs Automatic Rescue Device in all 500+ lifts with 98% on-time handover.",
    content: `<p>At <strong>Shine Elevators, Chennai & Trichy</strong>, established in 2014 by Mr. Senthil Kumar with 22+ years experience, we follow one mantra: <strong>We Never Compromise on Quality and Safety.</strong></p><h2>What is ARD?</h2><p>Automatic Rescue Device (ARD) moves the lift to the nearest floor and opens the door during power failure using battery backup. Without ARD, passengers get trapped - high risk for hospitals, seniors and children.</p><h2>Why We Install ARD in All Lifts</h2><ul><li>500+ installations - Home, Hospital, Stretcher, Capsule, Hydraulic, Goods, Car lifts - all with ARD</li><li>350+ projects under AMC with systematic quality checks during erection & testing</li><li>Mandatory for hospitals: Deepam MedFirst, RKP, KPP, SRM trust us</li><li>Customized design + trusted component suppliers</li></ul><h2>Chennai - Trichy Service</h2><p>Head Office Nanmangalam Chennai, Branch Karumandapam Trichy, Godown Kovilambakkam. Call <strong>98848 49091 / 99622 15558</strong> for ARD retrofit in old lifts.</p>`,
    category: "Safety Tips",
    tags: ["ARD", "Lift Safety", "Home Lift"],
    author: "Shine Elevators",
    image: "/images/Blog1.jpg",
    imageAlt: "Shine Elevators safe lift installation Chennai",
    seo: { metaTitle: "Why ARD is Mandatory in Every Lift | Shine Elevators", metaDescription: "ARD safety in all lifts by Shine Elevators Chennai. 500+ installs, 350+ AMC, 22+ years. Call 98848 49091.", focusKeyword: "ARD lift Chennai", canonicalUrl: "", ogTitle: "Why ARD is Mandatory in Every Lift", ogDescription: "Safety-first lifts with ARD in Chennai & Trichy", ogImage: "", keywords: ["ARD", "lift safety", "home lift chennai"], robots: "index, follow", schemaType: "BlogPosting" },
    status: "published", featured: true, views: 1240, readingTime: 5, createdAt: new Date().toISOString()
  },
  {
    _id: "demo2",
    title: "24-Hour Challenge: How We Completed Lift Mechanical Work in Just 24 Hours",
    slug: "24-hour-lift-mechanical-work-perungalathur",
    excerpt: "Gandhimathi Constructions, Perungalathur - complete basic lift mechanical work in 24 hours. Planning, teamwork and precision without compromising safety.",
    content: `<p>We successfully completed the <strong>mechanical work for a basic elevator within 24 hours at Gandhimathi Constructions, Perungalathur.</strong></p><h2>How We Did It?</h2><ul><li>00h - Mobilize, shaft measurement, material pre-loading from Kovilambakkam godown</li><li>08h - Rails, brackets, structure alignment with laser precision</li><li>16h - Machine, car, wiring, ARD setup</li><li>24h - Load test, safety check, handover</li></ul><h2>What It Proves</h2><p>Efficient project coordination, 98% on-time material delivery, professional technical team. Same speed available for residential, commercial and hospital projects across Tamil Nadu.</p><p>Need fast execution? WhatsApp <strong>99622 15558</strong>.</p>`,
    category: "Company News",
    tags: ["24 Hour", "Installation", "Perungalathur"],
    author: "Shine Elevators",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "24 hour lift mechanical work Perungalathur",
    seo: { metaTitle: "24 Hour Lift Completion Perungalathur | Shine Elevators", metaDescription: "Shine Elevators completed lift mechanical work in 24 hours at Perungalathur. Fast, safe installation Chennai Trichy.", focusKeyword: "fast lift installation", canonicalUrl: "", ogTitle: "24-Hour Lift Challenge", ogDescription: "Mechanical work in 24 hours", ogImage: "", keywords: ["lift installation", "perungalathur"], robots: "index, follow", schemaType: "BlogPosting" },
    status: "published", featured: false, views: 860, readingTime: 4, createdAt: new Date().toISOString()
  },
  {
    _id: "demo3",
    title: "AMC vs On-Call: Why 350+ Buildings Trust Shine Elevators Maintenance",
    slug: "lift-amc-vs-oncall-chennai-trichy",
    excerpt: "Breakdown every month? AMC with monthly check, ARD test, genuine spares and immediate callback costs less than emergency repair.",
    content: `<p>We maintain <strong>350+ projects under AMC</strong> - apartments, hospitals, industries, villas.</p><h2>What AMC Includes</h2><ul><li>Monthly preventive service - oil, brake, door sensor, ARD battery, leveling</li><li>Servicing of Other Brand Lifts - Johnson, Kone, Otis, Schindler also</li><li>98% on-time spares from Chennai godown</li><li>Immediate callback support + live demo before handover</li></ul><h2>On-Call vs AMC?</h2><p>On-call = pay per breakdown, more downtime. AMC = fixed cost, zero tension, longer lift life, customized for Home, Hydraulic, Vacuum, Goods, Car lifts.</p><p>Office: <strong>044 2268 1091</strong> | Mobile: <strong>98848 49091, 98849 93031</strong></p>`,
    category: "Maintenance",
    tags: ["AMC", "Maintenance", "Chennai"],
    author: "Shine Elevators",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Lift AMC maintenance Chennai Trichy",
    seo: { metaTitle: "Lift AMC Chennai Trichy | 350+ Projects Maintained", metaDescription: "Lift AMC with ARD check, genuine spares. Shine Elevators maintains 350+ lifts. Call 044 2268 1091.", focusKeyword: "lift amc chennai", canonicalUrl: "", ogTitle: "AMC vs On-Call", ogDescription: "Why AMC is best", ogImage: "", keywords: ["lift amc", "maintenance"], robots: "index, follow", schemaType: "BlogPosting" },
    status: "published", featured: false, views: 640, readingTime: 5, createdAt: new Date().toISOString()
  }
];

const Blog = () => {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const firstLoad = useRef(true);
  const [blogs, setBlogs] = useState([]);
  const [single, setSingle] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = ["All", "Installation", "Maintenance", "Modernization", "Safety Tips", "Technology", "Company News"];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (slug) document.title = "Article | Shine Elevators";
    else document.title = "Shine Elevators Blog | Lift Installation, Safety & AMC Tips";
  }, [slug]);

  useEffect(() => {
    let active = true;
    const fetchBlogs = async () => {
      setLoading(true); setError(""); setSingle(null);
      try {
        if (slug) {
          const res = await axios.get(`${API_URL}/${encodeURIComponent(slug)}`);
          const d = res.data?.data || res.data;
          if (active) {
            setSingle(d);
            document.title = `${d?.seo?.metaTitle || d?.title} | Shine Elevators`;
          }
        } else {
          const res = await axios.get(API_URL, { params: { status: "published" } });
          let arr = Array.isArray(res.data) ? res.data : (res.data?.data || res.data?.blogs || []);
          if (active) setBlogs(arr.length ? arr : DEMO_BLOGS);
        }
      } catch (err) {
        console.error(err);
        if (active) {
          if (slug) {
            const f = DEMO_BLOGS.find((b) => b.slug === slug);
            if (f) setSingle(f);
            else setError("Unable to load. Please try again.");
          } else setBlogs(DEMO_BLOGS);
        }
      } finally { if (active) setLoading(false); }
    };
    fetchBlogs();
    return () => { active = false; };
  }, [slug]);

  const filtered = useMemo(() => {
    let list = filter === "All" ? blogs : blogs.filter((b) => b.category === filter);
    const q = search.trim().toLowerCase();
    if (q) list = list.filter((b) => `${b.title} ${b.excerpt} ${b.category}`.toLowerCase().includes(q));
    return list;
  }, [blogs, filter, search]);

  const featured = blogs.find((b) => b.featured) || blogs[0];

  useEffect(() => {
    if (loading || error || (slug && !single)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.from(".blog-hero-inner > *", { y: 28, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out", clearProps: "all" });
      if (document.querySelector(".blog-card")) {
        gsap.from(".blog-card", { y: 34, opacity: 0, stagger: 0.07, duration: 0.6, clearProps: "all", scrollTrigger: { trigger: ".blogs-grid", start: "top 88%", once: true } });
      }
    }, pageRef);
    return () => ctx.revert();
  }, [blogs, single, loading, error, slug]);

  useEffect(() => {
    if (firstLoad.current) { firstLoad.current = false; return; }
    if (!pageRef.current) return;
    const cards = pageRef.current.querySelectorAll(".blog-card");
    if (!cards.length) return;
    gsap.fromTo(cards, { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.5, ease: "power3.out", overwrite: true, clearProps: "all" });
  }, [filter, search]);

  if (loading) return <main className="blog-page"><div className="blog-container" style={{ padding: "150px 20px", textAlign: "center" }}><h2>Loading Articles...</h2><p>Please wait while we load our latest insights.</p></div></main>;
  if (error) return <main className="blog-page"><div className="blog-container" style={{ padding: "150px 20px", textAlign: "center" }}><h2>Unable To Load Blogs</h2><p>{error}</p><button onClick={() => window.location.reload()} style={{ padding: "12px 24px", marginTop: 16, cursor: "pointer" }}>Try Again</button></div></main>;
  if (slug && !single) return <main className="blog-page"><div className="blog-container" style={{ padding: "150px 20px", textAlign: "center" }}><h2>Article Not Found</h2><Link to="/blog" className="read-more">← Back to Blogs</Link></div></main>;

  if (slug && single) {
    const imageUrl = getImageUrl(single.image);
    return (
      <main className="blog-page" ref={pageRef}>
        <section className="single-hero"><div className="blog-container">
          <Link to="/blog" className="back-link">← Back to Blogs</Link>
          <span className="single-category">{single.category}</span>
          <h1>{single.title}</h1>
          <div className="single-meta"><span>By {single.author || "Shine Elevators"}</span><span>•</span><span>{single.createdAt ? new Date(single.createdAt).toLocaleDateString() : ""}</span><span>•</span><span>{single.readingTime || 3} min read</span><span>•</span><span>{single.views || 0} views</span></div>
        </div></section>
        <section className="single-content-sec"><div className="blog-container single-layout">
          <article className="single-article">
            {imageUrl && <img src={imageUrl} alt={single.imageAlt || single.title} className="single-main-img" onError={(e) => { e.currentTarget.style.display = "none"; }} />}
            <p className="single-excerpt">{single.excerpt}</p>
            <div className="single-body" dangerouslySetInnerHTML={{ __html: single.content || "" }} />
          </article>
          <aside className="single-sidebar">
            <div className="sidebar-card"><h4>Share This Article</h4><p>Help others discover elevator safety tips.</p><button className="share-btn" onClick={() => { navigator.clipboard?.writeText(window.location.href).then(() => alert("Link copied!")).catch(() => alert("Unable to copy")); }}>Copy Link</button></div>
            <div className="sidebar-card dark"><h4>Need an Elevator?</h4><p>Get free technical guidance from Shine Elevators.</p><Link to="/contact" className="cta-gold">Contact Us</Link><a href="https://wa.me/919962215558" target="_blank" rel="noreferrer" className="cta-ghost">WhatsApp 99622 15558</a></div>
          </aside>
        </div></section>
      </main>
    );
  }

  return (
    <main className="blog-page" ref={pageRef}>
      <section className="blog-hero"><div className="blog-container"><div className="blog-hero-inner">
        <span className="hero-badge">Elevator Insights & Updates</span>
        <h1>Shine Elevators <span>Journal</span></h1>
        <p>Professional guides on lift safety, AMC, modernization, 24-hour execution and smart vertical mobility. Chennai • Trichy • Tamil Nadu.</p>
        <div className="search-bar"><span>⌕</span><input value={search} placeholder="Search lift types, AMC, ARD, safety..." onChange={(e) => setSearch(e.target.value)} />{search && <button onClick={() => setSearch("")}>✕</button>}</div>
      </div></div></section>

      {featured && !search && filter === "All" && (
        <section className="featured-sec"><div className="blog-container">
          <span className="sec-tag">Featured Story</span>
          <div className="featured-card">
            <div className="featured-img"><img src={getImageUrl(featured.image)} alt={featured.imageAlt || featured.title} onError={(e) => { e.currentTarget.style.display = "none"; }} /><span>{featured.category}</span></div>
            <div className="featured-info"><span className="cat-pill">{featured.category}</span><h2>{featured.title}</h2><p>{featured.excerpt}</p><Link to={`/blog/${featured.slug}`} className="read-more">Read Full Story →</Link></div>
          </div>
        </div></section>
      )}

      <section className="blogs-list-sec"><div className="blog-container">
        <div className="filter-row">
  <h3>All Articles ({filtered.length})</h3>

  <div className="filter-tabs">
    {categories.map((c) => (
      <button
        key={c}
        className={filter === c ? "active" : ""}
        onClick={() => setFilter(c)}
        style={{
          color: filter === c ? "#FFFFFF" : "#042D63",
          backgroundColor: filter === c ? "#042D63" : "#F4F8FF",
          border: "1px solid #D5E5FA",
          borderRadius: "50px",
          padding: "12px 24px",
          fontSize: "14px",
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.3s ease",
          boxShadow: filter === c
            ? "0 5px 15px rgba(4, 45, 99, 0.18)"
            : "none",
        }}
        onMouseEnter={(e) => {
          if (filter !== c) {
            e.currentTarget.style.backgroundColor = "#042D63";
            e.currentTarget.style.color = "#FFFFFF";
            e.currentTarget.style.borderColor = "#042D63";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 6px 16px rgba(4, 45, 99, 0.15)";
          }
        }}
        onMouseLeave={(e) => {
          if (filter !== c) {
            e.currentTarget.style.backgroundColor = "#F4F8FF";
            e.currentTarget.style.color = "#042D63";
            e.currentTarget.style.borderColor = "#D5E5FA";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }
        }}
      >
        {c}
      </button>
    ))}
  </div>
</div>
        <div className="blogs-grid">
          {filtered.length ? filtered.map((blog) => (
            <Link to={`/blog/${blog.slug}`} key={blog._id || blog.slug} className="blog-card">
              <div className="card-img-wrap"><img src={getImageUrl(blog.image)} alt={blog.imageAlt || blog.title} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} /><span className="card-cat">{blog.category}</span></div>
              <div className="card-body"><h4>{blog.title}</h4><p>{(blog.excerpt || "").slice(0, 92)}{(blog.excerpt || "").length > 92 ? "..." : ""}</p>
                <div className="card-foot"><span>{blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : ""}</span><span className="views">{blog.views || 0} views</span></div>
              </div>
            </Link>
          )) : <div style={{ width: "100%", padding: 50, textAlign: "center" }}><h3>No Articles Found</h3><p>Try another search term or category.</p></div>}
        </div>
      </div></section>

     
    </main>
  );
};
export default Blog;