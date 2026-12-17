"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const screens = [
  {
    name: "Mirror",
    title: "Say it",
    accent: "your way.",
    shot: "3745",
    copy: "Too tired to write a journal entry? Talk to Mirror, type a few lines, or just check in with how you’re feeling.",
    alt: "Mirror with topic suggestions, a mood check-in and a conversation",
  },
  {
    name: "Timeline",
    title: "Look",
    accent: "back.",
    shot: "3891",
    copy: "Find the day you finally slept well. Read what you wrote the night before, then compare it with the rest of your week.",
    alt: "Timeline with recent conversations and mood check-ins grouped by day",
  },
  {
    name: "Experiments",
    title: "Try one",
    accent: "change.",
    shot: "4006",
    copy: "Would a quieter morning help you focus? Pick a small change, give it a few days, and keep track of what happens.",
    alt: "Experiments screen before starting a personal experiment",
  },
  {
    name: "Connected apps",
    title: "Fill in",
    accent: "the gaps.",
    shot: "4106",
    copy: "Was that a quiet Tuesday or six meetings back to back? Connect a calendar or task list for context. You decide what Aks can see.",
    alt: "Optional connections for Google Calendar, Google Tasks, Gmail and Notion",
  },
];

const last = screens.length - 1;
const imageUrl = (index: number) =>
  "/screenshots/Screenshot_179007" + screens[index].shot + ".png";

export function Walkthrough() {
  const root = useRef<HTMLElement>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(0);
  const [expanded, expand] = useState(0);

  useEffect(() => {
    const host = root.current!;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference) and (min-height: 620px)",
      () => {
        const stage = host.querySelector<HTMLElement>(".tourStage")!;
        const phones = Array.from(
          host.querySelectorAll<HTMLElement>(".handset"),
        );
        const orbit = stage.querySelector<HTMLElement>(".orbit")!;
        const position = { step: 0 };
        let active = -1;
        const draw = () => {
          const step = position.step;
          const index = Math.round(step);
          if (index !== active) {
            phones.forEach((phone, i) => {
              phone.style.zIndex = String(screens.length - Math.abs(i - index));
            });
            active = index;
            select(index);
          }
          orbit.style.transform = "rotate(" + step * 48 + "deg)";
          phones.forEach((phone, i) => {
            // Hold each screen still for reading, then swing past the camera.
            const distance = i - step;
            if (Math.abs(distance) > 1.22) {
              phone.style.opacity = "0";
              return;
            }
            const fraction = gsap.utils.clamp(
              0,
              1,
              (Math.abs(distance) - 0.12) / 0.76,
            );
            const offset =
              Math.sign(distance) * fraction * fraction * (3 - 2 * fraction);
            const depth = Math.abs(offset);
            phone.style.transform = `translate3d(${offset * 73}%,${depth * 6}%,${-depth * 360}px) rotateY(${-offset * 58}deg) rotateZ(${offset * 10}deg)`;
            phone.style.opacity = String(
              Math.max(
                0,
                1 - depth * 0.84 - Math.max(0, Math.abs(distance) - 1) * 0.75,
              ),
            );
          });
        };
        draw();
        gsap.to(position, {
          step: last,
          ease: "none",
          onUpdate: draw,
          scrollTrigger: {
            trigger: host,
            start: "top top",
            end: () => "+=" + (host.offsetHeight - stage.offsetHeight),
            scrub: 0.22,
          },
        });
        return () => {
          phones.forEach((phone) => phone.removeAttribute("style"));
          orbit.style.removeProperty("transform");
        };
      },
    );
    return () => media.revert();
  }, []);

  function jump(i: number) {
    const host = root.current!;
    const distance =
      host.offsetHeight -
      host.querySelector<HTMLElement>(".tourStage")!.offsetHeight;
    if (distance <= 1) {
      select(i);
      return;
    }
    window.scrollTo({
      top:
        window.scrollY +
        host.getBoundingClientRect().top +
        (distance * i) / last,
      behavior: "smooth",
    });
  }

  return (
    <section
      className="screenTour"
      id="product"
      ref={root}
      aria-label="Inside Aks"
    >
      <div className="tourStage">
        <div className="carousel">
          <div className="orbit" aria-hidden />
          {screens.map((screen, i) => (
            <button
              key={screen.name}
              className="handset"
              aria-hidden={selected !== i}
              tabIndex={selected === i ? 0 : -1}
              aria-label={"Enlarge " + screen.name + " screenshot"}
              onClick={() => {
                expand(i);
                zoom.current?.showModal();
              }}
            >
              <Image
                src={imageUrl(i)}
                alt={screen.alt}
                width={540}
                height={1212}
                sizes="(max-width: 700px) 45vw, 29vw"
              />
            </button>
          ))}
        </div>
        <div className="tourText">
          <div className="tourIndex">
            <span>Inside Aks</span>
            <span>0{selected + 1} / 04</span>
          </div>
          <div className="tourDescriptions">
            {screens.map((s, i) => (
              <article key={s.name} aria-hidden={selected !== i}>
                <h2>
                  {s.title} <i>{s.accent}</i>
                </h2>
                <p>{s.copy}</p>
              </article>
            ))}
          </div>
          <div className="stops" role="group" aria-label="Choose an app screen">
            {screens.map((s, i) => (
              <button
                key={s.name}
                aria-pressed={selected === i}
                onClick={() => jump(i)}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <dialog
        className="zoomShot"
        ref={zoom}
        aria-label={screens[expanded].name + " screenshot"}
        onClick={() => zoom.current?.close()}
      >
        <Image
          width={540}
          height={1212}
          src={imageUrl(expanded)}
          alt={screens[expanded].alt}
        />
        <button aria-label="Close screenshot">×</button>
      </dialog>
    </section>
  );
}

export function ScrollScenes() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const answers = document.querySelector(".answers")!;
      const refresh = () => ScrollTrigger.refresh(true);
      answers.addEventListener("toggle", refresh, true);
      for (const selector of [
        ".story > .eyeline",
        ".story h2",
        ".story > p",
        ".notes article",
        ".sky > div:last-child",
        ".answers > div:first-child",
        ".answers details",
        ".finish > *",
      ]) {
        gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
          gsap.from(el, {
            y: 50,
            opacity: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 99%",
              end: "top 72%",
              scrub: 0.28,
            },
          });
        });
      }
      gsap.utils.toArray<SVGSVGElement>(".filaments").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -16, rotation: -6 },
          {
            yPercent: 16,
            rotation: 6,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          },
        );
      });
      gsap.fromTo(
        ".sky .stars",
        { scale: 1.35 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".sky",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
      return () => answers.removeEventListener("toggle", refresh, true);
    });
    return () => media.revert();
  }, []);
  return null;
}
