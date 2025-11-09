import React from 'react';
import type { User } from '../types';

interface SidebarLeftProps {
  currentUser: User;
}

const NavLink: React.FC<{ href: string; children: React.ReactNode; active?: boolean }> = ({ href, children, active }) => (
    <a
      href={href}
      className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
        active
          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100'
      }`}
    >
      {children}
    </a>
  );
  

const SidebarLeft: React.FC<SidebarLeftProps> = ({ currentUser }) => {
  return (
    <aside className="hidden lg:block w-64 xl:w-72 flex-shrink-0">
        <div className="sticky top-20 space-y-6">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow">
                <div className="flex flex-col items-center text-center">
                    <img className="h-20 w-20 rounded-full mb-2" src={currentUser.avatar} alt={currentUser.name} />
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-slate-200">{currentUser.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-slate-400">{currentUser.role}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700 flex justify-around">
                    <div className="text-center">
                        <p className="font-semibold text-gray-800 dark:text-slate-200">125</p>
                        <p className="text-xs text-gray-500 dark:text-slate-400">Connections</p>
                    </div>
                    <div className="text-center">
                        <p className="font-semibold text-gray-800 dark:text-slate-200">5</p>
                        <p className="text-xs text-gray-500 dark:text-slate-400">Posts</p>
                    </div>
                </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow">
                <nav className="space-y-1">
                    <NavLink href="#" active>Home</NavLink>
                    <NavLink href="#">My Network</NavLink>
                    <NavLink href="#">Tutors</NavLink>
                    <NavLink href="#">Messages</NavLink>
                    <NavLink href="#">Notifications</NavLink>
                    <NavLink href="#">Settings</NavLink>
                </nav>
            </div>
        </div>
    </aside>
  );
};

export default SidebarLeft;
