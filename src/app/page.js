import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen animate-fade-in bg-gradient-to-b from-zinc-50 to-zinc-100 text-zinc-900 dark:from-black dark:to-zinc-950 dark:text-zinc-50">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200/40 bg-gradient-to-b from-white/90 to-white/70 backdrop-blur-xl dark:border-white/10 dark:from-white/10 dark:to-white/5">

        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">

          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5 transition-opacity hover:opacity-80">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-700 shadow-md transition-transform duration-300 group-hover:scale-105 dark:from-zinc-100 dark:to-zinc-300">
              <span className="text-lg font-bold text-white dark:text-zinc-900">✓</span>
            </div>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-zinc-900 to-zinc-700 bg-clip-text text-transparent dark:from-zinc-100 dark:to-zinc-300">
              TodoWeb
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-2 text-sm font-medium">
            <Link
              href="/login"
              className="rounded-full px-5 py-2 text-zinc-700 transition-all duration-200 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-full bg-zinc-900 px-5 py-2 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
              Sign up
            </Link>
          </nav>
        </div>
      </header>


      {/* ================= MAIN ================= */}
      <main className="mx-auto w-full max-w-6xl px-6 pb-24">

        {/* ================= HERO ================= */}
        <section className="relative mt-12 overflow-hidden rounded-3xl border border-zinc-200 bg-white p-12 shadow-xl dark:border-white/10 dark:bg-zinc-950 md:p-16">

          {/* Glow decorations */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />

          {/* Background image */}
          <div className="absolute inset-0 opacity-10 dark:opacity-20">
            <div className="h-full w-full bg-[url('/1.jpg')] bg-cover bg-center" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-sm dark:border-white/10 dark:bg-white/5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <span className="font-medium text-zinc-700 dark:text-zinc-300">
                Now with cloud sync
              </span>
            </div>

            <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
              Organize your life,
              <span className="block bg-gradient-to-r from--900 via-fuchsia-600 to-indigo-900 bg-[length:200%_100%] bg-clip-text text-transparent animate-gradient dark:from-white dark:via-zinc-400 dark:to-white">
                one task at a time
              </span>
            </h1>


            <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Create tasks, mark them done, and keep everything synced to your
              account. Simple, fast, and built for productivity.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-8 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-xl dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                Get started free
              </Link>


            </div>
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section className="mt-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Everything you need to stay organized
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              Powerful features wrapped in a simple interface
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-zinc-950">
              <div
                className="relative mb-6 flex h-40 items-center justify-center rounded-xl bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: "url('/5.jpg')" }}
              >
                <div className="absolute inset-0 rounded-xl bg-black/30" />
                <span className="relative z-10 text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold">Lightning Fast</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Add, edit, and complete tasks in milliseconds.
              </p>
            </div>

            {/* Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-zinc-950">
              <div
                className="relative mb-6 flex h-40 items-center justify-center rounded-xl bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: "url('/3.jpg')" }}
              >
                <div className="absolute inset-0 rounded-xl bg-black/30" />
                <span className="relative z-10 text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold">Secure & Private</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Your data is encrypted and fully private.
              </p>
            </div>

            {/* Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-zinc-950">
              <div
                className="relative mb-6 flex h-40 items-center justify-center rounded-xl bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: "url('/1.jpg')" }}
              >
                <div className="absolute inset-0 rounded-xl bg-black/30" />
                <span className="relative z-10 text-3xl">👥</span>
              </div>
              <h3 className="text-xl font-semibold">Personal Lists</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Each user has their own private workspace.
              </p>
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="relative mt-24 overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl dark:border-white/10">

          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 dark:from-white dark:via-zinc-100 dark:to-white" />

          {/* Glow accents */}
          <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-emerald-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />

          {/* Glass overlay */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-sm dark:bg-black/5" />

          {/* Content */}
          <div className="relative z-10 p-12 text-center md:p-16">
            <h2 className="text-3xl font-bold tracking-tight text-white dark:text-black md:text-4xl">
              Ready to get organized?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-300 dark:text-zinc-700">
              Join thousands of users who have simplified their task management with
              TodoWeb. Start free and stay productive.
            </p>

            <Link
              href="/signup"
              className="mt-8 inline-flex h-14 items-center justify-center rounded-full bg-white px-10 text-base font-semibold text-zinc-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-2xl dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
            >
              Create your account
            </Link>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-300 dark:text-zinc-600">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 dark:text-emerald-600">✓</span>
                <span>Free forever</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 dark:text-emerald-600">✓</span>
                <span>No credit card</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 dark:text-emerald-600">✓</span>
                <span>Cloud sync</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-zinc-200 py-12 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-zinc-900 dark:bg-white">
              <span className="text-sm text-white dark:text-black">✓</span>
            </div>
            <span className="font-semibold">TodoWeb</span>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            © 2025 TodoWeb. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
