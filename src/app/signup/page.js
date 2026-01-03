import Link from "next/link";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";

import { signIn } from "@/auth";
import { prisma } from "@/lib/prisma";

export default function SignupPage({ searchParams }) {
  const error = searchParams?.error;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-md px-6 py-16">
        <h1 className="text-2xl font-semibold tracking-tight">Sign up</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Create an account using email/password.
        </p>

        {error ? (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200">
            {error === "UserExists" ? "User already exists." : "Sign up failed."}
          </div>
        ) : null}

        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <form
            className="space-y-4"
            action={async (formData) => {
              "use server";

              const email = formData.get("email")?.toString().trim();
              const password = formData.get("password")?.toString();

              if (!email || !password) {
                return redirect("/signup?error=InvalidInput");
              }

              const existing = await prisma.user.findUnique({ where: { email } });
              if (existing) {
                return redirect("/signup?error=UserExists");
              }

              const passwordHash = await bcrypt.hash(password, 10);
              await prisma.user.create({
                data: {
                  email,
                  password: passwordHash,
                },
              });

              await signIn("credentials", formData);
              redirect("/todos");
            }}
          >
            <label className="block">
              <div className="mb-1 text-sm font-medium">Email</div>
              <input
                className="h-11 w-full rounded-xl border border-zinc-200 bg-transparent px-3 outline-none focus:border-zinc-400 dark:border-white/15 dark:focus:border-white/30"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </label>

            <label className="block">
              <div className="mb-1 text-sm font-medium">Password</div>
              <input
                className="h-11 w-full rounded-xl border border-zinc-200 bg-transparent px-3 outline-none focus:border-zinc-400 dark:border-white/15 dark:focus:border-white/30"
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="••••••••"
                required
              />
            </label>

            <button
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-zinc-900 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              type="submit"
            >
              Create account
            </button>
          </form>

          <div className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
            Already have an account?{" "}
            <Link className="font-medium text-zinc-900 dark:text-zinc-50" href="/login">
              Login
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
