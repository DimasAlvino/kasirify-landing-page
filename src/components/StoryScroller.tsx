import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertTriangle,
  QrCode,
  Sparkles,
  CheckCircle2,
  Camera,
  FileSpreadsheet,
  TrendingUp,
  ShoppingBag,
  ArrowDown,
} from "lucide-react";
import { STORY_CHAPTERS } from "@/data/kasirifyData";
import { cn } from "@/lib/utils";
import { smoothScrollTo } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export function StoryScroller() {
  const containerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const st = ScrollTrigger.create({
          trigger: ".story-pin-stage",
          start: "top top",
          end: "+=2600",
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            const idx = Math.min(
              STORY_CHAPTERS.length - 1,
              Math.floor(self.progress * STORY_CHAPTERS.length)
            );
            setActiveIndex(idx);
          },
        });
        triggerRef.current = st;
      }, containerRef);

      return () => {
        triggerRef.current = null;
        ctx.revert();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".mobile-story-card").forEach((card) => {
          gsap.from(card, {
            y: 36,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              once: true,
            },
          });
        });
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Animate device visual pop on chapter change
  useEffect(() => {
    gsap.fromTo(
      ".story-visual-active",
      { y: 20, opacity: 0.35, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }
    );
    gsap.fromTo(
      ".story-copy-active",
      { y: 18, opacity: 0.25 },
      { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" }
    );
  }, [activeIndex]);

  const jumpToChapter = (idx: number) => {
    setActiveIndex(idx);
    if (triggerRef.current) {
      const start = triggerRef.current.start;
      const end = triggerRef.current.end;
      const targetProgress = (idx + 0.12) / STORY_CHAPTERS.length;
      const targetY = start + (end - start) * targetProgress;
      smoothScrollTo(targetY, { duration: 0.75, ease: "power2.inOut" });
    }
  };

  const chapter = STORY_CHAPTERS[activeIndex];

  return (
    <section id="story" ref={containerRef} className="relative">
      {/* DESKTOP PINNED CINEMATIC STORY SCROLLER */}
      <div className="hidden lg:block">
        <div className="story-pin-stage min-h-screen flex items-center px-6 py-20 relative overflow-hidden">
          {/* Giant Background Chapter Number Watermark */}
          <div className="pointer-events-none select-none absolute -left-8 top-1/2 -translate-y-1/2 text-[24rem] font-extrabold leading-none tracking-[-0.06em] text-white/60 transition-all duration-500">
            {chapter.number}
          </div>

          <div className="mx-auto max-w-6xl w-full grid grid-cols-12 gap-10 items-center relative z-10">
            {/* LEFT RAIL: Vertical Capsule Chapter Progress */}
            <div className="col-span-1 flex flex-col items-center gap-4">
              <div className="text-xs font-extrabold text-[#2557F6] tracking-widest">
                {chapter.number}/04
              </div>
              <div className="relative h-56 w-2 rounded-full bg-white overflow-hidden shadow-inner">
                <div
                  className="absolute top-0 left-0 right-0 rounded-full bg-gradient-to-b from-[#3B6AF8] to-[#2557F6] transition-all duration-150"
                  style={{ height: `${Math.max(12, scrollProgress * 100)}%` }}
                />
              </div>
              <div className="flex flex-col gap-2.5 pt-1">
                {STORY_CHAPTERS.map((c, idx) => (
                  <button
                    key={c.number}
                    onClick={() => jumpToChapter(idx)}
                    aria-label={`Jump to chapter ${c.number}`}
                    className={cn(
                      "rounded-full transition-all duration-300 cursor-pointer",
                      activeIndex === idx
                        ? "h-6 w-2.5 bg-[#2557F6]"
                        : "h-2.5 w-2.5 bg-[#DDE4FC] hover:bg-[#2557F6]/60"
                    )}
                  />
                ))}
              </div>
            </div>

            {/* CENTER: Active Story Chapter Narrative */}
            <div className="col-span-6 story-copy-active">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#2557F6] shadow-[0_6px_18px_rgba(37,87,246,0.08)] mb-5">
                <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                {chapter.eyebrow}
              </div>

              <h2 className="text-[38px] xl:text-[44px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#111827] mb-5">
                {chapter.title.replace(/\.$/, "")}
                <span className="text-[#EA580C]">.</span>
              </h2>

              <p className="text-[15.5px] leading-[1.7] text-[#6B7280] font-medium mb-7 max-w-xl">
                {chapter.description}
              </p>

              {/* 3 Structured Story Cards */}
              <div className="space-y-3">
                {chapter.points.map((point, pIdx) => (
                  <div
                    key={point.label}
                    className="flex items-start gap-3.5 rounded-[24px] bg-white/90 px-5 py-4 shadow-[0_10px_28px_rgba(37,87,246,0.05)] border border-white"
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold",
                        activeIndex === 0
                          ? "bg-[#FFF7ED] text-[#EA580C]"
                          : "bg-[#EBF0FF] text-[#2557F6]"
                      )}
                    >
                      {pIdx + 1}
                    </span>
                    <div>
                      <div className="text-sm font-extrabold text-[#111827]">
                        {point.label}
                      </div>
                      <div className="text-xs leading-relaxed text-[#6B7280] mt-0.5">
                        {point.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#9CA3AF]">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#2557F6]" />
                <span>
                  {activeIndex < 3
                    ? `Keep scrolling for Chapter 0${activeIndex + 2}`
                    : "Scroll down to explore interactive features"}
                </span>
              </div>
            </div>

            {/* RIGHT: Morphing Kasirify White Device Showcase */}
            <div className="col-span-5 flex justify-end">
              <div className="story-visual-active w-full max-w-[370px]">
                <StoryDeviceScene chapterIndex={activeIndex} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET RESPONSIVE STACKED STORY */}
      <div className="lg:hidden px-4 sm:px-6 py-12 space-y-12 max-w-2xl mx-auto">
        {STORY_CHAPTERS.map((ch, idx) => (
          <div key={ch.number} className="mobile-story-card space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-extrabold text-[#2557F6] shadow-sm mb-3">
                <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                {ch.eyebrow}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-[#111827] mb-3">
                {ch.title.replace(/\.$/, "")}
                <span className="text-[#EA580C]">.</span>
              </h3>
              <p className="text-sm leading-relaxed text-[#6B7280] mb-4">
                {ch.description}
              </p>
              <div className="space-y-2.5">
                {ch.points.map((pt, pIdx) => (
                  <div
                    key={pt.label}
                    className="rounded-2xl bg-white p-3.5 flex items-start gap-3 shadow-sm"
                  >
                    <span className="h-6 w-6 rounded-full bg-[#EBF0FF] text-[#2557F6] text-xs font-extrabold flex items-center justify-center shrink-0">
                      {pIdx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-extrabold text-[#111827]">
                        {pt.label}
                      </div>
                      <div className="text-xs text-[#6B7280]">{pt.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="max-w-[360px] mx-auto">
              <StoryDeviceScene chapterIndex={idx} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * 4 Faithful Minimalist Capsule Device Scenes matching kasirlandingpage.html
 */
function StoryDeviceScene({ chapterIndex }: { chapterIndex: number }) {
  // SCENE 01: The Silent Leak (Pain Points Visualizer)
  if (chapterIndex === 0) {
    return (
      <div className="kasir-device min-h-[540px] p-7 relative overflow-hidden flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <span className="text-[11px] font-extrabold text-[#EA580C]">
            ● AUDIT • TRADITIONAL POS
          </span>
          <span className="rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[10px] font-extrabold text-[#92400E]">
            Profit Leak
          </span>
        </div>

        <h3 className="text-[24px] font-extrabold leading-tight text-[#111827] mb-2">
          Where Busy Cafes
          <br />
          Lose Margin<span className="text-[#EA580C]">.</span>
        </h3>
        <p className="text-xs text-[#6B7280] mb-6">
          Snapshot of a typical 120-cup/day outlet without automatic stock &
          margin monitoring.
        </p>

        <div className="space-y-3.5 flex-1">
          <div className="rounded-[24px] bg-[#FFF7ED] border border-[#FED7AA] p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-extrabold text-[#EA580C] flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5" />
                Untracked Cup Waste
              </span>
              <span className="text-sm font-extrabold text-[#EA580C]">
                -Rp 420.000/day
              </span>
            </div>
            <p className="text-[11px] text-[#9A3412]">
              Missing milk & syrup pours never deducted from inventory.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#EBF0FF] p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-extrabold text-[#1A3FB8]">
                Blind Margin Pricing
              </span>
              <span className="text-sm font-extrabold text-[#111827]">
                Unknown HPP
              </span>
            </div>
            <p className="text-[11px] text-[#6B7280]">
              High gross sales, but thin net margin on promotional drinks.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#111827] text-white p-4">
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="text-xs font-bold text-[#FACC15]">
                Monthly POS Rent
              </span>
              <span className="text-sm font-extrabold text-white whitespace-nowrap">
                -Rp 3.600.000/yr
              </span>
            </div>
            <p className="text-[11px] text-white/70">
              Endless software rent charged every month forever.
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EBF0FF] flex items-center justify-between">
          <span className="text-[11px] font-bold text-[#9CA3AF]">
            Kasirify fixes all 3
          </span>
          <span className="text-xs font-extrabold text-[#2557F6]">
            Scroll to Chapter 02 →
          </span>
        </div>
      </div>
    );
  }

  // SCENE 02: Checkout in Seconds (QRIS + Tutup Kasir)
  if (chapterIndex === 1) {
    return (
      <div className="kasir-device min-h-[540px] p-7 relative overflow-hidden flex flex-col">
        <div className="flex items-center justify-between mb-5">
          <span className="text-[11px] font-extrabold text-[#2557F6]">
            ● EXPRESS CHECKOUT
          </span>
          <span className="rounded-full bg-[#EBF0FF] px-3 py-1 text-[10px] font-extrabold text-[#2557F6]">
            0.4s QRIS
          </span>
        </div>

        {/* Capsule Summary Card */}
        <div className="kasir-capsule-primary rounded-[30px] p-5 mb-5 shadow-[0_18px_36px_rgba(37,87,246,0.26)]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-white/80">Order #KS-1042</span>
            <span className="rounded-full bg-[#FACC15] px-2.5 py-0.5 text-[10px] font-extrabold text-[#111827]">
              QRIS VERIFIED
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-white text-[#2557F6] flex items-center justify-center shrink-0 shadow">
              <QrCode className="h-9 w-9" />
            </div>
            <div>
              <div className="text-xs text-white/80">2× Kopi Susu Aren</div>
              <div className="text-2xl font-extrabold">Rp 36.000</div>
              <div className="text-[11px] font-semibold text-[#FEF3C7]">
                Auto-deducted 2 Cups • +Rp 16.200 Net
              </div>
            </div>
          </div>
        </div>

        {/* Tutup Kasir Reconciliation Card */}
        <div className="rounded-[26px] bg-[#EBF0FF] p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-extrabold text-[#111827]">
                Tutup Kasir • Shift Sore
              </span>
              <CheckCircle2 className="h-4 w-4 text-[#2557F6]" />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">QRIS & Digital</span>
                <span className="font-extrabold text-[#111827]">Rp 2.940.000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Cash Drawer</span>
                <span className="font-extrabold text-[#111827]">Rp 900.000</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#DDE4FC]">
                <span className="font-bold text-[#2557F6]">Discrepancy</span>
                <span className="font-extrabold text-[#16A34A]">Rp 0 Balanced</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-white px-4 py-2.5 text-[11px] font-bold text-[#111827]">
            <span>Runs on iPad, Laptop & Phone</span>
            <span className="text-[#2557F6]">Web POS</span>
          </div>
        </div>
      </div>
    );
  }

  // SCENE 03: Faithful Screen 2 Recreation (Product Detail, Auto-Stock & AI Smart Catalog)
  if (chapterIndex === 2) {
    return (
      <div className="kasir-device min-h-[540px] p-7 relative overflow-hidden flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF0FF] px-3 py-1 text-[10.5px] font-extrabold text-[#2557F6]">
            <Camera className="h-3 w-3" />
            AI Smart Catalog Scan
          </span>
          <span className="text-[11px] font-bold text-[#9CA3AF]">Auto-Stock</span>
        </div>

        {/* Circular Detail Hero matching Screen 2 of kasirlandingpage.html + Scan Beam */}
        <div className="relative mx-auto my-2 h-[176px] w-[176px] rounded-full kasir-product-warm flex flex-col items-center justify-center text-[#78350F] font-extrabold overflow-hidden">
          <div className="animate-scan-beam pointer-events-none absolute inset-x-3 h-1 rounded-full bg-white shadow-[0_0_16px_#2557F6]" />
          <span className="text-[11px] opacity-75 tracking-wider">BEST SELLER</span>
          <span className="text-[18px] mt-0.5">AREN LATTE</span>
          <span className="mt-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] text-[#2557F6]">
            HPP: Rp 9.900
          </span>
        </div>

        {/* Dots Indicator */}
        <div className="flex gap-1.5 mt-3 mb-2">
          <span className="h-1.5 w-4 rounded-full bg-[#2557F6]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#DDE4FC]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#DDE4FC]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#DDE4FC]" />
        </div>

        <h3 className="text-[21px] font-extrabold text-[#111827] mb-3.5">
          Kopi Susu Gula Aren
        </h3>

        <div className="flex gap-8 mb-4">
          <div>
            <div className="text-[11px] font-medium text-[#9CA3AF]">
              Stok Tersedia
            </div>
            <div className="text-[14px] font-extrabold text-[#111827]">
              48 Cup
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium text-[#9CA3AF]">
              Margin Laba
            </div>
            <div className="text-[14px] font-extrabold text-[#2557F6]">
              45% (Rp 8.100)
            </div>
          </div>
        </div>

        <p className="text-[12px] leading-[1.6] text-[#6B7280] mb-5">
          AI Smart Catalog analyzed your cup photo and locked optimal harga jual
          (Rp 18.000). Demand forecast predicts +25% surge at 19.00.
        </p>

        <div className="mt-auto flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-[16px] bg-[#EBF0FF] px-4 py-3 text-xs font-extrabold text-[#2557F6]">
            <ShoppingBag className="h-3.5 w-3.5" />
            1-Click Restock Ready
          </span>
          <span className="h-12 w-12 rounded-full bg-[#1A3FB8] text-white flex items-center justify-center shadow-[0_10px_22px_rgba(26,63,184,0.3)] relative">
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#FACC15] text-[#111827] text-[9px] font-extrabold flex items-center justify-center">
              2
            </span>
          </span>
        </div>
      </div>
    );
  }

  // SCENE 04: Kasirify Intelligence + Screen 3 Geometric Circles + Excel Export
  return (
    <div className="kasir-device min-h-[540px] p-7 relative overflow-hidden flex flex-col">
      {/* Screen 3 Signature Geometric Circles */}
      <div className="pointer-events-none absolute -top-14 -right-14 h-[195px] w-[195px] rounded-full bg-[#2557F6]" />
      <div className="pointer-events-none absolute -bottom-10 right-6 h-[110px] w-[110px] rounded-full bg-[#EBF0FF]" />

      <div className="relative z-10 flex items-center justify-between mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF0FF] px-3 py-1 text-[11px] font-extrabold text-[#2557F6]">
          <Sparkles className="h-3.5 w-3.5" />
          Kasirify AI Chat
        </span>
        <span className="text-xs font-extrabold text-white">+18.4% WoW</span>
      </div>

      {/* Chat Prompt Bubble */}
      <div className="relative z-10 self-end rounded-2xl rounded-tr-sm bg-[#111827] text-white px-4 py-2.5 text-xs font-semibold max-w-[230px] mb-3.5 shadow-md">
        “How were my sales & peak hours over the last 7 days?”
      </div>

      {/* AI Response Card */}
      <div className="relative z-10 rounded-[26px] bg-white/95 backdrop-blur border border-[#DDE4FC] p-4 shadow-[0_14px_30px_rgba(37,87,246,0.1)] mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-[#6B7280]">
            Weekly Omset • Laba Bersih
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#16A34A]">
            <TrendingUp className="h-3 w-3" />
            +18.4%
          </span>
        </div>
        <div className="text-2xl font-extrabold text-[#111827] mb-3">
          Rp 14.820.000
        </div>

        {/* Hourly Peak Bar Chart */}
        <div className="flex items-end justify-between gap-1.5 h-20 pt-2">
          {[
            { label: "09h", h: 35, peak: false },
            { label: "12h", h: 78, peak: true },
            { label: "15h", h: 48, peak: false },
            { label: "17h", h: 64, peak: false },
            { label: "19h", h: 100, peak: true },
            { label: "21h", h: 52, peak: false },
          ].map((bar) => (
            <div key={bar.label} className="flex-1 flex flex-col items-center gap-1">
              <div
                style={{ height: `${bar.h}%` }}
                className={cn(
                  "w-full rounded-full transition-all",
                  bar.peak ? "bg-[#2557F6]" : "bg-[#DDE4FC]"
                )}
              />
              <span className="text-[9.5px] font-bold text-[#9CA3AF]">
                {bar.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Excel Export Action Footer */}
      <div className="relative z-10 mt-auto rounded-2xl bg-[#EBF0FF] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="h-8 w-8 rounded-xl bg-white text-[#2557F6] flex items-center justify-center shadow-xs">
            <FileSpreadsheet className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs font-extrabold text-[#111827]">
              Laporan_Omset_Q4.xlsx
            </div>
            <div className="text-[10px] font-semibold text-[#6B7280]">
              Ready for bookkeeping
            </div>
          </div>
        </div>
        <span className="rounded-full bg-[#2557F6] px-3 py-1 text-[10.5px] font-extrabold text-white">
          1-Click
        </span>
      </div>
    </div>
  );
}
