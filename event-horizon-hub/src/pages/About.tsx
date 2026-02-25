import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const process = [
  {
    step: "01",
    title: "Discovery",
    description: "We listen. Understanding your goals, audience, and vision is where every great event begins.",
  },
  {
    step: "02",
    title: "Design",
    description: "We create a comprehensive event blueprint covering venue, flow, aesthetics, logistics, and timeline.",
  },
  {
    step: "03",
    title: "Execution",
    description: "Our team handles every detail on-site, from vendor coordination to real-time problem solving.",
  },
  {
    step: "04",
    title: "Delivery",
    description: "Post-event reporting, media assets, and feedback loops to ensure continuous improvement.",
  },
];

const About = () => {
  return (
    <main className="pt-16">
      {/* Header */}
      <section className="section-padding">
        <div className="container-narrow">
          <p className="text-label mb-2">About</p>
          <h1 className="font-heading text-4xl md:text-5xl mb-6">
            Precision meets creativity
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
            Arlen Studio is an independent event design and production practice. We partner with
            businesses, educational institutions, and community organizations to create offline
            experiences that are meticulously planned, beautifully designed, and flawlessly executed.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted">
        <div className="container-narrow">
          <p className="text-label mb-8">What We Believe</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {[
              { title: "Detail Obsession", text: "Every element matters. We plan for what others overlook." },
              { title: "Client Partnership", text: "Your event is a collaboration. We bring expertise; you bring vision." },
              { title: "Quiet Excellence", text: "The best events feel effortless. That takes extraordinary effort." },
              { title: "Lasting Impact", text: "We design experiences people remember, not just attend." },
            ].map((v) => (
              <div key={v.title}>
                <h3 className="font-heading text-xl mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-narrow">
          <p className="text-label mb-8">Our Process</p>
          <div className="space-y-12">
            {process.map((p) => (
              <div key={p.step} className="flex gap-6 md:gap-10">
                <span className="text-3xl font-heading text-accent shrink-0">{p.step}</span>
                <div>
                  <h3 className="font-heading text-xl mb-2">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-md">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-narrow text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-primary-foreground mb-4">
            Let&apos;s build your next event
          </h2>
          <p className="text-primary-foreground/60 mb-8 max-w-md mx-auto text-sm">
            Whether it is a 50-person dinner or a 1,000-person conference, we bring the same level of care.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-sm text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Get in Touch
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
