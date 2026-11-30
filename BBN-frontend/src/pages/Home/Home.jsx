
import { Link } from "react-router-dom";
import "./Home.css";

const achievements = [
  {
    number: "12+",
    label: "Events conducted",
    detail: "Workshops, sessions and community activities",
    icon: "✳",
  },
  {
    number: "100+",
    label: "Active members",
    detail: "Students learning and creating together",
    icon: "◎",
  },
  {
    number: "08+",
    label: "Projects",
    detail: "Ideas explored through collaboration",
    icon: "⌘",
  },
  {
    number: "03+",
    label: "Awards & recognition",
    detail: "Milestones to celebrate as a community",
    icon: "✧",
  },
];

const wings = [
  {
    id: "technology",
    n: "01",
    name: "Technology",
    icon: "💻",
    tag: "BUILD & INNOVATE",
    desc: "Explore technology, develop practical skills, and turn ideas into working solutions.",
  },
  {
    id: "draft",
    n: "02",
    name: "Draft",
    icon: "✍️",
    tag: "IDEAS & CONTENT",
    desc: "Shape concepts, develop content, and bring creative ideas to life.",
  },
  {
    id: "social-digital-media",
    n: "03",
    name: "Social & Digital Media",
    icon: "📱",
    tag: "CREATE & CONNECT",
    desc: "Share BBN stories and create engaging content for the community.",
  },
  {
    id: "pr-team",
    n: "04",
    name: "PR Team",
    icon: "📢",
    tag: "COMMUNICATE",
    desc: "Build connections, communicate with people, and represent the BBN community.",
  },
  {
    id: "designing",
    n: "05",
    name: "Designing",
    icon: "🎨",
    tag: "VISUAL CREATIVITY",
    desc: "Create visual concepts, graphics, and designs that communicate ideas.",
  },
  {
    id: "event-management",
    n: "06",
    name: "Event Management",
    icon: "🎉",
    tag: "PLAN & DELIVER",
    desc: "Help plan, coordinate, and deliver events for the BBN community.",
  },
];

const events = [
  {
    tag: "TECH WORKSHOP",
    wing: "Technology",
    title: "Web Development Workshop",
    desc: "Explore web technologies and build projects through hands-on learning.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    alt: "Laptop and digital technology workspace",
  },
  {
    tag: "HACKATHON",
    wing: "Technology",
    title: "Innovation Hackathon",
    desc: "Collaborate with a team and turn creative ideas into practical solutions.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
    alt: "Team collaborating at a technology event",
  },
  {
    tag: "COMMUNITY",
    wing: "Social & Digital Media",
    title: "Creative Community Meetup",
    desc: "Connect with students, share ideas and explore new opportunities.",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=80",
    alt: "People gathering and connecting",
  },
];

const projects = [
  {
    n: "P / 01",
    tag: "WEB APPLICATION",
    title: "BBN Club Portal",
    desc: "A platform concept for managing club events, projects and members.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
    alt: "Laptop displaying a web development workspace",
  },
  {
    n: "P / 02",
    tag: "TECHNOLOGY",
    title: "Smart Solutions",
    desc: "Explore practical technology solutions for everyday campus challenges.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    alt: "Electronic components on a circuit board",
  },
  {
    n: "P / 03",
    tag: "CREATIVE DESIGN",
    title: "Digital Storyboard",
    desc: "A creative concept for sharing community stories through digital media.",
    image:
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1000&q=80",
    alt: "Creative workspace with a computer",
  },
];

