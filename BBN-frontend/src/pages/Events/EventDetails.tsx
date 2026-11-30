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
  "full-stack-cloud-lab": {
    id: "full-stack-cloud-lab",
    title: "Full-Stack & Cloud Hands-On Lab",
    wing: "Technology",
    wingSlug: "technology",
    category: "Workshop",
    date: "Dec 08, 2026",
    time: "04:30 PM IST",
    duration: "2 hrs",
    venue: "Seminar Hall B",
    seatsText: "64 / 80 registered",
    description:
      "Build and deploy REST APIs and React views with live debugging, Git workflows, and cloud hosting walkthroughs.",
    agenda: [
      "Project structure, environment config, and local API verification",
      "Connecting React UI routes and forms to backend endpoints",
      "Deploying builds and checking logs cleanly",
    ],
    prerequisites: [
      "Laptop with Node.js / Git or code editor ready",
      "Basic familiarity with HTML, CSS, or JavaScript/TypeScript",
      "BBN member or student account for session check-in",
    ],
  },
  "ui-brand-sprint": {
    id: "ui-brand-sprint",
    title: "BBN Visual Identity & UI Sprint",
    wing: "Designing",
    wingSlug: "designing",
    category: "Workshop",
    date: "Dec 12, 2026",
    time: "02:00 PM IST",
    duration: "2 hrs",
    venue: "Design Studio 1",
    seatsText: "28 / 40 registered",
    description:
      "Design clean component cards, posters, and cohesive brand kits with live feedback from peers.",
    agenda: [
      "Typography scale, spacing rhythm, and contrast checks",
      "Designing reusable cards and event banners",
      "Live peer critique and asset handoff checklist",
    ],
    prerequisites: [
      "Design tool account (such as Figma) ready on your device",
      "Willingness to share work-in-progress drafts for feedback",
    ],
  },
  "campus-storytellers-reel": {
    id: "campus-storytellers-reel",
    title: "Campus Creator & Reels Bootcamp",
    wing: "Social & Digital Media",
    wingSlug: "social-digital-media",
    category: "Session",
    date: "Dec 15, 2026",
    time: "05:00 PM IST",
    duration: "90 min",
    venue: "Media Lab",
    seatsText: "42 / 50 registered",
    description:
      "Learn framing, pacing, short-form editing, and campaign rollouts for community events.",
    agenda: [
      "Hook structure, shot framing, and clean audio capture",
      "Pacing cuts, captions, and export settings for short reels",
      "Coordinating launch timelines with BBN wings",
    ],
    prerequisites: [
      "Smartphone or camera with storage space free",
      "Mobile or desktop video editor installed",
    ],
  },
  "outreach-event-ops": {
    id: "outreach-event-ops",
    title: "Event Operations & Outreach Playbook",
    wing: "Event Management",
    wingSlug: "event-management",
    category: "Campaign",
    date: "Dec 18, 2026",
    time: "03:30 PM IST",
    duration: "90 min",
    venue: "Auditorium Mini Hall",
    seatsText: "35 / 60 registered",
    description:
      "Coordinate run-of-show timelines, speaker outreach, and smooth on-ground execution across wings.",
    agenda: [
      "Run-of-show checklists, buffers, and role ownership",
      "Outreach messaging and attendee check-in flow",
      "Post-event wrap-up and reporting basics",
    ],
    prerequisites: [
      "Interest in event coordination, planning, or community ops",
      "No prior event-hosting experience required",
    ],
  },
};

function EventDetails() {
  const { id } = useParams();
  const slug = (id || "full-stack-cloud-lab").toLowerCase();
  const eventItem =
    EVENTS_DETAIL_MAP[slug] || EVENTS_DETAIL_MAP["full-stack-cloud-lab"];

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