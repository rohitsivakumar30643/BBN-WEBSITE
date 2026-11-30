import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  MapPin,
  Users,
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
  seats: string;
  summary: string;
}

const EVENTS_LIST: EventItem[] = [
  {
    id: "full-stack-cloud-lab",
    title: "Full-Stack & Cloud Hands-On Lab",
    wing: "Technology",
    category: "Workshop",
    date: "Dec 08, 2026",
    time: "04:30 PM IST",
    venue: "Seminar Hall B",
    seats: "64 / 80 registered",
    summary:
      "Build and deploy REST APIs and React views with live debugging, Git workflows, and cloud hosting walkthroughs.",
  },
  {
    id: "ui-brand-sprint",
    title: "BBN Visual Identity & UI Sprint",
    wing: "Designing",
    category: "Workshop",
    date: "Dec 12, 2026",
    time: "02:00 PM IST",
    venue: "Design Studio 1",
    seats: "28 / 40 registered",
    summary:
      "Design clean component cards, posters, and cohesive brand kits with live feedback from peers.",
  },
  {
    id: "campus-storytellers-reel",
    title: "Campus Creator & Reels Bootcamp",
    wing: "Social & Digital Media",
    category: "Session",
    date: "Dec 15, 2026",
    time: "05:00 PM IST",
    venue: "Media Lab",
    seats: "42 / 50 registered",
    summary:
      "Learn framing, pacing, short-form editing, and campaign rollouts for community events.",
  },
  {
    id: "outreach-event-ops",
    title: "Event Operations & Outreach Playbook",
    wing: "Event Management",
    category: "Campaign",
    date: "Dec 18, 2026",
    time: "03:30 PM IST",
    venue: "Auditorium Mini Hall",
    seats: "35 / 60 registered",
    summary:
      "Coordinate run-of-show timelines, speaker outreach, and smooth on-ground execution across wings.",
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
            Workshops, design sprints, media bootcamps, and community meetups
            hosted across BBN wings.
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
                  <div className="bbn-event-card-top">
                    <span className="bbn-event-wing">{ev.wing}</span>
                    <span className="bbn-event-cat">{ev.category}</span>
                  </div>

                  <h2>{ev.title}</h2>
                  <p className="bbn-event-summary">{ev.summary}</p>

                  <div className="bbn-event-meta">
                    <span>
                      <Calendar size={15} />
                      {ev.date} · {ev.time}
                    </span>
                    <span>
                      <MapPin size={15} />
                      {ev.venue}
                    </span>
                    <span>
                      <Users size={15} />
                      {ev.seats}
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