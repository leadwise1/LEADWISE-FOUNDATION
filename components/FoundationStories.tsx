import {
  ArrowDown,
  ArrowUpRight,
  School,
  Building2,
  Clock,
  ChartNoAxesCombined,
  CircleCheck,
  Network,
  CodeXml,
  BrainCircuit,
  Users,
  Presentation,
} from "lucide-react";
import s from "../app/foundation.module.css";

const events = [
  ["2026-12-10", "GDG Frisco Study Jam: Earn a Google Cloud Skill Badge"],
  ["2026-11-18", "GDG Cloud Southlake #58: Sal Mineo: AI Attacks Systems Through Identities. See How to Stop It."],
  ["2026-09-10", "GDG Frisco Build Night: From Zero to Hero — AI-Powered Flutter Apps"],
  ["2026-09-02", "Legacy Code Migration Using AI Orchestration"],
  ["2026-08-31", "Mastering AI App Development with Cynthia Jiang"],
  ["2026-08-07", "GDG Frisco x Stripe Dallas: Startup Week Tech Meet"],
  ["2026-06-30", "GDG Frisco Build Night: AI for Career Acceleration & Developer Growth"],
  ["2025-10-29", "GDG Cloud Southlake #47: Bala Desikan: Build Autonomous Agentic AI Apps on GCP"],
  ["2025-10-18", "AI Innovations: Latest Google Cloud Tools"],
  ["2025-02-08", "Info Session: Associate Cloud Engineer Certification Course"],
  ["2024-08-28", "GDG Cloud Southlake #35: Aravind Iyengar: The Role of AI in Cyber Risk Management"],
];

function eventRow([date, title]: string[]) {
  const [year, , day] = date.split("-");
  const month = new Date(date).toLocaleString("en-US", { month: "short", timeZone: "UTC" });
  return (
    <li key={date}>
      <time dateTime={date}>
        {month}
        <b>{day}</b>{year}
      </time>
      <span>{title}</span>
    </li>
  );
}

