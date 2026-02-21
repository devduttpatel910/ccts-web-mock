"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroKinetic() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-16 pt-14">
      <div className="flex flex-col gap-8">
        <Badge variant="lime" className="w-fit">
          Industrial dMRV Stack
        </Badge>
        <div className="space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl font-semibold tracking-tight text-white md:text-6xl"
          >
            CreditX builds <span className="text-cyan">bankable</span> carbon
            assets with <span className="text-lime">live IoT proof</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="max-w-2xl text-lg text-slate-300"
          >
            Decentralized trust for India’s Carbon Credit Trading Scheme (CCTS).
            Our cyber-industrial hardware + AI stack turns methane, biochar, and
            energy efficiency into auditable, trade-ready carbon value.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-4"
        >
          <Button variant="lime" asChild>
            <Link href="/dashboard">Launch Live dMRV</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/products">Explore Hardware</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
