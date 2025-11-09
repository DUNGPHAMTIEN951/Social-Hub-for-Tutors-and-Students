import React from 'react';
import type { Post } from '../types';
import LikeIcon from './icons/LikeIcon';
import CommentIcon from './icons/CommentIcon';
import ShareIcon from './icons/ShareIcon';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {

  const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "y ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "m ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "d ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "min ago";
    return Math.floor(seconds) + "s ago";
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4">
      <div className="flex items-start space-x-4">
        <img src={post.author.avatar} alt={post.author.name} className="h-12 w-12 rounded-full" />
        <div className="flex-1">
          <p className="font-semibold text-gray-800 dark:text-slate-200">{post.author.name}</p>
          <p className="text-sm text-gray-500 dark:text-slate-400">
            {post.author.role} &middot; {timeAgo(post.timestamp)}
          </p>
        </div>
      </div>
      <div className="mt-4 text-gray-800 dark:text-slate-300">
        <p>{post.content}</p>
        {post.image && (
          <img src={post.image} alt="Post content" className="mt-4 rounded-lg w-full object-cover" />
        )}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700 flex justify-around text-gray-500 dark:text-slate-400">
        <button className="flex items-center space-x-2 hover:text-red-500">
          <LikeIcon className="w-5 h-5" />
          <span className="text-sm">{post.likes}</span>
        </button>
        <button className="flex items-center space-x-2 hover:text-blue-500">
          <CommentIcon className="w-5 h-5" />
          <span className="text-sm">{post.comments}</span>
        </button>
        <button className="flex items-center space-x-2 hover:text-green-500">
          <ShareIcon className="w-5 h-5" />
          <span className="text-sm">Share</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;