export default function Home() {
  return (
    <div className="bbn-home">
      <main>
        {/* HERO SECTION */}
        <section className="bbn-hero" id="home">
          <div className="bbn-hero-grid" aria-hidden="true" />

          <div className="bbn-container bbn-hero-layout">
            <div className="bbn-hero-copy">
              <p className="bbn-kicker">
                <span className="bbn-status-dot" />
                BROAD BAND NETWORKS · STUDENT COMMUNITY
              </p>

              <h1>
                Ideas connect.
                <br />
                <span>Innovation begins.</span>
              </h1>

              <p className="bbn-hero-description">
                A student community to explore technology, share creativity
                and turn curious ideas into meaningful work.
              </p>

              <div className="bbn-actions">
                <Link
                  className="bbn-button bbn-button-primary"
                  to="/register"
                >
                  Join BBN <span>↗</span>
                </Link>

                <Link
                  className="bbn-button bbn-button-secondary"
                  to="/about"
                >
                  Explore BBN <span>→</span>
                </Link>
              </div>

              <div className="bbn-hero-caption">
                <span>CONNECT</span>
                <i />
                <span>CREATE</span>
                <i />
                <span>CONTRIBUTE</span>
              </div>
            </div>

            <div
              className="bbn-network-art"
              role="img"
              aria-label="Abstract illustration of a connected network"
            >
              <div className="bbn-orbit bbn-orbit-one" />
              <div className="bbn-orbit bbn-orbit-two" />
              <div className="bbn-orbit bbn-orbit-three" />

              <div className="bbn-network-core">
                <strong>BBN</strong>
                <small>IDEAS IN MOTION</small>
              </div>

              <span className="bbn-node bbn-node-one" />
              <span className="bbn-node bbn-node-two" />
              <span className="bbn-node bbn-node-three" />
              <span className="bbn-node bbn-node-four" />
              <span className="bbn-node bbn-node-five" />

              <span className="bbn-art-label bbn-art-label-top">
                COLLABORATE / 01
              </span>
              <span className="bbn-art-label bbn-art-label-bottom">
                A NETWORK OF POSSIBILITIES
              </span>
            </div>
          </div>

          <div className="bbn-container bbn-hero-bottom">
            <span>01 — CONNECTED COMMUNITY</span>
            <a href="#about">SCROLL TO EXPLORE ↓</a>
          </div>
        </section>

        {/* COMMUNITY OVERVIEW */}
        <section className="bbn-impact-strip" aria-label="Community overview">
          <div className="bbn-container bbn-impact-inner">
            <div>
              <strong>06</strong>
              <span>CREATIVE WINGS</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>IDEAS TO EXPLORE</span>
            </div>
            <div>
              <strong>01</strong>
              <span>CONNECTED COMMUNITY</span>
            </div>
            <div>
              <strong>+</strong>
              <span>ROOM TO GROW</span>
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section
          className="bbn-section bbn-achievements"
          id="achievements"
        >
          <div className="bbn-container">
            <div className="bbn-section-heading">
              <div>
                <p className="bbn-kicker">OUR IMPACT / AT A GLANCE</p>
                <h2>
                  Small steps.
                  <br />
                  <span>Meaningful impact.</span>
                </h2>
              </div>

              <p className="bbn-heading-note">
                Every connection creates an opportunity to learn, collaborate
                and build something meaningful.
              </p>
            </div>

            <div className="bbn-achievements-grid">
              {achievements.map((a) => (
                <article
                  className="bbn-achievement-card"
                  key={a.label}
                >
                  <span className="bbn-achievement-icon">{a.icon}</span>
                  <strong>{a.number}</strong>
                  <h3>{a.label}</h3>
                  <p>{a.detail}</p>
                </article>
              ))}
            </div>

            <p className="bbn-demo-note">
              Sample figures for layout demonstration only. Replace with
              verified BBN statistics before public launch.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="bbn-section bbn-about" id="about">
          <div className="bbn-container bbn-about-layout">
            <div className="bbn-about-mark" aria-hidden="true">
              <strong>BBN</strong>
              <span>CONNECT · CREATE · CONTRIBUTE</span>
              <b>⌁</b>
            </div>

            <div className="bbn-about-copy">
              <p className="bbn-kicker">
                MORE THAN A CLUB. A PLACE TO CREATE.
              </p>

              <h2>
                Curiosity brings us together.
                <br />
                <span>Collaboration moves us forward.</span>
              </h2>

              <p>
                Broad Band Networks is a student community where people with
                different interests can meet, exchange ideas, build skills
                and work together. Whether you love technology, design,
                communication or planning, there is room to contribute.
              </p>

              <Link className="bbn-text-link" to="/about">
                Get to know BBN <span>↗</span>
              </Link>
            </div>
          </div>
        </section>

        {/* EVENTS */}
        <section className="bbn-section bbn-events" id="events">
          <div className="bbn-container">
            <div className="bbn-section-heading">
              <div>
                <p className="bbn-kicker">WHAT'S HAPPENING</p>
                <h2>
                  Make your next move
                  <br />
                  <span>with BBN.</span>
                </h2>
              </div>

              <div className="bbn-heading-side">
                <p>
                  Sessions, workshops and community activities to learn and
                  connect.
                </p>
                <Link className="bbn-text-link" to="/events">
                  View all events <span>↗</span>
                </Link>
              </div>
            </div>

            <div className="bbn-events-grid">
              {events.map((e, i) => (
                <article className="bbn-event-card" key={e.title}>
                  <div className="bbn-event-image-wrap">
                    <img
                      className="bbn-card-image"
                      src={e.image}
                      alt={e.alt}
                      loading="lazy"
                    />
                    <span className="bbn-image-number">
                      0{i + 1}
                    </span>
                  </div>

                  <div className="bbn-event-content">
                    <span className="bbn-image-tag">{e.tag}</span>
                    <h3>{e.title}</h3>
                    <p className="bbn-event-desc">{e.desc}</p>

                    <div className="bbn-event-meta">
                      <span>{e.wing}</span>
                      <span>Date to be announced</span>
                    </div>

                    <Link className="bbn-card-link" to="/events">
                      View event <span>↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <p className="bbn-demo-note">
              Event previews are illustrative placeholders. Replace them with
              approved event details and dates.
            </p>
          </div>
        </section>

        {/* WINGS */}
        <section className="bbn-section bbn-wings" id="wings">
          <div className="bbn-container">
            <div className="bbn-section-heading">
              <div>
                <p className="bbn-kicker">FIND YOUR WING</p>
                <h2>
                  Different strengths.
                  <br />
                  <span>One community.</span>
                </h2>
              </div>

              <div className="bbn-heading-side">
                <p>
                  Find a space to explore your interests and contribute to
                  something bigger.
                </p>
                <Link className="bbn-text-link" to="/wings">
                  Explore all wings <span>↗</span>
                </Link>
              </div>
            </div>

            <div className="bbn-wings-grid">
              {wings.map((w) => (
                <article className="bbn-wing-card" key={w.id}>
                  <div className="bbn-wing-icon-circle">
                    <div className="bbn-wing-icon-box">{w.icon}</div>
                  </div>

                  <div className="bbn-wing-card-content">
                    <div className="bbn-wing-card-top">
                      <span className="bbn-wing-tag">{w.tag}</span>
                    </div>

                    <h3>{w.name}</h3>
                    <p>{w.desc}</p>

                    <Link
                      className="bbn-card-link"
                      to={`/wings/${w.id}`}
                    >
                      Explore Wing <span>↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="bbn-section bbn-projects" id="projects">
          <div className="bbn-container">
            <div className="bbn-section-heading">
              <div>
                <p className="bbn-kicker">IDEAS INTO ACTION</p>
                <h2>
                  Made by curiosity.
                  <br />
                  <span>Powered by teamwork.</span>
                </h2>
              </div>

              <div className="bbn-heading-side">
                <p>
                  A preview of the kinds of ideas a connected student
                  community can explore.
                </p>
                <Link className="bbn-text-link" to="/projects">
                  Discover projects <span>↗</span>
                </Link>
              </div>
            </div>

            <div className="bbn-projects-grid">
              {projects.map((p) => (
                <article className="bbn-project-card" key={p.n}>
                  <div className="bbn-project-image-wrap">
                    <img
                      className="bbn-card-image"
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                    />
                    <span className="bbn-image-number">{p.n}</span>
                  </div>

                  <div className="bbn-project-copy">
                    <span className="bbn-image-tag">{p.tag}</span>
                    <h3>{p.title}</h3>
                    <p className="bbn-project-desc">{p.desc}</p>

                    <Link className="bbn-card-link" to="/projects">
                      Explore project <span>↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <p className="bbn-demo-note">
              Project names and descriptions are concept examples, not claims
              about completed BBN projects.
            </p>
          </div>
        </section>

        {/* JOIN CTA */}
        <section className="bbn-join-section" id="join">
          <div className="bbn-container">
            <div className="bbn-join-card">
              <div className="bbn-join-glow" />

              <div className="bbn-join-copy">
                <p className="bbn-kicker">YOUR IDEAS BELONG HERE</p>
                <h2>
                  Have an idea?
                  <br />
                  <span>Let's build on it.</span>
                </h2>
                <p>
                  Meet people who are curious, creative and ready to
                  contribute. Your next chapter can start with one connection.
                </p>
              </div>

              <Link
                className="bbn-button bbn-button-primary"
                to="/register"
              >
                Join the community <span>↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
