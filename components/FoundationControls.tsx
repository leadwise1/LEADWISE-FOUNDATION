"use client";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Menu, X, Pause, Play } from "lucide-react";

import s from "../app/foundation.module.css";

export function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <nav
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <div className={open ? s.open : undefined}>
        {[
          ["Our foundation", "about"],
          ["Ecosystem", "programs"],
          ["Impact", "impact"],
          ["Perspectives", "perspectives"],
          ["Get involved", "cta"],
        ].map(([label, id]) => (
          <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
export function Updates() {
  const [email, setEmail] = useState("");
  const draft =
    "mailto:mentor@letsleadwise.org?subject=LeadWise%20updates&body=" +
    encodeURIComponent(
      "Please send LeadWise Foundation news and program updates to " +
        email +
        ".",
    );
  return (
    <div>
      <h3>Stay connected</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = draft;
        }}
      >
        <input
          aria-label="Email for foundation updates"
          type="email"
          required
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button aria-label="Open email request">
          <ArrowRight />
        </button>
      </form>
      <small>Send the request in your email app to ask for updates.</small>
    </div>
  );
}
// LeadWise Learner Voice and Impact Survey, December 2026 snapshot.
// Published percentages, rounded to one decimal place.
const responses = [
  ["Extremely likely", 92.9],
  ["Likely", 7.1],
  ["Neutral", 0],
  ["Unlikely", 0],
  ["Extremely unlikely", 0],
] as const;
const percent = responses[0][1];
const reviews = [
  "Course access has helped to improve skills\nLooking forward to access more courses",
  "Thanks for all the support!",
  "It was a good opportunity to learn the basics of AI through this course. I would love to do an intermediate level course to broaden my horizon. Creating WhatsApp group was a great idea for quick communication. Thank you",
  "Thank you for the experience!\nDefinitely be waiting for more Courses. Please include cloud services modules",
  "Great help from Leadwise offered to us. Really appreciated.",
  "I really appreciate the help that you provided. It came at a difficult time in my life.",
  "Love the course the way it break down and thanks to Leadwise always ready to help!",
  "Having a good time",
  "Thanks",
  "All good",
  "😘",
  "N/a",
  "What",
  "AK",
];

export function Voices() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % reviews.length),
      Math.max(8000, reviews[index].split(/\s+/).length * 400),
    );
    return () => clearTimeout(timer);
  }, [playing, index]);
  function move(delta: number) {
    setPlaying(false);
    setIndex((i) => (i + delta + reviews.length) % reviews.length);
  }
  return (
    <section id="reviews" className={s.voices}>
      <p className={s.label}>Community voices</p>
      <h2>Would learners recommend LeadWise?</h2>
      <p>LeadWise Learner Voice and Impact Survey · November 6–December 2, 2026</p>
      <article className={s.feedback}>
        <section aria-label="Recommendation results">
          <figure
            style={{
              background: `conic-gradient(var(--lime) ${percent}%, #82b7eb 0)`,
            }}
          >
            <figcaption>
              <b>{percent}%</b>Extremely likely
            </figcaption>
          </figure>
          <dl>
            {responses.map(([answer, percentage]) => (
              <div key={answer}>
                <dt>{answer}</dt>
                <dd>{percentage}%</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-label="Anonymous learner comments">
          <blockquote aria-live={playing ? "off" : "polite"}>
            “{reviews[index]}”<cite>Anonymous survey response</cite>
          </blockquote>
          <div>
            <button aria-label="Previous review" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button
              aria-label={playing ? "Pause reviews" : "Play reviews"}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <select
              aria-label="Choose review"
              value={index}
              onChange={(e) => move(Number(e.target.value) - index)}
            >
              {reviews.map((review, i) => (
                <option key={i} value={i}>
                  {review.length > 32 ? review.slice(0, 30).trimEnd() + "…" : review}
                </option>
              ))}
            </select>
            <button aria-label="Next review" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </section>
      </article>
      <p>
        Learners valued quick answers in the WhatsApp group and asked for
        intermediate AI courses and cloud services modules.
      </p>
    </section>
  );
}
