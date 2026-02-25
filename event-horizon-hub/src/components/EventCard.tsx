import { Link } from "react-router-dom";

interface EventCardProps {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  year: string;
}

const EventCard = ({ id, title, category, location, image, year }: EventCardProps) => {
  return (
    <Link to={`/events/${id}`} className="group block">
      <div className="aspect-[4/3] overflow-hidden rounded-sm bg-muted mb-4">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <p className="text-label mb-1">{category}</p>
      <h3 className="font-heading text-lg mb-1 group-hover:text-accent transition-colors">{title}</h3>
      <p className="text-sm text-muted-foreground">{location} &middot; {year}</p>
    </Link>
  );
};

export default EventCard;
