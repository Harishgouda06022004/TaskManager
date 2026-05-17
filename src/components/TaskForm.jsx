import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import useTaskStore from '../store/useTaskStore';

const TaskForm = () => {
  const { addTask } = useTaskStore();
  const [formData, setFormData] = useState({
    title: '',
    priority: 'medium',
    category: 'Work',
    dueDate: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    addTask(formData);
    setFormData({
      title: '',
      priority: 'medium',
      category: 'Work',
      dueDate: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      <h3 className="text-base font-semibold text-gray-900 mb-4">
        Add a New Task
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Task Title */}
        <div>
          <label className="block text-xs text-gray-600 mb-1">
            Task Title
          </label>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Priority, Category, Due Date - Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Priority */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">
              Priority
            </label>
            <select
              value={formData.priority}
              onChange={(e) =>
                setFormData({ ...formData, priority: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
            >
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Design">Design</option>
            </select>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">
              Due Date
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) =>
                setFormData({ ...formData, dueDate: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-primary-dark transition-colors shadow-sm"
        >
          <FiPlus className="text-base" />
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
