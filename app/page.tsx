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
  title: "LeadWise Foundation | Human potential. Collective impact.",
  description:
    "Explore education, mentorship and industry partnerships that help people move from learning to earning.",
};
const give = "https://www.paypal.com/donate?hosted_button_id=P42LVGGTL8BYU";
const services = "https://services.letsleadwise.org";
const mentors = "https://mentors.letsleadwise.org";
const partner = "mailto:partnerships@letsleadwise.org?subject=";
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
    "education",
    "Education gives you a voice. Skills give you power.",
    "Explore a career before committing to it. Try a course in data analytics or cybersecurity, then put what you learn to work on a project you can show someone.",
    services + "/courses",
    "Explore free courses",
  ],
  [
    "mentorship",
    "Brilliance is everywhere, but belonging is rare.",
    "What does a Tuesday in this job actually look like? Ask a mentor about the decisions they make, the people they work with and what they wish they’d known on day one.",
    mentors,
    "Explore mentorship",
  ],
  [
    "innovation",
    "Certification is a milestone, not the destination.",
    "Use AI to rehearse an interview or describe a project in your own words. Bring that answer to a mentor who can ask the follow-up question you didn’t expect.",
    services,
    "Explore career tools",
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
          <a className={s.donate} href={give}>
            <Heart size={17} />
            Donate
          </a>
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
                  We connect education, mentorship, technology and industry to
                  help people move from learning to earning.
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
                <details>
                  <summary>A word from our founder</summary>
                  <p>
                    When you ask a child what they want to be, they’ll tell you
                    about a life they can imagine. A doctor. A teacher. A
                    lawyer. The certificate was never the dream.
                  </p>
                  <p>
                    I started LeadWise to help people move from learning to
                    earning. Then I wondered, what if you spend all that time
                    preparing for a career, only to find out the day-to-day work
                    isn’t the life you pictured?
                  </p>
                  <p>
                    That’s why we brought mentoring earlier into the journey.
                    Learners can see the work up close. Employers can see
                    someone think through a problem. Both get to ask, “Is this a
                    good fit?”
                  </p>
                </details>
              </div>
            </section>
          </div>
          <section className={s.system} id="journey">
            <div className={s.wrap}>
              <p className={s.label}>The career transition system</p>
              <h2>From learning to earning.</h2>
              <ol>
                {[
                  "Learn",
                  "Practice",
                  "Mentor",
                  "Develop",
                  "Verify",
                  "Connect",
                  "Transition",
                ].map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {journey.map(([id, title, copy, url, cta], i) => (
                <article id={id} key={id}>
                  <span>
                    0{i + 1} / {paths[i].name}
                  </span>
                  <h3>{title}</h3>
                  <div>
                    <p>{copy}</p>
                    <LinkOut href={url}>{cta}</LinkOut>
                  </div>
                </article>
              ))}
              <LinkOut href={services + "/resume"}>Build your résumé</LinkOut>
            </div>
          </section>
          <div className={s.wrap}>
            <Partnerships />
            <section className={s.split} id="partners">
              <div>
                <p className={s.label}>Partnerships</p>
                <h2>
                  What could we learn about each other before the interview?
                </h2>
              </div>
              <div>
                {[
                  [
                    "Employers",
                    "Invite employees to mentor a learner or review a project. Learners get feedback from someone doing the job, and your team sees how they tackle a problem.",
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
                    "Explore LeadWise software for organizations managing mentorship and workforce programs. Commercial services are separate from charitable giving.",
                    "/services",
                    "View enterprise services",
                  ],
                ].map(([title, body, url, cta]) => (
                  <details key={title}>
                    <summary>{title}</summary>
                    <p>{body}</p>
                    <LinkOut href={url}>{cta}</LinkOut>
                  </details>
                ))}
              </div>
            </section>
            <Community />
            <section className={s.impact} id="impact">
              <p className={s.label}>Coursera learning activity</p>
              <h2>Behind every number is a person showing up.</h2>
              <div>
                {[
                  ["1,038.2", "Total Hours"],
                  ["15.27", "Average Hours per Learner"],
                  ["115.36", "Average Monthly Learning Hours"],
                ].map(([value, title]) => (
                  <p key={title}>
                    <strong>{value}</strong>
                    {title}
                  </p>
                ))}
              </div>
              <LearningChart />
              <small>
                Source: LeadWise Foundation’s Coursera report. These figures
                measure time spent learning. They do not indicate certifications
                earned or jobs secured.
              </small>
            </section>
            <Voices />
            <section className={s.split} id="perspectives">
              <div>
                <p className={s.label}>Perspectives</p>
                <h2>Ideas from LeadWise.</h2>
              </div>
              <div>
                <LinkOut href="https://www.linkedin.com/pulse/university-enterprise-gap-isnt-demand-problem-its-f-s-lakhani-cmgwc">
                  The University-Enterprise Gap Isn’t a Demand Problem. It’s an
                  Infrastructure Problem.
                </LinkOut>
                <LinkOut href="https://blog.letsleadwise.org">
                  Explore the blog
                </LinkOut>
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
              </div>
            </div>
          </section>
        </main>
        <footer className={s.wrap}>
          <div>
            <h3>LeadWise Foundation</h3>
            <a href="mailto:mentor@letsleadwise.org">mentor@letsleadwise.org</a>
            <a href="tel:+14692151049">+1 (469) 215-1049</a>
            <a href="https://www.linkedin.com/in/leadwisejvc">LinkedIn</a>
          </div>
          <div>
            <h3>Governance & transparency</h3>
            <a href="/about">About us</a>
            <a href="/ai-policy">Privacy &amp; AI ethics</a>
            <a href="/user-terms">User terms</a>
            <a href="#impact">Learning activity</a>
          </div>
          <Updates />
          <small>
            © {new Date().getFullYear()} LeadWise Foundation · 501(c)(3)
            nonprofit · EIN 39-3296280
          </small>
        </footer>
      </div>
    </div>
  );
}
