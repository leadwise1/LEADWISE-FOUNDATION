import { siteUrl, organization } from "../../seo";
import Image from "next/image";
import localFont from "next/font/local";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import s from "../../foundation.module.css";
import story from "./story.module.css";

const geist = localFont({
  src: "../../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900",
});

const headline = "More Than a Promotion:";
const subtitle = "How Cybersecurity Training Gave One Single Mom Her Time Back";

export const metadata = {
  title: "More Than a Promotion | Maya’s Cybersecurity Story | LeadWise",
  alternates: { canonical: "/stories/more-than-a-promotion" },
  description: "Maya’s promotion after tuition-free cybersecurity training gave her time to watch her son play basketball for the first time.",
};

export default function MayaStory() {
  return (
    <div className={geist.className}>
      <div className={s.site}>
        <header className={s.wrap}>
          <a className={s.brand} href="/">
            <Image src="/images/foundation.jpg" alt="" width={70} height={70} priority />
            LeadWise<span>Foundation</span>
          </a>
          <a className={s.link} href="/#impact"><ArrowLeft size={18} aria-hidden /> Our impact</a>
        </header>
        <main className={s.wrap}>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: headline + " " + subtitle,
            description: metadata.description,
            mainEntityOfPage: siteUrl + metadata.alternates.canonical,
            image: siteUrl + "/images/maya-basketball.webp",
            publisher: organization,
          }) }} />
          <article className={story.article}>
            <div className={story.hero}>
              <div>
                <p className={s.label}><i /> Learner story</p>
                <h1>{headline} <span>{subtitle}</span></h1>
              </div>
              <Image src="/images/maya-basketball.webp" width={1448} height={1086} priority
                alt="A mother applauds as her son dribbles down the basketball court." />
            </div>
            <div className={story.copy}>
              <p>Before joining LeadWise Foundation’s Google Cybersecurity program, Maya was working tirelessly as a first-line IT support technician. Even with long hours on the clock, paying the bills as a single mother was a constant struggle—and the demanding schedule meant missing out on her kids’ school events.</p>
              <p>She wanted to move up in her tech career, but the cost of specialized training felt out of reach. When she received immediate, tuition-free access to the Google Cybersecurity curriculum, she finally had a flexible path forward. Building on her existing IT support background, she gained job-ready security skills and earned a promotion.</p>
              <p>The promotion didn’t just bring financial stability—it gave her back the time that matters most. With her new role and schedule, she was finally able to sit in the stands and watch her son play in a basketball game for the very first time.</p>
              <p className={story.closing}>Her story is a reminder that accessible tech education doesn’t just change career trajectories—it strengthens families.</p>
              <a className={s.button} href="https://services.letsleadwise.org">Explore learner services <ArrowUpRight size={18} aria-hidden /></a>
            </div>
          </article>
        </main>
        <footer className={story.credits}>
          <div className={s.wrap}>
            Participant name changed to protect her privacy. This story reflects a real LeadWise learner’s experience. The image is AI-generated.
          </div>
        </footer>
      </div>
    </div>
  );
}
