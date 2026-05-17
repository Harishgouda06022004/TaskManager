# TaskFlow - Task Management Dashboard

A fully responsive, pixel-perfect Task Management Dashboard built with React, Vite, and Tailwind CSS. This frontend-only application provides a beautiful and intuitive interface for managing tasks with priority levels, categories, and due dates.

## Features

### Core Functionality
- **Add Tasks**: Create new tasks with title, priority, category, and due date
- **Edit Tasks**: Click the edit icon on any task to modify its details
- **Delete Tasks**: Remove tasks with a single click
- **Complete Tasks**: Check off tasks as you complete them
- **Filter Tasks**: Filter by All, Active, or Done status
- **View Organization**:
  - All Tasks view
  - Active tasks only
  - Completed tasks only
  - Filter by Priority (High, Medium, Low)
  - Filter by Category (Work, Personal, Design)

### Dashboard Features
- **Statistics Cards**:
  - Total Tasks count
  - Completed tasks count
  - Overdue tasks count
  - In Progress tasks count
- **Progress Bar**: Visual representation of overall completion
- **Dynamic Counters**: Real-time task counts in the sidebar
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### UI/UX
- Clean, modern interface matching the provided design screenshots
- Smooth animations and transitions
- Hover effects on interactive elements
- Mobile-responsive sidebar with hamburger menu
- Modal overlay for editing tasks
- Custom scrollbar styling

## Tech Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **React Icons** - Icon library (Feather Icons)
- **date-fns** - Date formatting utility

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd taskflow-app
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
taskflow-app/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Left sidebar navigation
│   │   ├── Header.jsx            # Top header with search
│   │   ├── StatsCard.jsx         # Statistics card component
│   │   ├── ProgressBar.jsx       # Progress indicator
│   │   ├── TaskForm.jsx          # Add new task form
│   │   ├── TaskCard.jsx          # Individual task display
│   │   └── EditModal.jsx         # Edit task modal
│   ├── store/
│   │   └── useTaskStore.js       # Zustand state management
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles with Tailwind
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── vite.config.js                # Vite configuration
└── package.json                  # Project dependencies

```

## Features in Detail

### Sidebar Navigation
- **Views Section**: All Tasks, Active, Completed
- **Priority Section**: High, Medium, Low priority filters
- **Categories Section**: Work, Personal, Design
- **Dynamic Counters**: Shows task count for each section
- **Responsive**: Collapses to hamburger menu on mobile

### Header
- **Dynamic Title**: Changes based on selected view
- **Search Bar**: Placeholder for task search (UI only)
- **User Avatar**: Displays user initials
- **New Task Button**: Toggles the task form

### Task Management
- **Priority Levels**:
  - High (Red badge)
  - Medium (Yellow badge)
  - Low (Blue badge)
- **Categories**:
  - Work (Gray badge)
  - Personal (Purple badge)
  - Design (Green badge)
- **Due Dates**: Smart date display (Today, Tomorrow, or formatted date)

### Edit Modal
- Clean, centered modal with blur overlay
- Edit all task properties
- Save or cancel changes
- Smooth animations

## Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#2D7A5F',  // Main green color
    light: '#3A9B75',
    dark: '#1F5A47',
  },
  // ... more colors
}
```

### Initial Tasks
Modify the initial tasks in `src/store/useTaskStore.js`:
```javascript
tasks: [
  {
    id: 1,
    title: 'Your task title',
    priority: 'high', // high, medium, low
    category: 'Work', // Work, Personal, Design
    dueDate: '2026-05-17',
    status: 'active',
    completed: false,
  },
  // ... more tasks
]
```

## State Management

The app uses Zustand for state management. The store includes:

- **State**:
  - `tasks`: Array of all tasks
  - `currentView`: Current selected view filter
  - `currentFilter`: Additional filter (all, active, done)
  - `sidebarOpen`: Mobile sidebar visibility

- **Actions**:
  - `addTask(task)`: Add a new task
  - `updateTask(id, updatedTask)`: Update existing task
  - `deleteTask(id)`: Remove a task
  - `toggleTask(id)`: Toggle task completion
  - `setCurrentView(view)`: Change view filter
  - `setCurrentFilter(filter)`: Change status filter
  - `toggleSidebar()`: Toggle mobile sidebar

## Responsive Breakpoints

- **Mobile**: < 768px (Stacked layout, hamburger menu)
- **Tablet**: 768px - 1024px (Compact layout)
- **Desktop**: > 1024px (Full layout with sidebar)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential features for backend integration:
- User authentication
- Database persistence
- Task sharing and collaboration
- Email notifications
- File attachments
- Task comments
- Subtasks
- Drag-and-drop reordering
- Search functionality
- Dark mode toggle

## License

This project is open source and available for educational purposes.

## Screenshots

The application matches the provided UI design screenshots with:
- Exact color scheme
- Matching typography
- Identical spacing and layout
- Same component styling
- Responsive behavior

---

**Built with precision to match the design specifications** ✨
