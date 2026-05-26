"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Fingerprint,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import { APP_CONFIG } from "@/constants/app";

const trustItems = ["SOC2-ready flows", "Device aware sessions", "Audit-friendly UI"];

export function AuthHero() {
  return (
    <section className="relative hidden min-h-full overflow-hidden bg-[#111827] p-8 text-white lg:flex lg:flex-col lg:justify-between xl:p-10">
      <motion.div
        aria-hidden="true"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "linear-gradient(125deg, rgba(99,91,255,.55), rgba(0,194,255,.18), rgba(22,163,74,.22), rgba(17,24,39,.92))",
          backgroundSize: "220% 220%",
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.2),transparent_28%),linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] bg-[length:100%_100%,44px_44px,44px_44px]" />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-white/12 text-white shadow-soft ring-1 ring-white/16 backdrop-blur">
            <ShieldCheck aria-hidden="true" className="size-6" />
          </div>
          <div>
            <p className="text-lg font-semibold">{APP_CONFIG.companyName}</p>
            <p className="text-sm text-white/65">{APP_CONFIG.loginSystemName}</p>
          </div>
        </div>
        <div className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-sm text-white/72 backdrop-blur">
          Day 1 UI
        </div>
      </div>

      <div className="relative z-10 max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1 text-sm text-white/78 backdrop-blur"
        >
          <Sparkles aria-hidden="true" className="size-4 text-accent" />
          A premium login for ambitious teams
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="max-w-lg text-5xl font-semibold leading-tight tracking-normal xl:text-6xl"
        >
          Access that feels fast, calm, and trustworthy.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="mt-5 max-w-md text-base leading-7 text-white/70"
        >
          A polished frontend foundation for {APP_CONFIG.companyName} secure
          authentication, dashboard navigation, and product-grade user flows.
        </motion.p>
      </div>

      <div className="relative z-10 grid gap-4">
        <div className="rounded-3xl border border-white/14 bg-white/10 p-4 shadow-auth backdrop-blur-xl">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm text-white/58">Session confidence</p>
              <p className="text-3xl font-semibold">98.7%</p>
            </div>
            <div className="flex size-11 items-center justify-center rounded-2xl bg-accent/18 text-accent">
              <Fingerprint aria-hidden="true" className="size-5" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Latency", value: "42ms", icon: Zap },
              { label: "Events", value: "1.8k", icon: Activity },
              { label: "Risk", value: "Low", icon: ArrowUpRight },
            ].map((item) => (
              <div
                className="rounded-2xl border border-white/10 bg-white/8 p-3"
                key={item.label}
              >
                <item.icon aria-hidden="true" className="mb-3 size-4 text-accent" />
                <p className="text-lg font-semibold">{item.value}</p>
                <p className="text-xs text-white/55">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm text-white/72">
          {trustItems.map((item) => (
            <div
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/8 px-3 py-3 backdrop-blur"
              key={item}
            >
              <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-accent" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
