import { Link } from "react-router-dom";
import { ArrowRight, Download, Mail, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import Timeline from "@/components/site/Timeline";
import { stats, certifications, site } from "@/data/site";

export default function Resume() {
  return (
    <>
      <Seo title="Resume — Gani" description="Senior performance marketing candidate. Download PDF or explore online." path="/resume" />
      <section className="container-narrow pt-16 md:pt-24">
        <div className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-60 pointer-events-none" aria-hidden />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">For recruiters</p>
            <h1 className="mt-2 text-3xl md:text-5xl font-display font-semibold tracking-tight text-balance">
              Gani — Senior Performance <span className="text-gradient">Marketing</span> candidate
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              6+ years across in-house and agency. Media buyer + MarTech engineer. Open to senior IC or lead roles at product-led companies.
            </p>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-display font-semibold text-gradient">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="hero" size="lg" asChild>
                <a href="#" onClick={(e) => e.preventDefault()} aria-label="Download resume PDF">
                  <Download className="h-4 w-4" /> Download PDF
                </a>
              </Button>
              <Button variant="outline-glow" size="lg" asChild><a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4" /> LinkedIn</a></Button>
              <Button variant="ghost" size="lg" asChild><a href={`mailto:${site.email}`}><Mail className="h-4 w-4" /> Email</a></Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container-narrow mt-16">
        <SectionHeading align="left" eyebrow="Timeline" title="Experience." />
        <Timeline />
      </section>

      <section className="container-narrow mt-16">
        <SectionHeading align="left" eyebrow="Certifications" title="Continuously certified." />
        <div className="flex flex-wrap gap-2">
          {certifications.map((c) => (
            <span key={c} className="rounded-full glass px-4 py-2 text-sm">✓ {c}</span>
          ))}
        </div>
      </section>

      <section className="container-narrow mt-16 mb-12">
        <GlassCard className="p-8 text-center">
          <h2 className="text-2xl font-semibold">Hiring for a senior role?</h2>
          <p className="mt-2 text-muted-foreground">I'd love to hear about it.</p>
          <Button asChild variant="hero" size="lg" className="mt-6"><Link to="/contact">Get in touch <ArrowRight className="h-4 w-4" /></Link></Button>
        </GlassCard>
      </section>
    </>
  );
}
