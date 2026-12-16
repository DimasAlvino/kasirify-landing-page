import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Camera, QrCode, Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: "01",
    icon: Camera,
    title: "Create Your Free Account in 60 Seconds",
    description:
      "Add your menu manually or snap a photo with AI Smart Catalog to auto-fill categories, harga modal, harga jual, and target margins.",
    tag: "Instant Onboarding",
  },
  {
    number: "02",
    icon: QrCode,
    title: "Serve & Accept QRIS Fast",
    description:
      "Process orders on any laptop, tablet, or phone while cup stock deducts automatically and net profit tracks in the background.",
    tag: "Peak-Hour Ready",
  },
  {
    number: "03",
    icon: Crown,
    title: "Upgrade Once When You’re Ready",
    description:
      "Love the workflow? Switch to Permanent Buy anytime to unlock unlimited AI analytics, forecasting, and Excel exports for life.",
    tag: "Own Forever",
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".step-card", {
        y: 40,
        opacity: 0,
        stagger: 0.16,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".steps-grid",
          start: "top 80%",
          once: true,
        },
      });

      gsap.fromTo(
        ".steps-connector",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "power2.out",
          duration: 1.1,
          scrollTrigger: {
            trigger: ".steps-grid",
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-20 sm:py-24 px-4 sm:px-6 relative"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Badge className="mb-4 border border-[#DDE4FC]">
            How It Works • 3 Simple Steps
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#111827] leading-[1.08]">
            Live Behind Your Bar Counter in Under a Minute
            <span className="text-[#EA580C]">.</span>
          </h2>
        </div>

        <div className="steps-grid relative grid grid-cols-1 md:grid-cols-3 gap-7">
          {/* Animated Desktop Connector Line */}
          <div className="steps-connector hidden md:block origin-left absolute top-14 left-[16%] right-[16%] h-[3px] rounded-full bg-gradient-to-r from-[#2557F6] via-[#3B6AF8] to-[#FACC15] z-0" />

          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="step-card relative z-10 kasir-card p-8 flex flex-col justify-between group hover:-translate-y-1.5 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={
                        index === 2
                          ? "h-14 w-14 rounded-full bg-[#2557F6] text-white flex items-center justify-center shadow-[0_12px_26px_rgba(37,87,246,0.3)]"
                          : "h-14 w-14 rounded-full bg-[#EBF0FF] text-[#2557F6] flex items-center justify-center"
                      }
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-4xl font-extrabold text-[#DDE4FC] tracking-tighter group-hover:text-[#2557F6]/30 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <span className="inline-block rounded-full bg-[#EBF0FF] px-3 py-1 text-[11px] font-extrabold text-[#2557F6] mb-3">
                    {step.tag}
                  </span>

                  <h3 className="text-xl font-extrabold text-[#111827] tracking-tight mb-3 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B7280]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
