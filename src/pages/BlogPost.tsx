import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";

export default function BlogPost() {
  return (
    <>
      <Seo title="Blog — Gani" description="Notes on performance marketing, MarTech, and growth operations." path="/blog" />
      <section className="container-wide pt-16 md:pt-24">
        <SectionHeading
          eyebrow="Blog"
          title={<>Notes from <span className="text-gradient">the trenches.</span></>}
        />
        <div className="glass-strong rounded-2xl p-10 md:p-16 text-center">
          <p className="text-lg text-muted-foreground">Own content coming soon.</p>
        </div>
      </section>
    </>
  );
}
