import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Check,
  Sparkles,
  Lightbulb,
  ArrowRight,
  Infinity as InfinityIcon,
  TrendingDown,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { PRICING_COMPARISON } from "@/data/kasirifyData";
import { cn, formatIDR } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface PricingSectionProps {
  onOpenModal: (mode: "free" | "lifetime") => void;
}

const FEE_PRESETS = [
  { label: "Coffee Cart", fee: 150000 },
  { label: "Busy Cafe", fee: 250000 },
  { label: "Flagship Outlet", fee: 350000 },
];

export function PricingSection({ onOpenModal }: PricingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [monthlyCompetitorFee, setMonthlyCompetitorFee] = useState<number[]>([250000]);

  // Smooth GSAP tweened display values for the ROI calculator
  const [displayYear1, setDisplayYear1] = useState(250000 * 12);
  const [displayYear3, setDisplayYear3] = useState(250000 * 36);
  const counterState = useRef({ y1: 250000 * 12, y3: 250000 * 36 });

  const currentFee = monthlyCompetitorFee[0];

  // Tween numbers smoothly whenever slider changes
  useEffect(() => {
    const targetY1 = currentFee * 12;
    const targetY3 = currentFee * 36;
    const tween = gsap.to(counterState.current, {
      y1: targetY1,
      y3: targetY3,
      duration: 0.45,
      ease: "power2.out",
      onUpdate: () => {
        setDisplayYear1(Math.round(counterState.current.y1));
        setDisplayYear3(Math.round(counterState.current.y3));
      },
    });
    return () => {
      tween.kill();
    };
  }, [currentFee]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Giant Kinetic Pricing Transition Text
      gsap.fromTo(
        ".pricing-giant-left",
        { xPercent: 10 },
        {
          xPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: ".pricing-giant-trigger",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".pricing-giant-right",
        { xPercent: -14 },
        {
          xPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".pricing-giant-trigger",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      // 2. Vertical Story Connector Line inside Pricing Acts
      gsap.fromTo(
        ".pricing-story-spine-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".pricing-acts-wrapper",
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        }
      );

      // 3. Act 01: Scroll-Scrubbed Monthly Rent vs Permanent Buy Bar Race (clipPath prevents text squish)
      gsap.fromTo(
        ".rent-bar-drain",
        { clipPath: "inset(0 72% 0 0 round 999px)" },
        {
          clipPath: "inset(0 0% 0 0 round 999px)",
          ease: "none",
          scrollTrigger: {
            trigger: ".pricing-act-1",
            start: "top 82%",
            end: "top 34%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".lifetime-bar-flat",
        { clipPath: "inset(0 80% 0 0 round 999px)" },
        {
          clipPath: "inset(0 0% 0 0 round 999px)",
          ease: "power2.out",
          duration: 0.85,
          scrollTrigger: {
            trigger: ".pricing-act-1",
            start: "top 78%",
            once: true,
          },
        }
      );

      // 4. Act 02: Split Curtain Entrance for Freemium vs Lifetime Cards
      gsap.fromTo(
        ".plan-card-free",
        { x: -44, y: 24, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pricing-act-2",
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".plan-card-lifetime",
        { x: 44, y: 28, scale: 0.96, opacity: 0 },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pricing-act-2",
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".plan-check-item",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.045,
          duration: 0.45,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".pricing-act-2",
            start: "top 70%",
            once: true,
          },
        }
      );

      // 5. Act 03: Row-by-Row Staggered Comparison Wave
      gsap.fromTo(
        ".comparison-row",
        { x: -18, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".pricing-act-3",
            start: "top 80%",
            once: true,
          },
        }
      );

      // 6. Act 04: ROI Calculator Lift-In
      gsap.fromTo(
        ".pricing-act-4",
        { y: 36, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pricing-act-4",
            start: "top 84%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-16 sm:py-24 relative overflow-x-clip"
    >
      {/* GIANT SCROLL-SCRUBBED PRICING BRIDGE */}
      <div className="pricing-giant-trigger py-4 sm:py-8 mb-8 select-none overflow-hidden">
        <div className="pricing-giant-left flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform mb-2">
          <span className="text-[clamp(3.2rem,9.2vw,7.6rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#111827]">
            STOP RENTING<span className="text-[#EA580C]">.</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm sm:text-lg font-extrabold text-[#2557F6] shadow-[0_12px_28px_rgba(37,87,246,0.1)] border border-[#DDE4FC]">
            Rp 0 Freemium
          </span>
          <span className="text-[clamp(3.2rem,9.2vw,7.6rem)] font-extrabold leading-[0.95] tracking-[-0.045em] giant-stroke">
            ZERO MONTHLY FEES
          </span>
        </div>

        <div className="pricing-giant-right flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform">
          <span className="text-[clamp(3.2rem,9.2vw,7.6rem)] font-extrabold leading-[0.95] tracking-[-0.045em] giant-stroke">
            PAY ONCE
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#2557F6] px-6 py-2.5 text-sm sm:text-lg font-extrabold text-white shadow-[0_14px_30px_rgba(37,87,246,0.28)]">
            <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
            Lifetime Owner
          </span>
          <span className="text-[clamp(3.2rem,9.2vw,7.6rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#2557F6]">
            OWN FOREVER<span className="text-[#EA580C]">.</span>
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <Badge className="mb-4 border border-[#DDE4FC]">
            <InfinityIcon className="h-3.5 w-3.5 text-[#2557F6]" />
            Ownership Story • Freemium vs. Permanent Buy
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#111827] leading-[1.08] mb-4">
            Simple, Honest Pricing. Start Free or Own It Forever
            <span className="text-[#EA580C]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] font-medium leading-relaxed">
            No hidden transaction cuts. Test Kasirify at zero cost, or pay once
            and never worry about monthly POS bills again.
          </p>
        </div>

        {/* STORY-SCROLL PRICING ACTS WITH LEFT VERTICAL WAYPOINT RAIL */}
        <div className="pricing-acts-wrapper relative pl-0 md:pl-12">
          {/* Subtle Vertical Story Spine on Desktop */}
          <div className="hidden md:block pointer-events-none absolute top-6 bottom-12 left-[15px] w-[3px] rounded-full bg-[#DDE4FC]">
            <div className="pricing-story-spine-fill origin-top absolute inset-0 rounded-full bg-gradient-to-b from-[#EA580C] via-[#2557F6] to-[#1A3FB8]" />
          </div>

          <div className="space-y-10 sm:space-y-12">
            {/* ===============================================================
                ACT 01: SCROLL-SCRUBBED COST COMPARISON RACE
               =============================================================== */}
            <div className="pricing-act-1 relative">
              <div className="hidden md:flex absolute -left-12 top-7 h-8 w-8 items-center justify-center rounded-full bg-[#EA580C] text-white text-[11px] font-extrabold shadow-md ring-4 ring-[#EBF0FF]">
                A
              </div>

              <div className="kasir-card p-6 sm:p-8 border border-white">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#EA580C]">
                      <TrendingDown className="h-3.5 w-3.5" />
                      Act 01 • The 3-Year Subscription Reality
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] mt-1">
                      Watch how monthly POS fees quietly stack up over 36 months
                      <span className="text-[#EA580C]">.</span>
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#FEF3C7] px-3.5 py-1.5 text-xs font-extrabold text-[#92400E] whitespace-nowrap w-fit">
                    Scroll-Driven Comparison
                  </span>
                </div>

                <div className="space-y-5">
                  {/* Typical Monthly POS Drain Bar (Scrubbed on Scroll!) */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-extrabold mb-2">
                      <span className="text-[#6B7280]">
                        Typical Monthly POS Subscription (Rp 250.000/mo × 36 mos)
                      </span>
                      <span className="text-[#EA580C]">
                        -Rp 9.000.000 & still counting
                      </span>
                    </div>
                    <div className="h-11 w-full rounded-full bg-[#FFF7ED] border border-[#FED7AA] p-1.5 overflow-hidden">
                      <div className="rent-bar-drain origin-left h-full w-full rounded-full bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#DC2626] flex items-center justify-between px-4 text-[11px] font-extrabold text-white whitespace-nowrap">
                        <span>Yr 1: Rp 3jt</span>
                        <span className="hidden sm:inline">Yr 2: Rp 6jt</span>
                        <span>Yr 3: Rp 9.000.000+</span>
                      </div>
                    </div>
                  </div>

                  {/* Kasirify Permanent Buy Bar (Stays Flat!) */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-extrabold mb-2">
                      <span className="text-[#111827] flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-[#2557F6]" />
                        Kasirify Permanent Buy (Single One-Time License)
                      </span>
                      <span className="text-[#2557F6]">
                        Rp 0/mo Forever After Day 1
                      </span>
                    </div>
                    <div className="h-11 w-full rounded-full bg-[#EBF0FF] p-1.5 overflow-hidden flex items-center">
                      <div className="lifetime-bar-flat origin-left h-full w-[32%] min-w-[185px] rounded-full bg-gradient-to-r from-[#3B6AF8] to-[#2557F6] flex items-center justify-center px-4 text-[11px] font-extrabold text-white shadow-[0_8px_20px_rgba(37,87,246,0.28)] whitespace-nowrap">
                        Pay Once • Owned For Life ✓
                      </div>
                      <span className="ml-4 text-[11px] font-bold text-[#2557F6] hidden sm:inline">
                        No Year 2 renewal • No Year 3 renewal • Unlimited updates
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ===============================================================
                ACT 02: TWO HERO OWNERSHIP PLAN CARDS
               =============================================================== */}
            <div className="pricing-act-2 relative">
              <div className="hidden md:flex absolute -left-12 top-10 h-8 w-8 items-center justify-center rounded-full bg-[#2557F6] text-white text-[11px] font-extrabold shadow-md ring-4 ring-[#EBF0FF]">
                B
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
                {/* FREEMIUM CARD */}
                <div className="plan-card-free kasir-device p-8 sm:p-10 flex flex-col justify-between border border-white">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <Badge variant="soft">Freemium • Starter</Badge>
                      <span className="text-xs font-bold text-[#9CA3AF]">
                        Zero risk to start
                      </span>
                    </div>

                    <div className="mb-3">
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
                        Rp 0
                      </span>
                      <span className="text-sm font-bold text-[#6B7280] ml-2">
                        / Forever
                      </span>
                    </div>
                    <p className="text-sm text-[#6B7280] mb-7">
                      Best for new coffee carts, pop-ups & trial runs testing fast
                      web POS workflows.
                    </p>

                    <ul className="space-y-3.5 mb-8">
                      {[
                        "Web POS & QRIS Checkout (up to daily/monthly limit)",
                        "Basic Automatic Stock Deduction",
                        "Limited AI Smart Catalog scans/month",
                        "Kasirify Intelligence daily summary preview",
                        "Basic daily Excel report summary",
                        "Future core updates included",
                      ].map((feat) => (
                        <li
                          key={feat}
                          className="plan-check-item flex items-start gap-3 text-sm font-semibold text-[#111827]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF0FF] text-[#2557F6]">
                            <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    size="lg"
                    variant="soft"
                    className="w-full"
                    onClick={() => onOpenModal("free")}
                  >
                    Start for Free
                  </Button>
                </div>

                {/* PERMANENT BUY (LIFETIME OWNER) CARD */}
                <div className="plan-card-lifetime kasir-capsule-primary rounded-[36px] p-8 sm:p-10 flex flex-col justify-between shadow-[0_28px_60px_rgba(37,87,246,0.28)] relative overflow-hidden">
                  {/* Signature Geometric Circles */}
                  <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10" />
                  <div className="pointer-events-none absolute -bottom-16 right-10 h-36 w-36 rounded-full bg-[#1A3FB8]/45" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-1.5 text-xs font-extrabold text-[#111827] shadow-sm">
                        <Sparkles className="h-3.5 w-3.5" />
                        Permanent Buy • Lifetime Owner
                      </span>
                      <span className="text-xs font-bold text-white/80">
                        Most Popular
                      </span>
                    </div>

                    <div className="mb-3">
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                        One-Time
                      </span>
                      <span className="text-sm font-bold text-white/80 ml-2">
                        Pay once, own forever
                      </span>
                    </div>
                    <p className="text-sm text-white/85 mb-7">
                      Best for established cafes & F&B owners tired of recurring
                      monthly POS software fees.
                    </p>

                    <ul className="space-y-3.5 mb-8">
                      {[
                        "Unlimited Web POS & QRIS transactions & menu items",
                        "Full real-time stock & proactive low-stock alerts",
                        "Unlimited AI Smart Catalog menu & margin generation",
                        "Full Kasirify Intelligence AI Chat & demand forecasting",
                        "Full .xlsx financial, net margin & tax exports",
                        "Lifetime core updates included forever",
                      ].map((feat) => (
                        <li
                          key={feat}
                          className="plan-check-item flex items-start gap-3 text-sm font-semibold text-white"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-[#FACC15]">
                            <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    size="lg"
                    variant="amber"
                    className="relative z-10 w-full font-extrabold"
                    onClick={() => onOpenModal("lifetime")}
                  >
                    Get Lifetime Access
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* ===============================================================
                ACT 03: ROW-BY-ROW ANIMATED FEATURE COMPARISON MATRIX
               =============================================================== */}
            <div className="pricing-act-3 relative">
              <div className="hidden md:flex absolute -left-12 top-7 h-8 w-8 items-center justify-center rounded-full bg-[#2557F6] text-white text-[11px] font-extrabold shadow-md ring-4 ring-[#EBF0FF]">
                C
              </div>

              <div className="kasir-card overflow-hidden border border-white">
                <div className="px-6 sm:px-8 py-5 border-b border-[#EBF0FF] flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2557F6]">
                      Act 03 • Full Breakdown
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#111827]">
                      Complete Plan Comparison
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#EBF0FF] px-3 py-1 text-xs font-extrabold text-[#2557F6]">
                    0% hidden transaction cuts
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[620px]">
                    <thead>
                      <tr className="bg-[#F8FAFF] text-xs font-extrabold uppercase tracking-wider text-[#6B7280]">
                        <th className="py-4 px-6 sm:px-8">Feature / Benefit</th>
                        <th className="py-4 px-6">Freemium (Starter)</th>
                        <th className="py-4 px-6 text-[#2557F6]">
                          Permanent Buy (Lifetime Owner)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EBF0FF] text-sm">
                      {PRICING_COMPARISON.map((row) => (
                        <tr
                          key={row.feature}
                          className={cn(
                            "comparison-row hover:bg-[#F8FAFF] transition-colors",
                            row.highlight && "bg-[#F8FAFF]/50"
                          )}
                        >
                          <td className="py-4 px-6 sm:px-8 font-bold text-[#111827]">
                            {row.feature}
                          </td>
                          <td className="py-4 px-6 text-[#6B7280] font-medium">
                            {row.freemium}
                          </td>
                          <td className="py-4 px-6 font-bold text-[#111827]">
                            <span className="inline-flex items-center gap-2">
                              <span className="h-2 w-2 rounded-full bg-[#2557F6] shrink-0" />
                              {row.lifetime}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ===============================================================
                ACT 04: INTERACTIVE ROI SAVINGS CALCULATOR (TWEENED COUNTERS)
               =============================================================== */}
            <div className="pricing-act-4 relative">
              <div className="hidden md:flex absolute -left-12 top-9 h-8 w-8 items-center justify-center rounded-full bg-[#FACC15] text-[#111827] text-[11px] font-extrabold shadow-md ring-4 ring-[#EBF0FF]">
                D
              </div>

              <div className="rounded-[32px] bg-white p-7 sm:p-9 shadow-[0_20px_48px_rgba(37,87,246,0.08)] border border-[#DDE4FC] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF3C7] px-3.5 py-1.5 text-xs font-extrabold text-[#92400E] mb-4">
                    <Lightbulb className="h-3.5 w-3.5" />
                    Act 04 • Why Permanent Buy?
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-3">
                    Calculate how much POS rent stays in your cafe pocket
                    <span className="text-[#EA580C]">.</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B7280] mb-5">
                    Typical F&B POS subscriptions cost{" "}
                    <strong className="text-[#111827]">
                      Rp 150.000–Rp 300.000/month
                    </strong>{" "}
                    (up to{" "}
                    <strong className="text-[#111827]">Rp 3.600.000/year</strong>
                    ). With Kasirify Permanent Buy, your software pays for itself
                    in just a few months—and stays yours for life.
                  </p>

                  {/* Quick Cafe Size Presets */}
                  <div className="flex flex-wrap gap-2">
                    {FEE_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => setMonthlyCompetitorFee([preset.fee])}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all cursor-pointer",
                          currentFee === preset.fee
                            ? "bg-[#2557F6] text-white shadow-[0_6px_16px_rgba(37,87,246,0.24)]"
                            : "bg-[#EBF0FF] text-[#1A3FB8] hover:bg-[#DDE4FC]"
                        )}
                      >
                        {preset.label} ({formatIDR(preset.fee)})
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-[26px] bg-[#EBF0FF] p-6">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1A3FB8] mb-3">
                    <span>Current Monthly POS Fee</span>
                    <span className="text-base font-extrabold text-[#2557F6]">
                      {formatIDR(currentFee)}/mo
                    </span>
                  </div>
                  <Slider
                    value={monthlyCompetitorFee}
                    onValueChange={setMonthlyCompetitorFee}
                    min={150000}
                    max={450000}
                    step={25000}
                    className="mb-6"
                  />
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="rounded-2xl bg-white p-4">
                      <div className="text-[11px] font-bold text-[#9CA3AF]">
                        1-Year Rent Saved
                      </div>
                      <div className="text-lg sm:text-xl font-extrabold text-[#111827] mt-1 tabular-nums">
                        {formatIDR(displayYear1)}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#2557F6] text-white p-4 shadow-[0_12px_24px_rgba(37,87,246,0.25)]">
                      <div className="text-[11px] font-bold text-white/75">
                        3-Year Rent Saved
                      </div>
                      <div className="text-lg sm:text-xl font-extrabold text-[#FACC15] mt-1 tabular-nums">
                        {formatIDR(displayYear3)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
