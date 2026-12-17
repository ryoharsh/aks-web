"use client";

import { useEffect, useRef, useState } from "react";

import dynamic from "next/dynamic";
import { PLAY_STORE_URL } from "../lib/site";

const Constellation = dynamic(
  () =>
    import("@designcodeio/threeui/components/ConstellationField").then(
      (m) => m.ConstellationField,
    ),
  { ssr: false },
);

export function PatternSky() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => setVisible(inView && !motion.matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(ref.current!);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div className="stars" aria-hidden ref={ref}>
      {visible && (
        <Constellation
          variant="particle-network"
          style={{ width: "100%", height: "100%" }}
        />
      )}
    </div>
  );
}

export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas.getContext("webgl2")) return;
    let disposed = false;
    let destroy = () => {};
    import("three").then((T) => {
      if (disposed) return;
      const renderer = new T.WebGLRenderer({ canvas, alpha: true });
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(37, 1, 0.01, 10);
      camera.position.z = 3.6;
      const compact = matchMedia(
        "(max-width: 800px), (pointer: coarse)",
      ).matches;
      const count = compact ? 96000 : 240000;
      const params = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        params[i * 3] = Math.random() * Math.PI * 2;
        params[i * 3 + 1] = ((i % 240) / 240) * Math.PI * 2;
        params[i * 3 + 2] = Math.pow(Math.random(), 5) * (Math.random() - 0.5);
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.BufferAttribute(params, 3));
      const cursor = new T.Vector2(0.5, 0.5);
      const uniforms = {
        t: { value: 0 },
        mouse: { value: cursor.clone() },
        scale: { value: 1 },
      };
      const material = new T.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        vertexShader: `
          uniform float t,scale;
          uniform vec2 mouse;
          varying vec3 light;
          void main(){
            float u=position.x;
            float v=position.y;
            float fuzz=position.z;
            float phase=t*.29;
            float twist=v+u*2.+sin(u*3.+phase)*.72;
            float ring=.64+.085*sin(3.*u+phase)+.05*cos(2.*u-phase);
            float tube=.267+.09*cos(3.*u+phase+.5)+.038*sin(6.*u-phase);
            tube+=.019*sin(5.*v+u*4.+phase)+fuzz*.44;
            float radius=ring+tube*cos(twist);
            vec3 p=vec3(radius*cos(u),radius*sin(u),tube*sin(twist)+.23*sin(u*2.-phase)+.1*cos(3.*u+phase));
            float a=.48+.17*sin(phase)+.45*(mouse.y-.5);
            p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.yz;
            float b=.35+.16*cos(phase)+.5*(mouse.x-.5);
            p.xz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.xz;
            p.xy=mat2(.94,.342,-.342,.94)*p.xy;
            vec2 d=p.xy-(mouse-.5)*2.3;
            p.xy+=d*.32*exp(-dot(d,d)*12.);
            float f=smoothstep(-.8,.8,p.x-.55*p.y+.19*sin(v+u));
            vec3 warm=mix(vec3(1.,.18,.055),vec3(1.,.56,.21),smoothstep(.0,.75,p.y));
            vec3 cool=mix(vec3(.76,.16,.56),vec3(.34,.17,1.),smoothstep(.45,1.,f));
            float lum=(.45+.52*smoothstep(-.65,.55,p.z))*(.76+.24*sin(12.*v+4.*u+phase));
            light=mix(warm,cool,smoothstep(.05,.7,f))*lum;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
            gl_PointSize=max(1.,scale*(1.45+p.z*.6+abs(fuzz)*1.4));
          }`,
        fragmentShader: `
          varying vec3 light;
          void main(){
            float a=1.-smoothstep(.06,.50,length(gl_PointCoord-.5));
            gl_FragColor=vec4(light,a*.70);
          }`,
      });
      const points = new T.Points(geo, material);
      points.frustumCulled = false;
      scene.add(points);
      let budget = count;
      const updateScale = () => {
        uniforms.scale.value = Math.sqrt((canvas.width / 900) * (240000 / budget));
      };
      const size = new ResizeObserver(() => {
        renderer.setPixelRatio(
          Math.min(devicePixelRatio, compact ? 1.35 : 1.6),
        );
        renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
        updateScale();
        renderer.render(scene, camera);
        canvas.style.opacity = "1";
      });
      size.observe(canvas);

      const move = (e: PointerEvent) => {
        const box = canvas.getBoundingClientRect();
        cursor
          .set(
            (e.clientX - box.left) / box.width,
            1 - (e.clientY - box.top) / box.height,
          )
          .clampScalar(0, 1);
      };
      let visible = false;
      let last = 0;
      let slowFrames = 0;
      function draw(ms: number) {
        const elapsed = Math.min(ms - last, 50);
        last = ms;
        // Ignore isolated stalls. Trim the point cloud under sustained GPU load.
        slowFrames = elapsed > 22 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
        if (slowFrames >= 16 && budget > count / 2) {
          budget = Math.max(count / 2, budget - count / 4);
          geo.setDrawRange(0, budget);
          updateScale();
          slowFrames = 0;
        }
        uniforms.mouse.value.lerp(cursor, 1 - Math.exp(-elapsed / 230));
        uniforms.t.value = ms * 0.001;
        renderer.render(scene, camera);
      }
      const sync = () => {
        const animate = visible && !motion.matches && !document.hidden;
        renderer.setAnimationLoop(animate ? draw : null);
        if (animate && !compact) window.addEventListener("pointermove", move);
        else window.removeEventListener("pointermove", move);
      };
      const view = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      motion.addEventListener("change", sync);
      document.addEventListener("visibilitychange", sync);
      view.observe(canvas);
      destroy = () => {
        size.disconnect();
        view.disconnect();
        motion.removeEventListener("change", sync);
        document.removeEventListener("visibilitychange", sync);
        window.removeEventListener("pointermove", move);
        renderer.setAnimationLoop(null);
        geo.dispose();
        material.dispose();
        renderer.dispose();
      };
    });
    return () => {
      disposed = true;
      destroy();
    };
  }, []);
  return (
    <div className="sculpture" aria-hidden>
      <canvas ref={ref} />
    </div>
  );
}

