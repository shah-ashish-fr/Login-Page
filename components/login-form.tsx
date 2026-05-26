"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import { AUTH_LINKS, APP_CONFIG } from "@/constants/app";
import { useLoadingState } from "@/hooks/use-loading-state";
import type { LoginFormValues } from "@/types/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const initialValues: LoginFormValues = {
  email: "",
  password: "",
  rememberMe: false,
};

export function LoginForm() {
  const [values, setValues] = useState<LoginFormValues>(initialValues);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const { isLoading, startLoading } = useLoadingState();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // UI-only placeholder: Day 2 can replace this with an API request.
    startLoading();
  }

  return (
    <Card className="w-full max-w-[29rem] border-white/80">
      <CardHeader className="text-center sm:text-left">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand shadow-soft ring-1 ring-brand/10 sm:mx-0"
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <ShieldCheck aria-hidden="true" className="size-7" />
        </motion.div>
        <div className="mb-3 inline-flex items-center justify-center gap-2 rounded-full border border-brand/10 bg-brand/5 px-3 py-1 text-xs font-semibold text-brand sm:justify-start">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Secure workspace access
        </div>
        <CardTitle>Welcome back</CardTitle>
        <CardDescription>
          Sign in to continue to your {APP_CONFIG.loginSystemName} command center.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {/* <div className="grid grid-cols-2 gap-3">
          <Button leftIcon={<Code2 aria-hidden="true" className="size-4" />} variant="secondary">
            GitHub
          </Button>
          <Button leftIcon={<span className="text-base font-bold">G</span>} variant="secondary">
            Google
          </Button>
        </div>

        <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or continue with email
          <span className="h-px flex-1 bg-border" />
        </div> */}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <Input
            autoComplete="email"
            inputMode="email"
            label="Email address"
            leftIcon={<Mail aria-hidden="true" className="size-4" />}
            name="email"
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
            placeholder="name@company.com"
            required
            type="email"
            value={values.email}
          />

          <Input
            autoComplete="current-password"
            label="Password"
            leftIcon={<LockKeyhole aria-hidden="true" className="size-4" />}
            name="password"
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                password: event.target.value,
              }))
            }
            placeholder="Enter your password"
            required
            rightElement={
              <button
                aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                className="rounded-md p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                onClick={() => setIsPasswordVisible((current) => !current)}
                type="button"
              >
                {isPasswordVisible ? (
                  <EyeOff aria-hidden="true" className="size-4" />
                ) : (
                  <Eye aria-hidden="true" className="size-4" />
                )}
              </button>
            }
            type={isPasswordVisible ? "text" : "password"}
            value={values.password}
          />

          <div className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <label className="flex items-center gap-2 rounded-2xl border border-border bg-white/60 px-3 py-2 transition hover:border-brand/30 hover:bg-white">
              <input
                checked={values.rememberMe}
                className="size-4 rounded border-border text-brand accent-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                name="rememberMe"
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    rememberMe: event.target.checked,
                  }))
                }
                type="checkbox"
              />
              Remember me
            </label>

            <Link
              className="font-semibold text-brand transition hover:text-brand-hover"
              href={AUTH_LINKS.forgotPassword}
            >
              Forgot password?
            </Link>
          </div>

          <Button
            className="w-full"
            isLoading={isLoading}
            rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
            size="lg"
            type="submit"
          >
            Log in
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New to {APP_CONFIG.companyName}?{" "}
          <span className="font-semibold text-foreground">Your invite is waiting.</span>
        </p>
      </CardContent>
    </Card>
  );
}
