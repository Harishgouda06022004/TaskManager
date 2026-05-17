import { create } from 'zustand';

const useTaskStore = create((set) => ({
  // Initial dummy tasks
  tasks: [
    {
      id: 1,
      title: 'Fix responsive layout bug on mobile',
      priority: 'high',
      category: 'Design',
      dueDate: '2026-05-17',
      status: 'active',
      completed: false,
    },
    {
      id: 2,
      title: 'Write quarterly report summary',
      priority: 'high',
      category: 'Work',
      dueDate: '2026-05-16',
      status: 'active',
      completed: false,
    },
    {
      id: 3,
      title: 'Design new landing page mockups',
      priority: 'high',
      category: 'Design',
      dueDate: '2026-05-13',
      status: 'active',
      completed: false,
    },
    {
      id: 4,
      title: 'Grocery run + meal prep for the week',
      priority: 'medium',
      category: 'Personal',
      dueDate: '2026-05-17',
      status: 'active',
      completed: false,
    },
    {
      id: 5,
      title: 'Review pull requests',
      priority: 'high',
      category: 'Work',
      dueDate: '2026-05-18',
      status: 'active',
      completed: false,
    },
    {
      id: 6,
      title: 'Update documentation',
      priority: 'medium',
      category: 'Work',
      dueDate: '2026-05-15',
      status: 'done',
      completed: true,
    },
  ],

  // Current view filter
  currentView: 'all',
  currentFilter: 'all', // all, active, done
  sortBy: 'dateAdded',
  sidebarOpen: true,

  // Actions
  addTask: (task) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          ...task,
          id: Date.now(),
          status: 'active',
          completed: false,
        },
      ],
    })),

  updateTask: (id, updatedTask) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),

  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              status: !task.completed ? 'done' : 'active',
            }
          : task
      ),
    })),

  setCurrentView: (view) => set({ currentView: view }),
  setCurrentFilter: (filter) => set({ currentFilter: filter }),
  setSortBy: (sortBy) => set({ sortBy: sortBy }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));

export default useTaskStore;
