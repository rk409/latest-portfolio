"use client";
import React, { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

export default function AboutPage() {
  const scope = useRef(null);

  useGSAP(
    () => {
      // Intro animations
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.from(".intro-kicker", { y: 12, opacity: 0, duration: 0.5 })
        .from(".intro-title", { y: 24, opacity: 0, duration: 0.6 }, "-=0.2")
        .from(
          ".socials a",
          { y: -10, opacity: 0, stagger: 0.06, duration: 0.4 },
          "-=0.3"
        )
        .from(".columns", { opacity: 0, y: 20, duration: 0.6 });

      // Scroll reveals
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Stagger lists on scroll
      gsap.utils.toArray(".stagger-list").forEach((list) => {
        const items = list.querySelectorAll("li");
        gsap.from(items, {
          opacity: 0,
          y: 14,
          stagger: 0.06,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: list,
            start: "top 85%",
          },
        });
      });

      gsap.utils.toArray(".wipe").forEach((panel) => {
        gsap.fromTo(
          panel,
          { clipPath: "inset(0% 0% 100% 0%)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      const avatar = document.querySelector(".avatar");
      if (avatar) {
        gsap.from(avatar, {
          scale: 0.85,
          y: 20,
          rotate: -6,
          duration: 0.9,
          ease: "power3.out",
        });
        gsap.to(avatar.querySelector("img"), {
          y: -6,
          duration: 2.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        gsap.to(avatar, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: ".columns",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
          },
        });
      }

      const card = document.querySelector(".left-card");
      if (card) {
        gsap.set(card, { transformPerspective: 800 });
        const qx = gsap.quickTo(card, "rotationX", {
          duration: 0.6,
          ease: "power3.out",
        });
        const qy = gsap.quickTo(card, "rotationY", {
          duration: 0.6,
          ease: "power3.out",
        });
        const onMove = (e) => {
          const r = card.getBoundingClientRect();
          const cx = e.clientX - r.left;
          const cy = e.clientY - r.top;
          const rx = gsap.utils.mapRange(0, r.height, 10, -10, cy);
          const ry = gsap.utils.mapRange(0, r.width, -10, 10, cx);
          qx(rx);
          qy(ry);
        };
        const onLeave = () =>
          gsap.to(card, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.6,
            ease: "power3.out",
          });
        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
      }

      document.querySelectorAll(".kpi-number").forEach((el) => {
        const target = Number.parseFloat(el.dataset.target || "0");
        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => {
            el.textContent = state.val.toFixed(1);
          },
        });
      });
    },
    { scope }
  );

  const tech = [
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "C(progreamming)",
    "Git",
    "GitHub",
    "Vercel",
    "C++",
    "Figma",
  ];

  return (
    <main
      ref={scope}
      id="About"
      className="min-h-screen bg-background text-foreground"
    >
      {/* Top social icons */}
      <div className="mx-auto max-w-4xl px-4 pt-8">
        <p className="intro-kicker text-center text-xs tracking-[0.2em] text-foreground/70">
          GET TO KNOW ME
        </p>

        <h1 className="intro-title text-balance text-center text-4xl font-semibold leading-tight md:text-5xl">
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, var(--color-chart-5), var(--color-chart-4))",
            }}
          >
            About Me
          </span>
        </h1>
      </div>

      {/* Columns */}
      <div className="columns mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-10 px-4 md:mt-14 md:grid-cols-[320px,1fr]">
        {/* Left column */}
        <aside className="reveal">
          <div
            className="left-card relative flex flex-col items-center gap-4 rounded-xl border border-border bg-card/50 p-6 text-center md:sticky md:top-24"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="avatar mx-auto mb-2 size-48 will-change-transform overflow-hidden rounded-full border border-border bg-secondary/40 ring-1 ring-border shadow-sm">
              <img
                src="/rahul.png"
                alt="Profile photo"
                className="size-full object-cover"
                crossOrigin="anonymous"
              />
            </div>
            <p className="max-w-[42ch] text-pretty text-sm leading-relaxed text-foreground/80">
              As a MERN Stack Developer and full-time freelancer, I specialize
              in creating dynamic, scalable, and seamless web experiences. I
              take pride in solving complex problems and delivering impactful
              solutions for businesses and individuals alike
            </p>
            <div className="my-3 h-px w-full bg-border/60" />
            <div className="flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-sm text-foreground/80">
              <MapPin className="size-4" />
              <span>NewDelhi, India</span>
            </div>
          </div>
        </aside>

        {/* Right column */}
        <section className="reveal">
          {/* Education */}
          <div className="wipe rounded-lg border border-border bg-card/40 p-6 mb-6">
            <div className="mt-3 border-t border-border/60 pt-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">
                    Faridabad College of Engneering and Management
                  </p>
                  <p className="text-sm text-foreground/70">
                    Btech Computer sceince engneering
                  </p>
                </div>
                <div className="text-right text-xs text-foreground/60">
                  <div>2025 – 2028</div>
                  <div>
                    STATUS : <span>PURSUING</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="wipe rounded-lg border border-border bg-card/40 p-6">
            <div className="mt-3 border-t border-border/60 pt-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">Ambedka Institute of Technology</p>
                  <p className="text-sm text-foreground/70">
                    Diploma Computer sceince engneering
                  </p>
                </div>
                <div className="text-right text-xs text-foreground/60">
                  <div>2023 – 2025</div>
                  <div>
                    STATUS :<span>Completed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="reveal wipe mt-8 rounded-lg border border-border bg-card/40 p-6">
            <div className="mt-3 border-t border-border/60 pt-4">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">Freelance Full-Stack Developer</p>
                </div>
                <p className="text-right text-xs text-foreground/60">
                  Sept 2025 – Present
                </p>
              </div>
              <ul className="stagger-list ml-1 space-y-2">
                <li>
                  Built 4+ full-stack web applications using the MERN stack for
                  diverse clients.
                </li>
                <li>
                  Delivered high-performance, responsive solutions with
                  exceptional UX.
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-border/60 pt-4">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">
                    Advance IT & Professional Skills Trainee | Tech Mahindra
                    Foundation
                  </p>
                </div>
                <div className="text-right text-xs text-foreground/60">
                  <div>May 2024 – June 2024</div>
                  <div>Full time</div>
                </div>
              </div>
              <ul className="stagger-list ml-1 space-y-2">
                <li>
                  trained in software development practices and workplace
                  readiness
                </li>
              </ul>
            </div>
          </div>

          {/* Tech stack */}
          <div className="reveal wipe mt-8 rounded-lg border border-border bg-card/40 p-6">
            <div className="mt-4 flex flex-wrap gap-2">
              {tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs text-foreground/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
