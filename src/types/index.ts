export type Horizon = 'now' | 'next' | 'later' | 'vision';
export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'blocked';
export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  description: string;
  horizon: Horizon;
  status: TaskStatus;
  priority: Priority;
  category: string;
  ownerId: string;
  dueDate: string | null;
  links: TaskLink[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  changelog: ChangelogEntry[];
}

export interface TaskLink {
  label: string;
  url: string;
}

export interface ChangelogEntry {
  field: string;
  oldValue: string;
  newValue: string;
  changedBy: string;
  changedAt: string;
}

export type MeetingType = 'sync' | 'review' | 'partner' | 'planning' | 'other';

export interface Meeting {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  participantIds: string[];
  location: string;
  description: string;
  meetingType: MeetingType;
  links: TaskLink[];
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarColor: string;
}
