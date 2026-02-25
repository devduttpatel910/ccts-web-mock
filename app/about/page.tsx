import Link from "next/link";
import Image from "next/image";
import { Mail, Linkedin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const skills = [
  "Python",
  "Machine Learning",
  "ESP32 Architecture",
  "PLC Programming",
  "MATLAB",
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12">
      <div className="mb-10">
        <p className="kicker">The Engineering DNA</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">
          Built by a founder who ships hardware, AI, and compliance.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          DigiX is led by Devdutt Patel, a mechatronics engineer focused on
          turning industrial telemetry into bankable carbon assets.
        </p>
      </div>

      <section className="mb-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
        <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-8 top-20 h-32 w-32 rounded-full bg-cyan/30 blur-3xl" />
            <div className="absolute -right-8 bottom-14 h-28 w-28 rounded-full bg-lime/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#14386d] via-[#0b1f3b] to-[#163313] p-4 sm:p-6">
              <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(148,163,184,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:26px_26px]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink/80 to-transparent" />
              <Image
                src="/devdutt-founder.png"
                alt="Devdutt Patel, Founder and Lead Engineer"
                width={864}
                height={1184}
                className="relative z-10 mx-auto h-auto w-full max-w-[360px] object-contain drop-shadow-[0_30px_40px_rgba(11,17,33,0.75)]"
                priority
              />
            </div>
          </div>

          <div className="space-y-4">
            <Badge variant="lime" className="w-fit">
              Founder Spotlight
            </Badge>
            <h2 className="text-2xl font-semibold text-white md:text-3xl">
              Engineering-first execution for industrial carbon markets.
            </h2>
            <p className="max-w-xl text-sm text-slate-300 md:text-base">
              From embedded firmware and PLC integrations to machine learning
              calibration pipelines, DigiX is built by a founder with
              full-stack hardware-to-compliance experience.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-cyan/80">Core Track</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Mechatronics
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-cyan/80">Build Focus</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Industrial IoT
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-cyan/80">Outcome</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Audit-Ready MRV
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <Badge variant="cyan">Founder Profile</Badge>
            <CardTitle className="mt-4">Devdutt Patel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-300">
            <p>
              Founder & Lead Engineer. Final year B.Tech in Mechatronics
              Engineering at Manipal University Jaipur (MUJ). Focused on
              industrial IoT, emissions analytics, and verifiable carbon
              markets.
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="bento flex flex-col justify-between p-6">
          <div>
            <p className="kicker">Contact</p>
            <h3 className="mt-3 text-xl font-semibold text-white">
              Let’s build auditable climate infrastructure.
            </h3>
            <p className="mt-3 text-sm text-slate-300">
              Reach out for pilots, partnerships, or investor briefings.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="mailto:devdutthpatel910@gmail.com"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan/60 hover:bg-cyan/10 hover:text-cyan"
            >
              <Mail className="h-4 w-4" />
              devdutthpatel910@gmail.com
            </Link>
            <Link
              href="https://www.linkedin.com/in/devdutt-patel-b7355126a/"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-lime/60 hover:bg-lime/10 hover:text-lime"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
