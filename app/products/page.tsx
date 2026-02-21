import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProductsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12">
      <div className="mb-10">
        <p className="kicker">Product Ecosystem</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">
          Hardware + AI that turns waste into auditable carbon assets.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          CreditX instruments biogas and biochar facilities with rugged sensor
          stacks, on-device intelligence, and CCTS-ready reporting.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Badge variant="cyan">Bio-DIGI</Badge>
            <CardTitle className="mt-4">
              Biogas Methane & Flow Integrator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-300">
            <p>
              Multi-sensor methane analyzer with edge compensation and adaptive
              flow control for anaerobic digesters.
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• CH4 range: 0–100% (NDIR + thermal fusion)</li>
              <li>• Flow rate: 0.2–120 m³/h (ultrasonic)</li>
              <li>• Edge compute: ESP32 + industrial PLC bridge</li>
              <li>• Uptime: 99.2% field-tested</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Badge variant="lime">Char-Track</Badge>
            <CardTitle className="mt-4">Biochar IoT Logger</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-300">
            <p>
              Continuous pyrolysis telemetry for temperature, residence time,
              and biomass moisture to lock in sequestration values.
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Temperature: 200–800°C (multi-zone sensing)</li>
              <li>• Moisture drift alerting under 30 seconds</li>
              <li>• BLE + LoRaWAN data exfiltration</li>
              <li>• CCTS evidence pack: auto-generated</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-lime/40 bg-lime/5">
          <CardHeader>
            <Badge variant="lime">EEATC Algorithm</Badge>
            <CardTitle className="mt-4">
              Ensemble Emission Adaptive Threshold Compensation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-200">
            <p>
              EEATC fuses sensor redundancy, humidity normalization, and
              predictive drift scoring to keep methane data within regulator-
              approved error bands.
            </p>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="bento p-4">
                <p className="text-xs text-lime/80">Drift</p>
                <p className="mt-2 text-lg font-semibold text-white">-62%</p>
              </div>
              <div className="bento p-4">
                <p className="text-xs text-lime/80">Calibration</p>
                <p className="mt-2 text-lg font-semibold text-white">1x / 45d</p>
              </div>
              <div className="bento p-4">
                <p className="text-xs text-lime/80">Audit Yield</p>
                <p className="mt-2 text-lg font-semibold text-white">+22%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="bento p-6">
          <p className="kicker">Integration</p>
          <h3 className="mt-3 text-xl font-semibold text-white">
            Plug into SCADA, export to CCTS.
          </h3>
          <p className="mt-3 text-sm text-slate-300">
            CreditX bridges PLC signals, cloud verification, and regulatory
            reporting so compliance teams can act with confidence.
          </p>
        </div>
      </div>
    </div>
  );
}
