"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function ScrollExperience() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      anchors: true,
      autoRaf: false,
      lerp: 0.085,
      smoothWheel: true,
    });

    const updateScrollTrigger = () => ScrollTrigger.update();
    const removeScrollListener = lenis.on("scroll", updateScrollTrigger);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        autoAlpha: 0,
        duration: 0.75,
        ease: "power3.out",
        stagger: 0.1,
        y: 24,
      });

      gsap.from(".hero-stage", {
        autoAlpha: 0,
        duration: 1.1,
        delay: 0.25,
        ease: "power2.out",
        scale: 0.94,
        y: 18,
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0,
          duration: 0.7,
          ease: "power2.out",
          y: 26,
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          autoAlpha: 0,
          duration: 0.55,
          ease: "power2.out",
          stagger: 0.09,
          y: 18,
          scrollTrigger: {
            trigger: group,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.to(".scene-layer", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      ScrollTrigger.create({
        onUpdate: (self) => {
          gsap.set(".scroll-progress", { scaleX: self.progress });
        },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });

    return () => {
      window.removeEventListener("load", refresh);
      context.revert();
      removeScrollListener();
      gsap.ticker.remove(tick);
      lenis.destroy();
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
