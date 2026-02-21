import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CompliancePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12">
      <div className="mb-10">
        <p className="kicker">Regulatory Briefing</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">
          India’s Carbon Credit Trading Scheme (CCTS) is moving from intent to
          enforcement.
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          The national carbon market mandates measurable, reportable, and
          verifiable (MRV) emissions data. CreditX delivers the telemetry,
          verification, and evidence trails regulators expect.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <Badge variant="cyan">CCTS Basics</Badge>
            <CardTitle className="mt-4">A compliance-driven market</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300 space-y-3">
            <p>
              CCTS creates a structured market for verified emission reductions
              while requiring robust monitoring. Compliance isn’t optional—it’s
              audited, tradable, and increasingly time-bound.
            </p>
            <p>
              Real-time industrial telemetry shifts you from reactive audits to
              continuous verification.
            </p>
          </CardContent>
        </Card>

        <Card className="border-cyan/30 bg-cyan/5">
          <CardHeader>
            <Badge variant="lime">Covered Sectors</Badge>
            <CardTitle className="mt-4">Heavy industry mandate</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-200 space-y-3">
            <p>
              Steel, cement, refineries, fertilizer, and large-scale power are
              expected to demonstrate verified emissions baselines and
              reductions. Data gaps can reduce eligibility or delay credit
              issuance.
            </p>
            <p>
              CreditX aligns plant operations with regulator-approved reporting
              timelines.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Badge variant="cyan">Audit-Ready</Badge>
            <CardTitle className="mt-4">Evidence by default</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300 space-y-3">
            <p>
              Our dMRV stack produces audit packets: sensor hashes, calibration
              history, and drift-corrected telemetry—delivered on demand.
            </p>
            <p>
              The result: faster verification, fewer disputes, and bankable
              carbon assets.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <Card className="bento">
          <CardHeader>
            <CardTitle>How CreditX maps to compliance workflows</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300 space-y-3">
            <ul className="space-y-2">
              <li>• Baseline capture with calibrated sensor fusion.</li>
              <li>• Continuous emissions telemetry for live MRV.</li>
              <li>• Automated anomaly logs and corrective actions.</li>
              <li>• Exportable evidence packs for auditors and exchanges.</li>
            </ul>
          </CardContent>
        </Card>

        <div className="bento p-6">
          <p className="kicker">Compliance Edge</p>
          <h3 className="mt-3 text-xl font-semibold text-white">
            Be audit-ready before the audit arrives.
          </h3>
          <p className="mt-3 text-sm text-slate-300">
            CreditX gives compliance teams a single source of truth with
            time-stamped telemetry and regulator-grade analytics.
          </p>
        </div>
      </div>
    </div>
  );
}
