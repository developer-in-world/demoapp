import eventOutdoor from "@/assets/event-outdoor.jpg";
import eventCorporate from "@/assets/event-corporate.jpg";
import eventLaunch from "@/assets/event-launch.jpg";
import eventEducation from "@/assets/event-education.jpg";
import eventCommunity from "@/assets/event-community.jpg";

export interface Event {
  id: string;
  title: string;
  category: string;
  location: string;
  city: string;
  venue: string;
  year: string;
  image: string;
  description: string;
  guests: number;
  client: string;
}

export const events: Event[] = [
  {
    id: "garden-gala-2024",
    title: "Midsummer Garden Gala",
    category: "Corporate",
    location: "The Botanical Estate, Austin",
    city: "Austin",
    venue: "Outdoor",
    year: "2024",
    image: eventOutdoor,
    description: "An elegant outdoor soiree for 200 guests featuring farm-to-table dining, live jazz, and custom floral installations across a 3-acre botanical garden.",
    guests: 200,
    client: "Meridian Capital Group",
  },
  {
    id: "tech-summit-2024",
    title: "Annual Tech Leadership Summit",
    category: "Conference",
    location: "Grand Convention Center, San Francisco",
    city: "San Francisco",
    venue: "Convention Center",
    year: "2024",
    image: eventCorporate,
    description: "A two-day leadership summit with keynote speakers, panel discussions, and networking sessions for 500+ technology executives.",
    guests: 500,
    client: "NovaTech Industries",
  },
  {
    id: "product-launch-2024",
    title: "Lumina Product Reveal",
    category: "Brand Launch",
    location: "The Gallery, New York",
    city: "New York",
    venue: "Gallery",
    year: "2024",
    image: eventLaunch,
    description: "An immersive product launch experience combining art installations, interactive demos, and curated cocktail service for select media and investors.",
    guests: 150,
    client: "Lumina Design Co.",
  },
  {
    id: "graduation-2023",
    title: "Westfield Academy Commencement",
    category: "Education",
    location: "Westfield Grand Hall, Chicago",
    city: "Chicago",
    venue: "Auditorium",
    year: "2023",
    image: eventEducation,
    description: "A formal graduation ceremony for 800 attendees with custom stage design, live streaming setup, and post-ceremony reception.",
    guests: 800,
    client: "Westfield Academy",
  },
  {
    id: "community-fundraiser-2023",
    title: "Hearts & Hands Fundraiser",
    category: "Community",
    location: "The Warehouse District, Portland",
    city: "Portland",
    venue: "Loft Space",
    year: "2023",
    image: eventCommunity,
    description: "A community fundraising dinner in a converted warehouse featuring local artists, silent auction, and farm-sourced menu for 120 guests.",
    guests: 120,
    client: "Hearts & Hands Foundation",
  },
];

export const categories = ["All", "Corporate", "Conference", "Brand Launch", "Education", "Community"];
export const cities = ["All", "Austin", "San Francisco", "New York", "Chicago", "Portland"];
