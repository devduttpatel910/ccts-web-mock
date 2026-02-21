"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TelemetryPoint {
  time: string;
  ch4_percent: number;
  flow_rate: number;
  co2e_avoided: number;
}

export default function DashboardPage() {
  const [authorized, setAuthorized] = useState(false);
  const [latest, setLatest] = useState<TelemetryPoint | null>(null);
  const [series, setSeries] = useState<TelemetryPoint[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const allowed = localStorage.getItem("creditx_auth") === "true";
    setAuthorized(allowed);
  }, []);

  useEffect(() => {
    if (!authorized) return;

    const fetchTelemetry = async () => {
      try {
        const response = await fetch("/api/telemetry", { cache: "no-store" });
        const data = await response.json();
        const point: TelemetryPoint = {
          time: new Date(data.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
          ch4_percent: Number(data.ch4_percent.toFixed(2)),
          flow_rate: Number(data.flow_rate.toFixed(2)),
          co2e_avoided: Number(data.co2e_avoided.toFixed(2)),
        };
        setLatest(point);
        setSeries((prev) => [...prev, point].slice(-20));
      } catch (error) {
        console.error("Telemetry error", error);
      }
    };

    fetchTelemetry();
    const interval = setInterval(fetchTelemetry, 3000);
    return () => clearInterval(interval);
  }, [authorized]);

  const metrics = useMemo(() => {
    const uptime = "99.2%";
    const drift = latest ? `${Math.max(0.4, 1.8 - latest.ch4_percent / 60).toFixed(2)}%` : "--";
    const co2e = latest ? `${latest.co2e_avoided} t/day` : "--";
    return { uptime, drift, co2e };
  }, [latest]);

  if (!authorized) {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <div className="bento max-w-xl p-8">
          <h1 className="text-3xl font-semibold text-white">
            Secure dMRV Portal
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            This dashboard is protected. Authenticate to view live telemetry or
            request demo access.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button variant="lime" asChild>
              <Link href="/login">Go to Login</Link>
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                localStorage.setItem("creditx_auth", "true");
                setAuthorized(true);
              }}
            >
              Enable Demo Access
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12">
      <div className="mb-8">
        <p className="kicker">Live dMRV Portal</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">
          BIO_001 — Real-time methane + flow telemetry
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-300">
          Streaming data refreshed every 3 seconds from the CreditX telemetry
          simulator. Use this interface to export audit-ready packets.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Methane Concentration (%)</CardTitle>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series} margin={{ left: 0, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                <YAxis domain={[45, 75]} stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0b1121",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                  }}
                  labelStyle={{ color: "#e2e8f0" }}
                />
                <Line
                  type="monotone"
                  dataKey="ch4_percent"
                  stroke="#06b6d4"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Flow Rate (m³/h)</CardTitle>
            </CardHeader>
            <CardContent className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={series} margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                  <YAxis domain={[6, 24]} stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      background: "#0b1121",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                    }}
                    labelStyle={{ color: "#e2e8f0" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="flow_rate"
                    stroke="#84cc16"
                    strokeWidth={2.5}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="bento grid gap-4 p-6">
            <div>
              <p className="text-xs text-cyan/80">Uptime</p>
              <p className="mt-2 text-2xl font-semibold text-white">
                {metrics.uptime}
              </p>
            </div>
            <div>
              <p className="text-xs text-cyan/80">Sensor Drift</p>
              <p className="mt-2 text-2xl font-semibold text-white">
                {metrics.drift}
              </p>
            </div>
            <div>
              <p className="text-xs text-cyan/80">CO2e Avoided</p>
              <p className="mt-2 text-2xl font-semibold text-white">
                {metrics.co2e}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
              <p className="text-slate-200">Latest snapshot</p>
              <p className="mt-2">CH4: {latest?.ch4_percent ?? "--"}%</p>
              <p>Flow: {latest?.flow_rate ?? "--"} m³/h</p>
              <p>CO2e: {latest?.co2e_avoided ?? "--"} t/day</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
