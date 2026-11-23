import { useState } from 'react';
import '../../landing-v5.css';

interface WebsitePageProps {
  onOpenProgramBuilder: () => void;
  onOpenGuide: () => void;
}

const TESTIMONIALS = [
  { q: "Courtney helped me hit strength goals I never thought were possible. She coached me to squat 185 lbs for reps and deadlift 225 lbs for reps, weights that once felt completely unattainable. As I got stronger, she helped me build more defined muscle, and that confidence boost was huge. Courtney kept me motivated on the hard days, celebrated the wins with me, and helped me build a healthy relationship with both my body and the gym.", a: 'Isabelle' },
  { q: "For women who are on the fence about lifting weights, don't underestimate the effect that weightlifting can have, both physically and mentally. Mel is an excellent teacher, she challenges you but also respects your limits. She teaches in a fun and relaxed way and she is always open for new suggestions or ideas.", a: 'Milou' },
  { q: "Mel and Courtney’s understanding of human behavior is what I feel leads to long term results. Before jumping into a workout routine, you put effort into understanding one’s cognitive process related to working out. Helping me change my thoughts and relationship with the gym has helped immensely. Their sole focus is helping their clients feel strong and confident.", a: 'Daniella' },
  { q: "I am very glad that I started this journey, which is now part of my routine. Seeing progress over time has really boosted my confidence in what my body can do, which I wouldn't have thought possible before.", a: 'Carlotta' },
  { q: "Courtney always has a positive, ready-to-go attitude. She's knowledgeable about exercises for pain management, listens to her clients' individual needs and wants, and is always willing to learn from them, too.", a: 'Anonymous Client' },
  { q: "The perfect mix of caring and badass. I cannot imagine better coaches.", a: 'Claudia' },
];

