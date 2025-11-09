export interface User {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

export interface Student {
  name: string;
  avatar: string;
}

export interface Feedback {
  id: string;
  student: Student;
  rating: number;
  comment: string;
}

export interface TutorProfile {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  subjects: string[];
  experience: string;
  hourlyRate: number;
  feedback: Feedback[];
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
}
