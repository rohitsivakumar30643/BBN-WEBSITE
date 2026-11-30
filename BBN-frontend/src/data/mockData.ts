import type {
  Event,
  EventResource,
  Issue,
  Project,
  User,
  Wing,
} from "../types";


export const mockWings: Wing[] = [
  {
    id: "wing-tech",
    name: "Tech Wing",
    description: "Technology, software development and innovation.",
    membersCount: 48,
  },
  {
    id: "wing-draft",
    name: "Draft Wing",
    description: "Creative drafting and content development.",
    membersCount: 32,
  },
  {
    id: "wing-social",
    name: "Social & Digital Media Wing",
    description: "Social media, digital content and online presence.",
    membersCount: 36,
  },
  {
    id: "wing-pr",
    name: "PR Team",
    description: "Public relations, communication and outreach.",
    membersCount: 28,
  },
  {
    id: "wing-design",
    name: "Designing Wing",
    description: "Visual design, graphics and creative development.",
    membersCount: 30,
  },
];


export const mockUsers: User[] = [
  {
    id: "user-001",
    name: "BBN Admin",
    email: "admin@bbn.edu",
    role: "ADMIN",
  },
  {
    id: "user-002",
    name: "Technology Lead",
    email: "tech@bbn.edu",
    role: "WING_LEAD",
    wingId: "wing-tech",
  },
  {
    id: "user-003",
    name: "BBN Member",
    email: "member@bbn.edu",
    role: "STUDENT",
  },
];


export const mockEvents: Event[] = [
  {
    id: "event-001",
    title: "Network Nexus",
    description:
      "A technical event focused on networking and modern communication technologies.",
    wingId: "wing-network",
    date: "2026-10-15",
    time: "10:00 AM",
    venue: "Seminar Hall",
    status: "UPCOMING",
    registrations: 86,
    capacity: 150,
  },
  {
    id: "event-002",
    title: "AI Innovation Summit",
    description:
      "Explore artificial intelligence, machine learning and emerging technologies.",
    wingId: "wing-ai",
    date: "2026-10-20",
    time: "11:00 AM",
    venue: "Auditorium",
    status: "UPCOMING",
    registrations: 112,
    capacity: 200,
  },
  {
    id: "event-003",
    title: "Cyber Security Workshop",
    description:
      "Hands-on introduction to cyber security concepts and ethical hacking.",
    wingId: "wing-cyber",
    date: "2026-09-20",
    time: "09:30 AM",
    venue: "Lab 3",
    status: "COMPLETED",
    registrations: 74,
    capacity: 100,
  },
];


export const mockResources: EventResource[] = [
  {
    id: "resource-001",
    eventId: "event-003",
    title: "Cyber Security Workshop PPT",
    type: "PPT",
    url: "#",
  },
  {
    id: "resource-002",
    eventId: "event-003",
    title: "Event Report",
    type: "REPORT",
    url: "#",
  },
];


export const mockProjects: Project[] = [
  {
    id: "project-001",
    title: "Smart Campus Network",
    description:
      "A networking solution designed for intelligent campus infrastructure.",
    wingId: "wing-network",
    status: "ONGOING",
  },
  {
    id: "project-002",
    title: "AI Student Assistant",
    description:
      "An AI-powered assistant for student academic support.",
    wingId: "wing-ai",
    status: "COMPLETED",
  },
];


export const mockIssues: Issue[] = [
  {
    id: "issue-001",
    subject: "Unable to register for event",
    description:
      "Registration button is not working for an upcoming event.",
    category: "Event",
    priority: "MEDIUM",
    status: "UNDER_REVIEW",
    reportedBy: "user-003",
    createdAt: "2026-10-08",
  },
];