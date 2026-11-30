export type UserRole =
  | "STUDENT"
  | "WING_MEMBER"
  | "WING_LEAD"
  | "ADMIN";

export type EventStatus =
  | "UPCOMING"
  | "ONGOING"
  | "COMPLETED";

export type IssuePriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH";

export type IssueStatus =
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "IN_PROGRESS"
  | "RESOLVED";


export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  wingId?: string;
  avatar?: string;
}


export interface Wing {
  id: string;
  name: string;
  description: string;
  membersCount: number;
  leadId?: string;
}


export interface Event {
  id: string;
  title: string;
  description: string;
  wingId: string;
  date: string;
  time: string;
  venue: string;
  status: EventStatus;
  registrations: number;
  capacity: number;
}


export interface EventRegistration {
  id: string;
  eventId: string;
  userId: string;
  registeredAt: string;
  status: "REGISTERED" | "CANCELLED";
}


export interface EventResource {
  id: string;
  eventId: string;
  title: string;
  type: "PPT" | "REPORT" | "PHOTO" | "DOCUMENT";
  url: string;
}


export interface Project {
  id: string;
  title: string;
  description: string;
  wingId: string;
  status: "ONGOING" | "COMPLETED";
}


export interface Issue {
  id: string;
  subject: string;
  description: string;
  category: string;
  priority: IssuePriority;
  status: IssueStatus;
  reportedBy: string;
  createdAt: string;
}