import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Cleanup = () => void;

export function mountStudioMotion(root: HTMLElement): Cleanup {
  const cleanups: Cleanup[] = [];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const precisePointer = window.matchMedia("(pointer: fine)").matches;
  let active = true;

  const context = gsap.context(() => {
    const revealTargets = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);

    if (reduceMotion) {
      gsap.set(revealTargets, { autoAlpha: 1, y: 0, clipPath: "none" });
      gsap.set("[data-hero-line] > span", { yPercent: 0 });
      return;
    }

    gsap.set(revealTargets, { autoAlpha: 0, y: 54 });
    gsap.set("[data-hero-line] > span", { yPercent: 112 });

    const intro = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    intro
      .from("[data-site-nav]", { y: -22, autoAlpha: 0, duration: 0.55 })
      .to("[data-hero-line] > span", {
        yPercent: 0,
        duration: 0.9,
        stagger: 0.12,
      }, 0.12)
      .from("[data-hero-meta]", {
        y: 18,
        autoAlpha: 0,
        duration: 0.55,
        stagger: 0.08,
      }, 0.56)
      .from("[data-hero-bottom]", {
        y: 26,
        autoAlpha: 0,
        duration: 0.7,
      }, 0.64)
      .from("[data-cursor-glow]", {
        scale: 0.25,
        autoAlpha: 0,
        duration: 1.1,
      }, 0.32);

    ScrollTrigger.batch(revealTargets, {
      start: "top 86%",
      once: true,
      interval: 0.08,
      batchMax: 4,
      onEnter: (batch) => {
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          overwrite: true,
        });
      },
    });

    const progress = root.querySelector<HTMLElement>("[data-scroll-progress]");
    if (progress) {
      gsap.set(progress, { transformOrigin: "left center", scaleX: 0 });
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => gsap.set(progress, { scaleX: self.progress }),
      });
    }

    const manifesto = root.querySelector<HTMLElement>("[data-manifesto]");
    if (manifesto) {
      gsap.from(manifesto, {
        yPercent: 18,
        autoAlpha: 0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: manifesto,
          start: "top 85%",
          end: "top 35%",
          scrub: 0.7,
        },
      });
    }

    gsap.utils.toArray<HTMLElement>("[data-process-step]", root).forEach((step) => {
      ScrollTrigger.create({
        trigger: step,
        start: "top 62%",
        end: "bottom 42%",
        toggleClass: "is-active",
      });
    });

    const media = gsap.matchMedia();
    media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const pin = root.querySelector<HTMLElement>("[data-project-pin]");
      const track = root.querySelector<HTMLElement>("[data-project-track]");
      if (!pin || !track) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 56);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${Math.max(window.innerWidth * 1.6, distance())}`,
          scrub: 0.8,
          pin: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => tween.kill();
    });
    cleanups.push(() => media.revert());

    if (precisePointer) {
      const glow = root.querySelector<HTMLElement>("[data-cursor-glow]");
      if (glow) {
        const xTo = gsap.quickTo(glow, "x", { duration: 0.65, ease: "power3" });
        const yTo = gsap.quickTo(glow, "y", { duration: 0.65, ease: "power3" });
        const moveGlow = (event: PointerEvent) => {
          xTo(event.clientX);
          yTo(event.clientY);
        };
        window.addEventListener("pointermove", moveGlow, { passive: true });
        cleanups.push(() => window.removeEventListener("pointermove", moveGlow));
      }

      gsap.utils.toArray<HTMLElement>("[data-magnetic]", root).forEach((element) => {
        const xTo = gsap.quickTo(element, "x", { duration: 0.35, ease: "power3" });
        const yTo = gsap.quickTo(element, "y", { duration: 0.35, ease: "power3" });
        const move = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          xTo((event.clientX - rect.left - rect.width / 2) * 0.18);
          yTo((event.clientY - rect.top - rect.height / 2) * 0.18);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", leave);
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-project-card]", root).forEach((card) => {
        const rotateXTo = gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power3" });
        const rotateYTo = gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power3" });
        const move = (event: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          rotateYTo(x * 5);
          rotateXTo(y * -5);
          card.style.setProperty("--pointer-x", `${(x + 0.5) * 100}%`);
          card.style.setProperty("--pointer-y", `${(y + 0.5) * 100}%`);
        };
        const leave = () => {
          rotateXTo(0);
          rotateYTo(0);
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });
    }
  }, root);

  document.fonts.ready.then(() => {
    if (active) ScrollTrigger.refresh();
  });

  return () => {
    active = false;
    cleanups.forEach((cleanup) => cleanup());
    context.revert();
  };
}
