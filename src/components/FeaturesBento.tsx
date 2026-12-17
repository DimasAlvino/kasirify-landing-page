import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sparkles,
  PackageCheck,
  Camera,
  QrCode,
  FileSpreadsheet,
  RefreshCw,
  Check,
  Download,
  TrendingUp,
  CheckCircle2,
  ScanLine,
} from "lucide-react";
import { AI_CHAT_PROMPTS } from "@/data/kasirifyData";
import { Badge } from "@/components/ui/badge";
import { cn, formatIDR } from "@/lib/utils";
import { smoothScrollTo } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

const CATALOG_SAMPLES = [
  {
    id: "aren",
    label: "Aren Latte",
    badge: "AREN",
    theme: "kasir-product-warm text-[#78350F]",
    category: "Kopi Signature",
    modal: 9900,
    jual: 18000,
    margin: "45%",
  },
  {
    id: "matcha",
    label: "Matcha Oat",
    badge: "UJI",
    theme: "kasir-product-matcha text-[#14532D]",
    category: "Non-Kopi Best Seller",
    modal: 12800,
    jual: 24000,
    margin: "47%",
  },
  {
    id: "croissant",
    label: "Croissant",
    badge: "BAKED",
    theme: "kasir-product-pastry text-[#7C2D12]",
    category: "Fresh Pastry",
    modal: 10500,
    jual: 21000,
    margin: "50%",
  },
];

const WAYPOINT_META = [
  {
    step: "01",
    short: "AI Analyst",
    metric: "+18.4% WoW",
    metricSub: "Instant store answers",
    eyebrow: "Waypoint 01 • Kasirify Intelligence",
    title: "Your AI Operations Analyst",
    copy: "Chat directly with your store data. Get instant weekly summaries, peak-hour breakdowns, and predictive stock warnings before rush hour starts.",
  },
  {
    step: "02",
    short: "Auto-Stock",
    metric: "Real-Time",
    metricSub: "Zero silent cup leaks",
    eyebrow: "Waypoint 02 • Inventory Sync",
    title: "Automatic Stock Deduction",
    copy: "Every transaction updates your inventory automatically. Track remaining cups, flag low-stock items, and restock in one click.",
  },
  {
    step: "03",
    short: "AI Catalog",
    metric: "3-Sec Scan",
    metricSub: "Auto HPP & margin pricing",
    eyebrow: "Waypoint 03 • Tambah Menu Cepat",
    title: "AI Smart Catalog",
    copy: "Snap a photo of your new drink or dish. Kasirify AI suggests optimal pricing, profit margins, and categories in seconds.",
  },
  {
    step: "04",
    short: "Fast QRIS",
    metric: "0.4s Settle",
    metricSub: "Clean Tutup Kasir sync",
    eyebrow: "Waypoint 04 • Peak-Hour Checkout",
    title: "Instant QRIS & Fast Checkout",
    copy: "Keep queues moving with fast tap-to-order screens, integrated QRIS payments, and clean end-of-shift register closing.",
  },
  {
    step: "05",
    short: "Excel Export",
    metric: "1-Click .xlsx",
    metricSub: "Accountant-ready books",
    eyebrow: "Waypoint 05 • Financial Clarity",
    title: "One-Click Excel & Financial Reports",
    copy: "Export clean daily or monthly sales, net margins, and transaction logs straight to Excel—ready for your accountant.",
  },
];

