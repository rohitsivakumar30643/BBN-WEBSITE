import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  FolderGit2,
  ArrowUpRight,
  Layers,
  Award,
} from "lucide-react";
import "./Projects.css";

interface ProjectItem {
  id: string;
  title: string;
  wing: string;
  wingSlug: string;
  status: "Active" | "In Progress" | "Completed";
  stack: string[];
  summary: string;
  imageUrl?: string;
  imageAlt?: string;
  awardBadge?: string;
  team?: string;
  event?: string;
  awardedBy?: string;
  mentor?: string;
  supporters?: string[];
}

const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "team-net-architects-juniper-2026",
    title: "Team Net Architects — National Student Innovation Project",
    wing: "Technology",
    wingSlug: "technology",
    status: "Completed",
    imageUrl: "/images/net-architects-juniper-2026.jpg",
    imageAlt:
      "Team Net Architects receiving 1st Prize at Student Innovative Project Challenge Award 2026 – Juniper Centre of Excellence",
    stack: [
      "1st Prize",
      "₹30,000 Cash Prize",
      "Juniper Centre of Excellence",
      "Team Net Architects",
    ],
    summary:
      "Secured 1st Prize at the Student Innovative Project Challenge Award 2026 – Juniper Centre of Excellence on a national stage, turning an idea into a working innovation presented by Dr. Ramdas Athawale (Hon’ble Minister of State for Social Justice and Empowerment, Govt. of India) with mentorship from Radhika Rani Chintala and support from KL University, Juniper Networks, and EduSkills Foundation®.",
    awardBadge: "1st Prize · ₹30,000",
    team: "Team Net Architects",
    event:
      "Student Innovative Project Challenge Award 2026 – Juniper Centre of Excellence",
    awardedBy:
      "Dr. Ramdas Athawale, Hon’ble Minister of State for Social Justice and Empowerment, Govt. of India",
    mentor: "Radhika Rani Chintala",
    supporters: [
      "KL University",
      "Juniper Networks",
      "EduSkills Foundation®",
    ],
  }
];

const WING_FILTERS = [
  "All",
  "Technology",
  "Designing",
  "Social & Digital Media",
  "Event Management",
] as const;

function Projects() {
  const [selectedWing, setSelectedWing] =
    useState<(typeof WING_FILTERS)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = PROJECTS_LIST.filter((proj) => {
    const matchesWing =
      selectedWing === "All" || proj.wing === selectedWing;
    const term = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !term ||
      proj.title.toLowerCase().includes(term) ||
      proj.wing.toLowerCase().includes(term) ||
      proj.summary.toLowerCase().includes(term) ||
      proj.stack.some((s) => s.toLowerCase().includes(term)) ||
      (proj.team && proj.team.toLowerCase().includes(term)) ||
      (proj.event && proj.event.toLowerCase().includes(term)) ||
      (proj.mentor && proj.mentor.toLowerCase().includes(term));
    return matchesWing && matchesSearch;
  });

  return (
    <main className="bbn-projects-page">
      <section className="bbn-projects-hero">
        <div className="bbn-projects-container">
          <span className="bbn-projects-eyebrow">
            <Layers size={14} />
            BROAD BAND NETWORKS · INITIATIVES & BUILDS
          </span>
          <h1>
            Projects built by
            <br />
            <span>the BBN community.</span>
          </h1>
          <p>
            Active platforms, design systems, media pipelines, operational
            playbooks, and national-level milestones shipped across wings.
          </p>
        </div>
      </section>

      <section className="bbn-projects-section">
        <div className="bbn-projects-container">
          <div className="bbn-projects-toolbar">
            <div className="bbn-projects-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search by project, wing, award, or stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="bbn-projects-filters" role="tablist">
              {WING_FILTERS.map((wing) => (
                <button
                  key={wing}
                  type="button"
                  className={`bbn-projects-filter-btn ${
                    selectedWing === wing ? "active" : ""
                  }`}
                  onClick={() => setSelectedWing(wing)}
                >
                  {wing}
                </button>
              ))}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="bbn-projects-empty">
              <h3>No matching projects found</h3>
              <p>Try another keyword or switch wing filters.</p>
            </div>
          ) : (
            <div className="bbn-projects-grid">
              {filteredProjects.map((proj) => {
                const isFeaturedWindow = Boolean(proj.imageUrl);

                return (
                  <article
                    key={proj.id}
                    className={`bbn-project-card ${
                      isFeaturedWindow ? "bbn-project-card--window" : ""
                    }`}
                  >
                    {proj.imageUrl && (
                      <div className="bbn-project-media">
                        <img
                          src={proj.imageUrl}
                          alt={proj.imageAlt ?? proj.title}
                          className="bbn-project-image"
                          loading="lazy"
                        />
                      </div>
                    )}

                    <div className="bbn-project-body">
                      <div className="bbn-project-top">
                        <span className="bbn-project-wing">
                          <FolderGit2 size={14} />
                          {proj.wing}
                        </span>
                        <span
                          className={`bbn-project-status status-${proj.status
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        >
                          {proj.status}
                        </span>
                      </div>

                      {proj.awardBadge && (
                        <div className="bbn-project-award-meta">
                          <span>
                            <Award size={14} />
                            {proj.awardBadge}
                          </span>
                          {proj.mentor && <span>Mentor: {proj.mentor}</span>}
                        </div>
                      )}

                      <h2>{proj.title}</h2>
                      <p className="bbn-project-summary">{proj.summary}</p>

                      {proj.awardedBy && (
                        <p className="bbn-project-summary">
                          <strong>Awarded By:</strong> {proj.awardedBy}
                        </p>
                      )}

                      {proj.supporters && proj.supporters.length > 0 && (
                        <p className="bbn-project-summary">
                          <strong>Supported By:</strong>{" "}
                          {proj.supporters.join(" · ")}
                        </p>
                      )}

                      <div className="bbn-project-tags">
                        {proj.stack.map((tag) => (
                          <span key={tag} className="bbn-project-tag">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="bbn-project-footer">
                        <Link
                          to={`/wings/${proj.wingSlug}`}
                          className="bbn-project-link"
                        >
                          <span>Explore {proj.wing} Wing</span>
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Projects;