export function Partnerships() {
  return (
    <>
      <section id="conversation" className={s.feature}>
        <div>
          <p className={s.label}>The power of 30 minutes</p>
          <div className={s.minute}>
            <b>
              30<small>Minutes</small>
            </b>
            <h2>
              Sometimes, all it takes is a conversation with the right person.
            </h2>
          </div>
          <p>
            Think back to your first job. What do you wish someone had told you
            before you started? In half an hour, you could help a learner see
            what the work involves and decide what to try next. In return, their
            questions might change how you explain your field to a newcomer.
          </p>
          <a className={s.link} href="https://mentors.letsleadwise.org">
            Explore mentoring <ArrowUpRight size={18} />
          </a>
        </div>
        <div className={s.questions}>
          {[
            "What does this job actually look like?",
            "What skills do you use every day?",
            "Here’s something I built. What am I missing?",
            "What would make me more employable?",
          ].map((q) => (
            <p key={q}>“{q}”</p>
          ))}
          <strong>
            Your everyday expertise could be someone else’s missing piece.
          </strong>
        </div>
      </section>
      <section id="collaboration" className={s.feature}>
        <div className={s.bridge}>
          <div>
            <School />
            <h3>Universities</h3>Students bring emerging skills and questions
            from the classroom.
          </div>
          <div>
            <Building2 />
            <h3>Enterprises</h3>Professionals bring experience and real problems
            to solve.
          </div>
          <svg viewBox="0 0 300 55" aria-hidden>
            <path
              d="M75 0V15Q75 26 86 26H214Q225 26 225 15V0M150 26V51M144 45L150 51L156 45"
              fill="none"
              stroke="#89969b"
              strokeWidth="2"
            />
            <circle cx="150" cy="26" r="4" fill="currentColor" />
          </svg>
          <div>
            <h3>LeadWise Foundation</h3>We connect students and professionals
            through mentoring, project feedback and guided practice.
          </div>
          <div>
            <ArrowDown />
            <h3>Shared opportunity</h3>Students see how their skills translate
            to work. Employers see how students approach a challenge.
          </div>
        </div>
        <div className={s.csr}>
          <p className={s.label}>Corporate social responsibility</p>
          <h2>What if your CSR hours could build your future workforce?</h2>
          <p>
            LeadWise connects employee expertise, skills-based volunteering and
            structured learner development to help enterprises translate
            corporate engagement into measurable social impact and stronger
            talent pipelines.
          </p>
          <p>
            <strong>LeadWise Impact Ledger &amp; Talent Agent</strong> is our
            planned enterprise software for documenting mentorship and helping
            employers see the skills learners demonstrate. Explore the proposed
            capabilities under Enterprise technology below.
          </p>
          <div className={s.tiles}>
            <span>
              <Clock />
              Skills-based volunteering
            </span>
            <span>
              <ChartNoAxesCombined />
              Impact reporting
            </span>
            <span>
              <CircleCheck />
              Evidence of skills
            </span>
            <span>
              <Network />
              Talent development
            </span>
          </div>
          <a
            className={s.button}
            href="mailto:partnerships@letsleadwise.org?subject=Institutional%20partnership"
          >
            Become an institutional partner <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
export function Community() {
  return (
    <>
      <section className={s.note} id="founder">
        <div>
          <p className={s.label}>A note from our founder</p>
          <h2>Belonging before brilliance.</h2>
        </div>
        <div>
          <blockquote>
            “Sometimes the best thing you can build isn’t just the project. It’s
            the confidence and relationships that come from building it
            together.”
          </blockquote>
          <p>
            We want people to feel free to ask questions, share unfinished
            ideas, learn from mistakes and build alongside one another.
          </p>
        </div>
      </section>
      <section className={s.feature} id="community">
        <div className={s.gdg}>
          <p className={s.label}>Community spotlight</p>
          <h2>Google Developer Group Frisco</h2>
          <p>
            <strong>194 community members</strong>
          </p>
          <p>
            F. Shanaz Lakhani, founder of LeadWise Foundation, serves as GDG Lead Organizer for Frisco. GDG Frisco is an independent developer community. Participation does not imply Google endorsement.
          </p>
          <p>
            Bring an idea, a project or a question. Meet developers and other
            learners in North Texas who enjoy working through technical
            challenges together.
          </p>
          <div className={s.tiles}>
            <span>
              <CodeXml />
              Hands-on technical labs
            </span>
            <span>
              <BrainCircuit />
              AI & cloud workshops
            </span>
            <span>
              <Users />
              Professional networking
            </span>
            <span>
              <Presentation />
              Industry expert sessions
            </span>
          </div>
          <a className={s.button} href="https://gdg.community.dev/gdg-frisco/">
            Explore GDG Frisco <ArrowUpRight size={18} />
          </a>
        </div>
        <div>
          <h3>Past community events</h3>
          <ul className={s.events}>{events.slice(0, 4).map(eventRow)}</ul>
          <details className={s.archive}>
            <summary>Earlier events ({events.length - 4})</summary>
            <ul className={s.events}>{events.slice(4).map(eventRow)}</ul>
          </details>
        </div>
      </section>
    </>
  );
}
export function Mission() {
  return (
    <section className={s.feature} id="mission">
      <div>
        <p className={s.label}>How we work together</p>
        <h2>One mission. Connected contributions.</h2>
        <p>
          A learner brings a project. A mentor takes time to review it. A donor
          helps cover the cost of training. Each contribution helps someone take
          the next step toward work they want to do.
        </p>
        <a className={s.link} href="#cta">
          Support a learner <ArrowDown size={18} />
        </a>
      </div>
      <div className={s.map}>
        <div>
          <b>Learners</b>Time and determination
        </div>
        <div>
          <b>Donors</b>Resources for learning
        </div>
        <div>
          <b>LeadWise Foundation</b>Connects people and support
        </div>
        <div>
          <b>Industry</b>Expertise and feedback
        </div>
        <div>
          <small>Our shared goal</small>
          <b>Economic mobility</b>
        </div>
      </div>
    </section>
  );
}
