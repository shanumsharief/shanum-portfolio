"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./launch.css";
import { Fraunces, IBM_Plex_Mono } from "next/font/google";

const nameFont = Fraunces({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const subtitleFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const TIP = 735;
const END = 1495;
// Approximate Y coordinate in the source image where the engine flames start.
const FLAME_START = 1230;

export default function LaunchSequence() {
  const sectionRef = useRef<HTMLElement>(null);

  const audioRef = useRef<{
    ctx: AudioContext;
    gain: GainNode;
    filter: BiquadFilterNode;
  } | null>(null);

  const [sound, setSound] = useState(false);

  const toggleSound = () => {
    if (!audioRef.current) {
      const ac = new AudioContext();
      const buffer = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate);
      const data = buffer.getChannelData(0);

      let last = 0;

      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        const crackle = Math.random() < 0.0015 ? white * 0.5 : 0;
        data[i] = last * 3 + crackle;
      }

      const source = ac.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ac.createBiquadFilter();
      filter.type = "lowpass";

      const gain = ac.createGain();
      gain.gain.value = 0;

      source.connect(filter).connect(gain).connect(ac.destination);
      source.start();

      audioRef.current = { ctx: ac, gain, filter };
    }

    if (sound) audioRef.current.ctx.suspend();
    else audioRef.current.ctx.resume();

    setSound(!sound);
  };

  useEffect(() => () => void audioRef.current?.ctx.close(), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const stage = section.querySelector<HTMLElement>(".launch-stage");
    const canvas = section.querySelector<HTMLCanvasElement>(".launch-fx");
    const revealElement =
      section.querySelector<HTMLElement>(".launch-reveal");
    const soundButton =
      section.querySelector<HTMLButtonElement>(".launch-sound");
    const hint = section.querySelector<HTMLElement>(".launch-hint");

    if (!stage || !canvas || !revealElement) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const state = {
      reveal: reduced ? 1 : 0,
      lift: 0,
      cover: 0,
      clear: reduced ? 1 : 0,
      exit: 0,
    };

    let w = 0;
    let h = 0;

    let rocketBase: HTMLCanvasElement | null = null;
    let rocketFly: HTMLCanvasElement | null = null;
    let smokeImage: HTMLCanvasElement | null = null;
    let sprites: HTMLCanvasElement[] = [];

    // Fade only the bottom edge to pure black (invisible under "lighter" blend)
    // so there are no alpha artifacts or side bars.
    const fadeBottomToBlack = (el: HTMLCanvasElement) => {
      const c = el.getContext("2d")!;
      c.globalCompositeOperation = "source-over";
      const fade = c.createLinearGradient(0, el.height * 0.86, 0, el.height);
      fade.addColorStop(0, "rgba(0,0,0,0)");
      fade.addColorStop(1, "rgba(0,0,0,1)");
      c.fillStyle = fade;
      c.fillRect(0, el.height * 0.86, el.width, el.height * 0.14);
      return el;
    };

    const makeBaseRocket = (img: HTMLImageElement) => {
      const el = document.createElement("canvas");
      el.width = img.naturalWidth;
      el.height = img.naturalHeight;
      const c = el.getContext("2d")!;
      c.drawImage(img, 0, 0);
      return fadeBottomToBlack(el);
    };

    const tint = (
      img: HTMLImageElement,
      stops: [number, string][]
    ) => {
      const el = document.createElement("canvas");
      el.width = img.naturalWidth;
      el.height = img.naturalHeight;

      const c = el.getContext("2d")!;
      c.drawImage(img, 0, 0);
      c.globalCompositeOperation = "multiply";

      const gradient = c.createLinearGradient(0, 0, 0, el.height);

      stops.forEach(([offset, color]) => {
        gradient.addColorStop(offset, color);
      });

      c.fillStyle = gradient;
      c.fillRect(0, 0, el.width, el.height);

      return fadeBottomToBlack(el);
    };

    const prepareSmoke = (img: HTMLImageElement) => {
      const el = document.createElement("canvas");

      el.width = img.naturalWidth;
      el.height = img.naturalHeight;

      const c = el.getContext("2d")!;

      const blur = Math.max(12, el.width * 0.018);

      c.save();
      c.filter = `blur(${blur}px)`;

      c.drawImage(
        img,
        -blur * 2,
        -blur * 2,
        el.width + blur * 4,
        el.height + blur * 4
      );

      c.restore();

      c.globalCompositeOperation = "destination-in";

      const horizontal = c.createLinearGradient(0, 0, el.width, 0);

      horizontal.addColorStop(0, "rgba(255,255,255,0)");
      horizontal.addColorStop(0.12, "rgba(255,255,255,0.5)");
      horizontal.addColorStop(0.25, "rgba(255,255,255,1)");
      horizontal.addColorStop(0.75, "rgba(255,255,255,1)");
      horizontal.addColorStop(0.88, "rgba(255,255,255,0.5)");
      horizontal.addColorStop(1, "rgba(255,255,255,0)");

      c.fillStyle = horizontal;
      c.fillRect(0, 0, el.width, el.height);

      const vertical = c.createLinearGradient(0, 0, 0, el.height);

      vertical.addColorStop(0, "rgba(255,255,255,0)");
      vertical.addColorStop(0.09, "rgba(255,255,255,1)");
      vertical.addColorStop(0.72, "rgba(255,255,255,1)");
      vertical.addColorStop(0.88, "rgba(255,255,255,0.65)");
      vertical.addColorStop(1, "rgba(255,255,255,0)");

      c.fillStyle = vertical;
      c.fillRect(0, 0, el.width, el.height);

      c.globalCompositeOperation = "source-over";

      return el;
    };

    const makeSprites = (img: HTMLImageElement) =>
      [200, 330, 740].map((cx) => {
        const el = document.createElement("canvas");
        el.width = el.height = 256;

        const c = el.getContext("2d")!;
        const scale = img.naturalWidth / 941;

        c.drawImage(
          img,
          (cx - 90) * scale,
          110 * scale,
          180 * scale,
          180 * scale,
          0,
          0,
          256,
          256
        );

        c.globalCompositeOperation = "destination-in";

        const gradient = c.createRadialGradient(
          128,
          128,
          30,
          128,
          128,
          128
        );

        gradient.addColorStop(0, "#000");
        gradient.addColorStop(1, "rgba(0,0,0,0)");

        c.fillStyle = gradient;
        c.fillRect(0, 0, 256, 256);

        return el;
      });

    const puffs = Array.from({ length: 100 }, (_, i) => ({
      x: ((i % 10) + Math.random()) / 10,
      y: (Math.floor(i / 10) + Math.random()) / 10,
      turn: Math.random() * 6.28,
      spin: (Math.random() - 0.5) * 0.12,
      size: 0.8 + Math.random() * 0.6,
    })).sort((a, b) => a.y - b.y);

    const billow = (time: number) => {
      const cover = state.cover;

      if (cover <= 0 || !sprites.length) return;

      puffs.forEach((p, i) => {
        const t = gsap.utils.clamp(
          0,
          1,
          (cover - (1 - p.y) * 0.45) / 0.5
        );

        if (!t) return;

        const e = 1 - (1 - t) * (1 - t);

        const x =
          w / 2 +
          (p.x * w - w / 2) * e +
          Math.sin(time * 0.4 + p.turn) * 12;

        const y =
          h * 1.05 +
          (p.y * h - h * 1.05) * e +
          Math.cos(time * 0.3 + p.turn) * 10;

        const size =
          Math.max(w, h) * 0.34 * p.size * (0.4 + 0.6 * e);

        ctx.save();

        ctx.globalAlpha = Math.min(1, t * 1.8);
        ctx.translate(x, y);
        ctx.rotate(p.turn + time * p.spin);

        ctx.drawImage(
          sprites[i % sprites.length],
          -size / 2,
          -size / 2,
          size,
          size
        );

        ctx.restore();
      });

      ctx.globalAlpha = 1;
    };

    let finished = false;

    const draw = (time = 0) => {
      if (state.exit === 1 && finished) return;

      ctx.clearRect(0, 0, w, h);

      if (
        !rocketBase ||
        !smoke.complete ||
        !smoke.naturalWidth
      ) {
        return;
      }

      finished = state.exit === 1;

      const scale = (h * 0.93) / (END - TIP);
      const start = (1 - state.reveal) * h * 0.93;
      const rise = state.lift * h * 1.6;
      const tipY = h * 0.07 + start;

      const at = (imgY: number) =>
        tipY + (imgY - TIP) * scale;

      const power = gsap.utils.clamp(0, 1, state.reveal * 25);

      // 0 while only the rocket body is visible; ramps smoothly to 1
      // as soon as the flames enter the viewport.
      const flameY = at(FLAME_START) - rise;
      const flameVisible = gsap.utils.clamp(
        0,
        1,
        (h - flameY) / (h * 0.22)
      );

      const shake = reduced
        ? 0
        : power * 5 * (1 - state.lift * 0.6);

      const dx = (Math.random() - 0.5) * shake;
      const dy = (Math.random() - 0.5) * shake * 0.6;

      // Ground smoke only begins once the flames come into view,
      // then swells into full cover on lift-off.
      const revealSmoke =
        flameVisible * 0.32 * (1 - state.lift * 0.4);
      const coverSmoke = Math.min(0.8, state.cover * 1.15);
      const smokeAlpha = Math.max(revealSmoke, coverSmoke);

      if (smokeImage && smokeAlpha > 0) {
        ctx.save();

        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = smokeAlpha;

        const smokeWidth = w * 1.5;
        const smokeHeight =
          smokeWidth * (smokeImage.height / smokeImage.width);

        const smokeLift = 0.55 + (0.96 - 0.55) * state.cover;

        ctx.drawImage(
          smokeImage,
          (w - smokeWidth) / 2,
          h - smokeHeight * smokeLift,
          smokeWidth,
          smokeHeight
        );

        ctx.restore();
      }

      // Warm ignition glow appears in sync with the visible flames.
      if (flameVisible > 0 && state.clear < 1) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";

        const glowIntensity =
          flameVisible * (1 - state.clear) * (1 - state.lift * 0.35);
        const glowRadius = Math.max(w * 0.42, h * 0.48);

        const glow = ctx.createRadialGradient(
          w / 2,
          h * 1.02,
          glowRadius * 0.04,
          w / 2,
          h * 1.02,
          glowRadius
        );

        glow.addColorStop(0, `rgba(255, 190, 110, ${0.3 * glowIntensity})`);
        glow.addColorStop(0.32, `rgba(255, 120, 42, ${0.14 * glowIntensity})`);
        glow.addColorStop(0.68, `rgba(180, 68, 22, ${0.045 * glowIntensity})`);
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      ctx.globalCompositeOperation = "lighter";

      const mix = gsap.utils.clamp(0, 1, state.lift / 0.12);

      ctx.globalAlpha = 1 - mix;

      ctx.drawImage(
        rocketBase,
        w / 2 + (330 - 476) * scale + dx,
        at(700) - rise + dy,
        292 * scale,
        880 * scale
      );

      ctx.globalAlpha = mix;

      if (rocketFly) {
        ctx.drawImage(
          rocketFly,
          w / 2 + (330 - 476) * scale + dx,
          at(700) - rise + dy,
          292 * scale,
          880 * scale
        );
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      if (state.lift > 0 && sprites.length) {
        const tail = at(1350) - rise;
        const pad = h * 1.05;

        for (let i = 0; i < 48; i++) {
          const f = i / 47;

          const size =
            (190 + 330 * f) *
            scale *
            (1 + state.lift * 0.5);

          const spread = 0.12 + f * 0.14;

          const x =
            w / 2 +
            Math.sin(i * 2.4 + time * 0.6) * size * spread;

          const y = tail + (pad - tail) * f;

          ctx.save();

          ctx.globalAlpha =
            Math.min(1, state.lift * 9) *
            (0.5 + 0.45 * f);

          ctx.translate(x, y);
          ctx.rotate(
            i * 1.7 + time * 0.08 * (i % 2 ? 1 : -1)
          );

          ctx.drawImage(
            sprites[i % sprites.length],
            -size / 2,
            -size / 2,
            size,
            size
          );

          ctx.restore();
        }
      }

      billow(time);

      if (hint) {
        hint.style.opacity = String(
          gsap.utils.clamp(0, 1, 1 - state.reveal * 8)
        );
      }

      const nameVisible = state.clear > 0.3;

      revealElement.classList.toggle("is-in", nameVisible);
      revealElement.classList.toggle("is-exiting", state.exit > 0.02);

      revealElement.style.opacity = String(
        nameVisible ? 1 - state.exit : 0
      );

      stage.style.backgroundColor = `rgba(0, 0, 0, ${
        1 - state.exit
      })`;

      if (soundButton) {
        soundButton.style.opacity = String(1 - state.exit);
        soundButton.style.pointerEvents =
          state.exit > 0.95 ? "none" : "auto";
      }

      const audio = audioRef.current;

      if (audio) {
        const onScreen =
          section.getBoundingClientRect().bottom > 0;

        const level = onScreen
          ? (state.reveal * 0.35 + state.lift * 0.65) *
            (1 - state.clear)
          : 0;

        audio.gain.gain.setTargetAtTime(
          level,
          audio.ctx.currentTime,
          0.15
        );

        audio.filter.frequency.setTargetAtTime(
          150 + level * 900,
          audio.ctx.currentTime,
          0.15
        );
      }

      canvas.style.opacity = String(1 - state.clear);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      w = stage.clientWidth;
      h = stage.clientHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      draw();
    };

    const load = (src: string) => {
      const img = new Image();

      img.onload = () => {
        if (src.includes("smoke")) {
          smokeImage = prepareSmoke(img);
          sprites = makeSprites(img);
        } else {
          rocketBase = makeBaseRocket(img);
          rocketFly = tint(img, [
            [0.6, "#fff"],
            [0.76, "#ff963c"],
            [0.96, "#000"],
          ]);
        }

        draw();
      };

      img.src = src;
      return img;
    };

    load("/launch-rocket.jpg");
    const smoke = load("/launch-smoke.jpg");

    resize();
    window.addEventListener("resize", resize);

    const context = gsap.context(() => {
      if (reduced) return;

      gsap.ticker.add(draw);

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })
        .to(
          state,
          {
            reveal: 1,
            duration: 0.7,
            ease: "none",
          },
          0
        )
        .to(
          state,
          {
            lift: 1,
            duration: 0.45,
            ease: "power1.in",
          },
          0.7
        )
        .to(
          state,
          {
            cover: 1,
            duration: 0.75,
            ease: "sine.out",
          },
          0.7
        )
        .to(
          state,
          {
            clear: 1,
            duration: 0.4,
            ease: "sine.inOut",
          },
          1.5
        )
        .to(
          state,
          {
            exit: 1,
            duration: 0.15,
            ease: "sine.inOut",
          },
          1.9
        )
        .to({}, { duration: 0.15 }, 2.05);
    }, section);

    return () => {
      gsap.ticker.remove(draw);
      window.removeEventListener("resize", resize);
      context.revert();
    };
  }, []);

  return (
    <section
      className="launch-section"
      id="home"
      ref={sectionRef}
    >
      <div className="launch-stage">
        <div className="launch-reveal">
          <h1
            className={nameFont.className}
            data-text="Khadeeja Shanum"
          >
            Khadeeja Shanum
          </h1>

          <p className={subtitleFont.className}>
            AI and Data Science student
          </p>
        </div>

        <canvas className="launch-fx" aria-hidden="true" />

        <div className="launch-hint" aria-hidden="true">
          <span className={subtitleFont.className}>SCROLL</span>
        </div>

        <button
          type="button"
          className="launch-sound"
          onClick={toggleSound}
          aria-pressed={sound}
          aria-label="Sound"
          title={sound ? "Sound on" : "Sound off"}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5 6 9H3v6h3l5 4V5z" />
            {sound ? (
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            ) : (
              <path d="m16 9 6 6M22 9l-6 6" />
            )}
          </svg>
        </button>
      </div>
    </section>
  );
}