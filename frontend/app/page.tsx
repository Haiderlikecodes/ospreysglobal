"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check, Sparkles, Layers, Zap, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Hero staggered text entrance
      gsap.from(".hero-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      // 2. Highlight marker sweep (GPU scaleX instead of width)
      gsap.from(".highlight-bar", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.8,
        delay: 0.45,
        ease: "power3.inOut",
      });

      // 3. Continuous gentle float on hero floating badges
      gsap.to(".float-badge", {
        y: -12,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4,
      });

      // 4. Smooth Light-to-Dark theme transition on scroll
      gsap.to(".theme-wrapper", {
        backgroundColor: "#0B0D13",
        color: "#F8FAFC",
        scrollTrigger: {
          trigger: ".dark-zone-trigger",
          start: "top 65%",
          end: "top 20%",
          scrub: true,
        },
      });

      // 5. Feature cards staggered entrance
      gsap.from(".bento-card", {
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".bento-grid",
          start: "top 80%",
        },
      });

      // 6. Pricing cards reveal
      gsap.from(".pricing-card", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pricing-grid",
          start: "top 78%",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="theme-wrapper min-h-screen bg-[#F7F7F5] text-slate-900 transition-colors"
    >
      {/* Floating Navbar */}
      <header className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
        <nav className="flex items-center justify-between rounded-full border border-black/10 bg-white/80 px-6 py-3 backdrop-blur-md shadow-sm">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            Sparkline
          </div>
          <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-950">Features</a>
            <a href="#community" className="hover:text-slate-950">Community</a>
            <a href="#pricing" className="hover:text-slate-950">Pricing</a>
          </div>
          <button className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600 transition-colors">
            Get free demo
          </button>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-6xl px-6 pt-24 pb-32 text-center">
        <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-indigo-700">
          <span>New in 2026</span>
          <span className="h-1 w-1 rounded-full bg-indigo-600" />
          <span>Visual Workflow Engine 2.0</span>
        </div>

        <h1 className="hero-reveal mx-auto mt-8 max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl leading-[1.08]">
          Turn complex ops into{" "}
          <span className="relative inline-block px-2">
            <span className="relative z-10 text-indigo-950">effortless flow</span>
            <span className="highlight-bar absolute inset-x-0 bottom-2 z-0 h-5 rounded-md bg-amber-300/80" />
          </span>
        </h1>

        <p className="hero-reveal mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Connect your tools, automate handoffs, and ship twice as fast with real-time visual pipelines built for modern product teams.
        </p>

        <div className="hero-reveal mt-10 flex flex-wrap items-center justify-center gap-4">
          <button className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700 transition">
            Start building free <ArrowRight className="h-4 w-4" />
          </button>
          <button className="rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition">
            Watch 2-min tour
          </button>
        </div>

        {/* Isometric / Floating Dashboard Preview */}
        <div className="hero-reveal relative mx-auto mt-20 max-w-4xl">
          {/* Floating Badges */}
          <div className="float-badge absolute -left-4 -top-6 z-20 hidden rounded-2xl border border-black/5 bg-white p-4 shadow-xl sm:flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">99.98% Uptime</p>
              <p className="text-[11px] text-slate-500">Zero dropped webhooks</p>
            </div>
          </div>

          <div className="float-badge absolute -right-4 -bottom-6 z-20 hidden rounded-2xl border border-black/5 bg-white p-4 shadow-xl sm:flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">140+ Integrations</p>
              <p className="text-[11px] text-slate-500">Syncs in under 50ms</p>
            </div>
          </div>

          {/* Main Card Frame */}
          <div className="rounded-3xl border border-black/10 bg-white p-4 shadow-2xl">
            <div className="grid grid-cols-1 gap-4 rounded-2xl bg-slate-950 p-8 text-left text-white md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <span className="text-xs font-medium text-indigo-400">01 / Trigger</span>
                <h3 className="mt-2 font-semibold">New Customer Signup</h3>
                <p className="mt-1 text-xs text-slate-400">Enriches profile & assigns workspace tier automatically.</p>
              </div>
              <div className="rounded-xl border border-indigo-500/40 bg-indigo-500/10 p-5">
                <span className="text-xs font-medium text-amber-300">02 / Logic</span>
                <h3 className="mt-2 font-semibold">Smart Routing</h3>
                <p className="mt-1 text-xs text-slate-300">Scores intent and notifies the right Slack channel.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <span className="text-xs font-medium text-emerald-400">03 / Action</span>
                <h3 className="mt-2 font-semibold">Provision & Onboard</h3>
                <p className="mt-1 text-xs text-slate-400">Sends tailored sequence and creates CRM deal.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO FEATURES SECTION */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">Capabilities</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-5xl">
            Built for speed, clarity, and scale.
          </h2>
        </div>

        <div className="bento-grid mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: <Zap className="h-6 w-6 text-amber-500" />,
              title: "Instant Edge Execution",
              desc: "Every workflow compiles down to edge functions with sub-50ms cold starts globally.",
            },
            {
              icon: <Layers className="h-6 w-6 text-indigo-600" />,
              title: "Visual Version Control",
              desc: "Branch, preview, and roll back any automation pipeline with one click.",
            },
            {
              icon: <Shield className="h-6 w-6 text-emerald-600" />,
              title: "SOC2 Type II Ready",
              desc: "End-to-end encrypted secrets, role-based access, and live audit trails.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bento-card rounded-3xl border border-black/10 bg-white/90 p-8 text-slate-900 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
                {item.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DARK ZONE TRIGGER: COMMUNITY + PRICING */}
      <div className="dark-zone-trigger pt-16">
        {/* COMMUNITY SECTION */}
        <section id="community" className="mx-auto max-w-6xl px-6 py-24 text-center">
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-indigo-300">
            Community
          </span>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold sm:text-5xl">
            Trusted by 18,000+ builders shipping every day
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Clone community-vetted templates, share custom nodes, and get answers in minutes.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { metric: "18k+", label: "Active Teams" },
              { metric: "420M", label: "Monthly Runs" },
              { metric: "1,200+", label: "Public Templates" },
              { metric: "4.9/5", label: "G2 Rating" },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
              >
                <div className="text-3xl font-extrabold text-white">{stat.metric}</div>
                <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING SECTION */}
        <section id="pricing" className="mx-auto max-w-5xl px-6 py-24">
          <div className="text-center">
            <h2 className="text-4xl font-extrabold sm:text-5xl">Simple, transparent pricing</h2>
            <p className="mt-3 text-slate-400">Start free, upgrade when your volume grows.</p>
          </div>

          <div className="pricing-grid mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Starter Tier */}
            <div className="pricing-card rounded-3xl border border-white/10 bg-white/[0.04] p-8">
              <h3 className="text-lg font-bold text-white">Starter</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">$0</span>
                <span className="text-sm text-slate-400">/ month</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">For solo makers and early prototypes.</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Up to 5 active workflows</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> 10,000 task runs / mo</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Community templates</li>
              </ul>
              <button className="mt-8 w-full rounded-full border border-white/20 py-3 text-sm font-semibold text-white hover:bg-white/10 transition">
                Start for free
              </button>
            </div>

            {/* Pro Tier */}
            <div className="pricing-card relative rounded-3xl border border-indigo-500/50 bg-gradient-to-b from-indigo-600/20 to-white/[0.04] p-8">
              <span className="absolute right-6 top-6 rounded-full bg-indigo-500 px-3 py-1 text-[11px] font-bold text-white">
                POPULAR
              </span>
              <h3 className="text-lg font-bold text-white">Pro Team</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">$49</span>
                <span className="text-sm text-slate-400">/ month</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">For fast-moving teams scaling operations.</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-300" /> Unlimited workflows & branches</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-300" /> 250,000 task runs / mo</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-300" /> Custom webhooks & SSO</li>
              </ul>
              <button className="mt-8 w-full rounded-full bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition">
                Get free demo
              </button>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA DOCK */}
        <footer className="mx-auto max-w-5xl px-6 pb-20">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.05] p-10 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-2xl font-bold text-white">Ready to streamline your stack?</h3>
              <p className="mt-1 text-sm text-slate-400">Book a tailored 15-minute walkthrough with our team.</p>
            </div>
            <button className="shrink-0 rounded-full bg-amber-300 px-7 py-3.5 text-sm font-bold text-slate-950 hover:bg-amber-200 transition">
              Get free demo
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}