export function FeaturesBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeWaypoint, setActiveWaypoint] = useState(0);

  // Interactive micro-demo states
  const [activePromptId, setActivePromptId] = useState(AI_CHAT_PROMPTS[0].id);
  const [matchaStock, setMatchaStock] = useState(14);
  const [catalogIdx, setCatalogIdx] = useState(0);
  const [qrisVerified, setQrisVerified] = useState(true);
  const [exported, setExported] = useState(false);

  const activePrompt =
    AI_CHAT_PROMPTS.find((p) => p.id === activePromptId) ?? AI_CHAT_PROMPTS[0];
  const activeCatalog = CATALOG_SAMPLES[catalogIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Scrubbed Vertical Waypoint Progress Line
      gsap.fromTo(
        ".waypoint-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".waypoint-timeline",
            start: "top 58%",
            end: "bottom 62%",
            scrub: 0.45,
          },
        }
      );

      // 2. Scrubbed Glowing Traveler Dot along the spine
      gsap.fromTo(
        ".waypoint-traveler",
        { top: "0%" },
        {
          top: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".waypoint-timeline",
            start: "top 58%",
            end: "bottom 62%",
            scrub: 0.45,
          },
        }
      );

      // 3. Per-waypoint story entrance & active node tracking
      const rows = gsap.utils.toArray<HTMLElement>(".waypoint-row");
      rows.forEach((row, index) => {
        const storyCol = row.querySelector(".waypoint-story");
        const demoCol = row.querySelector(".waypoint-demo");
        const node = row.querySelector(".waypoint-node");
        const isEven = index % 2 === 0;

        // Track active waypoint cleanly while scrolling down or back up
        ScrollTrigger.create({
          trigger: row,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveWaypoint(index),
          onEnterBack: () => setActiveWaypoint(index),
        });

        // Reveal story text column
        if (storyCol) {
          gsap.fromTo(
            storyCol,
            { x: isEven ? -36 : 36, y: 24, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 76%",
                once: true,
              },
            }
          );
        }

        // Reveal interactive card column with subtle depth lift
        if (demoCol) {
          gsap.fromTo(
            demoCol,
            { x: isEven ? 36 : -36, y: 34, scale: 0.96, opacity: 0 },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 76%",
                once: true,
              },
            }
          );
        }

        // Pop waypoint node when spine reaches it
        if (node) {
          gsap.fromTo(
            node,
            { scale: 0.75 },
            {
              scale: 1,
              duration: 0.45,
              ease: "back.out(2.2)",
              scrollTrigger: {
                trigger: row,
                start: "top 64%",
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToWaypoint = (idx: number) => {
    const el = document.getElementById(`feature-waypoint-${idx}`);
    if (el) {
      smoothScrollTo(el, { offsetY: 165, duration: 0.85, ease: "power3.inOut" });
    }
  };

  const handleQrisPulse = () => {
    setQrisVerified(false);
    setTimeout(() => setQrisVerified(true), 650);
  };

  const handleExportDemo = () => {
    setExported(true);
    setTimeout(() => setExported(false), 2400);
  };

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <Badge className="mb-4 border border-[#DDE4FC]">
            <Sparkles className="h-3.5 w-3.5 text-[#2557F6]" />
            Core Features • Vertical Waypoint Story
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#111827] leading-[1.08] mb-4">
            Follow Every Rupiah From Tap to Profit
            <span className="text-[#EA580C]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] font-medium leading-relaxed">
            Scroll down the waypoint trail to experience how all five Kasirify
            modules work together in real time—try every interactive card as you
            pass.
          </p>
        </div>

        {/* Sticky Capsule Waypoint Navigator Pill */}
        <div className="sticky top-[82px] z-30 flex justify-center mb-16 pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-white/92 backdrop-blur-xl px-2.5 py-2 shadow-[0_14px_34px_rgba(37,87,246,0.12)] border border-[#DDE4FC] overflow-x-auto max-w-full no-scrollbar">
            {WAYPOINT_META.map((item, idx) => {
              const isActive = activeWaypoint === idx;
              const isPassed = idx < activeWaypoint;
              return (
                <button
                  key={item.step}
                  onClick={() => scrollToWaypoint(idx)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 sm:px-3.5 py-1.5 text-[11px] font-extrabold whitespace-nowrap transition-all duration-300 cursor-pointer",
                    isActive
                      ? "bg-[#2557F6] text-white shadow-[0_8px_18px_rgba(37,87,246,0.28)]"
                      : isPassed
                      ? "bg-[#EBF0FF] text-[#2557F6]"
                      : "text-[#6B7280] hover:bg-[#EBF0FF] hover:text-[#111827]"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      isActive
                        ? "bg-[#FACC15]"
                        : isPassed
                        ? "bg-[#2557F6]"
                        : "bg-[#DDE4FC]"
                    )}
                  />
                  <span>{item.step}</span>
                  <span className="hidden sm:inline">{item.short}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* VERTICAL WAYPOINT TIMELINE CONTAINER */}
        <div className="waypoint-timeline relative">
          {/* VERTICAL SPINE TRACK (Left on mobile, Center on lg+) */}
          <div className="pointer-events-none absolute top-8 bottom-8 left-[22px] lg:left-1/2 lg:-translate-x-1/2 w-[4px] rounded-full bg-[#DDE4FC]">
            {/* GSAP Scrubbed Fill Line */}
            <div className="waypoint-line-fill origin-top absolute inset-0 rounded-full bg-gradient-to-b from-[#3B6AF8] via-[#2557F6] to-[#EA580C]" />
            {/* Scrubbed Glowing Traveler Pulse */}
            <div className="waypoint-traveler absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#FACC15] ring-4 ring-[#2557F6]/30 shadow-[0_0_20px_rgba(37,87,246,0.65)]" />
          </div>

          <div className="space-y-14 sm:space-y-20 lg:space-y-24">
            {/* ==============================================================
                WAYPOINT 01: Kasirify Intelligence — Your AI Operations Analyst
               ============================================================== */}
            <div
              id="feature-waypoint-0"
              className="waypoint-row relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pl-14 lg:pl-0"
            >
              <WaypointNode
                number="01"
                active={activeWaypoint === 0}
                passed={activeWaypoint > 0}
                onClick={() => scrollToWaypoint(0)}
              />

              {/* Left Story Narrative */}
              <div className="waypoint-story lg:col-span-5 lg:pr-8">
                <WaypointStoryHeader meta={WAYPOINT_META[0]} active={activeWaypoint === 0} />
              </div>

              <div className="hidden lg:block lg:col-span-1" />

              {/* Right Interactive Card */}
              <div className="waypoint-demo lg:col-span-6">
                <div className="kasir-device p-6 sm:p-7 relative overflow-hidden">
                  <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#EBF0FF]" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#2557F6] text-white shadow-[0_10px_22px_rgba(37,87,246,0.28)]">
                        <Sparkles className="h-5 w-5" />
                      </span>
                      <Badge variant="amber">{activePrompt.badge}</Badge>
                    </div>

                    {/* Interactive Prompt Chips */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {AI_CHAT_PROMPTS.map((prompt) => (
                        <button
                          key={prompt.id}
                          onClick={() => setActivePromptId(prompt.id)}
                          className={cn(
                            "rounded-full px-3.5 py-2 text-xs font-bold transition-all cursor-pointer",
                            activePromptId === prompt.id
                              ? "bg-[#2557F6] text-white shadow-[0_8px_18px_rgba(37,87,246,0.24)]"
                              : "bg-[#EBF0FF] text-[#1A3FB8] hover:bg-[#DDE4FC]"
                          )}
                        >
                          “{prompt.question}”
                        </button>
                      ))}
                    </div>

                    {/* Live AI Finding Output */}
                    <div className="rounded-[24px] bg-[#EBF0FF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2557F6]">
                          <TrendingUp className="h-3.5 w-3.5" />
                          Live AI Finding
                        </div>
                        <div className="text-base font-extrabold text-[#111827]">
                          {activePrompt.headline}
                        </div>
                        <p className="text-xs leading-relaxed text-[#6B7280]">
                          {activePrompt.detail}
                        </p>
                      </div>
                      <div className="shrink-0 rounded-2xl bg-white px-4 py-3 text-center shadow-xs min-w-[108px]">
                        <div className="text-[10px] font-bold text-[#9CA3AF]">
                          {activePrompt.metricLabel}
                        </div>
                        <div className="text-xl font-extrabold text-[#2557F6] mt-0.5">
                          {activePrompt.metricValue}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ==============================================================
                WAYPOINT 02: Automatic Stock Deduction (Alternating Layout)
               ============================================================== */}
            <div
              id="feature-waypoint-1"
              className="waypoint-row relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pl-14 lg:pl-0"
            >
              <WaypointNode
                number="02"
                active={activeWaypoint === 1}
                passed={activeWaypoint > 1}
                onClick={() => scrollToWaypoint(1)}
              />

              {/* Interactive Card on Left (desktop) */}
              <div className="waypoint-demo lg:col-span-6 order-2 lg:order-1">
                <div className="kasir-device p-6 sm:p-7">
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EBF0FF] text-[#2557F6]">
                      <PackageCheck className="h-5 w-5" />
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-3.5 py-1 text-[11px] font-extrabold transition-colors",
                        matchaStock < 20
                          ? "bg-[#FFF7ED] text-[#EA580C]"
                          : "bg-[#EBF0FF] text-[#2557F6]"
                      )}
                    >
                      {matchaStock < 20 ? "● Low Stock Alert" : "● Stock Healthy"}
                    </span>
                  </div>

                  <div className="rounded-[26px] bg-[#EBF0FF] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-extrabold text-[#111827]">
                          Matcha Oat Latte
                        </div>
                        <div className="text-xs text-[#6B7280]">
                          Auto-deducted per checkout
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-extrabold text-[#2557F6]">
                          {matchaStock}
                        </span>
                        <span className="text-xs font-bold text-[#6B7280]">
                          {" "}
                          / 60 Cup
                        </span>
                      </div>
                    </div>

                    <div className="h-3.5 w-full rounded-full bg-white overflow-hidden p-0.5">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          matchaStock < 20 ? "bg-[#EA580C]" : "bg-[#2557F6]"
                        )}
                        style={{
                          width: `${Math.min(100, (matchaStock / 60) * 100)}%`,
                        }}
                      />
                    </div>

                    <div className="flex gap-2.5 pt-1">
                      <button
                        onClick={() => setMatchaStock((s) => Math.max(2, s - 4))}
                        className="flex-1 rounded-full bg-white py-2.5 text-xs font-extrabold text-[#111827] hover:bg-[#DDE4FC] transition-colors cursor-pointer"
                      >
                        Simulate 4 Cups Sold
                      </button>
                      <button
                        onClick={() => setMatchaStock(56)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2557F6] py-2.5 text-xs font-extrabold text-white hover:bg-[#1A3FB8] transition-colors cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        1-Click Restock
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-1 lg:order-2" />

              {/* Right Story Narrative */}
              <div className="waypoint-story lg:col-span-5 lg:pl-8 order-1 lg:order-3">
                <WaypointStoryHeader meta={WAYPOINT_META[1]} active={activeWaypoint === 1} />
              </div>
            </div>

            {/* ==============================================================
                WAYPOINT 03: AI Smart Catalog (Interactive Photo-to-Margin Scan)
               ============================================================== */}
            <div
              id="feature-waypoint-2"
              className="waypoint-row relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pl-14 lg:pl-0"
            >
              <WaypointNode
                number="03"
                active={activeWaypoint === 2}
                passed={activeWaypoint > 2}
                onClick={() => scrollToWaypoint(2)}
              />

              {/* Left Story Narrative */}
              <div className="waypoint-story lg:col-span-5 lg:pr-8">
                <WaypointStoryHeader meta={WAYPOINT_META[2]} active={activeWaypoint === 2} />
              </div>

              <div className="hidden lg:block lg:col-span-1" />

              {/* Right Interactive Card */}
              <div className="waypoint-demo lg:col-span-6">
                <div className="kasir-device p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#EA580C] bg-[#FEF3C7] px-3.5 py-1.5 rounded-full">
                      <Camera className="h-3.5 w-3.5" />
                      Tap a photo to test AI Catalog
                    </span>
                    <div className="flex gap-1.5">
                      {CATALOG_SAMPLES.map((s, i) => (
                        <button
                          key={s.id}
                          onClick={() => setCatalogIdx(i)}
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer",
                            catalogIdx === i
                              ? "bg-[#2557F6] text-white"
                              : "bg-[#EBF0FF] text-[#6B7280] hover:text-[#111827]"
                          )}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[26px] bg-[#EBF0FF] p-5 flex flex-col sm:flex-row items-center gap-5">
                    {/* Scanning Circular Visual */}
                    <div
                      className={cn(
                        "relative h-28 w-28 rounded-full flex flex-col items-center justify-center font-extrabold text-sm shrink-0 overflow-hidden transition-all duration-300",
                        activeCatalog.theme
                      )}
                    >
                      <div className="animate-scan-beam pointer-events-none absolute inset-x-2 h-1 rounded-full bg-white shadow-[0_0_14px_#2557F6]" />
                      <ScanLine className="h-4 w-4 mb-0.5 opacity-70" />
                      <span>{activeCatalog.badge}</span>
                    </div>

                    <div className="flex-1 w-full space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#2557F6]">
                          AI Auto-Detected Category
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#16A34A]">
                          Margin {activeCatalog.margin} ✓
                        </span>
                      </div>
                      <div className="text-lg font-extrabold text-[#111827]">
                        {activeCatalog.category}
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <div className="rounded-2xl bg-white px-3.5 py-2.5">
                          <div className="text-[10px] font-bold text-[#9CA3AF]">
                            Harga Modal (HPP)
                          </div>
                          <div className="text-sm font-extrabold text-[#111827]">
                            {formatIDR(activeCatalog.modal)}
                          </div>
                        </div>
                        <div className="rounded-2xl bg-white px-3.5 py-2.5">
                          <div className="text-[10px] font-bold text-[#9CA3AF]">
                            Suggested Jual
                          </div>
                          <div className="text-sm font-extrabold text-[#2557F6]">
                            {formatIDR(activeCatalog.jual)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ==============================================================
                WAYPOINT 04: Instant QRIS & Fast Checkout (Royal Blue Capsule Card)
               ============================================================== */}
            <div
              id="feature-waypoint-3"
              className="waypoint-row relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pl-14 lg:pl-0"
            >
              <WaypointNode
                number="04"
                active={activeWaypoint === 3}
                passed={activeWaypoint > 3}
                onClick={() => scrollToWaypoint(3)}
              />

              {/* Royal Blue Capsule Card on Left */}
              <div className="waypoint-demo lg:col-span-6 order-2 lg:order-1">
                <div className="kasir-capsule-primary rounded-[36px] p-6 sm:p-8 shadow-[0_26px_54px_rgba(37,87,246,0.26)] relative overflow-hidden">
                  <div className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full bg-white/12" />
                  <div className="pointer-events-none absolute -bottom-12 left-6 h-28 w-28 rounded-full bg-[#1A3FB8]/45" />

                  <div className="relative z-10 flex items-center justify-between mb-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur text-white">
                      <QrCode className="h-5 w-5" />
                    </span>
                    <button
                      onClick={handleQrisPulse}
                      className="rounded-full bg-[#FACC15] px-4 py-1.5 text-xs font-extrabold text-[#111827] hover:bg-[#EAB308] transition-colors cursor-pointer"
                    >
                      {qrisVerified ? "Simulate New QRIS Tap" : "Verifying QRIS..."}
                    </button>
                  </div>

                  <div className="relative z-10 rounded-[26px] bg-white/15 backdrop-blur-md border border-white/25 p-5 mb-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-white/75">
                        QRIS Instant Reconciliation
                      </div>
                      <div className="text-xl font-extrabold text-white mt-0.5">
                        {qrisVerified ? "Rp 42.000 Settled ✓" : "Scanning QRIS..."}
                      </div>
                      <div className="text-[11px] font-semibold text-[#FEF3C7] mt-1">
                        Zero manual calculator checks during rush hour
                      </div>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-white text-[#2557F6] flex items-center justify-center shrink-0 shadow">
                      <CheckCircle2
                        className={cn(
                          "h-6 w-6 transition-transform duration-300",
                          qrisVerified ? "scale-100" : "scale-75 opacity-50"
                        )}
                      />
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between rounded-2xl bg-[#1A3FB8]/55 px-4 py-3 text-xs font-bold text-white">
                    <span>Tutup Kasir Shift Summary</span>
                    <span className="text-[#FACC15]">Discrepancy: Rp 0</span>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-1 lg:order-2" />

              {/* Right Story Narrative */}
              <div className="waypoint-story lg:col-span-5 lg:pl-8 order-1 lg:order-3">
                <WaypointStoryHeader meta={WAYPOINT_META[3]} active={activeWaypoint === 3} />
              </div>
            </div>

            {/* ==============================================================
                WAYPOINT 05: One-Click Excel & Financial Reports
               ============================================================== */}
            <div
              id="feature-waypoint-4"
              className="waypoint-row relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pl-14 lg:pl-0"
            >
              <WaypointNode
                number="05"
                active={activeWaypoint === 4}
                passed={false}
                onClick={() => scrollToWaypoint(4)}
              />

              {/* Left Story Narrative */}
              <div className="waypoint-story lg:col-span-5 lg:pr-8">
                <WaypointStoryHeader meta={WAYPOINT_META[4]} active={activeWaypoint === 4} />
              </div>

              <div className="hidden lg:block lg:col-span-1" />

              {/* Right Interactive Card */}
              <div className="waypoint-demo lg:col-span-6">
                <div className="kasir-device p-6 sm:p-7">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EBF0FF] text-[#2557F6]">
                        <FileSpreadsheet className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-sm font-extrabold text-[#111827]">
                          Kasirify_Laporan_Q4.xlsx
                        </div>
                        <div className="text-[11px] font-semibold text-[#9CA3AF]">
                          Auto-formatted Omset, HPP & Laba Bersih
                        </div>
                      </div>
                    </div>
                    <Badge variant="soft">Excel Ready</Badge>
                  </div>

                  {/* Mini Preview Rows */}
                  <div className="rounded-[22px] bg-[#EBF0FF] p-4 mb-5 space-y-2 text-xs">
                    <div className="flex justify-between font-bold text-[#6B7280] pb-1.5 border-b border-[#DDE4FC]">
                      <span>Report Sheet</span>
                      <span>Verified Totals</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#111827]">
                      <span>Total Omset (Gross)</span>
                      <span>Rp 48.920.000</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#111827]">
                      <span>Laba Bersih (46.2% Net)</span>
                      <span className="text-[#2557F6]">Rp 22.601.040</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#111827]">
                      <span>QRIS + Cash Logs</span>
                      <span className="text-[#16A34A]">2,418 Matched ✓</span>
                    </div>
                  </div>

                  <button
                    onClick={handleExportDemo}
                    className={cn(
                      "w-full rounded-[20px] px-5 py-3.5 text-xs font-extrabold flex items-center justify-between transition-all cursor-pointer",
                      exported
                        ? "bg-[#16A34A] text-white shadow-[0_12px_24px_rgba(22,163,74,0.28)]"
                        : "bg-[#2557F6] text-white hover:bg-[#1A3FB8] shadow-[0_12px_24px_rgba(37,87,246,0.28)]"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {exported ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )}
                      {exported
                        ? "Kasirify_Laporan_Q4.xlsx Generated!"
                        : "Export Sample .xlsx Financial Report"}
                    </span>
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10.5px]">
                      .xlsx
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Center/Left Animated Waypoint Node anchored directly on the Vertical Spine
 */
function WaypointNode({
  number,
  active,
  passed,
  onClick,
}: {
  number: string;
  active: boolean;
  passed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={`Scroll to waypoint ${number}`}
      className={cn(
        "waypoint-node absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-4 lg:top-1/2 lg:-translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full font-extrabold text-xs transition-[background-color,color,box-shadow] duration-200 cursor-pointer",
        active
          ? "bg-[#2557F6] text-white ring-8 ring-[#2557F6]/20 shadow-[0_12px_28px_rgba(37,87,246,0.4)]"
          : passed
          ? "bg-[#1A3FB8] text-white ring-4 ring-white shadow-md"
          : "bg-white text-[#2557F6] border-2 border-[#DDE4FC] shadow-sm hover:border-[#2557F6]"
      )}
    >
      {active && (
        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-[#FACC15] border-2 border-white" />
      )}
      {number}
    </button>
  );
}

/**
 * Story Narrative Header opposite each Interactive Waypoint Card
 */
function WaypointStoryHeader({
  meta,
  active,
}: {
  meta: (typeof WAYPOINT_META)[number];
  active: boolean;
}) {
  return (
    <div className="relative">
      <div className="pointer-events-none select-none text-7xl sm:text-8xl font-extrabold leading-none tracking-[-0.05em] text-white/75 -mb-7">
        {meta.step}
      </div>
      <div className="relative z-10">
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold mb-3 transition-colors",
            active
              ? "bg-[#2557F6] text-white shadow-[0_8px_20px_rgba(37,87,246,0.22)]"
              : "bg-white text-[#2557F6] shadow-xs"
          )}
        >
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              active ? "bg-[#FACC15]" : "bg-[#EA580C]"
            )}
          />
          {meta.eyebrow}
        </span>

        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#111827] leading-tight mb-3">
          {meta.title}
          <span className="text-[#EA580C]">.</span>
        </h3>

        <p className="text-sm sm:text-[15px] leading-relaxed text-[#6B7280] font-medium mb-5">
          {meta.copy}
        </p>

        <div className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow-[0_8px_20px_rgba(37,87,246,0.06)] border border-[#DDE4FC]">
          <span className="text-xs font-extrabold text-[#2557F6]">
            {meta.metric}
          </span>
          <span className="h-3 w-[1.5px] bg-[#DDE4FC]" />
          <span className="text-xs font-semibold text-[#6B7280]">
            {meta.metricSub}
          </span>
        </div>
      </div>
    </div>
  );
}
