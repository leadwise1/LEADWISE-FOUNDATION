import Header from '../../components/Header';
import { Updates } from '../../components/FoundationControls';
import s from '../foundation.module.css';

export const metadata = {
  title: "The Heart of LeadWise | About Us",
  description: "Learn about LeadWise Foundation’s mission, founder Shanaz Lakhani, and approach to workforce development.",
}

export default function AboutPage() {
  return (
    <main className="relative bg-cream min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8 bg-navy text-cream relative overflow-hidden">
        <div className="container-custom mx-auto relative z-10 text-center">
          <h1 className="font-cinzel text-4xl md:text-6xl font-bold mb-6 text-peach">
            The Heart of LeadWise
          </h1>
          <p className="font-oswald text-xl md:text-2xl text-cream/90 max-w-3xl mx-auto">
            Learn about our mission, our leadership, and how we help learners prepare for careers.
          </p>
        </div>
        {/* Background elements to match dynamic design */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-peach/10 blur-3xl"></div>
          <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-3xl"></div>
        </div>
      </section>

      {/* Section 1: Our "Why" (The Manifesto) */}
      <section className="py-20 px-4 md:px-8 bg-cream text-navy">
        <div className="container-custom mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold mb-4">Our "Why" (The Manifesto)</h2>
            <h3 className="font-oswald text-2xl md:text-3xl text-peach font-semibold mb-6">
              Access Delayed is Opportunity Denied.
            </h3>
          </div>
          <div className="prose prose-lg pt-4 mx-auto font-oswald text-navy/80 space-y-6 text-lg md:text-xl text-center md:text-left">
            <p>
              <strong className="text-navy font-semibold">The Core Message:</strong> Most workforce programs fail because the system makes quitting the only rational option. We don't believe in a talent shortage; we believe in a friction addiction.
            </p>
            <div className="border-l-4 border-peach pl-6 py-2 my-8">
              <p className="italic text-navy/90 text-2xl font-light leading-snug">
                LeadWise was built to eliminate the 6–12 month waitlists and multi-page applications that keep potential sidelined.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Founder Bio */}
      <section aria-labelledby="founder-name" className="py-20 px-4 md:px-8 bg-navy text-cream">
        <div className="container-custom mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h2 id="founder-name" className="font-cinzel text-3xl md:text-5xl font-bold mb-4">Shanaz Lakhani</h2>
            <p className="font-oswald text-lg text-cream/90">
              Founder &amp; Executive Director, LeadWise Foundation
            </p>
            <a className="font-oswald text-lg text-peach underline" href="mailto:lakhani@letsleadwise.org">
              lakhani@letsleadwise.org
            </a>
          </div>
          <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-8 font-oswald text-lg leading-relaxed text-cream/80 md:text-xl">
            <p>
              Shanaz Lakhani founded LeadWise Foundation to bridge the gap between education, employment, and sustainable economic mobility.
            </p>
            <p>
              A former HR director with experience in business management and organizational leadership, she leads the foundation’s workforce development initiatives, technology strategy, and strategic partnerships.
            </p>
            <p>
              Her work integrates industry-aligned education, professional mentorship, hands-on experience, and verified talent readiness. She also leads the development of AI-powered platforms that support career readiness, skills verification, corporate social responsibility, and skills-based volunteering, including a published Google Cloud Marketplace application.
            </p>
            <p>
              Under her leadership, LeadWise Foundation has expanded its reach to hundreds of learners across 20 U.S. states. She works with employers, educators, technology partners, and community organizations to create accessible pathways from learning to employment.
            </p>
            <p>
              Shanaz also serves as Lead Organizer of Google Developer Group (GDG) Frisco, Texas.
            </p>
            <div className="border-t border-white/10 pt-6">
              <h3 className="mb-4 font-cinzel text-xl font-semibold text-peach">Founder’s Perspective</h3>
              <figure className="border-l-4 border-peach pl-4 md:pl-6">
                <blockquote className="italic">
                  <p>“Education is the entry point, not the destination. The true value of learning is realized when individuals can translate knowledge into capability, capability into opportunity, and opportunity into sustainable economic independence.”</p>
                </blockquote>
                <figcaption className="mt-3 font-medium text-cream">— Shanaz Lakhani</figcaption>
              </figure>
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="mb-4 font-cinzel text-xl font-semibold text-peach">Professional Credentials</h3>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <a className="text-peach underline" href="https://partner.skills.google/public_profiles/08d3f6c0-49d7-4ec7-b15b-a0805655b052">
                    Google Skills Profile
                  </a>
                </li>
                <li>
                  <a className="text-peach underline" href="https://www.credly.com/users/sflakhani/skills">
                    Verified Professional Credentials — Credly
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The LeadWise Way (Our Method) */}
      <section className="py-20 px-4 md:px-8 bg-cream text-navy">
        <div className="container-custom mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold mb-4">The LeadWise Way (Our Method)</h2>
            <h3 className="font-oswald text-2xl md:text-3xl text-peach font-semibold mb-6">
              We Don’t Just Talk About Change; We Create It.
            </h3>
          </div>

          <h4 className="font-cinzel text-2xl text-center mb-10 font-semibold">The 3-Step Pipeline</h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-navy text-cream p-8 rounded-2xl shadow-xl flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300 border border-navy/10 hover:border-peach/30 hover:shadow-peach/10">
              <div className="w-16 h-16 rounded-full bg-peach text-navy flex items-center justify-center font-cinzel text-3xl font-bold mb-6 shadow-lg shadow-peach/20">1</div>
              <h5 className="font-cinzel text-xl font-bold mb-4 text-peach">Radical Accessibility</h5>
              <p className="font-oswald text-cream/80 text-lg">A simple 5-question entry to bypass the bureaucracy.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-navy text-cream p-8 rounded-2xl shadow-xl flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300 border border-navy/10 hover:border-peach/30 hover:shadow-peach/10">
              <div className="w-16 h-16 rounded-full bg-peach text-navy flex items-center justify-center font-cinzel text-3xl font-bold mb-6 shadow-lg shadow-peach/20">2</div>
              <h5 className="font-cinzel text-xl font-bold mb-4 text-peach">The ATS-Slayer Toolkit</h5>
              <p className="font-oswald text-cream/80 text-lg">HR-validated resume and cover letter templates designed to beat the filters.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-navy text-cream p-8 rounded-2xl shadow-xl flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300 border border-navy/10 hover:border-peach/30 hover:shadow-peach/10">
              <div className="w-16 h-16 rounded-full bg-peach text-navy flex items-center justify-center font-cinzel text-3xl font-bold mb-6 shadow-lg shadow-peach/20">3</div>
              <h5 className="font-cinzel text-xl font-bold mb-4 text-peach">The Mentorship Loop</h5>
              <p className="font-oswald text-cream/80 text-lg">Direct pairing with industry leaders to ensure you are Day-1 ready.</p>
            </div>
          </div>
        </div>
      </section>

      <div className={s.site}><footer className={s.wrap}><a href="/">LeadWise Foundation home</a><a href="/ai-policy">Privacy &amp; AI ethics</a><Updates /></footer></div>
    </main>
  );
}
