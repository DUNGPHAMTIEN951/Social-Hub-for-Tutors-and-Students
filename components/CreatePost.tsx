import React, { useState } from 'react';
import type { User, Post } from '../types';
import PhotoIcon from './icons/PhotoIcon';
import VideoIcon from './icons/VideoIcon';

interface CreatePostProps {
  currentUser: User;
  onNewPost: (post: Post) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ currentUser, onNewPost }) => {
  const [postContent, setPostContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (postContent.trim()) {
      const newPost: Post = {
        id: `post_${Date.now()}`,
        author: currentUser,
        content: postContent,
        timestamp: new Date().toISOString(),
        likes: 0,
        comments: 0,
      };
      onNewPost(newPost);
      setPostContent('');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow">
      <div className="flex space-x-4">
        <img src={currentUser.avatar} alt={currentUser.name} className="h-12 w-12 rounded-full" />
        <div className="w-full">
          <form onSubmit={handleSubmit}>
            <textarea
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              className="w-full border-gray-300 dark:border-slate-600 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-slate-200 placeholder-slate-400"
              rows={3}
              placeholder={`What's on your mind, ${currentUser.name.split(' ')[0]}?`}
            />
            <div className="mt-2 flex justify-between items-center">
              <div className="flex space-x-2 text-gray-500 dark:text-slate-400">
                <button type="button" className="hover:text-blue-600 dark:hover:text-blue-400 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700">
                  <PhotoIcon />
                </button>
                <button type="button" className="hover:text-blue-600 dark:hover:text-blue-400 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700">
                  <VideoIcon />
                </button>
              </div>
              <button
                type="submit"
                disabled={!postContent.trim()}
                className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 dark:disabled:bg-blue-800 disabled:cursor-not-allowed"
              >
                Post
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
