import "@fontsource/young-serif/latin-400.css";
import "@fontsource/karla/latin-400.css";
import "@fontsource/karla/latin-700.css";
import "@fontsource/lalezar/arabic-400.css";
import "@fontsource/noto-sans-arabic/arabic-400.css";
import "@fontsource/noto-sans-arabic/arabic-700.css";
import "./base.css";
import "./style.css";
import { boot, gsap, reduced, fine } from "./core.js";

boot();

// Signature: mask reveal. The brand word is a window onto a macaron photo; the photo drifts inside the letters as you scroll.
if (!reduced)
  gsap.fromTo(".mask", { backgroundPosition: "50% 0%" }, {
    backgroundPosition: "50% 100%", ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 },
  });

// Small touch: cabinet cards tilt toward the pointer.
if (fine && !reduced)
  for (const fig of document.querySelectorAll(".card figure")) {
    const rx = gsap.quickTo(fig, "rotationX", { duration: 0.5, ease: "power3" }), ry = gsap.quickTo(fig, "rotationY", { duration: 0.5, ease: "power3" });
    gsap.set(fig, { transformPerspective: 800 });
    fig.addEventListener("pointermove", (e) => {
      const b = fig.getBoundingClientRect();
      ry(((e.clientX - b.left) / b.width - 0.5) * 8);
      rx(-((e.clientY - b.top) / b.height - 0.5) * 8);
    });
    fig.addEventListener("pointerleave", () => { rx(0); ry(0); });
  }
