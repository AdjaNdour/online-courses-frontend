import type { Course } from "../courses/courses.interfaces";

export type LiveStatus = "scheduled" | "live" | "ended";
export type LiveAccessType = "private" | "public" | "enrolled";

export interface LiveSession {
  id: string;
  courseId: string | null;
  slug: string;
  teacherId?: string;
  roomName?: string;
  title: string;
  description: string;
  accessType: LiveAccessType;
  scheduledAt: string;
  status: LiveStatus;
}

export interface LiveParticipant {
  id: string;
  name: string;
  email: string;
  status: "waiting" | "admitted";
}

export interface LiveCredentials {
  token: string;
  url: string;
  expiresIn: number;
}

export interface LiveChatMessage {
  id: string;
  senderName: string;
  senderIdentity: string;
  isTeacher: boolean;
  text: string;
  sentAt: string;
}

export interface LiveReactionBubble {
  id: string;
  emoji: string;
  senderName: string;
  offsetLeft: number;
}

export interface PlatformLiveItem {
  session: LiveSession;
  course: Course;
  isEnrolled: boolean;
  isCreator: boolean;
}
