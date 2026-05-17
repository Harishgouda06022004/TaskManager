import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { format } from 'date-fns';
import useTaskStore from '../store/useTaskStore';

const TaskCard = ({ task, onEdit }) => {
  const { toggleTask, deleteTask } = useTaskStore();

  const priorityColors = {
    high: 'bg-red-100 text-red-700 border-red-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    low: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  const categoryColors = {
    Work: 'bg-gray-100 text-gray-700',
    Personal: 'bg-purple-100 text-purple-700',
    Design: 'bg-green-100 text-green-700',
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      if (date.toDateString() === today.toDateString()) {
        return 'Today';
      } else if (date.toDateString() === tomorrow.toDateString()) {
        return 'Tomorrow';
      } else {
        return format(date, 'MMM d');
      }
    } catch {
      return dateString;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow group">
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="mt-1 w-5 h-5 text-primary bg-white border-2 border-gray-300 rounded focus:ring-2 focus:ring-primary cursor-pointer accent-primary"
        />

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <h4
            className={`text-sm font-medium mb-2 ${
              task.completed
                ? 'line-through text-gray-400'
                : 'text-gray-900'
            }`}
          >
            {task.title}
          </h4>

          <div className="flex flex-wrap items-center gap-2">
            {/* Priority Badge */}
            <span
              className={`px-2 py-0.5 rounded text-xs font-medium border ${
                priorityColors[task.priority]
              }`}
            >
              {task.priority.toUpperCase()}
            </span>

            {/* Category Badge */}
            <span
              className={`px-2 py-0.5 rounded text-xs font-medium ${
                categoryColors[task.category]
              }`}
            >
              {task.category}
            </span>

            {/* Date */}
            <span className="text-xs text-gray-500">
              {formatDate(task.dueDate)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 text-gray-400 hover:text-primary hover:bg-gray-100 rounded transition-colors"
            title="Edit task"
          >
            <FiEdit2 className="text-sm" />
          </button>
          <button
            onClick={() => deleteTask(task.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            title="Delete task"
          >
            <FiTrash2 className="text-sm" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
