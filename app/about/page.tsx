import Link from "next/link";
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
          CreditX is led by Devdutt Patel, a mechatronics engineer focused on
          turning industrial telemetry into bankable carbon assets.
        </p>
      </div>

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
