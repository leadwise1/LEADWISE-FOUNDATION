import { organization } from "./seo";
import EmployerMarquee from "../components/EmployerMarquee";
import LearningChart from "./LearningChart";
import {
  Community,
  Partnerships,
  Mission,
} from "../components/FoundationStories";
import Image from "next/image";
import localFont from "next/font/local";
import {
  ArrowDown,
  ArrowUpRight,
  GraduationCap,
  Heart,
  Network,
  Compass,
  FileSearch,
  MessagesSquare,
  Orbit,
} from "lucide-react";
import { Navigation, Updates, Voices } from "../components/FoundationControls";
import s from "./foundation.module.css";

const geist = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900",
});
export const metadata = {
  title: "LeadWise Foundation | Career Training & Mentorship",
  alternates: { canonical: "/" },
  description:
    "Explore tuition-free Google Career Certificates, career coaching and mentorship through LeadWise Foundation. Learn how to get involved as a learner, mentor or employer.",
};
const give = "https://www.paypal.com/donate?hosted_button_id=P42LVGGTL8BYU";
const services = "https://services.letsleadwise.org";
const mentors = "https://mentors.letsleadwise.org";
const partner = "mailto:partnerships@letsleadwise.org?subject=";
const marketplace = "https://console.cloud.google.com/marketplace/product/leadwise-marketplace-prod/leadwisementors-495903-82d00.endpoints.leadwise-marketplace-prod.cloud.goog";
const perspectives = [
  {
    topic: "Workforce infrastructure",
    title: "The University-Enterprise Gap Isn’t a Demand Problem. It’s an Infrastructure Problem.",
    href: "https://www.linkedin.com/pulse/university-enterprise-gap-isnt-demand-problem-its-f-s-lakhani-cmgwc",
    icon: Network,
  },
  {
    topic: "Access to opportunity",
    title: "What If Talent Wasn’t the Problem—But Opportunity Was?",
    href: "https://blog.letsleadwise.org/blog/opportunity-vs-talent",
    icon: Compass,
  },
  {
    topic: "Career preparation",
    title: "Get Past the AI Gatekeeper: Why Your Resume Isn’t Getting Interviews in 2026",
    href: "https://blog.letsleadwise.org/blog/ai-gatekeeper-resume-2026",
    icon: FileSearch,
  },
];
const paths = [
  {
    name: "Education",
    icon: GraduationCap,
    to: "#education",
    line: "Build skills for the career you want.",
  },
  {
    name: "Mentorship",
    icon: MessagesSquare,
    to: "#mentorship",
    line: "Meet people who know the work.",
  },
  {
    name: "Innovation",
    icon: Orbit,
    to: "#innovation",
    line: "Practice with AI and human feedback.",
  },
];
const journey = [
  [
    "discover",
    "Discover",
    "Which careers fit the life you want?",
    "A job title can hide the day-to-day work. Use AI Career Pathfinder to compare roles with your interests, then take your questions to a mentor.",
    services + "/pathfinder",
    "Try Career Pathfinder",
  ],
  [
    "mentorship",
    "Connect",
    "What does a Tuesday in this job look like?",
    "Before investing months in a course, talk to someone in the field. Ask what they do, what’s hard and what they wish they’d known when they started.",
    mentors,
    "Meet a mentor",
  ],
  [
    "education",
    "Learn",
    "Education gives you a voice. Skills give you power.",
    "Cost and an unpredictable schedule can put training out of reach. Explore accessible Google Career Certificate pathways through Coursera and choose a pace you can sustain.",
    services + "/courses",
    "Explore free courses",
  ],
  [
    "belong",
    "Belong",
    "Brilliance is everywhere, but belonging is rare.",
    "When you’re stuck on a lesson, learning alone can turn one question into a long pause. The Community Living Room offers peer encouragement, accountability and live support.",
    services + "/forum",
    "Visit the Learning Hub",
  ],
  [
    "innovation",
    "Practice",
    "Can you explain what you did and why?",
    "Knowing the work and talking about it are different skills. In Confidence Lab, rehearse with AI-assisted interview simulations. Use STAR feedback to clarify the situation, task, action and result, then practice with a mentor.",
    services,
    "Explore career tools",
  ],
  [
    "verify",
    "Verify",
    "Give your skills a work sample.",
    "A certificate alone can leave an employer wondering how you solve problems. Put projects and feedback in a professional profile, then describe your contribution in an ATS-friendly résumé and a tailored cover letter.",
    services + "/resume",
    "Build your résumé",
  ],
  [
    "transition",
    "Transition",
    "Certification is a milestone. Not the destination.",
    "The next step can be hard to see after a course ends. Work with a mentor on your job search, explore career coaching and employer connections, and ask which graduate resources you’re eligible for.",
    mentors,
    "Explore career coaching",
  ],
];
function LinkOut({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a className={s.link} href={href}>
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}
export default function Home() {
  return (
    <div className={geist.className}>
      <div className={s.site} id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          ...organization,
          email: "mentor@letsleadwise.org",
          telephone: "+14692151049",
        }) }} />
        <header className={s.wrap}>
          <a className={s.brand} href="#top">
            <Image
              src="/images/foundation.jpg"
              alt=""
              width={70}
              height={70}
              priority
            />
            LeadWise<span>Foundation</span>
          </a>
          <Navigation />
          <div className={s.headerActions}>
            <a href={give}><Heart size={16} aria-hidden /> Donate</a>
            <a className={s.donate} href="#partners">Partner with Us</a>
          </div>
        </header>
        <main>
          <div className={s.wrap}>
            <section className={s.hero}>
              <div>
                <p className={s.label}>
                  <i />
                  LeadWise Foundation
                </p>
                <h1>
                  Human potential.
                  <br />
                  Collective{" "}
                  <em>
                    impact.
                    <svg
                      viewBox="0 0 250 19"
                      preserveAspectRatio="none"
                      aria-hidden
                    >
                      <path
                        d="M3 15 Q104 -2 246 9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                      />
                    </svg>
                  </em>
                </h1>
                <p className={s.intro}>
                  Building the missing infrastructure between education,
                  industry expertise and workforce opportunity.
                  <span>
                    From learning to earning. From corporate engagement to
                    measurable impact.
                  </span>
                </p>
                <div className={s.actions}>
                  <a className={s.button} href="#programs">
                    Explore our ecosystem <ArrowDown size={19} />
                  </a>
                  <a className={s.link} href="#partners">
                    Partner with us <ArrowUpRight size={19} />
                  </a>
                </div>
              </div>
              <div className={s.photo}>
                <Image
                  src="/images/mentoring.webp"
                  width={1402}
                  height={1122}
                  priority
                  alt="Two women smiling as they work together on a laptop"
                />
                <svg className={s.star} viewBox="0 0 100 100" aria-hidden>
                  {Array.from({ length: 6 }, (_, i) => (
                    <path
                      key={i}
                      d="M50 0V100"
                      stroke="currentColor"
                      strokeWidth="12"
                      transform={`rotate(${i * 30 + 10} 50 50)`}
                    />
                  ))}
                </svg>
                <svg className={s.loop} viewBox="0 0 154 95" aria-hidden>
                  <path
                    d="M4 86C42 88 100 51 83 29C65 6 29 63 78 66Q113 69 149 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </section>
            <EmployerMarquee />
            <section
              className={s.paths}
              id="programs"
              aria-label="Explore our ecosystem"
            >
              {paths.map(({ name, icon: Icon, to, line }) => (
                <a href={to} key={name}>
                  <Icon size={40} strokeWidth={1.55} />
                  <ArrowUpRight size={26} />
                  <h2>{name}</h2>
                  <p>{line}</p>
                </a>
              ))}
            </section>
            <section className={s.split} id="about">
              <div>
                <p className={s.label}>Our foundation</p>
                <h2>
                  The resources exist.
                  <br />
                  The talent exists.
                  <br />
                  The opportunity to connect them is ours.
                </h2>
              </div>
              <div>
                <h3>Access delayed is opportunity denied.</h3>
                <p>
                  A learner may be ready to start today. A course might be
                  available next month. A conversation with someone in the field
                  might never happen. In the meantime, bills and family
                  responsibilities keep coming.
                </p>
              </div>
            </section>
            <section
              className={s.founderText}
              id="founders-perspective"
              aria-labelledby="founders-heading"
            >
              <div>
                <p className={s.label}>Founder’s Perspective</p>
                <h2 id="founders-heading">The certificate was never the dream.</h2>
                <p className={s.byline}>
                  <strong>F. Shanaz Lakhani</strong>
                  <br />
                  Founder &amp; Executive Director
                </p>
              </div>
              <div>
                <p>
                  Ask a child what they want to be when they grow up. They’ll
                  tell you they want to become a doctor, a lawyer, a teacher
                  or an engineer.
                </p>
                <p>
                  They envision a future. Education is the means of getting
                  there.
                </p>
                <p>
                  Yet somewhere along the way, we began treating education
                  itself as the destination. We celebrate the completion of a
                  course or the achievement of a certificate without always
                  asking whether it has brought someone closer to the life
                  they envisioned.
                </p>
                <p>That was the thinking behind LeadWise Foundation.</p>
                <p>
                  I wanted to build an organization that walks alongside
                  individuals from the very beginning of their learning
                  journey through their transition into meaningful employment.
                  Not simply providing education, but connecting learning to
                  earning.
                </p>
                <details>
                  <summary>
                    <span>Read the full founder’s message</span>
                    <span>Show excerpt only</span>
                  </summary>
                  <p>
                    <strong>
                      But as LeadWise evolved, so did my understanding of the
                      problem.
                    </strong>
                  </p>
                  <p>
                    What happens when someone invests months or years developing
                    skills, only to discover that the career they worked toward
                    looks entirely different from the one they imagined?
                  </p>
                  <p>
                    Why should someone have to reach the destination before
                    discovering whether it was the right destination for them?
                  </p>
                  <p>
                    That question became the inspiration behind our mentorship
                    ecosystem.
                  </p>
                  <p>
                    I wanted learners to have access to professionals who could
                    help them understand the realities of a career before
                    committing significant time, effort and resources to
                    pursuing it. To experience the possibilities, ask honest
                    questions and make informed decisions about their own
                    futures.
                  </p>
                  <p>Then I began looking at the other side of the equation.</p>
                  <p>
                    Employers are often expected to make significant hiring
                    decisions based on a resume, a handful of interviews and a
                    limited understanding of the individual behind those
                    credentials.
                  </p>
                  <p>
                    Considering how much of our lives we spend at work, that is
                    an extraordinary commitment for both the employer and the
                    employee.
                  </p>
                  <p>
                    What if both could get to know one another before making
                    that commitment?
                  </p>
                  <p>
                    What if professional engagement could create opportunities
                    for learners to understand industry expectations, while
                    allowing enterprises to better understand emerging talent
                    through meaningful interactions?
                  </p>
                  <p>
                    Not by replacing traditional education, internships or
                    recruitment, but by building the connections that are often
                    missing between them.
                  </p>
                  <p>That is what LeadWise is working toward today.</p>
                  <p>
                    An ecosystem where education has direction, mentorship has
                    purpose, technology strengthens human connection, and
                    opportunity is built through mutual understanding.
                  </p>
                  <p>
                    Because success should not simply mean helping someone
                    obtain a certificate or secure a job. It should mean
                    empowering people to make informed choices about their
                    futures while helping organizations discover and develop the
                    talent they need.
                  </p>
                  <p>
                    <strong>
                      Education gives you a voice. Skills give you power. The
                      right connections help you turn that power into
                      possibility.
                    </strong>
                  </p>
                  <p>
                    — F. Shanaz Lakhani <br />
                    Founder & Executive Director <br />
                    LeadWise Foundation
                  </p>
                </details>
              </div>
            </section>
          </div>
          <section className={s.system} id="journey">
            <div className={s.wrap}>
              <p className={s.label}>The career transition system</p>
              <h2>From learning to earning.</h2>
              <p className={s.journeyIntro}>
                Every stage of our career transition system exists to address a
                barrier between human potential and economic independence.
              </p>
              <ol>
                {journey.map(([id, step]) => (
                  <li key={id}>
                    <a href={"#" + id}>{step}</a>
                  </li>
                ))}
              </ol>
              {journey.map(([id, step, title, copy, url, cta], i) => (
                <article id={id} key={id}>
                  <span>
                    0{i + 1} / {step}
                  </span>
                  <h3>{title}</h3>
                  <div>
                    <p>{copy}</p>
                    <LinkOut href={url}>{cta}</LinkOut>
                    {id === "verify" && (
                      <LinkOut href={services + "/cover-letter"}>
                        Write a cover letter
                      </LinkOut>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
          <div className={s.wrap}>
            <Partnerships />
            <section className={s.split} id="partners">
              <div>
                <p className={s.label}>Partnerships</p>
                <h2>Mutual discovery before mutual commitment.</h2>
                <p className={s.journeyIntro}>
                  Universities already have learners. Enterprises already have
                  expertise. Employers already need talent. LeadWise connects
                  them through guided conversations that complement internships,
                  career centers and recruitment programs.
                </p>
                <LinkOut href="https://www.linkedin.com/pulse/university-enterprise-gap-isnt-demand-problem-its-f-s-lakhani-cmgwc">
                  Read our founder’s perspective on the university–enterprise
                  gap
                </LinkOut>
              </div>
              <div>
                {[
                  [
                    "Employers",
                    "Mentors can share how their field is changing and learn what emerging talent needs. Charitable mentoring is voluntary guidance. It involves no unpaid job trials or recruitment screening.",
                    partner + "Enterprise%20partnership",
                    "Start a conversation",
                  ],
                  [
                    "Universities",
                    "Bring a real workplace challenge into a classroom. Faculty can connect coursework to industry expectations, and students can leave with a work sample they can explain.",
                    partner + "University%20partnership",
                    "Explore a campus collaboration",
                  ],
                  [
                    "Community",
                    "Looking for people to build with? Explore workshops and technical conversations with Google Developer Group Frisco.",
                    "https://gdg.community.dev/gdg-frisco/",
                    "Visit GDG Frisco",
                  ],
                  [
                    "Enterprise technology",
                    "LeadWise Impact Ledger & Talent Agent is available through Google Cloud Marketplace. Employers can track volunteer hours, report on mentorship activity and review skills records in talent dashboards. Additional AI tools for mentorship and skills assessment are under evaluation. Software subscriptions are separate from charitable donations.",
                    partner + "Impact%20Ledger%20and%20Talent%20Agent",
                    "Discuss enterprise technology",
                  ],
                ].map(([title, body, url, cta]) => (
                  <details key={title}>
                    <summary>{title}</summary>
                    <p>{body}</p>
                    {title === "Enterprise technology" && (
                      <LinkOut href={marketplace}>View on Google Cloud Marketplace</LinkOut>
                    )}
                    <LinkOut href={url}>{cta}</LinkOut>
                  </details>
                ))}
              </div>
            </section>
            <Community />
            <section className={s.impact} id="impact">
              <p className={s.label}>
                Coursera learning activity · All time as of December 16, 2026
              </p>
              <h2>Behind every number is a person showing up.</h2>
              <div>
                {[
                  ["1,038.91", "Total recorded learning hours"],
                  ["15.28", "Average Hours per Learner"],
                  ["115.43", "Average Monthly Learning Hours"],
                ].map(([value, title]) => (
                  <p key={title}>
                    <strong>{value}</strong>
                    {title}
                  </p>
                ))}
              </div>
              <LearningChart />
              <small>
                Coursera’s all-time summary was updated December 16, 2026 at 4:32 PM CST.
                The chart covers only April through October 2026. Hours measure
                time spent learning. They do not establish certification, job
                placement or economic mobility.
              </small>
            </section>
            <a href="/stories/more-than-a-promotion" className={s.learnerStory}>
              <Image src="/images/maya-basketball.webp" width={1448} height={1086} alt="" />
              <div>
                <p className={s.label}>Learner story</p>
                <h2>More Than a Promotion</h2>
                <p>How cybersecurity training gave one single mom her time back.</p>
                <span className={s.link}>Read Maya’s story <ArrowUpRight size={18} aria-hidden /></span>
              </div>
            </a>
            <Voices />
            <section id="governance" className={s.split}>
              <div>
                <p className={s.label}>Governance &amp; transparency</p>
                <h2>How we’re accountable.</h2>
                <a
                  className={s.credential}
                  href="https://www.guidestar.org/profile/39-3296280"
                >
                  <Image
                    src="/images/candid-2026.svg"
                    width={108}
                    height={108}
                    alt="Candid Platinum Transparency 2026"
                  />
                  <span>
                    2026 Candid Platinum Seal of Transparency{" "}
                    <ArrowUpRight size={18} />
                  </span>
                </a>
              </div>
              <div>
                <h3>LeadWise Foundation</h3>
                <p>Registered 501(c)(3) nonprofit · EIN 39-3296280</p>
                <LinkOut href="/about">Meet our leadership</LinkOut>
                <details>
                  <summary>Google Cloud &amp; Workspace credentials</summary>
                  <p>
                    LeadWise Foundation participates in Google’s partner programs.
                    The levels below apply to specific products and activities.
                  </p>
                  <dl className={s.programs}>
                    <div>
                      <dt>Premier Level · Build · Global</dt>
                      <dd>Google Cloud Platform and Google Workspace</dd>
                    </div>
                    <div>
                      <dt>Partner Level · Service and Sell · North America</dt>
                      <dd>Google Cloud Platform, Google Workspace, Google Workspace for Education and Chrome</dd>
                    </div>
                  </dl>
                  <p>Program participation does not imply Google endorsement of the Foundation.</p>
                </details>
                <details>
                  <summary>Responsible AI</summary>
                  <p>
                    AI can help learners explore options and practice
                    interviews. People decide what fits their lives. Our policy
                    explains how we approach privacy, fairness and human
                    oversight.
                  </p>
                  <LinkOut href="/ai-policy">Read the AI policy</LinkOut>
                  <LinkOut href="https://www.linkedin.com/feed/update/urn:li:ugcPost:7515497072951975937/">
                    Our founder on NVIDIA, AI and robotic companions
                  </LinkOut>
                </details>
                <details>
                  <summary>Transparent reporting</summary>
                  <p>
                    We report learning hours separately from survey responses.
                    Each survey percentage reflects the people who answered that
                    question.
                  </p>
                  <LinkOut href="#impact">See learning activity</LinkOut>
                  <LinkOut href="#reviews">Read learner feedback</LinkOut>
                </details>
              </div>
            </section>
            <section className={s.editorial} id="perspectives">
              <p className={s.label}>Perspectives</p>
              <h2>Ideas from LeadWise.</h2>
              <div className={s.articles}>
                {perspectives.map(({ topic, title, icon: Icon, href }) => (
                  <a key={href} href={href}>
                    <Icon size={30} aria-hidden />
                    <span>{topic}</span>
                    <h3>{title}</h3>
                    <strong>Read perspective <ArrowUpRight size={18} aria-hidden /></strong>
                  </a>
                ))}
              </div>
              <div className={s.actions}>
                <LinkOut href="https://blog.letsleadwise.org">Explore all LeadWise insights</LinkOut>
                <LinkOut href="/services">Explore LeadWise career services</LinkOut>
              </div>
            </section>
          </div>
          <div className={s.wrap}>
            <Mission />
          </div>
          <section className={s.giving} id="cta">
            <div className={s.wrap}>
              <p className={s.label}>Giving & sponsorship</p>
              <h2>Help open the next door.</h2>
              <p>
                A gift can help a learner access training, mentoring and career
                preparation when they’re ready to start.
              </p>
              <div className={s.actions}>
                <a href={give} className={s.button}>
                  Donate with PayPal <ArrowUpRight size={18} />
                </a>
                <LinkOut href={partner + "Learner%20sponsorship"}>
                  Sponsor a learner
                </LinkOut>
                <LinkOut href="https://donation.letsleadwise.org">
                  How giving helps
                </LinkOut>
              </div>
            </div>
          </section>
        </main>
        <footer>
          <div className={s.wrap}>
            <h2>LeadWise Foundation</h2>
            <p>Education gives you a voice. Skills give you power.</p>
            <div className={s.directory}>
              <div>
                <h3>Our ecosystem</h3>
                {[
                  ["Learner services", services],
                  ["Mentorship platform", mentors],
                  ["Enterprise solutions", marketplace],
                  ["LeadWise blog", "https://blog.letsleadwise.org"],
                  ["Giving & sponsorship", "https://donation.letsleadwise.org"],
                  ["GDG Frisco", "https://gdg.community.dev/gdg-frisco/"],
                ].map(([name, url]) => (
                  <a key={url} href={url}>{name} <ArrowUpRight size={16} aria-hidden /></a>
                ))}
              </div>
              <div>
                <h3>Our foundation</h3>
                <a href="/about">About us</a>
                <a href="/about#founder-name">Leadership</a>
                <a href="#governance">Governance</a>
                <a href="/ai-policy">Privacy &amp; responsible AI</a>
                <a href="#impact">Learning activity</a>
                <a href="https://www.guidestar.org/profile/39-3296280">Transparency <ArrowUpRight size={16} aria-hidden /></a>
              </div>
              <div>
                <h3>Contact</h3>
                <a href="mailto:mentor@letsleadwise.org">mentor@letsleadwise.org</a>
                <a href="tel:+14692151049">+1 (469) 215-1049</a>
                <a href="https://www.linkedin.com/in/leadwisejvc">LinkedIn <ArrowUpRight size={16} aria-hidden /></a>
                <a href="#partners">Partner with Us</a>
                <a href={give}>Donate with PayPal <ArrowUpRight size={16} aria-hidden /></a>
              </div>
              <Updates />
            </div>
            <small>
              © {new Date().getFullYear()} LeadWise Foundation · 501(c)(3)
              nonprofit · EIN 39-3296280 · <a href="/user-terms">User terms</a>
            </small>
          </div>
        </footer>
      </div>
    </div>
  );
}
