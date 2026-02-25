import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-event.jpg";
import EventCard from "@/components/EventCard";
import { events } from "@/data/events";

const stats = [
  { value: "120+", label: "Events Hosted" },
  { value: "45", label: "Cities" },
  { value: "98%", label: "Client Retention" },
];

const testimonials = [
  {
    quote: "Arlen Studio transformed our annual gala into something our team still talks about months later.",
    author: "Sarah Chen",
    role: "VP of Marketing, Meridian Capital",
  },
  {
    quote: "Effortless coordination, impeccable taste, and flawless execution. They handle everything.",
    author: "David Park",
    role: "Founder, NovaTech Industries",
  },
];

const Index = () => {
  const featuredEvents = events.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-end">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Elegant event setup with warm ambient lighting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        </div>
        <div className="relative z-10 section-padding pb-20 w-full">
          <div className="container-wide">
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-primary-foreground mb-6 max-w-3xl leading-[1.1]">
              Events designed with intention
            </h1>
            <p className="text-primary-foreground/70 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-light">
              We craft offline experiences that leave lasting impressions for businesses, institutions, and communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-7 py-3 rounded-sm text-sm font-medium hover:opacity-90 transition-opacity"
              >
                View Our Work
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-7 py-3 rounded-sm text-sm hover:bg-primary-foreground/10 transition-colors"
              >
                Start a Conversation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding border-b border-border">
        <div className="container-wide grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-border">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-8">
              <p className="font-heading text-4xl md:text-5xl mb-2">{stat.value}</p>
              <p className="text-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Events */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-label mb-2">Selected Work</p>
              <h2 className="font-heading text-3xl md:text-4xl">Recent Events</h2>
            </div>
            <Link
              to="/events"
              className="hidden md:inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              View All
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
          <Link
            to="/events"
            className="md:hidden inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mt-8"
          >
            View All Events
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-muted">
        <div className="container-narrow">
          <p className="text-label mb-8 text-center">Client Feedback</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((t) => (
              <blockquote key={t.author} className="space-y-4">
                <p className="font-heading text-xl md:text-2xl leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer>
                  <p className="text-sm font-medium">{t.author}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <h2 className="font-heading text-3xl md:text-4xl mb-4">Ready to create something remarkable?</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Tell us about your vision. We will handle every detail from concept to execution.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-sm text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Start Your Project
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Index;
