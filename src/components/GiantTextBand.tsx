import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS = [
  { text: "Every", accent: false },
  { text: "cup", accent: false },
  { text: "sold.", accent: true },
  { text: "Every", accent: false },
  { text: "rupiah", accent: false },
  { text: "tracked.", accent: true },
  { text: "Zero", accent: false },
  { text: "monthly", accent: false },
  { text: "rent.", accent: true },
];

export function GiantTextBand() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Opposite horizontal scroll-scrubbed giant typography rows
      gsap.fromTo(
        ".giant-row-left",
        { xPercent: 8 },
        {
          xPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: ".giant-marquee-trigger",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".giant-row-right",
        { xPercent: -18 },
        {
          xPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".giant-marquee-trigger",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      // Subtle scale breathing on inline capsules during scroll
      gsap.fromTo(
        ".giant-pill",
        { rotate: -4, scale: 0.92 },
        {
          rotate: 3,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: ".giant-marquee-trigger",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );

      // Word-by-word scrubbed illumination for the Giant Editorial Statement
      gsap.fromTo(
        ".reveal-word",
        { opacity: 0.16, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".statement-trigger",
            start: "top 80%",
            end: "bottom 48%",
            scrub: 0.8,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="relative overflow-hidden py-10 sm:py-16">
      {/* GIANT KINETIC MARQUEE BAND */}
      <div className="giant-marquee-trigger relative py-8 sm:py-14 select-none overflow-hidden">
        {/* Row 1 */}
        <div className="giant-row-left flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform mb-3 sm:mb-5">
          <span className="text-[clamp(3.6rem,10.5vw,8.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#111827]">
            TAP<span className="text-[#EA580C]">.</span>
          </span>
          <span className="giant-pill inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#3B6AF8] to-[#2557F6] px-6 sm:px-9 py-3 sm:py-4 text-sm sm:text-xl font-extrabold text-white shadow-[0_16px_36px_rgba(37,87,246,0.28)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FACC15]" />
            0.4s QRIS
          </span>
          <span className="text-[clamp(3.6rem,10.5vw,8.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#2557F6]">
            SERVE<span className="text-[#EA580C]">.</span>
          </span>
          <span className="text-[clamp(3.6rem,10.5vw,8.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] giant-stroke">
            PROFIT
          </span>
          <span className="text-[clamp(3.6rem,10.5vw,8.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#111827]">
            TAP<span className="text-[#EA580C]">.</span>
          </span>
        </div>

        {/* Row 2 */}
        <div className="giant-row-right flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform">
          <span className="text-[clamp(3.6rem,10.5vw,8.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] giant-stroke">
            ZERO GUESSWORK
          </span>
          <span className="giant-pill inline-flex items-center gap-2.5 rounded-full bg-white px-6 sm:px-9 py-3 sm:py-4 text-sm sm:text-xl font-extrabold text-[#111827] shadow-[0_16px_34px_rgba(37,87,246,0.12)] border border-[#DDE4FC]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2557F6]" />
            +18.4% WoW AI
          </span>
          <span className="text-[clamp(3.6rem,10.5vw,8.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#111827]">
            OWN FOREVER<span className="text-[#EA580C]">.</span>
          </span>
          <span className="text-[clamp(3.6rem,10.5vw,8.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] giant-stroke">
            NO MONTHLY FEES
          </span>
        </div>
      </div>

      {/* SCROLL-SCRUBBED GIANT EDITORIAL STATEMENT */}
      <div className="statement-trigger mx-auto max-w-5xl px-4 sm:px-6 pt-12 sm:pt-20 pb-8 sm:pb-14 text-center">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#2557F6] mb-6">
          Scroll the Cafe Shift Story
        </p>
        <h2 className="text-[clamp(2.25rem,6vw,4.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#111827]">
          {STATEMENT_WORDS.map((item, index) => {
            const hasDot = item.text.endsWith(".");
            const body = hasDot ? item.text.slice(0, -1) : item.text;
            return (
              <span
                key={index}
                className="reveal-word inline-block mr-[0.26em] will-change-transform"
              >
                <span className={item.accent ? "text-[#2557F6]" : "text-[#111827]"}>
                  {body}
                </span>
                {hasDot && <span className="text-[#EA580C]">.</span>}
              </span>
            );
          })}
        </h2>
      </div>
    </div>
  );
}
