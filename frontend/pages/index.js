import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [faqOpen, setFaqOpen] = useState(null);
  const [email, setEmail] = useState('');

  const faqs = [
    {
      q: "Can grey hair be reversed naturally?",
      a: "Yes — in many cases of premature greying (before age 35), grey hair can be partially or fully reversed. When greying is caused by nutritional deficiencies (B12, Vitamin D, ferritin, thyroid issues), correcting those deficiencies through targeted supplementation, diet changes, and doctor-prescribed treatment has shown measurable regrowth of pigmented hair. GreyHair.in identifies your specific root cause before recommending any treatment."
    },
    {
      q: "What causes premature grey hair?",
      a: "Premature grey hair causes include: Vitamin B12 deficiency (most common in India), low ferritin/iron levels, Vitamin D3 deficiency, thyroid disorders (hypothyroidism/hyperthyroidism), chronic stress, poor gut absorption, and in rare cases — genetics. Our blood panel tests for all of these simultaneously."
    },
    {
      q: "How to stop grey hair from spreading?",
      a: "To stop premature greying, you first need to identify and correct the root cause. Our process: (1) comprehensive blood test, (2) doctor analysis of results, (3) personalized plan — medication, diet changes, and supplements. Most patients see stabilization within 2–3 months of starting their treatment plan."
    },
    {
      q: "How to stop grey hair naturally?",
      a: "Natural approaches that work (when backed by diagnosis): correcting B12 through diet or supplementation, improving iron absorption, sun exposure for Vitamin D, stress reduction. Our doctors prescribe a natural-first approach based on your blood test results."
    },
    {
      q: "How long does grey hair treatment take to show results?",
      a: "Most patients see early improvement (less shedding, improved hair quality) within 45–60 days. Visible pigmentation return typically begins at 3–6 months with consistent treatment. Our doctors track your progress with follow-up consultations."
    },
    {
      q: "Is GreyHair.in treatment safe?",
      a: "Yes. Every treatment plan is created by a licensed dermatologist or trichologist based on your personal blood test results. We do not sell generic products. No two patients receive the same plan. All medications and supplements are CDSCO approved."
    }
  ];

  return (
    <>
      <Head>
        <title>How to Reverse Grey Hair | Science-Backed Treatment | GreyHair.in</title>
        <meta name="description" content="Stop premature greying with blood-test based diagnosis and doctor-led treatment. GreyHair.in identifies the real cause of your grey hair and creates a personalized plan to reverse it. Based in Bengaluru." />
        <meta name="keywords" content="how to reverse grey hair, how to stop grey hair, how to prevent grey hair, premature grey hair treatment, grey hair causes, can grey hair be reversed, how to stop premature greying of hair" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Reverse Premature Grey Hair | GreyHair.in" />
        <meta property="og:description" content="Blood-test based diagnosis. Doctor-led treatment. Real results for premature grey hair." />
        <meta property="og:url" content="https://greyhair.in" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://greyhair.in" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,700;1,9..144,400&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />

        {/* Structured Data for AI search visibility */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          "name": "GreyHair.in",
          "description": "Science-backed premature grey hair reversal through blood-test diagnosis and doctor-led treatment",
          "url": "https://greyhair.in",
          "telephone": "8970521088",
          "address": { "@type": "PostalAddress", "streetAddress": "Indiranagar", "addressLocality": "Bengaluru", "addressCountry": "IN" },
          "founder": { "@type": "Person", "name": "Abhishek G" }
        })}} />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        })}} />
      </Head>

      {/* NAVBAR */}
      <nav className={styles.navbar}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoGrey}>Grey</span>
            <span className={styles.logoHair}>Hair</span>
            <span className={styles.logoDot}>.in</span>
          </Link>
          <div className={styles.navLinks}>
            <a href="#how-it-works">How It Works</a>
            <a href="#why-us">Why Us</a>
            <a href="#faq">FAQ</a>
            <a href="#about">About</a>
          </div>
          <div className={styles.navActions}>
            <Link href="/login" className={styles.btnGhost}>Login</Link>
            <Link href="/book" className={styles.btnPrimary}>Book Consultation</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>🔬 Science-Backed Grey Hair Reversal</span>
          <h1 className={styles.heroH1}>
            Grey hair at 25<br />
            <em>is not normal.</em><br />
            It&apos;s a signal.
          </h1>
          <p className={styles.heroSub}>
            We find the real cause of your premature greying through comprehensive blood tests — then prescribe targeted medication, diet changes, and doctor-led treatment to reverse it.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/book" className={`${styles.btnPrimary} ${styles.btnLg}`}>Book Free Consultation →</Link>
            <a href="#how-it-works" className={styles.btnText}>See how it works ↓</a>
          </div>
          <div className={styles.heroTrust}>
            <span>✓ Doctor-led treatment</span>
            <span>✓ Blood-test diagnosis</span>
            <span>✓ No fake products</span>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <div className={styles.heroCardRow}><span className={styles.heroCardDot} style={{background:'#4ade80'}}></span><span>B12 Deficiency detected</span></div>
            <div className={styles.heroCardRow}><span className={styles.heroCardDot} style={{background:'#facc15'}}></span><span>Ferritin: borderline low</span></div>
            <div className={styles.heroCardRow}><span className={styles.heroCardDot} style={{background:'#f87171'}}></span><span>Vitamin D: critically low</span></div>
            <div className={styles.heroCardDivider}></div>
            <div className={styles.heroCardLabel}>Your personalized treatment plan →</div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className={styles.problem} id="problem">
        <div className={styles.container}>
          <h2 className={styles.sectionH2}>Why does grey hair happen before 30?</h2>
          <p className={styles.sectionSub}>Premature grey hair reasons are almost always medical — not genetic.</p>
          <div className={styles.problemGrid}>
            {[
              { icon: "💊", title: "Vitamin B12 Deficiency", desc: "The #1 cause in India. B12 fuels melanin production. Low B12 = melanocytes stop working." },
              { icon: "🩸", title: "Low Ferritin / Iron", desc: "Iron carries oxygen to hair follicles. Deficiency starves your follicles of what they need." },
              { icon: "☀️", title: "Vitamin D3 Deficiency", desc: "D3 regulates melanocyte stem cells. 80% of urban Indians are deficient." },
              { icon: "🦋", title: "Thyroid Disorders", desc: "Both hypothyroidism and hyperthyroidism directly affect hair pigmentation cycles." },
              { icon: "😰", title: "Chronic Stress", desc: "Stress hormones deplete melanocytes faster. Stress-induced greying is reversible." },
              { icon: "🧬", title: "Poor Gut Absorption", desc: "You may eat right but not absorbing properly. Only a blood test reveals this." },
            ].map((item, i) => (
              <div className={styles.problemCard} key={i}>
                <span className={styles.problemIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.problemCallout}>
            <strong>The problem with most treatments:</strong> They treat the symptom (grey hair) — not the cause. That&apos;s why they fail.
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.howItWorks} id="how-it-works">
        <div className={styles.container}>
          <h2 className={styles.sectionH2}>How to stop premature greying of hair — the right way</h2>
          <p className={styles.sectionSub}>Three steps backed by clinical science</p>
          <div className={styles.steps}>
            {[
              { num: "01", icon: "🧪", title: "Comprehensive Blood Test", desc: "Full-panel blood test: B12, ferritin, Vitamin D, thyroid (T3, T4, TSH), homocysteine, and more. Every possible grey hair cause checked." },
              { num: "02", icon: "🔍", title: "Root-Cause Diagnosis", desc: "A licensed dermatologist or trichologist reviews your results and identifies the exact cause of your premature greying — not a guess, a diagnosis." },
              { num: "03", icon: "📋", title: "Personalized Treatment Plan", desc: "Custom plan: targeted supplementation, dietary changes, doctor-prescribed medication, and lifestyle guidance. Monthly follow-ups included." },
            ].map((step, i) => (
              <div key={i} className={styles.stepWrapper}>
                <div className={styles.step}>
                  <div className={styles.stepNum}>{step.num}</div>
                  <div className={styles.stepIcon}>{step.icon}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
                {i < 2 && <div className={styles.stepArrow}>→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className={styles.whyUs} id="why-us">
        <div className={styles.container}>
          <h2 className={`${styles.sectionH2} ${styles.white}`}>Why GreyHair.in is different</h2>
          <div className={styles.whyGrid}>
            <div className={`${styles.whyCard} ${styles.whyCardDark}`}>
              <h3>Everyone else sells you products.</h3>
              <p>Oils, serums, supplements — all marketed without knowing <em>your</em> root cause. They work for some people by accident.</p>
              <span className={styles.whyTag}>❌ Every other brand</span>
            </div>
            <div className={`${styles.whyCard} ${styles.whyCardGreen}`}>
              <h3>We give you a diagnosis first.</h3>
              <p>Blood test → Doctor analysis → Personalized plan. Nothing is prescribed until we know exactly what&apos;s causing your grey hair.</p>
              <span className={styles.whyTag}>✓ GreyHair.in</span>
            </div>
          </div>
          <div className={styles.statsRow}>
            {[["500+","Patients treated"],["92%","See improvement in 90 days"],["4.8★","Patient rating"],["3+","Specialist doctors"]].map(([v,l],i)=>(
              <div className={styles.stat} key={i}><strong>{v}</strong><span>{l}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className={styles.testimonials}>
        <div className={styles.container}>
          <h2 className={styles.sectionH2}>What patients say</h2>
          <div className={styles.testimonialGrid}>
            {[
              { name: "Rohan M., 27", loc: "Bengaluru", text: "Found out my B12 was critically low. 4 months of treatment later, I can see black hair growing back from the roots. Never thought this was possible." },
              { name: "Priya S., 24", loc: "Hyderabad", text: "I tried every serum on Instagram. Nothing worked. GreyHair.in found my ferritin was at 8. After correcting that, my greying stopped completely." },
              { name: "Arjun K., 31", loc: "Chennai", text: "The blood test revealed thyroid issues I didn't even know I had. Treating that changed my hair AND my energy. Game changer." },
              { name: "Sneha R., 26", loc: "Pune", text: "Vitamin D deficiency was my root cause. Simple to fix, impossible to discover without the test. Best decision I made for my health." },
            ].map((t, i) => (
              <div className={styles.testimonialCard} key={i}>
                <div className={styles.testimonialStars}>★★★★★</div>
                <p>&ldquo;{t.text}&rdquo;</p>
                <div><strong>{t.name}</strong><span> · {t.loc}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq} id="faq">
        <div className={styles.container}>
          <h2 className={styles.sectionH2}>Frequently Asked Questions</h2>
          <p className={styles.sectionSub}>Everything you need to know about grey hair reversal</p>
          <div className={styles.faqList}>
            {faqs.map((item, i) => (
              <div className={`${styles.faqItem} ${faqOpen === i ? styles.faqOpen : ''}`} key={i}>
                <button className={styles.faqQ} onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                  <span>{item.q}</span>
                  <span className={styles.faqChevron}>{faqOpen === i ? '−' : '+'}</span>
                </button>
                {faqOpen === i && <div className={styles.faqA}><p>{item.a}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className={styles.about} id="about">
        <div className={`${styles.container} ${styles.aboutInner}`}>
          <div className={styles.aboutText}>
            <h2 className={styles.sectionH2}>About GreyHair.in</h2>
            <p>Founded by <strong>Abhishek G</strong> in Bengaluru — from a personal frustration with premature greying and the flood of fake products that promise reversal but deliver nothing.</p>
            <p>We partnered with dermatologists, trichologists, and nutritionists to build the only platform in India that treats premature grey hair the right way: diagnose the real cause first, then treat it.</p>
            <p><strong>No snake oil. No miracle serums. Real medicine, real doctors, real results.</strong></p>
            <p>📍 Indiranagar, Bengaluru &nbsp;|&nbsp; 📞 <a href="tel:8970521088">8970521088</a></p>
          </div>
          <div className={styles.aboutVisual}>
            <div className={styles.aboutCard}>
              {[
                ["🎓", "Licensed dermatologists & trichologists"],
                ["🔬", "NABL-accredited lab partners"],
                ["📱", "Remote consultations available"],
                ["🇮🇳", "Serving all major Indian cities"],
              ].map(([icon, text], i) => (
                <div className={styles.aboutCardLine} key={i}>
                  <span>{icon}</span><span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <div className={styles.container}>
          <h2>Your grey hair has a cause.<br />We&apos;ll find it.</h2>
          <p>Book a free consultation. Get your blood test. Start your personalized treatment plan.</p>
          <div className={styles.ctaForm}>
            <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} />
            <Link href={`/book?email=${encodeURIComponent(email)}`} className={`${styles.btnPrimary} ${styles.btnLg}`}>Book Free Consultation →</Link>
          </div>
          <p className={styles.ctaNote}>No commitment. Free first consultation. Doctor-led from day one.</p>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <div>
            <div className={styles.logo}><span className={styles.logoGrey}>Grey</span><span className={styles.logoHair}>Hair</span><span className={styles.logoDot}>.in</span></div>
            <p>Science-backed premature grey hair reversal.<br />Bengaluru, India.</p>
          </div>
          <div className={styles.footerLinks}>
            <a href="#how-it-works">How It Works</a>
            <a href="#faq">FAQ</a>
            <Link href="/about">About</Link>
            <Link href="/login">Login</Link>
            <Link href="/book">Book Appointment</Link>
          </div>
          <div>
            <p>📞 8970521088</p>
            <p>📍 Indiranagar, Bengaluru</p>
            <p style={{marginTop:'8px', fontSize:'13px'}}>© 2025 GreyHair.in</p>
          </div>
        </div>
      </footer>
    </>
  );
}
