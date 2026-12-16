import { useState } from "react";
import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

interface ActionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "free" | "lifetime";
  onModeChange: (mode: "free" | "lifetime") => void;
}

export function ActionModal({
  open,
  onOpenChange,
  mode,
  onModeChange,
}: ActionModalProps) {
  const [cafeName, setCafeName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        setSubmitted(false);
        setCafeName("");
        setEmail("");
      }, 250);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        {/* Subtle Decorative Geometric Circle */}
        <div className="pointer-events-none absolute -top-14 -right-14 h-36 w-36 rounded-full bg-[#EBF0FF]" />

        {!submitted ? (
          <div className="relative z-10">
            <Tabs
              value={mode}
              onValueChange={(v) => onModeChange(v as "free" | "lifetime")}
              className="mb-5"
            >
              <TabsList>
                <TabsTrigger value="free">Freemium (Rp 0)</TabsTrigger>
                <TabsTrigger value="lifetime">Permanent Buy</TabsTrigger>
              </TabsList>
            </Tabs>

            <DialogHeader className="mb-5">
              <DialogTitle>
                {mode === "free" ? (
                  <>
                    Start Free in 60 Seconds
                    <span className="text-[#EA580C]">.</span>
                  </>
                ) : (
                  <>
                    Claim Lifetime Owner Deal
                    <span className="text-[#EA580C]">.</span>
                  </>
                )}
              </DialogTitle>
              <DialogDescription>
                {mode === "free"
                  ? "Launch your minimalist Kasirify web POS with QRIS checkout and auto-stock tracking at Rp 0 forever."
                  : "Pay once and unlock unlimited POS transactions, AI Smart Catalog, Kasirify Intelligence AI Chat, and .xlsx exports for life."}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-[#111827] mb-1.5">
                  Cafe / Outlet Name
                </label>
                <input
                  required
                  type="text"
                  value={cafeName}
                  onChange={(e) => setCafeName(e.target.value)}
                  placeholder="e.g. Kopi Senja Surabaya"
                  className="w-full rounded-2xl border border-[#DDE4FC] bg-[#F8FAFF] px-4 py-3 text-sm font-semibold text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#2557F6] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#111827] mb-1.5">
                  Work Email or WhatsApp
                </label>
                <input
                  required
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@yourcafe.com"
                  className="w-full rounded-2xl border border-[#DDE4FC] bg-[#F8FAFF] px-4 py-3 text-sm font-semibold text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#2557F6] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <Button type="submit" size="lg" className="w-full mt-2">
                <Sparkles className="h-4 w-4" />
                {mode === "free"
                  ? "Create Free Kasirify Workspace"
                  : "Reserve Permanent Buy Access"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          </div>
        ) : (
          <div className="relative z-10 py-6 text-center flex flex-col items-center">
            <div className="h-16 w-16 rounded-full bg-[#EBF0FF] text-[#2557F6] flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#111827] mb-2">
              You’re In, {cafeName || "Partner"}
              <span className="text-[#EA580C]">.</span>
            </h3>
            <p className="text-sm text-[#6B7280] max-w-sm mb-6">
              {mode === "free"
                ? `We’ve prepared your free Kasirify POS workspace for ${email}.`
                : `We’ve locked in your Permanent Buy Lifetime Owner invite for ${email}.`}
            </p>
            <Button variant="soft" onClick={() => handleClose(false)}>
              Back to Kasirify
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
