
export interface QuickLink {
  id: string;
  name: string;
  url: string;
  category?: string;
  description?: string;
  icon?: string; 
}

export interface Habit {
  id: string;
  name: string;
  category?: string;
  completed: boolean;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  credits: number;
  homepage?: string;
  professor?: string;
  schedule?: string;
  location?: string;
  status: 'In Progress' | 'Completed' | 'Planned';
}

export interface Assignment {
  id: string;
  name: string;
  courseId: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  category?: string;
  description?: string;
  estimatedTime?: string;
}

export interface JobApplication {
  id: string;
  role: string;
  company: string;
  status: 'To Apply' | 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';
  dateApplied?: string;
  resumeLink?: string;
  location?: string;
  salary?: string;
  notes?: string;
}

export interface Project {
  id: string;
  name: string;
  techStack: string[];
  progress: number;
  category?: string;
  description?: string;
  repoUrl?: string;
  demoUrl?: string;
  courseId?: string;
}

export interface Snippet {
  id: string;
  title: string;
  language: 'Python' | 'JavaScript' | 'TypeScript' | 'CSS' | 'C++' | 'Java' | 'SQL';
  code: string;
  description?: string;
  tags?: string[];
}

export interface Resource {
  id: string;
  name: string;
  type: 'Book' | 'Video' | 'Podcast' | 'Article' | 'Course';
  url: string;
  tags: string[];
  author?: string;
  status?: 'To Start' | 'In Progress' | 'Finished';
}
