import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Laptop,
  PenTool,
  LayoutGrid,
  Megaphone,
  Palette,
  PartyPopper,
  CheckCircle2,
} from "lucide-react";
import "./WingDetails.css";

const WINGS_DETAIL_MAP = {
  technology: {
    slug: "technology",
    eyebrow: "BUILD & INNOVATE",
    name: "Technology",
    description:
      "Explore technology, develop practical skills, and turn ideas into working solutions across BBN software, web platforms, and technical workshops.",
    icon: Laptop,
    focusAreas: [
      "Full-stack web and API development",
      "Cloud deployment, databases, and developer tooling",
      "Hands-on workshops, peer coding, and problem-solving",
    ],
    outcomes: [
      "Ship real features used by BBN members",
      "Collaborate with design and media wings on launches",
      "Build a strong portfolio of practical engineering work",
    ],
  },
  draft: {
    slug: "draft",
    eyebrow: "IDEAS & CONTENT",
    name: "Draft",
    description:
      "Shape concepts, develop content, and bring creative ideas to life through structured ideation, writing, and narrative planning.",
    icon: PenTool,
    focusAreas: [
      "Concept notes, proposals, and creative briefs",
      "Editorial writing, scripts, and event copy",
      "Brainstorming and structuring new BBN initiatives",
    ],
    outcomes: [
      "Turn raw ideas into clear execution plans",
      "Support announcements, blogs, and campaign narratives",
      "Sharpen structured thinking and written communication",
    ],
  },
  "social-digital-media": {
    slug: "social-digital-media",
    eyebrow: "CREATE & CONNECT",
    name: "Social & Digital Media",
    description:
      "Share BBN stories and create engaging content for the community across digital channels, reels, and event coverage.",
    icon: LayoutGrid,
    focusAreas: [
      "Event highlights, reels, and visual storytelling",
      "Social media calendars and launch campaigns",
      "Community updates and audience engagement",
    ],
    outcomes: [
      "Grow BBN visibility and student participation",
      "Create consistent visual and short-form media",
      "Document key milestones across the year",
    ],
  },
  "pr-team": {
    slug: "pr-team",
    eyebrow: "COMMUNICATE",
    name: "PR Team",
    description:
      "Build connections, communicate with people, and represent the BBN community across campus teams, speakers, and partners.",
    icon: Megaphone,
    focusAreas: [
      "Outreach, partnerships, and stakeholder communication",
      "Event coordination, hosting, and announcements",
      "Aligning schedules and updates across wings",
    ],
    outcomes: [
      "Represent BBN clearly and professionally",
      "Keep events well-coordinated from start to finish",
      "Build strong leadership and interpersonal skills",
    ],
  },
  designing: {
    slug: "designing",
    eyebrow: "VISUAL CREATIVITY",
    name: "Designing",
    description:
      "Create visual concepts, graphics, and designs that communicate ideas clearly across BBN products, posters, and campaigns.",
    icon: Palette,
    focusAreas: [
      "UI/UX layouts, components, and visual hierarchy",
      "Event posters, banners, and brand assets",
      "Consistent typography, color, and design systems",
    ],
    outcomes: [
      "Craft clean visual assets for BBN initiatives",
      "Partner with engineers to bring interfaces to life",
      "Build a cohesive visual design portfolio",
    ],
  },
  "event-management": {
    slug: "event-management",
    eyebrow: "PLAN & DELIVER",
    name: "Event Management",
    description:
      "Help plan, coordinate, and deliver events for the BBN community with smooth logistics, timelines, and on-ground execution.",
    icon: PartyPopper,
    focusAreas: [
      "Event planning, schedules, and checklists",
      "Venue setup, registrations, and day-of operations",
      "Post-event wrap-up and coordination with wings",
    ],
    outcomes: [
      "Execute workshops, sessions, and community events smoothly",
      "Manage timelines, teams, and on-site logistics",
      "Gain practical operational and leadership experience",
    ],
  },
};

function WingDetails() {
  const { wingId } = useParams();
  const key = (wingId || "technology").toLowerCase();
  const wing = WINGS_DETAIL_MAP[key] || WINGS_DETAIL_MAP.technology;
  const IconComponent = wing.icon;

  return (
    <main className="wing-details-page">
      <div className="wing-details-container">
        <Link to="/wings" className="wing-details-back">
          <ArrowLeft size={16} />
          <span>Back to Wings</span>
        </Link>

        <div className="wing-details-switcher">
          {Object.values(WINGS_DETAIL_MAP).map((item) => (
            <Link
              key={item.slug}
              to={`/wings/${item.slug}`}
              className={`wing-details-tab ${
                item.slug === wing.slug ? "active" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <section className="wing-details-hero">
          <div className="wing-details-icon">
            <IconComponent size={24} />
          </div>
          <span className="wing-details-eyebrow">{wing.eyebrow}</span>
          <h1>{wing.name}</h1>
          <p>{wing.description}</p>
        </section>

        <section className="wing-details-grid">
          <div className="wing-details-card">
            <h2>Focus Areas</h2>
            <ul>
              {wing.focusAreas.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="wing-details-card">
            <h2>What You Build & Gain</h2>
            <ul>
              {wing.outcomes.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wing-details-cta">
          <div>
            <h3>Interested in {wing.name}?</h3>
            <p>Join BBN and select your preferred wing during registration.</p>
          </div>
          <div className="wing-details-actions">
            <Link to="/register" className="wing-details-primary">
              <span>Join Us</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/wings" className="wing-details-secondary">
              View All Wings
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default WingDetails;