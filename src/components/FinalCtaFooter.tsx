import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { smoothScrollTo } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

interface FinalCtaFooterProps {
  onOpenModal: (mode: "free" | "lifetime") => void;
}

export function FinalCtaFooter({ onOpenModal }: FinalCtaFooterProps) {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-banner-card", {
        y: 44,
        scale: 0.97,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cta-banner-card",
          start: "top 82%",
          once: true,
        },
      });

      gsap.to(".cta-watermark", {
        xPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: ".cta-banner-card",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={bannerRef} className="pt-10 pb-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Final Call-to-Action Banner in Royal Blue Capsule Aesthetic */}
        <div className="cta-banner-card relative rounded-[40px] kasir-capsule-primary px-7 sm:px-14 py-14 sm:py-20 overflow-hidden shadow-[0_32px_70px_rgba(37,87,246,0.3)] mb-12">
          {/* Geometric Circles echoing Screen 3 */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/12" />
          <div className="pointer-events-none absolute -bottom-20 left-8 h-52 w-52 rounded-full bg-[#1A3FB8]/45" />

          {/* Giant Subtle Scrubbed Watermark */}
          <div className="cta-watermark pointer-events-none select-none absolute -top-6 right-0 whitespace-nowrap text-[clamp(4.5rem,12vw,9.5rem)] font-extrabold leading-none tracking-[-0.05em] giant-stroke-white opacity-45">
            KASIRIFY. OWN FOREVER.
          </div>

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-extrabold text-white mb-6">
              <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" />
              Ready in 60 Seconds • No Credit Card Needed
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white mb-5">
              Start Free Today.
              <br />
              Own Your POS Forever Tomorrow
              <span className="text-[#FACC15]">.</span>
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-9 max-w-xl font-medium">
              Stop paying endless monthly software rent and stop guessing your
              margins. Try Kasirify’s minimalist POS and AI analytics right now.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                variant="amber"
                onClick={() => onOpenModal("free")}
                className="font-extrabold"
              >
                Create Free Account
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="surface"
                onClick={() => onOpenModal("lifetime")}
                className="bg-white/15 text-white border-white/30 hover:bg-white hover:text-[#2557F6] shadow-none"
              >
                Buy Lifetime License
              </Button>
            </div>
          </div>
        </div>

        {/* Minimalist Footer Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 text-xs font-bold text-[#6B7280]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2557F6] text-white font-extrabold text-xs">
              K
            </span>
            <span className="text-base font-extrabold text-[#111827]">
              Kasirify<span className="text-[#EA580C]">.</span>
            </span>
            <span className="text-[#9CA3AF]">• Minimalist AI Capsule POS</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo("#story");
              }}
              className="hover:text-[#2557F6] transition-colors"
            >
              Story
            </a>
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo("#features");
              }}
              className="hover:text-[#2557F6] transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo("#pricing");
              }}
              className="hover:text-[#2557F6] transition-colors"
            >
              Pricing
            </a>
            <span>© {new Date().getFullYear()} Kasirify</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
