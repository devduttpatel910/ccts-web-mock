import Link from "next/link";

import { HeroKinetic } from "@/components/hero-kinetic";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div>
      <HeroKinetic />

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="kicker">MRV Reality Check</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              Manual audits drain 40% of project revenue.
            </h2>
          </div>
          <Button variant="outline" asChild>
            <Link href="/compliance">Read CCTS Mandates</Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader>
              <CardTitle>Legacy MRV (Manual + Spreadsheet)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-300">
              <p>
                Heavy industries lose time and revenue to fragmented meters,
                delayed lab tests, and audit trails that regulators can’t verify
                in real time.
              </p>
              <ul className="space-y-2 text-slate-400">
                <li>• 90-day audit cycles with stale methane data.</li>
                <li>• Carbon credit rejection rates surge from data drift.</li>
                <li>• No cryptographic integrity for IoT sensors.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-cyan/40 bg-cyan/5">
            <CardHeader>
              <CardTitle>CreditX dMRV Stack</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-200">
              <p>
                Live telemetry + AI drift correction + automated evidence packs
                so every ton of CO2e is bankable.
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="bento p-4">
                  <p className="text-xs text-cyan/80">Telemetry</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    3s refresh
                  </p>
                </div>
                <div className="bento p-4">
                  <p className="text-xs text-cyan/80">Audit Pack</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    Auto-generated
                  </p>
                </div>
                <div className="bento p-4">
                  <p className="text-xs text-cyan/80">Integrity</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    Hash-verified
                  </p>
                </div>
                <div className="bento p-4">
                  <p className="text-xs text-cyan/80">Revenue Lift</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    +18% avg
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bento p-6">
            <Badge variant="cyan">Hardware First</Badge>
            <h3 className="mt-4 text-xl font-semibold text-white">
              Industrial-grade sensors tuned for methane + biochar.
            </h3>
            <p className="mt-3 text-sm text-slate-300">
              Ruggedized IoT instrumentation with edge filtering and plug-and-
              play integration for plants and digesters.
            </p>
          </div>
          <div className="bento p-6">
            <Badge variant="lime">AI Drift Control</Badge>
            <h3 className="mt-4 text-xl font-semibold text-white">
              EEATC model corrects bias before auditors see it.
            </h3>
            <p className="mt-3 text-sm text-slate-300">
              Embedded ensemble learning stabilizes methane readings under
              humidity and temperature swings.
            </p>
          </div>
          <div className="bento p-6">
            <Badge variant="cyan">Compliance Ready</Badge>
            <h3 className="mt-4 text-xl font-semibold text-white">
              Built for CCTS verification from day one.
            </h3>
            <p className="mt-3 text-sm text-slate-300">
              Automated evidence packs map to India’s carbon trading mandates
              with regulator-ready dashboards.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
