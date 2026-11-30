import { Link } from "react-router-dom";
import {
  Sparkles,
  Users,
  Layers,
  Target,
  ArrowRight,
  Cpu,
  Palette,
  Video,
  Megaphone,
  Share2,
} from "lucide-react";
import "./About.css";

const WINGS = [
  {
    slug: "tech",
    title: "Technical Wing",
    description:
      "Builds software, web platforms, cloud tools, and technical workshops for hands-on learning.",
    icon: Cpu,
  },
  {
    slug: "designing",
    title: "Designing Wing",
    description:
      "Shapes visual identity, UI/UX layouts, posters, and brand assets across BBN initiatives.",
    icon: Palette,
  },
  {
    slug: "digital-media",
    title: "Digital Media Wing",
    description:
      "Covers events, shoots videos, edits reels, and produces visual stories for the community.",
    icon: Video,
  },
  {
    slug: "prteam",
    title: "PR Team",
    description:
      "Handles outreach, partnerships, announcements, and smooth communication across teams.",
    icon: Megaphone,
  },
  {
    slug: "social-media",
    title: "Social Media Wing",
    description:
      "Runs campaign rollouts, community updates, and engagement across social platforms.",
    icon: Share2,
  },
];

const PILLARS = [
  {
    title: "Connect",
    description:
      "Bring students with shared curiosity across branches and years into one collaborative space.",
    icon: Users,
  },
  {
    title: "Create",
    description:
      "Turn ideas into real projects, events, designs, and technical builds through active practice.",
    icon: Layers,
  },
  {
    title: "Contribute",
    description:
      "Grow leadership, teamwork, and real-world skills while helping peers move forward.",
    icon: Target,
  },
];

function About() {
  return (
    <main className="about-page">
      {/* LEFT BRAND PANEL */}
      <aside className="about-brand">
        <Link to="/" className="about-brand-logo">
          <div className="about-logo-icon">
            <img src="/images/bbn-logo.png" alt="Broad Band Networks logo" />
          </div>
          <div className="about-logo-text">
            <strong>BroadBand</strong>
            <span>NETWORKS</span>
          </div>
        </Link>

        <div className="about-brand-content">
          <span className="about-eyebrow">
            <Sparkles size={15} />
            CONNECT · CREATE · CONTRIBUTE
          </span>

          <h1>
            Built by builders,
            <br />
            driven by <span>community.</span>
          </h1>

          <p>
            Broad Band Networks (BBN) is a collaborative student community where
            creators, engineers, designers, and storytellers learn by building
            together.
          </p>

          <div className="about-orbit" aria-hidden="true">
            <div className="about-orbit-ring about-ring-one" />
            <div className="about-orbit-ring about-ring-two" />
            <div className="about-orbit-ring about-ring-three" />
            <div className="about-orbit-center">BBN</div>
          </div>
        </div>

        <div className="about-brand-footer">
          YOUR COMMUNITY. YOUR CREATIVITY. YOUR FUTURE.
        </div>
      </aside>

      {/* RIGHT CONTENT SECTION */}
      <section className="about-content-section">
        <div className="about-container">
          <header className="about-header">
            <span className="about-section-tag">ABOUT BROAD BAND NETWORKS</span>
            <h2>What We Stand For</h2>
            <p>
              Whether you write code, craft interfaces, shoot media, or lead
              outreach, BBN gives you a structured place to experiment,
              collaborate, and grow.
            </p>
          </header>

          {/* CORE PILLARS */}
          <div className="about-pillars-grid">
            {PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <article key={pillar.title} className="about-card">
                  <div className="about-card-icon">
                    <IconComponent size={20} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>

          {/* WINGS OVERVIEW */}
          <div className="about-wings-block">
            <div className="about-wings-header">
              <h3>Explore Our Wings</h3>
              <p>Pick a wing that matches your skills and interests.</p>
            </div>

            <div className="about-wings-list">
              {WINGS.map((wing) => {
                const IconComponent = wing.icon;
                return (
                  <Link
                    key={wing.slug}
                    to={`/wings/${wing.slug}`}
                    className="about-wing-item"
                  >
                    <div className="about-wing-badge">
                      <IconComponent size={18} />
                    </div>
                    <div>
                      <h4>{wing.title}</h4>
                      <p>{wing.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* CTA FOOTER */}
          <div className="about-actions">
            <Link to="/register" className="about-primary-btn">
              Join BBN
              <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="about-secondary-btn">
              Sign in
            </Link>
            <Link to="/" className="about-link-btn">
              ← Back to homepage
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;