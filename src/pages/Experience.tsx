import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import Timeline from "@/components/site/Timeline";

export default function Experience() {
  return (
    <>
      <Seo title="Experience — Gani" description="Six years across in-house and agency performance marketing roles." path="/experience" />
      <section className="container-narrow pt-16 md:pt-24">
        <SectionHeading
          align="left"
          eyebrow="Experience"
          title={<>A <span className="text-gradient">timeline</span> of work I'm proud of.</>}
          subtitle="Roles, teams, and outcomes — the honest version."
        />
      </section>

      <section className="container-narrow mt-8">
        <Timeline />
      </section>
    </>
  );
}
