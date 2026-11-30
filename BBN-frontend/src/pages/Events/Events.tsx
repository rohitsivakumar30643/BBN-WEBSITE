import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  MapPin,
  Clock,
  Search,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import "./Events.css";

interface EventItem {
  id: string;
  title: string;
  wing: string;
  category: "Workshop" | "Session" | "Campaign";
  date: string;
  time: string;
  venue: string;
  image: string;
  summary: string;
}

const EVENTS_LIST: EventItem[] = [
  {
    id: "iot-security-edge",
    title: "Can Your IoT Device be Trusted? Security at the Edge",
    wing: "SAMYAK · KL CSE × FOCUS × BBN",
    category: "Session",
    date: "30-10-2026",
    time: "9:30AM - 12:30PM",
    venue: "R307A",
    image: "/images/event-iot-security.jpeg",
    summary:
      "Connected devices. Hidden risks. How secure is your IoT?",
  },
  {
    id: "smash-karts",
    title: "SMASH KARTS",
    wing: "SAMYAK · KL CSE × FOCUS × BBN",
    category: "Campaign",
    date: "30 OCTOBER 2026",
    time: "1:30PM - 3:30PM",
    venue: "R302B",
    image: "/images/event-smash-karts.jpeg",
    summary:
      "Game On. Rivalries Begin.",
  },
];

const CATEGORIES = ["All", "Workshop", "Session", "Campaign"] as const;

function Events() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = EVENTS_LIST.filter((ev) => {
    const matchesCategory =
      selectedCategory === "All" || ev.category === selectedCategory;
    const term = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !term ||
      ev.title.toLowerCase().includes(term) ||
      ev.wing.toLowerCase().includes(term) ||
      ev.venue.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="bbn-events-page">
      <section className="bbn-events-hero">
        <div className="bbn-events-container">
          <span className="bbn-events-eyebrow">
            <Sparkles size={15} />
            BROAD BAND NETWORKS · EVENTS & SESSIONS
          </span>
          <h1>
            Build together.
            <br />
            <span>Show up for every session.</span>
          </h1>
          <p>
            Featured SAMYAK 2026 events hosted across Broad Band Networks.
          </p>
        </div>
      </section>

      <section className="bbn-events-section">
        <div className="bbn-events-container">
          <div className="bbn-events-toolbar">
            <div className="bbn-events-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search by event, wing, or venue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="bbn-events-filters" role="tablist">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`bbn-events-filter-btn ${
                    selectedCategory === category ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="bbn-events-empty">
              <h3>No matching events found</h3>
              <p>Try clearing your search filter or switching categories.</p>
            </div>
          ) : (
            <div className="bbn-events-grid">
              {filteredEvents.map((ev) => (
                <article key={ev.id} className="bbn-event-card">
                  <div className="bbn-event-poster">
                    <img src={ev.image} alt={ev.title} />
                  </div>

                  <div className="bbn-event-card-top">
                    <span className="bbn-event-wing">{ev.wing}</span>
                    <span className="bbn-event-cat">{ev.category}</span>
                  </div>

                  <h2>{ev.title}</h2>
                  <p className="bbn-event-summary">{ev.summary}</p>

                  <div className="bbn-event-meta">
                    <span>
                      <Calendar size={15} />
                      {ev.date}
                    </span>
                    <span>
                      <Clock size={15} />
                      {ev.time}
                    </span>
                    <span>
                      <MapPin size={15} />
                      {ev.venue}
                    </span>
                  </div>

                  <div className="bbn-event-footer">
                    <Link to={`/events/${ev.id}`} className="bbn-event-link">
                      <span>View Event</span>
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Events;