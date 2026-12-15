import { gsap } from "gsap";

const seen = new WeakSet<Element>();

export function mountChapterMotion() {
  const timelines = new Set<gsap.core.Timeline>();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const label = entry.target;
      observer.unobserve(label);
      seen.add(label);
      const title = label.nextElementSibling;
      // Keep anchor landings and fast scroll jumps immediately readable.
      if (!title || entry.boundingClientRect.top < innerHeight * .65) continue;

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timelines.add(timeline);
      timeline
        .from(label, { x: -8, opacity: .6, duration: .42, clearProps: "transform,opacity" })
        .fromTo(title,
          { y: 16, clipPath: "inset(-10% -6% 100% -6%)" },
          { y: 0, clipPath: "inset(-10% -6% -18% -6%)", duration: .76, clearProps: "transform,clipPath" },
          .06)
        .eventCallback("onComplete", () => timelines.delete(timeline));
    }
  });

  document.querySelectorAll("[data-reveal] > .eyebrow:first-child").forEach(label => {
    if (seen.has(label) || !label.nextElementSibling?.matches("h2,h3,h4")) return;
    if (label.getBoundingClientRect().top < innerHeight) seen.add(label);
    else observer.observe(label);
  });

  return () => {
    observer.disconnect();
    timelines.forEach(timeline => timeline.revert());
  };
}
