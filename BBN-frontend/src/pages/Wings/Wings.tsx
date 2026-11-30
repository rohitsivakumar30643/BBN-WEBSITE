import { Link } from "react-router-dom";
import {
  Laptop,
  PenTool,
  LayoutGrid,
  Megaphone,
  Palette,
  PartyPopper,
  ArrowUpRight,
} from "lucide-react";
import "./Wings.css";

const WINGS_LIST = [
  {
    slug: "technology",
    eyebrow: "BUILD & INNOVATE",
    title: "Technology",
    description:
      "Explore technology, develop practical skills, and turn ideas into working solutions.",
    icon: Laptop,
  },
  {
    slug: "draft",
    eyebrow: "IDEAS & CONTENT",
    title: "Draft",
    description:
      "Shape concepts, develop content, and bring creative ideas to life.",
    icon: PenTool,
  },
  {
    slug: "social-digital-media",
    eyebrow: "CREATE & CONNECT",
    title: "Social & Digital Media",
    description:
      "Share BBN stories and create engaging content for the community.",
    icon: LayoutGrid,
  },
  {
    slug: "pr-team",
    eyebrow: "COMMUNICATE",
    title: "PR Team",
    description:
      "Build connections, communicate with people, and represent the BBN community.",
    icon: Megaphone,
  },
  {
    slug: "designing",
    eyebrow: "VISUAL CREATIVITY",
    title: "Designing",
    description:
      "Create visual concepts, graphics, and designs that communicate ideas.",
    icon: Palette,
  },
  {
    slug: "event-management",
    eyebrow: "PLAN & DELIVER",
    title: "Event Management",
    description:
      "Help plan, coordinate, and deliver events for the BBN community.",
    icon: PartyPopper,
  },
];

function Wings() {
  return (
    <section id="wings" className="bbn-wings-section">
      <div className="bbn-wings-header">
        <div>
          <h1>
            Different strengths.
            <br />
            One community.
          </h1>
        </div>

        <div className="bbn-wings-subcopy">
          <p>
            Find a space to explore your interests and contribute to something
            bigger.
          </p>
          <a href="#wings-grid" className="bbn-explore-all">
            <span>Explore all wings</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div id="wings-grid" className="bbn-wings-grid">
        {WINGS_LIST.map((wing) => {
          const IconComponent = wing.icon;
          return (
            <article key={wing.slug} className="bbn-wing-card">
              <div className="bbn-wing-icon">
                <IconComponent size={20} />
              </div>

              <span className="bbn-wing-eyebrow">{wing.eyebrow}</span>
              <h2>{wing.title}</h2>
              <p className="bbn-wing-desc">{wing.description}</p>

              <Link
                to={`/wings/${wing.slug}`}
                className="bbn-explore-wing-link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Explore Wing</span>
                <ArrowUpRight size={16} />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Wings;