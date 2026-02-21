import { NextResponse } from "next/server";

let telemetry = {
  deviceId: "BIO_001",
  ch4_percent: 62.4,
  flow_rate: 15.2,
  co2e_avoided: 1.42,
  timestamp: Date.now(),
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const jitter = (value: number, variance: number) =>
  value + (Math.random() - 0.5) * variance;

export async function GET() {
  telemetry = {
    ...telemetry,
    ch4_percent: clamp(jitter(telemetry.ch4_percent, 2.6), 48, 74),
    flow_rate: clamp(jitter(telemetry.flow_rate, 1.2), 8, 22),
    co2e_avoided: clamp(jitter(telemetry.co2e_avoided, 0.08), 1.1, 1.9),
    timestamp: Date.now(),
  };

  return NextResponse.json(telemetry, { status: 200 });
}
