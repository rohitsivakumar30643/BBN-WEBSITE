import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  FolderGit2,
  ArrowUpRight,
  Layers,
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
}

const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "bbn-community-portal",
    title: "BBN Web Platform & RBAC Portal",
    wing: "Technology",
    wingSlug: "technology",
    status: "Active",
    stack: ["React", "TypeScript", "Spring Boot", "MySQL"],
    summary:
      "Public showcase, wing & event discovery, and role-based workflows across BBN community members, wings, and admins.",
  },
  {
    id: "brand-design-system",
    title: "BBN Visual & Component Kit",
    wing: "Designing",
    wingSlug: "designing",
    status: "In Progress",
    stack: ["UI/UX", "Design Tokens", "Posters"],
    summary:
      "Unified typography, color tokens, card patterns, and campaign templates for BBN digital products and events.",
  },
  {
    id: "event-reels-archive",
    title: "Session Highlights & Reels Pipeline",
    wing: "Social & Digital Media",
    wingSlug: "social-digital-media",
    status: "Active",
    stack: ["Short-Form Video", "Campaigns", "Media Archive"],
    summary:
      "Structured coverage workflow for capturing workshops, editing recap reels, and publishing community stories.",
  },
  {
    id: "campus-outreach-playbook",
    title: "Event Run-of-Show & Outreach Kit",
    wing: "Event Management",
    wingSlug: "event-management",
    status: "Completed",
    stack: ["Run-of-Show", "Checklists", "Outreach"],
    summary:
      "Standardized planning templates, timelines, and venue coordination checklists for BBN sessions and drives.",
  },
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
      proj.stack.some((s) => s.toLowerCase().includes(term));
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
            Active platforms, design systems, media pipelines, and operational
            playbooks shipped across wings.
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
                placeholder="Search by project, wing, or stack..."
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
              {filteredProjects.map((proj) => (
                <article key={proj.id} className="bbn-project-card">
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

                  <h2>{proj.title}</h2>
                  <p className="bbn-project-summary">{proj.summary}</p>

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
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Projects;