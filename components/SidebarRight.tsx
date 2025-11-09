import React from 'react';
import type { TutorProfile } from '../types';
import TutorCard from './TutorCard';

interface SidebarRightProps {
  tutors: TutorProfile[];
  onViewProfile: (tutor: TutorProfile) => void;
}

const SidebarRight: React.FC<SidebarRightProps> = ({ tutors, onViewProfile }) => {
  return (
    <aside className="hidden lg:block w-64 xl:w-72 flex-shrink-0">
      <div className="sticky top-20 space-y-6">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-slate-200 mb-4">Top Tutors</h3>
          <div className="space-y-4">
            {tutors.map((tutor) => (
              <TutorCard key={tutor.id} tutor={tutor} onViewProfile={onViewProfile} />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarRight;
