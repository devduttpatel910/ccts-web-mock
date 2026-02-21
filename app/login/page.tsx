"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem("creditx_auth", "true");
      router.push("/dashboard");
    }, 600);
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-6 py-16">
      <div className="glass w-full max-w-md p-8">
        <h1 className="text-3xl font-semibold text-white">Operator Login</h1>
        <p className="mt-2 text-sm text-slate-300">
          Secure access for plant managers and compliance teams.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Work Email</Label>
            <Input
              id="email"
              type="email"
              required
              placeholder="you@industry.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required placeholder="••••••" />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Authenticating..." : "Access dMRV"}
          </Button>
        </form>
        <p className="mt-4 text-xs text-slate-400">
          Demo login only. No credentials are stored.
        </p>
      </div>
    </div>
  );
}
