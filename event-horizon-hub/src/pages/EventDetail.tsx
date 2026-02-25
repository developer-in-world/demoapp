import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, MapPin, Users, Calendar } from "lucide-react";
import { events } from "@/data/events";

const EventDetail = () => {
  const { id } = useParams();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <main className="pt-16 section-padding">
        <div className="container-narrow text-center">
          <h1 className="font-heading text-3xl mb-4">Event not found</h1>
          <Link to="/events" className="text-sm text-accent hover:underline">
            Back to Events
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-16">
      {/* Back link */}
      <div className="px-6 md:px-12 lg:px-24 pt-8">
        <div className="container-wide">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            All Events
          </Link>
        </div>
      </div>

      {/* Hero image */}
      <section className="px-6 md:px-12 lg:px-24 pt-6 pb-12">
        <div className="container-wide">
          <div className="aspect-[16/7] overflow-hidden rounded-sm bg-muted">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 md:px-12 lg:px-24 pb-24">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <p className="text-label mb-2">{event.category}</p>
            <h1 className="font-heading text-3xl md:text-4xl mb-6">{event.title}</h1>
            <p className="text-muted-foreground leading-relaxed text-lg">{event.description}</p>
          </div>
          <div className="space-y-6">
            <div className="border border-border rounded-sm p-6 space-y-4">
              <p className="text-label">Details</p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin size={16} />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Users size={16} />
                  <span>{event.guests} Guests</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Calendar size={16} />
                  <span>{event.year}</span>
                </div>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="text-label mb-1">Client</p>
                <p className="text-sm">{event.client}</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 w-full bg-accent text-accent-foreground px-6 py-3 rounded-sm text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Plan a Similar Event
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EventDetail;
