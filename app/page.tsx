import Image from "next/image";
import Link from "next/link";
import { HeroMotion } from "./_components/HeroMotion";
import { ASSET_ROOT, GUIDE_PATH } from "./site";

const steps = [
  {
    title: "Take a prompt with you.",
    description: "Pick something to look for, like an orange bicycle or a window with flowers.",
  },
  {
    title: "Mark what catches your eye.",
    description: "When you spot it, swipe the challenge card. Seeyaa records what you saw and when.",
  },
  {
    title: "See your day again.",
    description: "Open your journal to revisit your finds by day or see them together in the week view.",
  },
];

const questions = [
  {
    question: "What do I look for?",
    answer: "Small things you might pass on an ordinary day. A red umbrella, a dog in a coat, or a window with flowers can all be prompts.",
  },
  {
    question: "Do I need to take a photo?",
    answer: "Seeing it is enough. Swipe the matching challenge card to mark your find and add it to your journal.",
  },
  {
    question: "What shows up in the journal?",
    answer: "Your finds are grouped by day, with the time you marked each one. The week view brings together today and the previous six days.",
  },
  {
    question: "What iPhone do I need?",
    answer: "Seeyaa is designed for iPhone with iOS 18 or later.",
  },
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero shell" id="preview" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title"><span className="hero-line">Catch what</span>{" "}<span className="hero-line">catches</span>{" "}<em>your eye.</em></h1>
          <p className="hero-description">Seeyaa gives you small things to look for on your everyday walks. Mark what you find and keep the moments in a journal.</p>
          <a className="button button-primary hero-action" href="#how-it-works">See how it works</a>
        </div>
        <HeroMotion />
      </section>

      <section className="flow" id="how-it-works" aria-labelledby="flow-title">
        <div className="shell flow-layout">
          <div className="flow-copy">
            <div className="section-heading">
              <h2 id="flow-title">See your day differently.</h2>
            </div>
            <ol className="flow-steps">
              {steps.map(({ title, description }) => (
                <li className="flow-step" key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
          <Image
            className="walk-photo"
            src={`${ASSET_ROOT}/noticing-walk.webp`}
            alt="An orange bicycle beneath a window box of red flowers on a quiet street"
            width={1536}
            height={1024}
            sizes="(max-width: 750px) 100vw, (max-width: 1304px) 55vw, 660px"
          />
        </div>
      </section>

      <section className="shell faq" id="faq" aria-labelledby="faq-title">
        <div className="section-heading">
          <h2 id="faq-title">Good to know.</h2>
        </div>
        <div className="faq-list">
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<span className="faq-icon" aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell closing-wrap" aria-labelledby="closing-title">
        <div className="closing">
          <div>
            <h2 id="closing-title">Take a noticing walk.</h2>
            <p>Start with three things you can look for on your next walk.</p>
          </div>
          <Link className="button button-paper" href={GUIDE_PATH}>Read the walk guide</Link>
        </div>
      </section>
    </main>
  );
}