const examples = [
  [
    "Focus",
    "I sat down to write at nine. By lunch I’d answered 40 messages and written two lines.",
    "What was the first thing you opened when you sat down?",
    "Try writing for 20 minutes before you open your inbox. Check in at lunch to see how much you got done.",
  ],
  [
    "Energy",
    "I’m exhausted by four, even on days when I sleep well.",
    "Think about the last afternoon you felt awake. What did you do around lunchtime?",
    "Take a short walk after lunch on two workdays. Compare your afternoon energy with the days you stayed in.",
  ],
  [
    "Mood",
    "I keep saying yes to plans and then dreading them.",
    "When someone asks, how much time do you give yourself to decide?",
    "Next time, say you’ll get back to them tomorrow. Notice how you feel about the invitation in the morning.",
  ],
];

export function Example() {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [, thought, reply, change] = examples[index];
  return (
    <>
      <button className="example" onClick={() => ref.current?.showModal()}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path d="M4 3Q4 1 6 2L17 9Q19 10 17 11L6 18Q4 19 4 17Z" />
        </svg>
        See it in action
      </button>
      <dialog
        ref={ref}
        aria-label="Example reflections"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="sample">
          <button
            className="close"
            aria-label="Close example"
            onClick={() => ref.current?.close()}
          >
            ×
          </button>
          <div className="eyeline">Sample conversation</div>
          <div className="topics">
            {examples.map(([title], i) => (
              <button
                key={title}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                {title}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <p className="thought">{thought}</p>
            <p className="reply">
              <span className="brandOrb" />
              {reply}
            </p>
            <h3>Something to try</h3>
            <p>{change}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <nav
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div
        className={open ? "links expanded" : "links"}
        onClick={() => setOpen(false)}
      >
        <a href="#how">How it works</a>
        <a href="#product">Inside Aks</a>
        <a href="#faq">FAQ</a>
      </div>
      <a className="get" href={PLAY_STORE_URL}>
        Get Aks{" "}
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4" />
        </svg>
      </a>
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "×" : "☰"}
      </button>
    </nav>
  );
}

export function Sound() {
  const ctx = useRef<AudioContext | null>(null);
  const [on, setOn] = useState(false);
  useEffect(
    () => () => {
      void ctx.current?.close();
    },
    [],
  );
  async function toggle() {
    if (!ctx.current) {
      const audio = (ctx.current = new AudioContext());
      const buffer = audio.createBuffer(
        1,
        audio.sampleRate * 6,
        audio.sampleRate,
      );
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++)
        samples[i] = Math.random() * 2 - 1;
      const noise = audio.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      const filter = audio.createBiquadFilter();
      filter.frequency.value = 450;
      const volume = audio.createGain();
      volume.gain.value = 0.12;
      const swell = audio.createOscillator(),
        depth = audio.createGain();
      swell.frequency.value = 0.13;
      depth.gain.value = 0.06;
      swell.connect(depth).connect(volume.gain);
      swell.start();
      noise.connect(filter).connect(volume).connect(audio.destination);
      noise.start();
      for (const freq of [146.83, 220, 293.9, 369.99]) {
        const tone = audio.createOscillator(),
          gain = audio.createGain();
        tone.frequency.value = freq;
        gain.gain.value = 0.009;
        tone.connect(gain).connect(audio.destination);
        tone.start();
      }
    }
    if (on) await ctx.current.suspend();
    else await ctx.current.resume();
    setOn(ctx.current.state === "running");
  }
  return (
    <button onClick={toggle} aria-pressed={on}>
      <span className="wave" aria-hidden>
        {[5, 11, 18, 8, 14, 7, 4].map((h, i) => (
          <span
            key={i}
            style={{ height: h, animationDelay: i * -0.17 + "s" }}
          />
        ))}
      </span>
      Sound {on ? "on" : "off"}
    </button>
  );
}
