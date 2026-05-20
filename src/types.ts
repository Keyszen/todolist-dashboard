export interface User {
  name: string;
  major: string;
  semester: number;
  gpa: number;
  nim: string;
  avatarUrl?: string;
}

export type ViewFilter = 'Semua Agenda' | 'Tugas Menunggu' | 'Selesai Dikerjakan';
export type Priority = 'High' | 'Medium' | 'Low';

export interface CustomTag {
  id: string;
  name: string;
  emoji: string;
}

export interface Task {
  id: string;
  title: string;
  category: string;
  priority: Priority;
  deadline: string;
  estimation?: string;
  description?: string;
  subtasks?: { id: string; title: string; completed: boolean }[];
  links?: string[];
  completed: boolean;
  createdAt: string;
}
