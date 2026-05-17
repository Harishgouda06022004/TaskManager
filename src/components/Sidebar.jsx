import React from 'react';
import {
  FiList,
  FiCheckCircle,
  FiClock,
  FiBriefcase,
  FiHeart,
  FiTool,
  FiX,
} from 'react-icons/fi';
import useTaskStore from '../store/useTaskStore';

const Sidebar = () => {
  const { tasks, currentView, setCurrentView, sidebarOpen, toggleSidebar } =
    useTaskStore();

  // Calculate counts
  const allTasksCount = tasks.length;
  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const highPriorityCount = tasks.filter((t) => t.priority === 'high').length;
  const mediumPriorityCount = tasks.filter(
    (t) => t.priority === 'medium'
  ).length;
  const lowPriorityCount = tasks.filter((t) => t.priority === 'low').length;
  const workCount = tasks.filter((t) => t.category === 'Work').length;
  const personalCount = tasks.filter((t) => t.category === 'Personal').length;
  const designCount = tasks.filter((t) => t.category === 'Design').length;

  const MenuItem = ({ icon: Icon, label, count, view, onClick }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => {
          setCurrentView(view);
          if (onClick) onClick();
        }}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
          isActive
            ? 'bg-gray-200 text-gray-900 font-medium'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <div className="flex items-center gap-2">
          <Icon className="text-base" />
          <span>{label}</span>
        </div>
        {count !== undefined && (
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              isActive
                ? 'bg-gray-300 text-gray-800'
                : 'bg-gray-200 text-gray-600'
            }`}
          >
            {count}
          </span>
        )}
      </button>
    );
  };

  const PriorityMenuItem = ({ color, label, count, view }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => setCurrentView(view)}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
          isActive
            ? 'bg-gray-200 text-gray-900 font-medium'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${color}`}></div>
          <span>{label}</span>
        </div>
        {count !== undefined && (
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              isActive
                ? 'bg-gray-300 text-gray-800'
                : 'bg-gray-200 text-gray-600'
            }`}
          >
            {count}
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-50 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <FiCheckCircle className="text-white text-lg" />
            </div>
            <h1 className="text-xl font-semibold text-gray-900">TaskFlow</h1>
          </div>
          <button
            onClick={toggleSidebar}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          {/* Views Section */}
          <div className="mb-6">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
              Views
            </h2>
            <div className="space-y-1">
              <MenuItem
                icon={FiList}
                label="All Tasks"
                count={allTasksCount}
                view="all"
              />
              <MenuItem
                icon={FiClock}
                label="Active"
                count={activeCount}
                view="active"
              />
              <MenuItem
                icon={FiCheckCircle}
                label="Completed"
                count={completedCount}
                view="completed"
              />
            </div>
          </div>

          {/* Priority Section */}
          <div className="mb-6">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
              Priority
            </h2>
            <div className="space-y-1">
              <PriorityMenuItem
                color="bg-red-500"
                label="High Priority"
                count={highPriorityCount}
                view="high"
              />
              <PriorityMenuItem
                color="bg-yellow-500"
                label="Medium Priority"
                count={mediumPriorityCount}
                view="medium"
              />
              <PriorityMenuItem
                color="bg-blue-500"
                label="Low Priority"
                count={lowPriorityCount}
                view="low"
              />
            </div>
          </div>

          {/* Categories Section */}
          <div>
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
              Categories
            </h2>
            <div className="space-y-1">
              <MenuItem
                icon={FiBriefcase}
                label="Work"
                count={workCount}
                view="work"
              />
              <MenuItem
                icon={FiHeart}
                label="Personal"
                count={personalCount}
                view="personal"
              />
              <MenuItem
                icon={FiTool}
                label="Design"
                count={designCount}
                view="design"
              />
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
