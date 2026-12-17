import type { Metadata } from "next";
import {
  CONTACT_EMAIL,
  FAQ_ITEMS,
  FAQ_JSON_LD,
  PLAY_STORE_URL,
  DEVELOPER_PORTFOLIO,
} from "./lib/site";
import {
  Sculpture,
  Sound,
  Navigation,
  PatternSky,
  Example,
} from "./components/experience";
import { ScrollScenes, Walkthrough } from "./components/screen-tour";
import "./home.css";
import "./motion.css";

import { Brand, Filaments } from "./components/identity";

export const metadata: Metadata = {
  title: "Aks — Self-reflection, mood tracking & habit experiments for Android",
  alternates: { canonical: "/" },
};

function Download() {
  return (
    <a className="storeLink" href={PLAY_STORE_URL}>
      <svg
        width="22"
        height="24"
        viewBox="0 0 24 26"
        fill="currentColor"
        aria-hidden
      >
        <path fill="#4285f4" d="M1 1 13 13 1 25Q0 24 0 22V4Q0 2 1 1" />
        <path fill="#34a853" d="M1 1Q2 0 4 1L17 8.5 13 13Z" />
        <path fill="#ea4335" d="M1 25Q2 26 4 25L17 17.5 13 13Z" />
        <path
          fill="#fbbc04"
          d="M17 8.5 22 11.5Q24 13 22 14.5L17 17.5 12.5 13Z"
        />
      </svg>
      Get it on Google Play
    </a>
  );
}

export default function Home() {
  return (
    <main className="aks" id="top">
      <ScrollScenes />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <section className="vista">
        <Sculpture />
        <header>
          <Brand />
          <Navigation />
        </header>
        <div className="opening">
          <h1>
            Understand
            <br />
            <i>yourself.</i>
          </h1>
          <p>
            Some days you’re sharp. Others, you can barely focus. Talk to Aks
            and start noticing what makes the difference.
          </p>
          <div className="actions">
            <Download />
            <Example />
          </div>
        </div>
        <div className="edge">
          <a href="#how">
            <span className="scrollMark" aria-hidden />
            Scroll to explore
          </a>
          <Sound />
        </div>
      </section>
      <section className="story inset" id="how">
        <Filaments id="storyLight" />
        <div className="eyeline">How it works</div>
        <h2>
          “Why am I so tired
          <br /> <i>every Tuesday?”</i>
        </h2>
        <p>
          By Friday, it’s hard to remember what Monday night looked like. Here’s
          how a few words in Aks can help you piece it together.
        </p>
        <div className="notes">
          <article>
            <small>Monday evening</small>
            <h3>Say what happened.</h3>
            <p>
              “I opened my laptop after dinner to send one email. It’s midnight
              and I’m still here.” Type it in Mirror or say it out loud.
            </p>
          </article>
          <article>
            <small>Three Tuesdays later</small>
            <h3>Check the pattern.</h3>
            <p>
              Aks notices that your low-energy mornings often follow late nights
              at work. Open the original entries and see whether that rings
              true.
            </p>
          </article>
          <article>
            <small>Next Monday</small>
            <h3>Try one change.</h3>
            <p>
              Leave the laptop closed after dinner. Check in the next morning.
              Repeat for a few weeks and compare how you felt.
            </p>
          </article>
        </div>
      </section>
      <Walkthrough />
      <section className="sky">
        <PatternSky />
        <div>
          <h2>
            Missed a week?
            <br />
            <i>Start with today.</i>
          </h2>
          <p>
            There’s no streak to lose. Your reflections stay on your timeline,
            ready when you want to pick up the thread.
          </p>
        </div>
      </section>
      <section className="answers inset" id="faq">
        <div>
          <div className="eyeline">FAQ</div>
          <h2>
            Before you
            <br />
            <i>begin.</i>
          </h2>
        </div>
        <div>
          {FAQ_ITEMS.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <footer id="availability">
        <Filaments id="closingLight" />
        <div className="finish">
          <h2>
            How was <i>today?</i>
          </h2>
          <Download />
        </div>
        <div className="legal">
          <Brand />
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/delete-account">Delete account</a>
          <a href={"mailto:" + CONTACT_EMAIL}>Contact</a>
          <a href={DEVELOPER_PORTFOLIO}>Made by Harsh at Miyal</a>
        </div>
      </footer>
    </main>
  );
}
