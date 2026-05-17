import { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import ProgressBar from './components/ProgressBar';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';
import EditModal from './components/EditModal';
import useTaskStore from './store/useTaskStore';

function App() {
  const { tasks, currentView, currentFilter, setCurrentFilter } =
    useTaskStore();
  const [editingTask, setEditingTask] = useState(null);
  const [showTaskForm, setShowTaskForm] = useState(false);

  // Get page title and subtitle based on current view
  const getPageInfo = () => {
    const viewTitles = {
      all: { title: 'All Tasks', subtitle: 'Manage and track your work' },
      active: { title: 'Active', subtitle: 'Tasks in progress' },
      completed: { title: 'Completed', subtitle: 'Finished tasks' },
      high: { title: 'High Priority', subtitle: 'Urgent items' },
      medium: { title: 'Medium Priority', subtitle: 'Important tasks' },
      low: { title: 'Low Priority', subtitle: 'Lower priority items' },
      work: { title: 'Work', subtitle: 'Work-related tasks' },
      personal: { title: 'Personal', subtitle: 'Personal tasks' },
      design: { title: 'Design', subtitle: 'Design tasks' },
    };
    return viewTitles[currentView] || viewTitles.all;
  };

  // Filter tasks based on current view
  const filteredTasks = useMemo(() => {
    let filtered = tasks;

    // Apply view filter
    if (currentView === 'active') {
      filtered = filtered.filter((t) => !t.completed);
    } else if (currentView === 'completed') {
      filtered = filtered.filter((t) => t.completed);
    } else if (['high', 'medium', 'low'].includes(currentView)) {
      filtered = filtered.filter((t) => t.priority === currentView);
    } else if (['work', 'personal', 'design'].includes(currentView)) {
      filtered = filtered.filter(
        (t) => t.category.toLowerCase() === currentView.toLowerCase()
      );
    }

    // Apply additional filter from tabs
    if (currentFilter === 'active') {
      filtered = filtered.filter((t) => !t.completed);
    } else if (currentFilter === 'done') {
      filtered = filtered.filter((t) => t.completed);
    }

    return filtered;
  }, [tasks, currentView, currentFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const today = new Date().toISOString().split('T')[0];
    const overdue = tasks.filter(
      (t) => !t.completed && t.dueDate < today
    ).length;
    const inProgress = tasks.filter((t) => !t.completed).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, overdue, inProgress, percentage };
  }, [tasks]);

  const { title, subtitle } = getPageInfo();

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header
          title={title}
          subtitle={subtitle}
          onNewTask={() => setShowTaskForm(!showTaskForm)}
        />

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <StatsCard label="Total Tasks" value={stats.total} />
              <StatsCard
                label="Completed"
                value={stats.completed}
                variant="completed"
              />
              <StatsCard
                label="Overdue"
                value={stats.overdue}
                variant="overdue"
              />
              <StatsCard
                label="In Progress"
                value={stats.inProgress}
                variant="progress"
              />
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <ProgressBar percentage={stats.percentage} />
            </div>

            {/* Add Task Form - Conditionally shown */}
            {showTaskForm && (
              <div className="mb-6">
                <TaskForm />
              </div>
            )}

            {/* Task List */}
            <div className="bg-white border border-gray-200 rounded-lg">
              {/* Filter Tabs */}
              <div className="border-b border-gray-200 px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      currentFilter === 'all'
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setCurrentFilter('active')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      currentFilter === 'active'
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Active
                  </button>
                  <button
                    onClick={() => setCurrentFilter('done')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      currentFilter === 'done'
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Done
                  </button>
                </div>

                {/* Sort Dropdown */}
                <div className="text-sm text-gray-600">
                  <select className="border-0 bg-transparent focus:outline-none cursor-pointer">
                    <option>Sort: Date Added</option>
                    <option>Sort: Due Date</option>
                    <option>Sort: Priority</option>
                  </select>
                </div>
              </div>

              {/* Task Cards */}
              <div className="p-5 space-y-3">
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={setEditingTask}
                    />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-sm">
                      No tasks found. Add a new task to get started!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Edit Modal */}
      {editingTask && (
        <EditModal task={editingTask} onClose={() => setEditingTask(null)} />
      )}
    </div>
  );
}

export default App;
