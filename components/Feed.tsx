import React from 'react';
import type { Post, User } from '../types';
import CreatePost from './CreatePost';
import PostCard from './PostCard';

interface FeedProps {
  posts: Post[];
  currentUser: User;
  onNewPost: (post: Post) => void;
}

const Feed: React.FC<FeedProps> = ({ posts, currentUser, onNewPost }) => {
  return (
    <main className="flex-1 min-w-0 space-y-6">
      <CreatePost currentUser={currentUser} onNewPost={onNewPost} />
      <div className="space-y-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
};

export default Feed;
