import Image from "next/image";
import Link from "next/link";
import { PreviewButton } from "./_components/PreviewButton";
import { ASSET_ROOT, GUIDE_PATH } from "./site";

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
    answer: "Seeyaa is designed for iPhone with iOS 18 or later. This site shows a preview of the app.",
  },
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero shell" id="preview" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> Made for iPhone</p>
          <h1 id="hero-title"><span className="hero-line">Catch what</span>{" "}<span className="hero-line">catches</span>{" "}<em>your eye.</em></h1>
          <p className="hero-description">Turn the routes you already walk into little discoveries. Spot everyday details, mark what you find, and see your day again in Seeyaa.</p>
          <div className="hero-actions">
            <PreviewButton />
            <a className="text-link" href="#how-it-works">How it works</a>
          </div>
        </div>
        <figure className="hero-art">
          <span className="orbit orbit-one" aria-hidden="true" />
          <span className="orbit orbit-two" aria-hidden="true" />
          <span className="orbit orbit-three" aria-hidden="true" />
          <span className="art-glint" aria-hidden="true">✦</span>
          <span className="art-glint art-glint-small" aria-hidden="true">✧</span>
          <div className="phone">
            <div className="phone-screen">
              <Image src={`${ASSET_ROOT}/onboarding-poster.jpg`} alt="The Seeyaa onboarding eye surrounded by a bicycle, camera, strawberry and other things to notice" width={540} height={960} sizes="(max-width: 520px) 43vw, 255px" priority />
            </div>
            <span className="phone-island" aria-hidden="true" />
            <span className="phone-home" aria-hidden="true" />
            <span className="border-beam" aria-hidden="true" />
          </div>
          <figcaption className="art-caption">From the Seeyaa onboarding</figcaption>
        </figure>
      </section>

      <section className="flow" id="how-it-works" aria-labelledby="flow-title">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">How it works</p>
            <h2 id="flow-title">See your day differently.</h2>
            <p>Take a prompt with you, mark the moment, and come back to it in your journal.</p>
          </div>
          <div className="flow-steps">
            <article className="flow-step">
              <div className="step-art spot-art" aria-hidden="true">
                <div className="prompt-card"><span>☂️</span><strong>A red umbrella</strong></div>
              </div>
              <h3>Spot a little thing</h3>
              <p>Pick a short challenge and keep an eye out on the way to wherever you’re going.</p>
            </article>
            <article className="flow-step">
              <div className="step-art swipe-art" aria-hidden="true">
                <div className="swipe-track"><div className="swipe-knob">✓</div><span>Mark as seen</span></div>
              </div>
              <h3>Swipe to mark it</h3>
              <p>When you see it, swipe the challenge card. Seeyaa adds the find and its time to your journal.</p>
            </article>
            <article className="flow-step">
              <div className="step-art journal-art" aria-hidden="true">
                <div className="journal-page journal-back" />
                <div className="journal-page"><strong>Today</strong><span>8:12 · Window with flowers</span><span>9:45 · Red umbrella</span></div>
              </div>
              <h3>See your day again</h3>
              <p>Flip through your finds by day or open your week to see what caught your eye recently.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="shell faq" id="faq" aria-labelledby="faq-title">
        <div className="section-heading">
          <p className="eyebrow">FAQ</p>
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
          <Image src={`${ASSET_ROOT}/app-icon.png`} width={72} height={72} alt="" />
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
