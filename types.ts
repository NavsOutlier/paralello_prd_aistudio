export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  MEMBER = 'MEMBER'
}

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  REVIEW = 'REVIEW',
  DONE = 'DONE'
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum MessageSource {
  CLIENT = 'CLIENT',
  TEAM = 'TEAM',
  SYSTEM = 'SYSTEM'
}

export enum MessageType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  FILE = 'FILE',
  AUDIO = 'AUDIO'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  isOnline: boolean;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  avatarUrl: string;
  email: string;
  phone: string;
  status: 'ACTIVE' | 'ONBOARDING' | 'RISK' | 'CHURNED';
  nps: number;
  monthlyBudget: number;
  lastInteraction: string;
}

export interface Project {
  id: string;
  clientId: string;
  name: string;
  status: 'ACTIVE' | 'ARCHIVED';
  unreadCount: number;
  lastMessage?: Message;
}

export interface Message {
  id: string;
  projectId: string;
  source: MessageSource;
  type: MessageType;
  content: string;
  senderName: string;
  timestamp: string;
  read: boolean;
  attachments?: string[];
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignees: string[]; // User IDs
  dueDate: string;
  tags: string[];
  commentsCount: number;
  linkedMessageId?: string;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
}