export function WebsitePage({ onOpenProgramBuilder, onOpenGuide }: WebsitePageProps) {
  const [testi, setTesti] = useState(0);
  const nextTesti = () => setTesti(i => (i + 1) % TESTIMONIALS.length);
  const prevTesti = () => setTesti(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div id="landing">

      {/* ── NAV ── */}
      <nav className="ln-nav">
        <button
          className="ln-nav-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          Empower<em>HER</em> Strength
        </button>
        <div className="ln-nav-links">
          <a href="#about">About</a>
          <a href="#programs">Work with us</a>
          <a href="#guide">Free Guide</a>
          <button className="ln-nav-builder" onClick={onOpenProgramBuilder}>Program Builder</button>
          <button className="ln-nav-pill" onClick={() => scrollTo('programs')}>Start Here →</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="ln-hero">
        <div className="ln-hero-inner">
          <h1 className="ln-hero-h">
            Want to get
            <span className="accent">StrongHER?</span>
          </h1>
          <div className="ln-hero-sub">
            <p>Want to get stronger but don't know where to start?</p>
            <p>
                Whether you're a beginner, an athlete, a mother, or over 65, 
                <strong> EmpowHER Strength is for every woman, every body type, 
                and every starting point.</strong> Coaches Mel and Courtney 
                bring a combined 10 years of personal training experience, 
                first-hand experience as athletes and lifters, master's degrees, 
                and certifications as behavior analysts. We're here to help you 
                build muscle, improve performance, and develop the strength to 
                support you in everyday life. The weight room belongs to you, too.
            </p>
            <p>
              No matter where you are in your fitness journey, we have tools and 
              resources to help you move forward. Start with our <strong>FREE guide</strong> to learn 
              the basics of strength training and build confidence in the gym. Want 
              to learn your lifts? Our <strong>Form Foundation program</strong> breaks down the 
              fundamentals to help you develop proper technique. Our <strong>Program Builder</strong> 
              lets you create, organize, and track your workouts, while <strong>Individualized 
              Online Coaching</strong> provides personalized programming and support tailored 
              to your goals.
            </p>

            <p>
              <strong>
              Ready to become EmpowHERed? Click below to explore our programs, find 
              the support that works for you, and take your next step toward getting 
              stronger.
              </strong>
            </p>
            
          </div>
          
          <div className="ln-hero-btns">
            <button className="ln-btn ln-btn-teal" onClick={() => scrollTo('programs')}>Start Here →</button>
            <button className="ln-btn ln-btn-gold" onClick={onOpenGuide}>Get the Free Guide</button>
            <button className="ln-btn ln-btn-ghost" onClick={onOpenProgramBuilder}>Program Builder</button>
          </div>
        </div>
      </section>

      {/* ── IS THIS YOU ── */}
      <section className="ln-section alt">
        <div className="ln-inner">
          <div className="ln-eyebrow">
            <div className="ln-eyebrow-line" />
            <div className="ln-eyebrow-text">Have you ever felt like this?</div>
          </div>
          <div className="ln-section-h" style={{ marginBottom: '16px' }}>
            We interviewed women just like you.<br />Here's what they <em>told us.</em>
          </div>
          <p style={{ fontSize: '15px', fontWeight: 300, color: '#b8afa4', lineHeight: 1.9, maxWidth: '640px', marginBottom: '48px' }}>
            We asked women about their experiences with strength training, particularly the challenges and barriers they face when using free weights and resistance equipment. These were some of the recurring themes.
          </p>

          <details className="ln-iy-hero-card">
            <summary className="ln-iy-hero-sum">
              <span className="ln-iy-hero-num">"</span>
              <span className="ln-iy-hero-q">I'm never sure if my form is correct. I'm worried about doing something wrong, setting up equipment incorrectly or hurting myself.</span>
              <span className="ln-iy-chev" aria-hidden="true" />
            </summary>
            <div className="ln-iy-hero-body">Not knowing how to perform an exercise or use a piece of equipment can make the weight room intimidating. Several women mentioned worrying about getting hurt, looking foolish or simply not knowing if they were doing an exercise correctly. You shouldn't have to guess. Learning proper technique and understanding how to move safely are skills you can build.</div>
          </details>
          <details className="ln-iy-hero-card">
            <summary className="ln-iy-hero-sum">
              <span className="ln-iy-hero-num">"</span>
              <span className="ln-iy-hero-q">I feel self-conscious about my body when working out. I worry about being judged, especially in a male-dominated space.</span>
              <span className="ln-iy-chev" aria-hidden="true" />
            </summary>
            <div className="ln-iy-hero-body">Feeling uncomfortable or intimidated in the gym shouldn't be another barrier to getting stronger. Women shouldn't have to feel out of place in the weight room. You deserve to feel confident taking up space, learning new movements and getting stronger at your own pace.</div>
          </details>
          <details className="ln-iy-hero-card">
            <summary className="ln-iy-hero-sum">
              <span className="ln-iy-hero-num">"</span>
              <span className="ln-iy-hero-q">I already walk, bike, run, swim and do yoga or Pilates. I want to start lifting, but I don't know which exercises are actually effective or how to make strength training work alongside everything else I do.</span>
              <span className="ln-iy-chev" aria-hidden="true" />
            </summary>
            <div className="ln-iy-hero-body">Being active is a great starting point, but strength training brings its own learning curve. Knowing which exercises to choose, how to structure your workouts and how to complement your other activities makes a difference. Your training should support your goals, whether that's building muscle, improving athletic performance or simply feeling stronger.</div>
          </details>
          <details className="ln-iy-hero-card">
            <summary className="ln-iy-hero-sum">
              <span className="ln-iy-hero-num">"</span>
              <span className="ln-iy-hero-q">I don't want to get too bulky or look like a man. I see so much conflicting advice about strength training that I don't know what to believe.</span>
              <span className="ln-iy-chev" aria-hidden="true" />
            </summary>
            <div className="ln-iy-hero-body">Will lifting make me bulky? Is deadlifting bad for my back? Do women need to train differently? There's so much information online, and often just as much conflicting advice. We do our best to stay up to date with the latest research, continually review our approach and adapt our coaching to the people we work with. We want you to understand not just what to do, but why you're doing it.</div>
          </details>
          <details className="ln-iy-hero-card">
            <summary className="ln-iy-hero-sum">
              <span className="ln-iy-hero-num">"</span>
              <span className="ln-iy-hero-q">I struggle with staying consistent. I want someone to help me set realistic goals, keep me accountable and give me the support I need to keep progressing.</span>
              <span className="ln-iy-chev" aria-hidden="true" />
            </summary>
            <div className="ln-iy-hero-body">Getting stronger takes time, and having a plan is only part of the picture. Learning how to build sustainable habits, measure progress and adjust your training along the way can make all the difference. Our goal is to give you the knowledge and confidence to eventually take ownership of your own training.</div>
          </details>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="ln-section" id="about">
        <div className="ln-inner">
          <div className="ln-eyebrow">
            <div className="ln-eyebrow-line" />
            <div className="ln-eyebrow-text">Real women, real results</div>
          </div>
          <div className="ln-section-h gold" style={{ marginBottom: '48px' }}>
            What it feels like<br />to finally get <em>strong.</em>
          </div>
          <div className="ln-testi-intro">
            <div className="ln-testi-featured ln-carousel">
              <div className="ln-carousel-slides" aria-live="polite">
                {TESTIMONIALS.map((t, i) => (
                  <div key={t.a} className={`ln-carousel-slide${i === testi ? ' active' : ''}`} aria-hidden={i !== testi}>
                    <div className="qt">"{t.q}"</div>
                    <div className="qa">- {t.a}</div>
                  </div>
                ))}
              </div>
              <div className="ln-carousel-controls">
                <button className="ln-carousel-btn" onClick={prevTesti} aria-label="Previous testimonial">←</button>
                <div className="ln-carousel-dots">
                  {TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.a}
                      className={`ln-carousel-dot${i === testi ? ' active' : ''}`}
                      onClick={() => setTesti(i)}
                      aria-label={`Show testimonial ${i + 1}`}
                    />
                  ))}
                </div>
                <button className="ln-carousel-btn" onClick={nextTesti} aria-label="Next testimonial">→</button>
              </div>
            </div>
            <div className="ln-testi-number-panel">
              <div>
                <div className="ln-tn-n">225</div>
                <div className="ln-tn-l">lb deadlift. Isabelle went from never lifting to competition weight.</div>
              </div>
              <div>
                <div className="ln-tn-n">185</div>
                <div className="ln-tn-l">lb squat. Same client. "Once felt completely unattainable."</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section className="ln-section alt" id="programs">
        <div className="ln-inner">
          <div className="ln-eyebrow">
            <div className="ln-eyebrow-line" />
            <div className="ln-eyebrow-text">Work with us</div>
          </div>
          <div className="ln-section-h" style={{ marginBottom: '12px' }}>
            Start where<br />you <em>are.</em>
          </div>
          <p className="ln-section-lead">Free to get started. Deeper when you are ready. Every option moves you in the same direction.</p>

          <div className="ln-prog-grid">
            <div className="ln-prog-card">
              <span className="ln-prog-tag ln-tag-free">Free</span>
              <div className="ln-prog-name">The EmpowHER Starter Guide</div>
              <div className="ln-prog-price">$0</div>
              <div className="ln-prog-tagline">Everything you need to get started with strength training, without the guesswork.</div>
              <p className="ln-prog-desc">A practical 13-page guide covering the fundamentals of lifting, from choosing weights and understanding reps to structuring workouts and progressing over time. Clear explanations, common myths debunked, and practical advice you can actually use in the gym.</p>
              <div className="ln-prog-includes">
                <div className="ln-prog-inc">Common myths about women and weightlifting</div>
                <div className="ln-prog-inc">How often to train, rest and recover</div>
                <div className="ln-prog-inc">Choosing weights, sets and reps</div>
                <div className="ln-prog-inc">Understanding RPE, RIR and progressive overload</div>
                <div className="ln-prog-inc">Building an effective workout</div>
                <div className="ln-prog-inc">Choosing exercises and understanding equipment</div>
              </div>
              <button className="ln-btn ln-btn-ghost" style={{ width: '100%', textAlign: 'center' }} onClick={onOpenGuide}>Download Free</button>
            </div>

            <div className="ln-prog-card featured">
              <span className="ln-prog-tag ln-tag-pop">Most popular</span>
              <div className="ln-prog-name">Form Foundations</div>
              <div className="ln-prog-price">$150 <sub>$25/wk</sub></div>
              <div className="ln-prog-tagline">Stop wondering if you're doing it right. Know.</div>
              <p className="ln-prog-desc">6 weeks of real coaching via WhatsApp. You film yourself, we watch and give you honest, specific feedback on your movement. What to fix, why it matters, how to feel it working.</p>
              <div className="ln-prog-includes">
                <div className="ln-prog-inc">Choose a movement focus every 2 weeks</div>
                <div className="ln-prog-inc">Personalized video feedback from a real coach</div>
                <div className="ln-prog-inc">Works for squat, deadlift, bench, OHP and more</div>
                <div className="ln-prog-inc">Klarna available, money-back guarantee</div>
              </div>
              <a href="mailto:melody@empowherstrength.com" className="ln-btn ln-btn-teal" style={{ width: '100%', textAlign: 'center' }}>Start Form Foundations</a>
            </div>

            <div className="ln-prog-card">
              <span className="ln-prog-tag ln-tag-full">Full Coaching</span>
              <div className="ln-prog-name">Online Coaching</div>
              <div className="ln-prog-price">$300 <sub>$75/wk</sub></div>
              <div className="ln-prog-tagline">A real coach who knows you, built around your life.</div>
              <p className="ln-prog-desc">Custom programming, weekly check-ins, direct access to us. For women who want more than a plan. A coach who adjusts as you grow and is genuinely invested in your results.</p>
              <div className="ln-prog-includes">
                <div className="ln-prog-inc">Custom 6-week program for your goals</div>
                <div className="ln-prog-inc">Initial consultation, we learn you first</div>
                <div className="ln-prog-inc">Weekly form check-ins and adjustments</div>
                <div className="ln-prog-inc">24-hour response guarantee, money-back</div>
              </div>
              <a href="mailto:courtney@empowherstrength.com" className="ln-btn ln-btn-ghost" style={{ width: '100%', textAlign: 'center' }}>Start Online Coaching</a>
            </div>
          </div>

          {/* Program Builder CTA */}
          <div className="ln-builder-card">
            <div className="ln-builder-card-left">
              <div className="ln-builder-tag">Free tool · included with account</div>
              <div className="ln-builder-title">
                Build your own<br /><em>program.</em>
              </div>
              <p className="ln-builder-desc">
                Our free Program Builder lets you create a custom training plan — choose your goal, your split, and your equipment. Generate a personalized week, log your workouts, and track progress over time.
              </p>
            </div>
            <div className="ln-builder-btns">
              <button className="ln-btn ln-btn-teal" onClick={() => window.open('/program-builder', '_blank')}>Open Program Builder →</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── COACHES ── */}
      <section className="ln-section">
        <div className="ln-inner">
          <div className="ln-eyebrow">
            <div className="ln-eyebrow-line" />
            <div className="ln-eyebrow-text">Meet your coaches</div>
          </div>
          <div className="ln-section-h" style={{ marginBottom: '12px' }}>
            We have been where<br />you <em>are.</em>
          </div>
          <p className="ln-section-lead">We are not influencers. We do not sell supplements. We figured out strength training ourselves and built EmpowHER Strength so other women would not have to take as long as we did.</p>
          <div className="ln-coaches-grid">
            <div className="ln-coach-card">
              <div className="ln-coach-overline">Geneva, Switzerland · In-person and Online</div>
              <div className="ln-coach-name">Coach Mel</div>
              <div className="ln-coach-location">NASM CPT, Master's in Behavior Science</div>
              <p className="ln-coach-bio">
                Mel is a lifelong martial artist who came to strength training after years of dealing with recurring issues from sparring. Strength training did not just change her physically. <strong>It completely changed what she believed her body was capable of.</strong>
                <br /><br />
                She coaches in-person in Geneva and founded the first women's powerlifting class at CERN, teaching dozens of women how to lift, progress, and build real confidence in the weight room.
              </p>
              <div className="ln-coach-creds">
                <div className="ln-coach-cred">NASM Certified Personal Trainer</div>
                <div className="ln-coach-cred">Master's in Applied Behavior Science</div>
                <div className="ln-coach-cred">5+ years Brazilian Jiu Jitsu</div>
                <div className="ln-coach-cred">Coached athletes ages 3 to 70</div>
              </div>
            </div>
            <div className="ln-coach-card">
              <div className="ln-coach-overline">United States · Online</div>
              <div className="ln-coach-name">Coach Courtney</div>
              <div className="ln-coach-location">NASM CPT, Board Certified in Behavior Science</div>
              <p className="ln-coach-bio">
                Courtney is a former competitive gymnast who trained for 18 years before moving into endurance sports, where she quickly realized that more cardio was not the answer. <strong>Smarter, structured strength training was.</strong>
                <br /><br />
                Her background in behavior science means she understands not just how to build a great program, but why people follow through long term, and what to do when they do not.
              </p>
              <div className="ln-coach-creds">
                <div className="ln-coach-cred">NASM Certified Personal Trainer</div>
                <div className="ln-coach-cred">Board Certified in Behavior Science</div>
                <div className="ln-coach-cred">Master's in Applied Behavior Analysis</div>
                <div className="ln-coach-cred">18 years competitive gymnastics</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FREE GUIDE ── */}
      <section className="ln-section alt" id="guide">
        <div className="ln-inner">
          <div className="ln-guide-grid">
            <div>
              <div className="ln-eyebrow gold">
                <div className="ln-eyebrow-line" />
                <div className="ln-eyebrow-text">Free resource</div>
              </div>
              <div className="ln-section-h gold" style={{ marginBottom: '20px' }}>
                We had to figure it<br />out on our own. <em>You don't.</em>
              </div>
              <p style={{ fontSize: '15px', fontWeight: 300, color: 'var(--muted)', lineHeight: 1.9, marginBottom: '14px' }}>
                13 pages of everything I wish someone had told me when I started. Myths debunked. Form basics. Progressive overload explained. How to structure your week and actually understand what you are doing.
              </p>
              <p style={{ fontSize: '15px', fontWeight: 300, color: 'var(--muted)', lineHeight: 1.9, marginBottom: '36px' }}>
                <strong style={{ color: 'var(--warm)', fontWeight: 400 }}>Read it once. Use it forever.</strong>
              </p>
              <button className="ln-btn ln-btn-gold" onClick={onOpenGuide}>Get the Free Guide</button>
            </div>
            <div>
              <div style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '20px' }}>What's inside</div>
              <div className="ln-guide-chapter-list">
                {[
                  "The 6 biggest myths about women and lifting, debunked",
                  "How to structure your training week and rest days",
                  "What weight to use and when to go heavier",
                  "Progressive overload explained simply",
                  "Building an effective workout from scratch",
                  "Free weights vs. machines, what actually matters",
                  "Form, intensity, and mind-muscle connection",
                  "Warm-up, recovery, and what the research actually says",
                  "Balancing lifting, cardio, and your real life",
                ].map((chapter, i) => (
                  <div className="ln-gc" key={i}>
                    <div className="ln-gc-n">{String(i + 1).padStart(2, '0')}</div>
                    <div className="ln-gc-title">{chapter}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="ln-fcta">
        <div className="ln-fcta-glow" />
        <h2 className="ln-fcta-h">
          Still not sure?
          <em>Just send us an email.</em>
        </h2>
        <p className="ln-fcta-sub">No pressure. No sales pitch. Tell us where you are and what you are looking for. We will tell you honestly what we think will help most.</p>
        <div className="ln-fcta-btns">
          <a href="mailto:melody@empowherstrength.com" className="ln-btn ln-btn-teal">Email Mel</a>
          <a href="mailto:courtney@empowherstrength.com" className="ln-btn ln-btn-teal">Email Courtney</a>
          <button className="ln-btn ln-btn-ghost" onClick={onOpenProgramBuilder}>Try the Program Builder</button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="ln-footer">
        <div className="ln-footer-brand">Empower<em>HER</em> Strength LLC</div>
        <div className="ln-footer-links">
          <a href="#about">About</a>
          <a href="#programs">Work with us</a>
          <a href="#guide">Free Guide</a>
          <button onClick={onOpenProgramBuilder}>Program Builder</button>
          <a href="mailto:melody@empowherstrength.com">Contact</a>
        </div>
        <div className="ln-footer-contact">
          melody@empowherstrength.com<br />
          courtney@empowherstrength.com<br />
          @empowher_strength
        </div>
      </footer>

    </div>
  );
}
