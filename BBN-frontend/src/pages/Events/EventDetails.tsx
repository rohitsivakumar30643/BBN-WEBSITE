import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Clock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import "./EventDetails.css";

interface EventDetailData {
  id: string;
  title: string;
  wing: string;
  wingSlug: string;
  category: "Workshop" | "Session" | "Campaign";
  date: string;
  time: string;
  duration: string;
  venue: string;
  seatsText: string;
  description: string;
  agenda: string[];
  prerequisites: string[];
}

const EVENTS_DETAIL_MAP: Record<string, EventDetailData> = {
  "iot-security-edge": {
    id: "iot-security-edge",
    title: "Can Your IoT Device be Trusted? Security at the Edge",
    wing: "SAMYAK · KL CSE × FOCUS × BBN",
    wingSlug: "technology",
    category: "Session",
    date: "30-10-2026",
    time: "9:30AM - 12:30PM",
    duration: "3 hrs",
    venue: "R307A",
    seatsText: "SAMYAK 2026 Session",
    description:
      "Connected devices. Hidden risks. How secure is your IoT?",
    agenda: [
      "Edge device attack surfaces and connected hardware risks",
      "Securing firmware, network traffic, and device authentication",
      "Practical takeaways for building safer IoT systems",
    ],
    prerequisites: [
      "Interest in IoT, embedded systems, or cybersecurity",
      "Notebook or device for taking session notes",
      "BBN member or student account for session check-in",
    ],
  },
  "smash-karts": {
    id: "smash-karts",
    title: "SMASH KARTS",
    wing: "SAMYAK · KL CSE × FOCUS × BBN",
    wingSlug: "event-management",
    category: "Campaign",
    date: "30 OCTOBER 2026",
    time: "1:30PM - 3:30PM",
    duration: "2 hrs",
    venue: "R302B",
    seatsText: "SAMYAK 2026 Arena",
    description:
      "Game On. Rivalries Begin.",
    agenda: [
      "Match bracket briefing and arena rules walkthrough",
      "Timed multiplayer rounds and head-to-head matchups",
      "Final rounds and winner wrap-up",
    ],
    prerequisites: [
      "Arrive at R302B before your scheduled heat",
      "BBN member or student account for check-in",
    ],
  },
};

function EventDetails() {
  const { id } = useParams();
  const slug = (id || "iot-security-edge").toLowerCase();
  const eventItem =
    EVENTS_DETAIL_MAP[slug] || EVENTS_DETAIL_MAP["iot-security-edge"];

  const [rsvpJoined, setRsvpJoined] = useState(false);

  return (
    <main className="bbn-event-detail-page">
      <div className="bbn-event-detail-container">
        <Link to="/events" className="bbn-event-detail-back">
          <ArrowLeft size={16} />
          <span>Back to Events</span>
        </Link>

        <section className="bbn-event-detail-hero">
          <div className="bbn-event-detail-top">
            <span className="bbn-event-detail-eyebrow">
              <Sparkles size={14} />
              {eventItem.wing} · {eventItem.category}
            </span>
            <span className="bbn-event-detail-seats">{eventItem.seatsText}</span>
          </div>

          <h1>{eventItem.title}</h1>
          <p className="bbn-event-detail-desc">{eventItem.description}</p>

          <div className="bbn-event-detail-meta">
            <span>
              <Calendar size={16} />
              {eventItem.date}
            </span>
            <span>
              <Clock size={16} />
              {eventItem.time} ({eventItem.duration})
            </span>
            <span>
              <MapPin size={16} />
              {eventItem.venue}
            </span>
            <span>
              <Users size={16} />
              {eventItem.seatsText}
            </span>
          </div>

          <div className="bbn-event-detail-actions">
            <button
              type="button"
              className="bbn-event-rsvp-btn"
              onClick={() => setRsvpJoined((prev) => !prev)}
            >
              {rsvpJoined ? "Response Confirmed ✓" : "Response for Event"}
            </button>

            <Link
              to={`/wings/${eventItem.wingSlug}`}
              className="bbn-event-wing-btn"
            >
              Explore {eventItem.wing} Wing
            </Link>
          </div>
        </section>

        <section className="bbn-event-detail-grid">
          <div className="bbn-event-detail-card">
            <h2>Session Agenda</h2>
            <ul>
              {eventItem.agenda.map((step) => (
                <li key={step}>
                  <CheckCircle2 size={17} />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bbn-event-detail-card">
            <h2>What to Bring</h2>
            <ul>
              {eventItem.prerequisites.map((req) => (
                <li key={req}>
                  <CheckCircle2 size={17} />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

export default EventDetails;