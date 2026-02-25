import Link from "next/link";
import Image from "next/image";
import { Mail, Linkedin } from "lucide-react";

const socialLinks = [
  {
    label: "Email",
    href: "mailto:devdutthpatel910@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/devdutt-patel-b7355126a/",
    icon: Linkedin,
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink/90">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-10 md:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/digix-logo.png"
              alt="DigiX logo"
              width={52}
              height={52}
              className="rounded-xl border border-white/10"
            />
            <p className="text-lg font-semibold text-white">DigiX</p>
          </div>
          <p className="mt-2 max-w-md text-sm text-slate-300">
            Decentralized Trust. Bankable Carbon Assets. Built to help Indian
            heavy industry meet CCTS mandates with verifiable, auditable, and
            bankable carbon data.
          </p>
          <div className="mt-4 text-sm text-slate-400">
            Founder: <span className="text-slate-200">Devdutt Patel</span> —
            Founder & Lead Engineer
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan/80">
            Connect
          </p>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan/60 hover:bg-cyan/10 hover:text-cyan"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} DigiX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
