import React from 'react';
import type { TutorProfile } from '../types';

interface TutorCardProps {
  tutor: TutorProfile;
  onViewProfile: (tutor: TutorProfile) => void;
}

const TutorCard: React.FC<TutorCardProps> = ({ tutor, onViewProfile }) => {
  return (
    <div className="flex items-center space-x-4">
      <img className="h-12 w-12 rounded-full" src={tutor.avatar} alt={tutor.name} />
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-800 dark:text-slate-200">{tutor.name}</p>
        <p className="text-xs text-gray-500 dark:text-slate-400 truncate">{tutor.subjects.join(', ')}</p>
        <button
          onClick={() => onViewProfile(tutor)}
          className="text-xs text-blue-600 hover:underline focus:outline-none dark:text-blue-400"
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default TutorCard;
