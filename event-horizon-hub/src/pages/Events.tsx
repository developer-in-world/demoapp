import { useState } from "react";
import EventCard from "@/components/EventCard";
import { events, categories, cities } from "@/data/events";

const Events = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCity, setActiveCity] = useState("All");

  const filtered = events.filter((e) => {
    const catMatch = activeCategory === "All" || e.category === activeCategory;
    const cityMatch = activeCity === "All" || e.city === activeCity;
    return catMatch && cityMatch;
  });

  return (
    <main className="pt-16">
      {/* Header */}
      <section className="section-padding pb-8">
        <div className="container-wide">
          <p className="text-label mb-2">Portfolio</p>
          <h1 className="font-heading text-4xl md:text-5xl mb-4">All Events</h1>
          <p className="text-muted-foreground max-w-lg">
            A curated selection of events we have designed and executed across cities and industries.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 md:px-12 lg:px-24 pb-12">
        <div className="container-wide space-y-4">
          <div>
            <p className="text-label mb-3">Category</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-sm px-4 py-1.5 rounded-sm border transition-colors ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-label mb-3">City</p>
            <div className="flex flex-wrap gap-2">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setActiveCity(city)}
                  className={`text-sm px-4 py-1.5 rounded-sm border transition-colors ${
                    activeCity === city
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12 lg:px-24 pb-24">
        <div className="container-wide">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-16">
              No events match your current filters.
            </p>
          )}
        </div>
      </section>
    </main>
  );
};

export default Events;
