import React from 'react';
import { FiSearch, FiPlus, FiMenu } from 'react-icons/fi';
import useTaskStore from '../store/useTaskStore';

const Header = ({ title, subtitle, onNewTask }) => {
  const { toggleSidebar } = useTaskStore();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Title */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleSidebar}
              className="lg:hidden text-gray-600 hover:text-gray-900"
            >
              <FiMenu className="text-xl" />
            </button>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
              <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
            </div>
          </div>

          {/* Right side - Search & Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden md:block">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-64"
              />
            </div>

            {/* User Avatar */}
            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-medium text-sm">
              YO
            </div>

            {/* New Task Button */}
            <button
              onClick={onNewTask}
              className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-primary-dark transition-colors shadow-sm"
            >
              <FiPlus className="text-base" />
              <span className="hidden sm:inline">New Task</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
