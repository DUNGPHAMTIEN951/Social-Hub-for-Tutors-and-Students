import React from 'react';
import type { TutorProfile, Feedback } from '../types';
import CloseIcon from './icons/CloseIcon';
import StarIcon from './icons/StarIcon';

interface ProfileModalProps {
  tutor: TutorProfile | null;
  onClose: () => void;
}

const RatingStars: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-slate-600'}`} />
        ))}
    </div>
);

const FeedbackCard: React.FC<{ feedback: Feedback }> = ({ feedback }) => (
    <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
        <div className="flex items-start space-x-3">
            <img src={feedback.student.avatar} alt={feedback.student.name} className="w-10 h-10 rounded-full" />
            <div>
                <p className="font-semibold text-sm text-gray-800 dark:text-slate-200">{feedback.student.name}</p>
                <RatingStars rating={feedback.rating} />
            </div>
        </div>
        <p className="mt-2 text-sm text-gray-600 dark:text-slate-300">{feedback.comment}</p>
    </div>
);

const ProfileModal: React.FC<ProfileModalProps> = ({ tutor, onClose }) => {
  if (!tutor) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white dark:bg-slate-800 p-4 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800 dark:text-slate-200">Tutor Profile</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-slate-200">
            <CloseIcon />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
            <img src={tutor.avatar} alt={tutor.name} className="w-32 h-32 rounded-full border-4 border-blue-200" />
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">{tutor.name}</h3>
              <p className="text-md text-gray-600 dark:text-slate-300">{tutor.bio}</p>
              <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2">
                {tutor.subjects.map(subject => (
                  <span key={subject} className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full dark:bg-blue-900/50 dark:text-blue-300">{subject}</span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
            <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-slate-400">Experience</p>
                <p className="font-semibold text-gray-800 dark:text-slate-200">{tutor.experience}</p>
            </div>
             <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-slate-400">Hourly Rate</p>
                <p className="font-semibold text-gray-800 dark:text-slate-200">${tutor.hourlyRate}/hr</p>
            </div>
          </div>

          <div className="mt-8">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-slate-200 mb-4">Student Feedback</h4>
            <div className="space-y-4">
              {tutor.feedback.map(fb => <FeedbackCard key={fb.id} feedback={fb} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
