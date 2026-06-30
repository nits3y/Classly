import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  UserCheck, 
  FileSpreadsheet, 
  Users, 
  GraduationCap 
} from 'lucide-react';

// Simple placeholder views for Step 5
function DashboardView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="headline-lg text-text-primary">Dashboard</h1>
        <p className="body-md text-text-secondary">Welcome back, Teacher! Here is an overview of your classroom activity.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface-2 p-5 rounded-md border border-border-light">
          <p className="label-sm text-text-secondary uppercase tracking-wider">Total Classes</p>
          <p className="headline-lg text-primary mt-2">1 Class</p>
        </div>
        <div className="bg-surface-2 p-5 rounded-md border border-border-light">
          <p className="label-sm text-text-secondary uppercase tracking-wider">Active Students</p>
          <p className="headline-lg text-secondary mt-2">5 Students</p>
        </div>
        <div className="bg-surface-2 p-5 rounded-md border border-border-light">
          <p className="label-sm text-text-secondary uppercase tracking-wider">Today's Schedule</p>
          <p className="headline-lg text-tertiary mt-2">No periods today</p>
        </div>
      </div>
    </div>
  );
}

function ScheduleView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="headline-lg text-text-primary">Schedule</h1>
        <p className="body-md text-text-secondary">Manage your weekly class timetable and classroom allocations.</p>
      </div>
      <div className="bg-surface-2 p-6 rounded-md border border-border-light">
        <p className="body-lg text-text-primary">Weekly Timetable Placeholder</p>
        <p className="body-md text-text-secondary mt-2">We will implement the interactive schedule planner here in the next steps.</p>
      </div>
    </div>
  );
}

function AttendanceView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="headline-lg text-text-primary">Attendance</h1>
        <p className="body-md text-text-secondary">Mark daily attendance, late entries, and track absences.</p>
      </div>
      <div className="bg-surface-2 p-6 rounded-md border border-border-light">
        <p className="body-lg text-text-primary">Attendance Registry Placeholder</p>
      </div>
    </div>
  );
}

function RecordScoreView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="headline-lg text-text-primary">Record Scores</h1>
        <p className="body-md text-text-secondary">Input grades for assignments, quizzes, and exams.</p>
      </div>
      <div className="bg-surface-2 p-6 rounded-md border border-border-light">
        <p className="body-lg text-text-primary">Gradebook Sheet Placeholder</p>
      </div>
    </div>
  );
}

function ManageClassView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="headline-lg text-text-primary">Manage Class</h1>
        <p className="body-md text-text-secondary">Add/remove students, configure roster details, and edit class info.</p>
      </div>
      <div className="bg-surface-2 p-6 rounded-md border border-border-light">
        <p className="body-lg text-text-primary">Student Roster Configuration Placeholder</p>
      </div>
    </div>
  );
}

function App() {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Schedule', href: '/schedule', icon: Calendar },
    { name: 'Attendance', href: '/attendance', icon: UserCheck },
    { name: 'Record Score', href: '/scores', icon: FileSpreadsheet },
    { name: 'Manage Class', href: '/manage', icon: Users },
  ];

  return (
    <div className="min-h-screen flex bg-background-app">
      {/* Sidebar - Persistent left nav */}
      <aside className="w-[200px] flex-shrink-0 bg-background-app border-r border-border-light flex flex-col justify-between h-screen sticky top-0">
        <div className="flex flex-col">
          {/* Logo & Brand */}
          <div className="h-16 flex items-center px-4 gap-2 border-b border-border-light">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="headline-sm text-text-primary select-none">Classly</span>
          </div>

          {/* Navigation Links */}
          <nav className="mt-4 px-2 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-default transition-all duration-150 ${
                    isActive 
                      ? 'bg-[#d2e4ff]/60 text-text-on-light-primary font-medium' 
                      : 'text-text-secondary hover:bg-[#d2e4ff]/20 hover:text-text-primary'
                  }`}
                >
                  <Icon className={`h-4 w-4 flex-shrink-0 ${isActive ? 'text-primary' : 'text-text-secondary'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Info */}
        <div className="p-4 border-t border-border-light">
          <p className="label-sm text-text-secondary text-center">v1.0.0 (Local-First)</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 overflow-y-auto p-8 bg-surface-1">
        <Routes>
          <Route path="/" element={<DashboardView />} />
          <Route path="/schedule" element={<ScheduleView />} />
          <Route path="/attendance" element={<AttendanceView />} />
          <Route path="/scores" element={<RecordScoreView />} />
          <Route path="/manage" element={<ManageClassView />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
