import { AuthHero } from "@/components/auth-hero";
import { LoginForm } from "@/components/login-form";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-5 text-foreground sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-56 bg-[linear-gradient(90deg,rgba(99,91,255,.16),rgba(0,194,255,.12),rgba(22,163,74,.1))] blur-3xl"
      />
      <div className="relative mx-auto grid min-h-[calc(100vh-2.5rem)] w-full max-w-7xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/42 shadow-auth backdrop-blur-2xl lg:grid-cols-[1.08fr_0.92fr]">
        <AuthHero />

        <section className="flex items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
          <LoginForm />
        </section>
      </div>
    </main>
  );
}
