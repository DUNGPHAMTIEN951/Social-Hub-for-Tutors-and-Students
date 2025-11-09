import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SidebarLeft from './components/SidebarLeft';
import SidebarRight from './components/SidebarRight';
import Feed from './components/Feed';
import ProfileModal from './components/ProfileModal';
import { User, Post, TutorProfile } from './types';

// Mock data
const currentUser: User = {
  id: 'user1',
  name: 'Alex Johnson',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  role: 'Student at University of Example',
};

const initialPosts: Post[] = [
  {
    id: 'post1',
    author: { id: 'user2', name: 'Jane Doe', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', role: 'Mathematics Tutor' },
    content: 'Just had a breakthrough session on calculus with one of my students! It\'s so rewarding to see the "aha!" moment. Keep pushing, everyone! #tutoring #math #calculus',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    likes: 42,
    comments: 8,
  },
  {
    id: 'post2',
    author: { id: 'user3', name: 'John Smith', avatar: 'https://randomuser.me/api/portraits/men/46.jpg', role: 'Physics Professor' },
    content: 'Exploring the wonders of quantum mechanics this week. It\'s a mind-bending subject, but absolutely fascinating. Any questions, feel free to ask!',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9db50b7e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    likes: 120,
    comments: 25,
  },
];

const tutors: TutorProfile[] = [
    {
        id: 'tutor1',
        name: 'Dr. Emily Carter',
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        bio: 'PhD in Chemistry with 10+ years of teaching experience at the university level. I specialize in making complex topics easy to understand.',
        subjects: ['Chemistry', 'Organic Chemistry', 'Biochemistry'],
        experience: '10+ years',
        hourlyRate: 75,
        feedback: [
            { id: 'fb1', student: { name: 'Michael', avatar: 'https://randomuser.me/api/portraits/men/34.jpg' }, rating: 5, comment: 'Dr. Carter is amazing! She helped me ace my final exam.' },
            { id: 'fb2', student: { name: 'Sarah', avatar: 'https://randomuser.me/api/portraits/women/33.jpg' }, rating: 5, comment: 'Incredibly knowledgeable and patient.' },
        ],
    },
    {
        id: 'tutor2',
        name: 'Ben Richards',
        avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
        bio: 'Software engineer with a passion for teaching programming. I can help you with anything from Python basics to advanced algorithms.',
        subjects: ['Python', 'JavaScript', 'Data Structures', 'Algorithms'],
        experience: '5 years',
        hourlyRate: 60,
        feedback: [
             { id: 'fb3', student: { name: 'David', avatar: 'https://randomuser.me/api/portraits/men/36.jpg' }, rating: 5, comment: 'Ben is a fantastic tutor. He explains concepts very clearly.' },
        ],
    },
];

function App() {
  const [theme, setTheme] = useState('light');
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [selectedTutor, setSelectedTutor] = useState<TutorProfile | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleNewPost = (post: Post) => {
    setPosts([post, ...posts]);
  };

  const handleViewProfile = (tutor: TutorProfile) => {
    setSelectedTutor(tutor);
  };
  
  const handleCloseModal = () => {
    setSelectedTutor(null);
  };

  return (
    <div className="bg-slate-100 dark:bg-slate-900 min-h-screen text-slate-800 dark:text-slate-200">
      <Header currentUser={currentUser} theme={theme} setTheme={setTheme} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <SidebarLeft currentUser={currentUser} />
          <Feed posts={posts} currentUser={currentUser} onNewPost={handleNewPost} />
          <SidebarRight tutors={tutors} onViewProfile={handleViewProfile} />
        </div>
      </div>
      <ProfileModal tutor={selectedTutor} onClose={handleCloseModal} />
    </div>
  );
}

export default App;
