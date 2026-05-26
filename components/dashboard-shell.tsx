"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Home,
  KeyRound,
  LifeBuoy,
  Lock,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ToastPreview } from "@/components/ui/toast-preview";
import { APP_CONFIG } from "@/constants/app";
import { cn } from "@/utils/cn";

const navItems = [
  { label: "Overview", icon: Home, active: true },
  { label: "Members", icon: Users },
  { label: "Security", icon: ShieldCheck },
  { label: "Keys", icon: KeyRound },
  { label: "Billing", icon: CreditCard },
  { label: "Settings", icon: Settings },
];

const stats = [
  { label: "Active sessions", value: "1,284", change: "+12.8%", tone: "success" },
  { label: "Invite accepts", value: "86%", change: "+4.2%", tone: "brand" },
  { label: "Risk checks", value: "24k", change: "Stable", tone: "neutral" },
] as const;

const events = [
  "Maya joined Design Ops",
  "New device verified",
  "Recovery codes generated",
  "SAML connection prepared",
];

export function DashboardShell() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <main className="min-h-screen bg-background p-3 text-foreground sm:p-5">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-7xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/46 shadow-auth backdrop-blur-2xl sm:min-h-[calc(100vh-2.5rem)]">
        <aside
          className={cn(
            "fixed inset-y-3 left-3 z-30 w-72 rounded-[1.75rem] border border-white/70 bg-surface-strong p-4 shadow-auth backdrop-blur-2xl transition duration-300 lg:static lg:inset-auto lg:rounded-none lg:border-y-0 lg:border-l-0 lg:border-r lg:bg-white/50 lg:shadow-none",
            isSidebarOpen ? "translate-x-0" : "-translate-x-[110%] lg:translate-x-0",
            isCollapsed ? "lg:w-24" : "lg:w-72",
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-brand text-white shadow-soft">
                <ShieldCheck aria-hidden="true" className="size-5" />
              </div>
              {!isCollapsed ? (
                <div>
                  <p className="font-semibold">{APP_CONFIG.companyName}</p>
                  <p className="text-xs text-muted-foreground">
                    {APP_CONFIG.loginSystemName}
                  </p>
                </div>
              ) : null}
            </div>
            <button
              aria-label="Close sidebar"
              className="rounded-xl p-2 text-muted-foreground hover:bg-muted lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
          </div>

          <nav className="mt-8 space-y-2">
            {navItems.map((item) => (
              <button
                className={cn(
                  "group flex h-12 w-full items-center gap-3 rounded-2xl px-3 text-sm font-semibold transition duration-200",
                  item.active
                    ? "bg-brand text-white shadow-soft"
                    : "text-muted-foreground hover:bg-white hover:text-foreground hover:shadow-sm",
                  isCollapsed ? "lg:justify-center" : undefined,
                )}
                key={item.label}
                type="button"
              >
                <item.icon aria-hidden="true" className="size-5 shrink-0" />
                {!isCollapsed ? <span>{item.label}</span> : null}
              </button>
            ))}
          </nav>

          <div className="mt-auto hidden pt-8 lg:block">
            <div className="rounded-3xl border border-border bg-white/70 p-4">
              <div className="mb-3 flex size-10 items-center justify-center rounded-2xl bg-accent/12 text-brand">
                <LifeBuoy aria-hidden="true" className="size-5" />
              </div>
              {!isCollapsed ? (
                <>
                  <p className="text-sm font-semibold">Need help?</p>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">
                    Support surfaces are ready for future auth flows.
                  </p>
                </>
              ) : null}
            </div>
          </div>
        </aside>

        {isSidebarOpen ? (
          <button
            aria-label="Close sidebar backdrop"
            className="fixed inset-0 z-20 bg-slate-950/30 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
            type="button"
          />
        ) : null}

        <section className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <button
                aria-label="Open sidebar"
                className="rounded-2xl border border-border bg-white/70 p-3 shadow-sm lg:hidden"
                onClick={() => setIsSidebarOpen(true)}
                type="button"
              >
                <Menu aria-hidden="true" className="size-5" />
              </button>
              <button
                aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="hidden rounded-2xl border border-border bg-white/70 p-3 shadow-sm transition hover:bg-white lg:inline-flex"
                onClick={() => setIsCollapsed((current) => !current)}
                type="button"
              >
                {isCollapsed ? (
                  <ChevronRight aria-hidden="true" className="size-5" />
                ) : (
                  <ChevronLeft aria-hidden="true" className="size-5" />
                )}
              </button>
              <div>
                <Badge tone="brand">Dashboard UI preview</Badge>
                <h1 className="mt-2 text-3xl font-semibold tracking-normal sm:text-4xl">
                  Good morning, Alex
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-2xl border border-border bg-white/72 px-4 py-3 shadow-sm md:flex">
                <Search aria-hidden="true" className="size-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Search workspace</span>
              </div>
              <button
                aria-label="Notifications"
                className="rounded-2xl border border-border bg-white/72 p-3 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
                type="button"
              >
                <Bell aria-hidden="true" className="size-5" />
              </button>
              <div className="flex size-11 items-center justify-center rounded-2xl bg-[#111827] text-sm font-semibold text-white shadow-soft">
                AS
              </div>
            </div>
          </header>

          <div className="mt-8 grid gap-5 xl:grid-cols-[1fr_22rem]">
            <div className="space-y-5">
              <motion.section
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                className="overflow-hidden rounded-[2rem] border border-white/70 bg-[#111827] p-6 text-white shadow-auth"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1 text-sm text-white/72">
                      <Sparkles aria-hidden="true" className="size-4 text-accent" />
                      Frontend foundation
                    </div>
                    <h2 className="max-w-xl text-3xl font-semibold tracking-normal">
                      A modern dashboard shell ready for Day 2 authentication APIs.
                    </h2>
                    <p className="mt-3 max-w-lg text-sm leading-6 text-white/68">
                      Static cards, navigation, loading placeholders, and feedback UI are
                      prepared without adding backend authentication logic.
                    </p>
                  </div>
                  <Button rightIcon={<ChevronRight aria-hidden="true" className="size-4" />}>
                    Review setup
                  </Button>
                </div>
              </motion.section>

              <div className="grid gap-4 md:grid-cols-3">
                {stats.map((stat, index) => (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    key={stat.label}
                  >
                    <Card className="transition duration-200 hover:-translate-y-1 hover:shadow-lift">
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-muted-foreground">
                            {stat.label}
                          </p>
                          <Badge tone={stat.tone}>{stat.change}</Badge>
                        </div>
                        <p className="mt-5 text-3xl font-semibold">{stat.value}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <Card>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Access activity
                      </p>
                      <h2 className="mt-1 text-2xl font-semibold">Realtime-style overview</h2>
                    </div>
                    <BarChart3 aria-hidden="true" className="size-6 text-brand" />
                  </div>
                  <div className="mt-6 grid gap-3">
                    {[72, 48, 88, 64, 78].map((width, index) => (
                      <div className="flex items-center gap-3" key={width}>
                        <span className="w-16 text-xs font-semibold text-muted-foreground">
                          {String(index + 8).padStart(2, "0")}:00
                        </span>
                        <div className="h-3 flex-1 rounded-full bg-muted">
                          <div
                            className="h-3 rounded-full bg-gradient-to-r from-brand to-accent"
                            style={{ width: `${width}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <aside className="space-y-5">
              <ToastPreview />
              <Card>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Security queue</h2>
                    <Lock aria-hidden="true" className="size-5 text-brand" />
                  </div>
                  <div className="mt-5 space-y-3">
                    {events.map((event) => (
                      <div
                        className="rounded-2xl border border-border bg-white/64 p-3 text-sm font-medium transition hover:border-brand/24 hover:bg-white"
                        key={event}
                      >
                        {event}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent>
                  <h2 className="text-xl font-semibold">Skeleton state</h2>
                  <div className="mt-5 space-y-3">
                    <Skeleton className="h-5 w-4/5" />
                    <Skeleton className="h-5 w-3/5" />
                    <Skeleton className="h-24 w-full" />
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
