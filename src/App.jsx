import { useState, useEffect, useRef, useCallback } from 'react';
import { Routes, Route, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from './db/database';
import { classRepository } from './db/repositories/classRepository';
import { studentRepository } from './db/repositories/studentRepository';
import { scheduleRepository } from './db/repositories/scheduleRepository';
import { attendanceRepository } from './db/repositories/attendanceRepository';
import { scoreRepository } from './db/repositories/scoreRepository';
import {
  LayoutDashboard,
  Calendar,
  UserCheck,
  FileSpreadsheet,
  Users,
  GraduationCap,
  ArrowLeft
} from 'lucide-react';

// ─── helpers ─────────────────────────────────────────────────────────────────
const ALL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DAY_ABBR = { Monday: 'M', Tuesday: 'T', Wednesday: 'W', Thursday: 'T', Friday: 'F', Saturday: 'S', Sunday: 'S' };

function daysLabel(days = []) {
  if (!days || days.length === 0) return '—';
  const abbrs = days.map(d => DAY_ABBR[d] ?? d[0]);
  return abbrs.join('');
}

function getDayBadgeStyle(days = []) {
  const set = new Set(days);
  if (set.has('Monday') && set.has('Wednesday') && set.has('Friday')) {
    return 'bg-[#d2e4ff] text-[#0C447C]';
  }
  if (set.has('Tuesday') && set.has('Thursday')) {
    return 'bg-[#83f5c6]/60 text-[#006c4e]';
  }
  return 'bg-[#ffdeae] text-[#604100]';
}

// ─── 1. DASHBOARD VIEW ───────────────────────────────────────────────────────
function DashboardView({ navigateTo }) {
  const classes = useLiveQuery(() => db.classes.toArray()) || [];
  const students = useLiveQuery(() => db.students.toArray()) || [];
  const schedules = useLiveQuery(() => db.schedules.toArray()) || [];
  const attendance = useLiveQuery(() => db.attendance.toArray()) || [];

  const totalClasses = classes.length;
  const totalStudents = students.length;

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayDay = days[new Date().getDay()];
  const todaySchedules = schedules.filter(s => Array.isArray(s.days) ? s.days.includes(todayDay) : s.dayOfWeek === todayDay);

  const presentCount = attendance.filter(a => a.status === 1).length;
  const total = attendance.length;
  const attendanceRate = total > 0 ? ((presentCount / total) * 100).toFixed(1) : '0.0';

  const [gradingQueue, setGradingQueue] = useState([
    { id: 1, name: 'Physics Lab Reports (24)', checked: false },
    { id: 2, name: 'Math Quiz - Unit 3 (12)', checked: false }
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="headline-lg text-[#1A1A1A] font-bold">Dashboard</h1>
        <p className="body-md text-[#6B7280]">Welcome back, Teacher! Here is an overview of your classroom activity.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Classes', value: totalClasses, color: 'text-[#1A1A1A]' },
          { label: 'Total Students', value: totalStudents, color: 'text-[#1A1A1A]' },
          { label: "Today's Classes", value: todaySchedules.length, color: 'text-[#1A1A1A]' },
          { label: 'Attendance Rate', value: `${attendanceRate}%`, color: 'text-[#006c4e]' },
        ].map(card => (
          <div key={card.label} className="bg-white border-[0.5px] border-[#E5E7EB] rounded-xl p-4">
            <p className="label-sm text-[#6B7280] mb-1">{card.label}</p>
            <p className={`text-[24px] font-bold ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {/* Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          {/* Today's Schedule */}
          <div className="bg-white border-[0.5px] border-[#E5E7EB] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#E5E7EB] flex justify-between items-center bg-[#F9FAFB]">
              <h3 className="font-medium text-[#1A1A1A]">Today's Schedule</h3>
              <span className="label-md text-[#005ea4] font-medium">
                {todayDay}, {new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </span>
            </div>
            <div className="divide-y divide-[#E5E7EB]">
              {todaySchedules.length > 0 ? todaySchedules.map((item, idx) => (
                <div key={idx} onClick={() => navigateTo('/schedule')}
                  className="p-4 flex items-center justify-between hover:bg-[#F9FAFB] cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#d2e4ff] flex items-center justify-center text-[#0C447C]">
                      <span className="material-symbols-outlined">science</span>
                    </div>
                    <div>
                      <p className="body-md font-bold">{item.subjectName || 'Advanced Physics II'}</p>
                      <p className="label-md text-[#6B7280]">{item.sectionNumber || 'Section A'} • {item.subjectCode || 'PHYS 101'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="body-md font-medium">{item.startTime} — {item.endTime}</p>
                    <p className="label-sm text-[#6B7280] flex items-center justify-end gap-1">
                      <span className="material-symbols-outlined text-[14px]">location_on</span>
                      {item.room}
                    </p>
                  </div>
                </div>
              )) : (
                <div className="p-8 text-center text-[#6B7280]">No classes scheduled for today.</div>
              )}
            </div>
          </div>

        </div>

        <div className="space-y-4">
          <div className="bg-white border-[0.5px] border-[#E5E7EB] rounded-xl p-4">
            <h3 className="font-medium text-[#1A1A1A] mb-3">Attendance Trend</h3>
            <div className="h-32 w-full flex items-end gap-1 px-1">
              {[60, 75, 90, 85, 95].map((h, i) => (
                <div key={i} className={`flex-1 rounded-t ${i === 4 ? 'bg-[#005ea4]' : 'bg-[#d2e4ff]'}`} style={{ height: `${h}%` }}></div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[#6B7280]">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(d => <span key={d} className="label-sm">{d}</span>)}
            </div>
          </div>
          <div className="bg-white border-[0.5px] border-[#E5E7EB] rounded-xl p-4">
            <h3 className="font-medium text-[#1A1A1A] mb-3">Recent Alerts</h3>
            <div className="space-y-3">
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-[#EF4444] mt-2 shrink-0"></div>
                <div>
                  <p className="label-md font-bold">Missing Attendance</p>
                  <p className="label-sm text-[#6B7280]">Section A failed to log morning attendance on Friday.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-[#006c4e] mt-2 shrink-0"></div>
                <div>
                  <p className="label-md font-bold">System Seeding Successful</p>
                  <p className="label-sm text-[#6B7280]">Loaded 30 student rosters and 4 quizzes from DB.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 2. SCHEDULE SETTINGS MODAL ───────────────────────────────────────────────
function ScheduleSettingsModal({ schedule, onClose, onSaved, onDeleted }) {
  const [subjectName, setSubjectName] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [edpCode, setEdpCode] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [room, setRoom] = useState('');
  const [yearStanding, setYearStanding] = useState('');
  const [sectionNumber, setSectionNumber] = useState('');
  const [selectedDays, setSelectedDays] = useState([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!schedule) return;
    setSubjectName(schedule.subjectName || '');
    setSubjectCode(schedule.subjectCode || '');
    setEdpCode(schedule.edpCode || '');
    setStartTime(schedule.startTime || '');
    setEndTime(schedule.endTime || '');
    setRoom(schedule.room || '');
    setYearStanding(schedule.yearStanding || '');
    setSectionNumber(schedule.sectionNumber || '');
    const days = Array.isArray(schedule.days) ? schedule.days :
      (schedule.dayOfWeek ? [schedule.dayOfWeek] : []);
    setSelectedDays(days);
    setConfirmDelete(false);
  }, [schedule]);

  const toggleDay = (day) => {
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSave = async () => {
    if (!subjectName || !room || selectedDays.length === 0) return;
    setSaving(true);
    try {
      await scheduleRepository.update(schedule.id, {
        subjectName,
        subjectCode,
        edpCode,
        startTime,
        endTime,
        room,
        yearStanding,
        sectionNumber,
        days: selectedDays
      });
      if (onSaved) onSaved();
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await scheduleRepository.delete(schedule.id);
      if (onDeleted) onDeleted();
      onClose();
    } catch (e) {
      console.error(e);
    }
  };

  if (!schedule) return null;

  const YEAR_OPTIONS = ['1st', '2nd', '3rd', '4th', 'Other'];

  return (
    <div className="fixed inset-0 bg-[#313030]/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4"
      onClick={onClose}>
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl border border-[#E5E7EB] flex flex-col max-h-[90vh] modal-animate"
        onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB]">
          <h2 className="font-bold text-[18px] text-[#1A1A1A]">Edit Class Schedule</h2>
          <button className="text-[#6B7280] hover:text-[#1A1A1A] p-1 rounded-full hover:bg-[#f6f3f2]"
            onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Scrollable Area */}
        <div className="p-4 overflow-y-auto custom-scrollbar flex-1 space-y-4">
          {/* Day Toggles */}
          <div>
            <label className="block label-md font-bold text-[#1A1A1A] mb-2">Days of Week</label>
            <div className="flex gap-2">
              {ALL_DAYS.map(day => {
                const isSelected = selectedDays.includes(day);
                return (
                  <button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`w-10 h-10 rounded-full text-label-sm font-bold transition-all ${isSelected
                      ? 'bg-[#006c4e] text-white'
                      : 'border border-[#E5E7EB] text-[#6B7280] hover:border-[#005ea4] hover:text-[#005ea4]'
                      }`}
                  >
                    {DAY_ABBR[day]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subject Name */}
          <div>
            <label className="block label-md font-bold text-[#1A1A1A] mb-1">Subject Name</label>
            <input type="text" value={subjectName} onChange={e => setSubjectName(e.target.value)}
              className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
          </div>

          {/* Code, EDP, Room */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block label-md font-bold text-[#1A1A1A] mb-1">Subject Code</label>
              <input type="text" value={subjectCode} onChange={e => setSubjectCode(e.target.value)}
                className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
            </div>
            <div>
              <label className="block label-md font-bold text-[#1A1A1A] mb-1">EDP Code</label>
              <input type="text" value={edpCode} onChange={e => setEdpCode(e.target.value)}
                className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
            </div>
          </div>

          {/* Timings */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block label-md font-bold text-[#1A1A1A] mb-1">Time Start</label>
              <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)}
                className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
            </div>
            <div>
              <label className="block label-md font-bold text-[#1A1A1A] mb-1">Time End</label>
              <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)}
                className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
            </div>
          </div>

          {/* Room, Year level, Section */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block label-md font-bold text-[#1A1A1A] mb-1">Room / Address</label>
              <input type="text" value={room} onChange={e => setRoom(e.target.value)}
                className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
            </div>
            <div>
              <label className="block label-md font-bold text-[#1A1A1A] mb-1">Section Number</label>
              <input type="text" value={sectionNumber} onChange={e => setSectionNumber(e.target.value)}
                className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
            </div>
          </div>

          {/* Year standing */}
          <div>
            <label className="block label-md font-bold text-[#1A1A1A] mb-1">Year Standing</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {YEAR_OPTIONS.map(yr => (
                <button key={yr} onClick={() => setYearStanding(yr)}
                  className={`px-2 py-1 rounded-full label-sm font-bold border transition-colors ${yearStanding === yr
                    ? 'bg-[#005ea4] text-white border-[#005ea4]'
                    : 'border-[#E5E7EB] text-[#6B7280] hover:border-[#005ea4]'
                    }`}>
                  {yr}
                </button>
              ))}
            </div>
          </div>

          {/* Dangerous Zone */}
          <div className="border-t border-[#E5E7EB] pt-4 mt-6">
            {!confirmDelete ? (
              <button
                onClick={() => setConfirmDelete(true)}
                className="text-[#D64545] font-bold label-md flex items-center gap-1 hover:bg-[#ffdad6]/20 p-2 rounded-lg transition-colors w-full justify-center border border-[#ffdad6]"
              >
                <span className="material-symbols-outlined">delete</span>
                Delete schedule
              </button>
            ) : (
              <div className="bg-[#ffdad6]/40 border border-[#ff9c9c] p-4 rounded-xl space-y-3">
                <p className="body-md text-[#93000a] font-medium text-center">
                  Are you absolutely sure you want to delete this schedule? This will also remove all enrolled students, attendance logs, and scores.
                </p>
                <div className="flex gap-2">
                  <button onClick={() => setConfirmDelete(false)}
                    className="flex-1 bg-white border border-[#E5E7EB] label-md py-2 rounded-lg text-[#6B7280] hover:bg-[#eae7e7]">
                    No, Cancel
                  </button>
                  <button onClick={handleDelete}
                    className="flex-1 bg-[#D64545] label-md py-2 rounded-lg text-white font-bold hover:bg-[#ba1a1a]">
                    Yes, Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F9FAFB] border-t border-[#E5E7EB] flex justify-end gap-2">
          <button className="px-4 py-2 border border-[#E5E7EB] text-[#6B7280] rounded-lg label-md font-bold hover:bg-[#eae7e7]"
            onClick={onClose}>
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="px-6 py-2 bg-[#005ea4] text-white rounded-lg label-md font-bold shadow-sm hover:bg-[#004880] disabled:opacity-50">
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── 3. SCHEDULE VIEW ─────────────────────────────────────────────────────────
function ScheduleView({ onOpenAddStudentModal, navigateTo }) {
  const classes = useLiveQuery(() => db.classes.toArray()) || [];
  const schedules = useLiveQuery(() => db.schedules.toArray()) || [];

  const [dayFilter, setDayFilter] = useState('All');
  const [selectedSched, setSelectedSched] = useState(null); // for Detail modal
  const [detailOpen, setDetailOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  // Add Schedule form state
  const [form, setForm] = useState({
    subjectName: '', subjectCode: '', edpCode: '',
    startTime: '08:30', endTime: '09:45',
    room: '', yearStanding: '3rd', sectionNumber: 'SEC-01',
    selectedDays: []
  });
  const [addSaving, setAddSaving] = useState(false);

  const setF = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const toggleFormDay = (day) => {
    setForm(f => ({
      ...f,
      selectedDays: f.selectedDays.includes(day)
        ? f.selectedDays.filter(d => d !== day)
        : [...f.selectedDays, day]
    }));
  };

  // Filter
  const filteredSchedules = schedules.filter(s => {
    if (dayFilter === 'All') return true;
    const days = Array.isArray(s.days) ? s.days : (s.dayOfWeek ? [s.dayOfWeek] : []);
    if (dayFilter === 'Mon-Wed-Fri') return days.some(d => ['Monday', 'Wednesday', 'Friday'].includes(d));
    if (dayFilter === 'Tue-Thu') return days.some(d => ['Tuesday', 'Thursday'].includes(d));
    return true;
  });

  const handleAddSave = async () => {
    if (!form.subjectName || !form.room || form.selectedDays.length === 0) return;
    setAddSaving(true);
    try {
      let classId = classes[0]?.id;
      if (!classId) {
        classId = await classRepository.add({ name: 'Section A', grade: 'Grade 11', subject: form.subjectName });
      }
      await scheduleRepository.add({
        classId,
        subjectName: form.subjectName,
        subjectCode: form.subjectCode,
        edpCode: form.edpCode,
        days: form.selectedDays,
        startTime: form.startTime,
        endTime: form.endTime,
        room: form.room,
        yearStanding: form.yearStanding,
        sectionNumber: form.sectionNumber
      });
      // Reset form
      setForm({
        subjectName: '', subjectCode: '', edpCode: '', startTime: '08:30', endTime: '09:45',
        room: '', yearStanding: '3rd', sectionNumber: 'SEC-01', selectedDays: []
      });
      setAddOpen(false);
    } finally {
      setAddSaving(false);
    }
  };

  const openDetail = (sched) => {
    setSelectedSched(sched);
    setDetailOpen(true);
  };

  const openSettings = (sched) => {
    setDetailOpen(false);
    setSelectedSched(sched);
    setSettingsOpen(true);
  };

  const YEAR_OPTIONS = ['1st', '2nd', '3rd', '4th', 'Other'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="headline-lg text-[#1A1A1A] font-bold">Schedule</h1>
          <p className="body-md text-[#6B7280]">Manage your weekly class timetable and classroom allocations.</p>
        </div>

      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {['All', 'Mon-Wed-Fri', 'Tue-Thu'].map(f => (
            <button key={f} onClick={() => setDayFilter(f)}
              className={`px-4 py-2 rounded-full label-md transition-colors ${dayFilter === f ? 'bg-[#005ea4] text-white' : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#f6f3f2]'
                }`}>
              {f === 'All' ? 'All Classes' : f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[#6B7280]">
          <span className="label-md">Academic Term: Spring 2026</span>
          <span className="material-symbols-outlined">filter_list</span>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
        {filteredSchedules.map(item => {
          const days = Array.isArray(item.days) ? item.days : (item.dayOfWeek ? [item.dayOfWeek] : []);
          const badgeStyle = getDayBadgeStyle(days);
          return (
            <div key={item.id} onClick={() => openDetail(item)}
              className="schedule-card bg-white p-4 rounded-xl flex flex-col gap-4 border border-[#E5E7EB] cursor-pointer hover:border-[#005ea4] hover:bg-[#F9FAFB] transition-all duration-200">
              <div className="flex justify-between items-start">
                <div className={`${badgeStyle} px-2 py-1 rounded text-[11px] font-bold`}>
                  {daysLabel(days)}
                </div>
                <button className="text-[#6B7280] hover:text-[#005ea4] p-1"
                  onClick={e => { e.stopPropagation(); openSettings(item); }}>
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
              <div>
                <h3 className="font-medium text-[16px] text-[#1A1A1A] mb-1">{item.subjectName || 'Untitled Subject'}</h3>
                <p className="label-sm text-[#6B7280]">
                  {item.subjectCode || '—'} • EDP {item.edpCode || '—'}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-auto pt-3 border-t border-[#E5E7EB]">
                <div className="flex items-center gap-1 text-[#6B7280]">
                  <span className="material-symbols-outlined text-[16px]">schedule</span>
                  <span className="label-sm">{item.startTime} - {item.endTime}</span>
                </div>
                <div className="flex items-center gap-1 text-[#6B7280]">
                  <span className="material-symbols-outlined text-[16px]">location_on</span>
                  <span className="label-sm truncate">{item.room}</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Add placeholder card */}
        <button onClick={() => setAddOpen(true)}
          className="border-2 border-dashed border-[#E5E7EB] rounded-xl p-4 flex flex-col items-center justify-center gap-2 text-[#6B7280] hover:bg-[#f6f3f2] hover:border-[#005ea4] transition-all group min-h-[150px]">
          <span className="material-symbols-outlined text-[32px] group-hover:text-[#005ea4]">add_circle</span>
          <span className="label-md">Add New Schedule</span>
        </button>
      </div>

      {/* ── ADD SCHEDULE MODAL ── */}
      {addOpen && (
        <div className="fixed inset-0 bg-[#313030]/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={() => setAddOpen(false)}>
          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl overflow-hidden border border-[#E5E7EB] flex flex-col max-h-[90vh] modal-animate"
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB]">
              <h2 className="font-bold text-[18px] text-[#1A1A1A]">Add New Schedule</h2>
              <button className="text-[#6B7280] hover:text-[#1A1A1A] p-1 rounded-full hover:bg-[#f6f3f2]"
                onClick={() => setAddOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-4 overflow-y-auto custom-scrollbar space-y-4">
              {/* Subject Name */}
              <div>
                <label className="block label-md font-bold text-[#1A1A1A] mb-1">Subject Name</label>
                <input type="text" value={form.subjectName} onChange={e => setF('subjectName', e.target.value)}
                  placeholder="e.g. Advanced Physics II"
                  className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
              </div>
              {/* Subject Code + EDP */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block label-md font-bold text-[#1A1A1A] mb-1">Subject Code</label>
                  <input type="text" value={form.subjectCode} onChange={e => setF('subjectCode', e.target.value)}
                    placeholder="PHYS 101"
                    className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
                </div>
                <div>
                  <label className="block label-md font-bold text-[#1A1A1A] mb-1">EDP Code</label>
                  <input type="text" value={form.edpCode} onChange={e => setF('edpCode', e.target.value)}
                    placeholder="1105"
                    className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
                </div>
              </div>

              {/* Days selection */}
              <div>
                <label className="block label-md font-bold text-[#1A1A1A] mb-2">Days of Week</label>
                <div className="flex gap-2">
                  {ALL_DAYS.map(day => {
                    const sel = form.selectedDays.includes(day);
                    return (
                      <button key={day} onClick={() => toggleFormDay(day)}
                        className={`w-10 h-10 rounded-full text-label-sm font-bold transition-all ${sel ? 'bg-[#005ea4] text-white' : 'border border-[#E5E7EB] text-[#6B7280] hover:border-[#005ea4]'
                          }`}>
                        {DAY_ABBR[day]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Timings */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block label-md font-bold text-[#1A1A1A] mb-1">Time Start</label>
                  <input type="time" value={form.startTime} onChange={e => setF('startTime', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
                </div>
                <div>
                  <label className="block label-md font-bold text-[#1A1A1A] mb-1">Time End</label>
                  <input type="time" value={form.endTime} onChange={e => setF('endTime', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
                </div>
              </div>

              {/* Room Address, Year Standing, Section Number */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block label-md font-bold text-[#1A1A1A] mb-1">Room / Address</label>
                  <input type="text" value={form.room} onChange={e => setF('room', e.target.value)}
                    placeholder="Room 402"
                    className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
                </div>
                <div>
                  <label className="block label-md font-bold text-[#1A1A1A] mb-1">Section Number</label>
                  <input type="text" value={form.sectionNumber} onChange={e => setF('sectionNumber', e.target.value)}
                    placeholder="SEC-01"
                    className="w-full border border-[#E5E7EB] rounded-lg body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none" />
                </div>
              </div>

              <div>
                <label className="block label-md font-bold text-[#1A1A1A] mb-1">Year Standing</label>
                <div className="flex gap-2 flex-wrap">
                  {YEAR_OPTIONS.map(yr => (
                    <button key={yr} onClick={() => setF('yearStanding', yr)}
                      className={`px-3 py-1 rounded-full label-sm font-bold border transition-colors ${form.yearStanding === yr
                        ? 'bg-[#005ea4] text-white border-[#005ea4]'
                        : 'border-[#E5E7EB] text-[#6B7280] hover:border-[#005ea4]'
                        }`}>
                      {yr}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F9FAFB] flex justify-end gap-2 border-t border-[#E5E7EB]">
              <button className="px-4 py-2 border border-[#E5E7EB] text-[#6B7280] rounded-lg label-md font-bold hover:bg-[#eae7e7]"
                onClick={() => setAddOpen(false)}>
                Cancel
              </button>
              <button onClick={handleAddSave} disabled={addSaving}
                className="px-6 py-2 bg-[#005ea4] text-white rounded-lg label-md font-bold shadow-sm hover:bg-[#004880] disabled:opacity-50">
                {addSaving ? 'Adding...' : 'Add schedule'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── SCHEDULE DETAIL MODAL ── */}
      {detailOpen && selectedSched && (
        <div className="fixed inset-0 bg-[#313030]/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={() => setDetailOpen(false)}>
          <div className="bg-white w-full max-w-[420px] rounded-xl shadow-xl border border-[#E5E7EB] modal-animate"
            onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="p-4 border-b border-[#E5E7EB] relative">
              <button className="absolute right-4 top-4 text-[#6B7280] hover:text-[#1A1A1A] p-1 rounded-full hover:bg-[#f6f3f2]"
                onClick={() => setDetailOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
              <h2 className="font-bold text-[18px] pr-8">{selectedSched.subjectName || 'Schedule'}</h2>
              <p className="label-sm text-[#6B7280] mt-1">
                {selectedSched.subjectCode} • EDP {selectedSched.edpCode} •{' '}
                {selectedSched.startTime} – {selectedSched.endTime} •{' '}
                {daysLabel(Array.isArray(selectedSched.days) ? selectedSched.days : [selectedSched.dayOfWeek])} •{' '}
                {selectedSched.room}
              </p>
            </div>
            {/* Action Grid */}
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: 'check_circle', label: 'Attendance', onClick: () => { setDetailOpen(false); navigateTo(`/schedule/${selectedSched.id}/attendance`); } },
                  { icon: 'edit_note', label: 'Record score', onClick: () => { setDetailOpen(false); navigateTo(`/schedule/${selectedSched.id}/scores`); } },
                  { icon: 'person_add', label: 'Add student', onClick: () => { setDetailOpen(false); onOpenAddStudentModal(selectedSched.id); } },
                  { icon: 'group', label: 'Manage class', onClick: () => { setDetailOpen(false); navigateTo(`/schedule/${selectedSched.id}/manage`); } },
                  { icon: 'settings', label: 'Schedule settings', onClick: () => openSettings(selectedSched) },
                ].map((btn, idx) => (
                  <button key={btn.label} onClick={btn.onClick}
                    className={`flex flex-col items-center justify-center gap-1 p-4 border border-[#E5E7EB] rounded-lg hover:bg-[#f6f3f2] transition-colors group ${idx === 4 ? 'col-span-2' : ''}`}>
                    <span className="material-symbols-outlined text-[#005ea4]">{btn.icon}</span>
                    <span className="label-md font-medium text-[#005ea4]">{btn.label}</span>
                  </button>
                ))}
              </div>
              {/* Attendance list — full-width row */}
              <button onClick={() => { setDetailOpen(false); navigateTo(`/schedule/${selectedSched.id}/attendance-list`); }}
                className="w-full flex items-center justify-center gap-2 p-3 border border-[#E5E7EB] rounded-lg hover:bg-[#f6f3f2] transition-colors text-[#005ea4] font-medium">
                <span className="material-symbols-outlined">history</span>
                <span className="label-md">Attendance list</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── SCHEDULE SETTINGS MODAL ── */}
      {settingsOpen && selectedSched && (
        <ScheduleSettingsModal
          schedule={selectedSched}
          onClose={() => { setSettingsOpen(false); setSelectedSched(null); }}
          onSaved={() => { }}
          onDeleted={() => { }}
        />
      )}
    </div>
  );
}

// ─── 4. ATTENDANCE VIEW (ZERO-SCROLL GRID) ───────────────────────────────────
function AttendanceView({ isMaximized, toggleMaximize, navigateTo }) {
  const { scheduleId } = useParams();
  const schedule = useLiveQuery(() => db.schedules.get(Number(scheduleId)), [scheduleId]);
  const students = useLiveQuery(() => db.students.where('scheduleId').equals(Number(scheduleId)).toArray(), [scheduleId]) || [];

  const [attendanceStates, setAttendanceStates] = useState({});
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [activityLogs, setActivityLogs] = useState([]);
  const [currentDate, setCurrentDate] = useState('');
  const gridContainerRef = useRef(null);
  const [gridCols, setGridCols] = useState(6);
  const [gridRows, setGridRows] = useState(5);
  const [cardFontSize, setCardFontSize] = useState(14);

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  useEffect(() => {
    if (students.length > 0) {
      setAttendanceStates(Object.fromEntries(students.map(s => [s.id, 0])));
    }
  }, [students]);

  useEffect(() => {
    if (!gridContainerRef.current) return;
    const handleResize = () => {
      const { clientWidth: w, clientHeight: h } = gridContainerRef.current;
      const cols = w < h ? 5 : 6;
      const rows = Math.ceil(students.length / cols);
      setGridCols(cols);
      setGridRows(rows);
      setCardFontSize(Math.max(11, Math.min(18, (h / rows) * 0.16)));
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(gridContainerRef.current);
    handleResize();
    return () => ro.disconnect();
  }, [students]);

  const toggleState = (studentId, name) => {
    const cur = attendanceStates[studentId] || 0;
    const next = (cur + 1) % 3;
    setAttendanceStates(p => ({ ...p, [studentId]: next }));
    const statusText = next === 1 ? 'Present' : next === 2 ? 'Absent' : 'Unmarked';
    setActivityLogs(p => [{ studentName: name, status: statusText, time: new Date().toLocaleTimeString() }, ...p]);
  };

  const resetAll = () => {
    setAttendanceStates(Object.fromEntries(students.map(s => [s.id, 0])));
    setActivityLogs([]);
  };

  const handleSave = async () => {
    const today = new Date().toISOString().split('T')[0];
    await attendanceRepository.bulkSave(
      Object.keys(attendanceStates).map(sid => ({
        studentId: Number(sid),
        date: today,
        status: attendanceStates[sid],
        remarks: attendanceStates[sid] === 2 ? 'Logged via portal' : ''
      }))
    );
    alert('Attendance saved!');
  };

  const presentCount = Object.values(attendanceStates).filter(s => s === 1).length;
  const absentCount = Object.values(attendanceStates).filter(s => s === 2).length;

  return (
    <div className="flex flex-col h-[calc(100vh-32px)] overflow-hidden">
      {/* Top bar */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-[#E5E7EB] bg-white shrink-0 z-40">
        <div className="flex items-center gap-6">
          <button onClick={() => navigateTo('/schedule')} className="p-1.5 hover:bg-[#f6f3f2] rounded-full text-[#6B7280] flex items-center justify-center">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <span className="label-sm text-[#6B7280]">
              {schedule ? `${schedule.subjectCode} · ${daysLabel(schedule.days)} · ${schedule.startTime}-${schedule.endTime} · ${schedule.room}` : 'Loading...'}
            </span>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-[16px] text-[#1A1A1A]">{schedule?.subjectName || 'Current Session'}</h2>
            </div>
          </div>
          <div className="h-8 w-px bg-[#E5E7EB]"></div>
          <div className="flex items-center gap-4">
            <div className="bg-[#005ea4]/10 text-[#005ea4] px-4 py-1 rounded-full">
              <span className="label-md font-bold">{presentCount}/{students.length} Present</span>
            </div>
            <p className="label-md text-[#6B7280]">{currentDate}</p>
            <button onClick={() => navigateTo(`/schedule/${scheduleId}/attendance-list`)}
              className="flex items-center gap-1 px-3 py-2 hover:bg-[#f6f3f2] rounded-lg text-[#6B7280]">
              <span className="material-symbols-outlined text-[20px]">history</span>
              <span className="label-md">History</span>
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => {
            const text = students.map(s => {
              const st = attendanceStates[s.id] === 1 ? 'Present' : attendanceStates[s.id] === 2 ? 'Absent' : 'Unmarked';
              return `${s.lastName}, ${s.firstName}\t${st}`;
            }).join('\n');
            navigator.clipboard.writeText(text);
            alert('Copied!');
          }} className="flex items-center gap-1 px-3 py-2 hover:bg-[#f6f3f2] rounded-lg text-[#6B7280]">
            <span className="material-symbols-outlined text-[20px]">content_copy</span>
            <span className="label-md">Copy Attendance</span>
          </button>
          <button onClick={toggleMaximize}
            className="w-10 h-10 flex items-center justify-center hover:bg-[#f6f3f2] rounded-lg text-[#6B7280]">
            <span className="material-symbols-outlined">{isMaximized ? 'fullscreen_exit' : 'fullscreen'}</span>
          </button>
          <button onClick={() => setLogModalOpen(true)}
            className="bg-[#005ea4] text-white px-4 py-2 rounded-lg label-md font-bold">
            Attendance log
          </button>
        </div>
      </header>

      {/* Grid */}
      <div className="flex-1 overflow-hidden p-4" ref={gridContainerRef}>
        {students.length > 0 ? (
          <div className="grid gap-2 h-full w-full"
            style={{ gridTemplateColumns: `repeat(${gridCols},1fr)`, gridTemplateRows: `repeat(${gridRows},1fr)` }}>
            {students.map(student => {
              const st = attendanceStates[student.id] || 0;
              const cls = st === 1 ? 'state-present' : st === 2 ? 'state-absent' : 'state-unmarked';
              return (
                <div key={student.id}
                  onClick={() => toggleState(student.id, `${student.lastName}, ${student.firstName}`)}
                  className={`student-card rounded-lg ${cls} cursor-pointer`}
                  style={{ fontSize: `${cardFontSize}px` }}>
                  <span className="font-bold uppercase tracking-tight text-center truncate max-w-[95%]">
                    {student.lastName}, {student.firstName}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-[#6B7280] body-md">
            No students enrolled in this schedule yet. Click back and manage students to add them.
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="h-16 px-6 bg-white border-t border-[#E5E7EB] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#1D9E75]"></span>
          <span className="label-md text-[#6B7280]"><span className="font-bold text-[#1A1A1A]">{presentCount}</span> of {students.length} Present</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={resetAll}
            className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-[#6B7280] label-md hover:bg-[#f6f3f2]">
            Reset Attendance
          </button>
          <button onClick={handleSave}
            className="bg-[#005ea4] text-white px-6 py-2 rounded-lg label-md font-bold shadow-sm hover:bg-[#004880]">
            Save Attendance
          </button>
        </div>
      </footer>

      {/* Activity Log Modal */}
      {logModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-xl shadow-lg flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between bg-[#F9FAFB]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#005ea4]">receipt_long</span>
                <h3 className="font-bold text-[16px]">Attendance Activity Log</h3>
              </div>
              <button className="p-1 hover:bg-[#f6f3f2] rounded-full text-[#6B7280]" onClick={() => setLogModalOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="flex justify-between items-start">
                <p className="text-[#6B7280] body-md max-w-xl">Session activity log — clears on reset.</p>
                <div className="flex gap-2">
                  {[['Present', presentCount, '#1D9E75'], ['Absent', absentCount, '#D64545']].map(([lbl, cnt, clr]) => (
                    <div key={lbl} className="bg-white border border-[#E5E7EB] px-4 py-2 rounded-xl flex flex-col items-center min-w-[100px]">
                      <span className="label-sm text-[#6B7280] uppercase">{lbl}</span>
                      <span className="text-[22px] font-bold" style={{ color: clr }}>{cnt}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border border-[#E5E7EB] rounded-xl overflow-hidden">
                <div className="grid grid-cols-[60px_1fr_120px_100px] gap-4 px-6 py-3 bg-[#F9FAFB] border-b border-[#E5E7EB]">
                  {['#', 'STUDENT NAME', 'STATUS', 'TIME'].map(h => (
                    <span key={h} className="label-md text-[#6B7280] font-bold">{h}</span>
                  ))}
                </div>
                <div className="divide-y divide-[#E5E7EB] px-6 max-h-[300px] overflow-y-auto custom-scrollbar">
                  {activityLogs.length > 0 ? activityLogs.map((log, idx) => (
                    <div key={idx} className="grid grid-cols-[60px_1fr_120px_100px] gap-4 py-3 items-center">
                      <span className="body-md text-[#6B7280]">{activityLogs.length - idx}</span>
                      <span className="body-md font-medium">{log.studentName}</span>
                      <span className={`label-sm font-bold px-2 py-0.5 rounded-full inline-block text-center max-w-[80px] ${log.status === 'Present' ? 'bg-[#83f5c6]/20 text-[#006c4e]' : 'bg-[#ffdad6] text-[#93000a]'
                        }`}>{log.status}</span>
                      <span className="body-md text-[#6B7280] text-right">{log.time}</span>
                    </div>
                  )) : (
                    <div className="py-12 text-center text-[#6B7280] body-md">No activity yet.</div>
                  )}
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-[#E5E7EB] bg-[#F9FAFB] flex justify-end">
              <button onClick={() => {
                const txt = activityLogs.map((l, i) => `${activityLogs.length - i}\t${l.studentName}\t${l.status}\t${l.time}`).join('\n');
                navigator.clipboard.writeText(txt);
                alert('Log copied!');
              }} className="border border-[#E5E7EB] bg-white label-md px-4 py-2 rounded-lg hover:bg-[#f6f3f2] flex items-center gap-1">
                <span className="material-symbols-outlined text-[18px]">content_copy</span>
                Copy Activity Log
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 5. ATTENDANCE LIST (MATRIX) ─────────────────────────────────────────────
function AttendanceListView() {
  const { scheduleId } = useParams();
  const navigate = useNavigate();
  const schedule = useLiveQuery(() => db.schedules.get(Number(scheduleId)), [scheduleId]);
  const students = useLiveQuery(() => db.students.where('scheduleId').equals(Number(scheduleId)).toArray(), [scheduleId]) || [];
  const attendance = useLiveQuery(() => db.attendance.toArray()) || [];
  const dates = ['2026-06-23', '2026-06-25', '2026-06-27', '2026-06-29'];

  const getStatus = (studentId, date) => {
    const r = attendance.find(a => a.studentId === studentId && a.date === date);
    if (!r) return '–';
    return r.status === 1 ? '1' : r.status === 2 ? 'A' : '–';
  };

  const copyColumn = (date) => {
    const text = students.map(s => {
      const st = getStatus(s.id, date);
      return `${s.lastName}, ${s.firstName}\t${st === '1' ? 'Present' : st === 'A' ? 'Absent' : 'No Record'}`;
    }).join('\n');
    navigator.clipboard.writeText(text);
    alert(`Copied attendance for ${date}`);
  };

  return (
    <div className="space-y-6 h-[calc(100vh-64px)] flex flex-col overflow-hidden">
      <section className="bg-white rounded-xl border border-[#E5E7EB] p-6 shrink-0">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/schedule')} className="p-1.5 hover:bg-[#f6f3f2] rounded-full text-[#6B7280] flex items-center justify-center">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h3 className="text-[22px] font-medium text-[#1A1A1A]">Attendance Registry</h3>
              <p className="label-md text-[#6B7280] mt-1">
                {schedule ? `${schedule.subjectName} · ${schedule.subjectCode} · EDP ${schedule.edpCode} · ${schedule.startTime}–${schedule.endTime} · ${daysLabel(schedule.days)} · ${schedule.room}` : 'Loading...'}
              </p>
            </div>
          </div>
          <div className="flex bg-[#f6f3f2] p-1 rounded-lg border border-[#E5E7EB]">
            <button className="px-4 py-1.5 label-md text-[#6B7280]">All Dates</button>
            <button className="px-4 py-1.5 label-md bg-white text-[#005ea4] shadow-sm rounded-md font-bold">This Month</button>
            <button className="px-4 py-1.5 label-md text-[#6B7280]">Last 30 Days</button>
          </div>
        </div>
      </section>
      <section className="flex-1 bg-white rounded-xl border border-[#E5E7EB] overflow-hidden flex flex-col">
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 z-20 bg-white">
              <tr className="h-20 border-b border-[#E5E7EB]">
                <th className="sticky-col min-w-[240px] px-6 text-left label-md text-[#6B7280] border-r border-[#E5E7EB]">Student Name</th>
                {dates.map(date => (
                  <th key={date} className="min-w-[100px] text-center border-r border-[#E5E7EB] p-2 bg-[#F9FAFB]">
                    <div className="label-sm text-[#6B7280]">{date}</div>
                    <button onClick={() => copyColumn(date)}
                      className="mt-1 text-[10px] bg-[#83f5c6]/30 text-[#007151] px-2 py-0.5 rounded-full font-bold hover:bg-[#83f5c6]/60">
                      Copy
                    </button>
                  </th>
                ))}
                <th className="min-w-[100px] border-r border-[#E5E7EB] bg-[#f6f3f2]"></th>
                <th className="min-w-[100px] border-r border-[#E5E7EB] bg-[#f6f3f2]"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {students.length > 0 ? (
                students.map(student => (
                  <tr key={student.id} className="group hover:bg-white">
                    <td className="sticky-col px-6 py-3 border-r border-[#E5E7EB] body-md text-[#1A1A1A] group-hover:bg-[#f6f3f2] font-medium">
                      {student.lastName}, {student.firstName}
                    </td>
                    {dates.map(date => {
                      const st = getStatus(student.id, date);
                      return (
                        <td key={date} className="text-center p-3 border-r border-[#E5E7EB]">
                          <span className={st === 'A' ? 'text-[#ba1a1a] font-extrabold bg-[#ffdad6] px-2 py-1 rounded text-xs' :
                            st === '–' ? 'text-[#717783]' : 'text-[#005ea4] font-medium'}>
                            {st}
                          </span>
                        </td>
                      );
                    })}
                    <td className="border-r border-[#E5E7EB] bg-[#f6f3f2]"></td>
                    <td className="border-r border-[#E5E7EB] bg-[#f6f3f2]"></td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={dates.length + 3} className="p-8 text-center text-[#6B7280] body-md">
                    No students enrolled in this class.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="h-12 border-t border-[#E5E7EB] bg-[#F9FAFB] px-6 flex items-center justify-between shrink-0">
          <div className="flex gap-6 items-center label-sm text-[#6B7280]">
            {[['#005ea4', 'Present (1)'], ['#EF4444', 'Absent (A)'], ['#717783', 'No Record (–)']].map(([c, l]) => (
              <div key={l} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c }}></span>
                {l}
              </div>
            ))}
          </div>
          <div className="label-sm text-[#6B7280]">{students.length} students · {dates.length} sessions</div>
        </div>
      </section>
    </div>
  );
}

// ─── 6. RECORD SCORE VIEW ────────────────────────────────────────────────────
function RecordScoreView() {
  const { scheduleId } = useParams();
  const navigate = useNavigate();
  const schedule = useLiveQuery(() => db.schedules.get(Number(scheduleId)), [scheduleId]);
  const students = useLiveQuery(() => db.students.where('scheduleId').equals(Number(scheduleId)).toArray(), [scheduleId]) || [];
  const scores = useLiveQuery(() => db.scores.toArray()) || [];
  const [term, setTerm] = useState('Prelim');
  const [activeTab, setActiveTab] = useState('Quiz');
  const [editingScores, setEditingScores] = useState({});

  const quizzes = [
    { name: 'Chapter 1 Quiz', maxScore: 20, code: 'QUIZ 1', desc: 'Basic Network Topologies' },
    { name: 'Kinematics', maxScore: 50, code: 'QUIZ 2', desc: 'Linear Physics fundamentals' },
    { name: 'Vector Analysis', maxScore: 30, code: 'QUIZ 3', desc: 'Vector operations & planes' },
    { name: 'Force Diagrams', maxScore: 25, code: 'QUIZ 4', desc: 'Newtonian models' }
  ];

  useEffect(() => {
    if (scores.length > 0) {
      setEditingScores(Object.fromEntries(scores.map(s => [`${s.studentId}-${s.assessmentName}`, s.score])));
    }
  }, [scores]);

  const handleScoreChange = (studentId, name, maxScore, val) => {
    let n = parseInt(val.split('/')[0].trim(), 10);
    if (isNaN(n)) n = 0;
    n = Math.max(0, Math.min(maxScore, n));
    setEditingScores(p => ({ ...p, [`${studentId}-${name}`]: n }));
  };

  const handleSave = async () => {
    const today = new Date().toISOString().split('T')[0];
    const records = students.flatMap(student =>
      quizzes.map(quiz => ({
        studentId: student.id,
        assessmentName: quiz.name,
        score: editingScores[`${student.id}-${quiz.name}`] ?? 0,
        maxScore: quiz.maxScore,
        date: today
      }))
    );
    await scoreRepository.bulkAdd(records);
    alert('Grades saved!');
  };

  return (
    <div className="space-y-6 h-[calc(100vh-64px)] flex flex-col overflow-hidden">
      <header className="flex justify-between items-center bg-white border-b border-[#E5E7EB] py-2 shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/schedule')} className="p-1.5 hover:bg-[#f6f3f2] rounded-full text-[#6B7280] flex items-center justify-center">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h2 className="font-bold text-[22px] text-[#005ea4]">Record scores</h2>
            <div className="flex items-center gap-2">
              <span className="label-sm text-[#6B7280]">{schedule?.subjectName || 'Loading...'}</span>
              <div className="relative inline-block">
                <select value={term} onChange={e => setTerm(e.target.value)}
                  className="bg-transparent border-none p-0 pr-6 text-[13px] font-bold text-[#005ea4] cursor-pointer focus:ring-0 appearance-none">
                  {['Prelim', 'Midterm', 'Finals'].map(t => <option key={t}>{t}</option>)}
                </select>
                <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-sm pointer-events-none text-[#005ea4]">expand_more</span>
              </div>
            </div>
          </div>
        </div>
        <button onClick={handleSave} className="bg-[#006c4e] text-white px-4 py-2 rounded-lg label-md font-bold flex items-center gap-1 hover:opacity-90">
          <span className="material-symbols-outlined text-sm">save</span> Save scores
        </button>
      </header>

      <section className="bg-white flex items-center gap-4 border-b border-[#E5E7EB] shrink-0">
        {['Quiz', 'Assignment', 'Graded Activity', 'Oral Participation', 'Exam'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-1 px-4 py-3 label-md border-b-2 font-bold transition-all ${activeTab === tab ? 'border-[#006c4e] text-[#006c4e]' : 'border-transparent text-[#6B7280] hover:bg-[#f6f3f2]'
              }`}>
            <span className="material-symbols-outlined text-sm">{tab === 'Quiz' ? 'quiz' : tab === 'Assignment' ? 'assignment' : 'edit_document'}</span>
            {tab}
          </button>
        ))}
      </section>

      <section className="flex-1 overflow-auto custom-scrollbar bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
        <table className="w-full border-collapse table-fixed">
          <thead>
            <tr className="bg-white h-24 border-b border-[#E5E7EB]">
              <th className="frozen-column px-4 text-left label-md text-[#6B7280] w-[240px]">Student Name</th>
              {quizzes.map(quiz => (
                <th key={quiz.name} className="w-56 px-4 py-2 border-r border-[#E5E7EB] group relative bg-white">
                  <button onClick={() => {
                    const list = students.map(s => `${s.lastName}, ${s.firstName}\t${editingScores[`${s.id}-${quiz.name}`] ?? 0}`).join('\n');
                    navigator.clipboard.writeText(list);
                  }} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-sm text-[#6B7280]">content_copy</span>
                  </button>
                  <div className="flex flex-col items-start gap-1">
                    <span className="bg-[#83f5c6]/30 text-[#007151] text-[10px] px-2 py-0.5 rounded-full font-bold">{quiz.code}</span>
                    <span className="font-bold text-[14px]">{quiz.name}</span>
                    <span className="label-sm text-[#6B7280] truncate w-full">{quiz.desc}</span>
                    <div className="flex items-center gap-1">
                      <span className="label-sm text-[#6B7280]">Max:</span>
                      <span className="label-sm font-bold">{quiz.maxScore}</span>
                    </div>
                  </div>
                </th>
              ))}
              <th className="w-24 px-4 py-2 bg-white"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] bg-white">
            {students.length > 0 ? (
              students.map(student => (
                <tr key={student.id} className="h-12 hover:bg-[#f6f3f2] group">
                  <td className="frozen-column px-4 font-bold text-[14px] text-[#005ea4] group-hover:bg-[#f6f3f2]">
                    {student.lastName}, {student.firstName}
                  </td>
                  {quizzes.map(quiz => {
                    const key = `${student.id}-${quiz.name}`;
                    const val = editingScores[key] ?? 0;
                    return (
                      <td key={quiz.name} className="px-4 border-r border-[#E5E7EB]">
                        <input type="text" defaultValue={`${val} / ${quiz.maxScore}`}
                          onFocus={e => { e.target.value = String(val); }}
                          onBlur={e => {
                            handleScoreChange(student.id, quiz.name, quiz.maxScore, e.target.value);
                            e.target.value = `${editingScores[key] ?? 0} / ${quiz.maxScore}`;
                          }}
                          className={`w-full bg-transparent border-none text-center focus:ring-1 focus:ring-[#006c4e] rounded ${val === 0 ? 'text-[#EF4444] font-bold' : 'text-[#1A1A1A]'}`} />
                      </td>
                    );
                  })}
                  <td className="bg-[#F9FAFB]"></td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={quizzes.length + 2} className="p-8 text-center text-[#6B7280] body-md">
                  No students enrolled in this class.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <footer className="h-16 bg-white border-t border-[#E5E7EB] flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-1 text-[#6B7280]">
          <span className="material-symbols-outlined">group</span>
          <span className="body-md">{students.length} students enrolled</span>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setEditingScores({})}
            className="px-4 py-2 border border-[#E5E7EB] text-[#6B7280] rounded-lg label-md hover:bg-[#f6f3f2]">
            Cancel
          </button>
          <button onClick={handleSave}
            className="bg-[#005ea4] text-white px-6 py-2 rounded-lg label-md font-bold shadow-sm hover:bg-[#004880]">
            Save scores
          </button>
        </div>
      </footer>
    </div>
  );
}

// ─── 7. MANAGE CLASS VIEW ────────────────────────────────────────────────────
function ManageClassView({ onOpenAddStudentModal }) {
  const { scheduleId } = useParams();
  const navigate = useNavigate();
  const schedule = useLiveQuery(() => db.schedules.get(Number(scheduleId)), [scheduleId]);
  const students = useLiveQuery(() => db.students.where('scheduleId').equals(Number(scheduleId)).toArray(), [scheduleId]) || [];
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [transferStudent, setTransferStudent] = useState(null);
  const [transferClass, setTransferClass] = useState('PHYS 101 - Section B');
  const itemsPerPage = 100;

  const filtered = students.filter(s =>
    `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    String(s.rollNumber).includes(searchTerm)
  );
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleDelete = async (id) => {
    if (confirm('Remove this student? All their attendance and scores will be deleted.')) {
      await studentRepository.delete(id);
    }
  };

  const getInitials = (first, last) => `${first[0]}${last[0]}`.toUpperCase();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/schedule')} className="p-1.5 hover:bg-[#f6f3f2] rounded-full text-[#6B7280] flex items-center justify-center">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-bold text-[22px] text-[#1A1A1A] mb-1">Manage Class</h1>
            <div className="flex flex-wrap items-center gap-x-4 text-[#6B7280] text-[13px]">
              <span className="text-[#005ea4] font-bold">{schedule?.subjectName}</span>
              <span>•</span><span>{schedule?.subjectCode}</span><span>•</span><span>EDP {schedule?.edpCode}</span>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-3 flex items-center gap-4">
          <div className="bg-[#d2e4ff] w-10 h-10 rounded-lg flex items-center justify-center text-[#0C447C]">
            <span className="material-symbols-outlined">group</span>
          </div>
          <div>
            <p className="label-sm text-[#6B7280] uppercase tracking-widest font-bold">Total Enrolled</p>
            <p className="font-medium text-[#1A1A1A]">{students.length} Students</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm">
        {/* Controls */}
        <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between bg-[#F9FAFB]">
          <div className="relative w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280] text-[20px]">search</span>
            <input type="text" value={searchTerm}
              onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg body-md focus:ring-2 focus:ring-[#005ea4]/20 focus:border-[#005ea4] outline-none"
              placeholder="Search students..." />
          </div>
          <div className="flex gap-2">
            <button onClick={() => onOpenAddStudentModal(Number(scheduleId))}
              className="flex items-center gap-1 px-4 py-2 bg-[#005ea4] text-white rounded-lg label-md font-bold hover:opacity-90 active:scale-95">
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              Add Student
            </button>
            <button className="flex items-center gap-1 px-3 py-2 border border-[#E5E7EB] rounded-lg label-md hover:bg-[#f6f3f2] text-[#6B7280]">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#f6f3f2] border-b border-[#E5E7EB]">
                {['#', 'Student ID', 'Full Name', 'Course', 'Year Level', 'Contact', 'Email', 'Actions'].map((h, i) => (
                  <th key={h} className={`px-4 py-3 text-left label-md text-[#6B7280] uppercase tracking-wider ${i === 0 ? 'w-16' : i === 7 ? 'text-right w-32' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {paginated.length > 0 ? paginated.map((s, idx) => (
                <tr key={s.id} className="hover:bg-[#F9FAFB]">
                  <td className="px-4 py-4 label-md text-[#6B7280]">{String((currentPage - 1) * itemsPerPage + idx + 1).padStart(2, '0')}</td>
                  <td className="px-4 py-4 font-bold text-[14px] text-[#005ea4]">2026-00{s.rollNumber}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#d2e4ff] text-[#0C447C] flex items-center justify-center font-bold text-[10px]">
                        {getInitials(s.firstName, s.lastName)}
                      </div>
                      <span className="body-md font-medium">{s.lastName}, {s.firstName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 body-md">{s.course}</td>
                  <td className="px-4 py-4">
                    <span className="bg-[#f0eded] px-2 py-1 rounded text-[11px] font-bold text-[#6B7280]">{s.yearLevel}</span>
                  </td>
                  <td className="px-4 py-4 body-md text-[#6B7280]">{s.contactNo}</td>
                  <td className="px-4 py-4 body-md text-[#6B7280]">{s.email}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => setTransferStudent(s)}
                        className="p-2 text-[#6B7280] hover:text-[#005ea4] hover:bg-[#005ea4]/10 rounded-lg transition-all"
                        title="Transfer">
                        <span className="material-symbols-outlined text-[20px]">swap_horiz</span>
                      </button>
                      <button onClick={() => handleDelete(s.id)}
                        className="p-2 text-[#EF4444] hover:bg-[#EF4444]/10 rounded-lg transition-all"
                        title="Remove">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="8" className="p-8 text-center text-[#6B7280] body-md">No students found in this schedule class. Click Add Student above to enroll.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 bg-[#F9FAFB] border-t border-[#E5E7EB] flex items-center justify-between">
            <span className="label-md text-[#6B7280]">
              Showing {(currentPage - 1) * itemsPerPage + 1}–{Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-1">
              <button onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} disabled={currentPage === 1}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#f6f3f2] disabled:opacity-50">
                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg label-md font-bold ${currentPage === i + 1 ? 'bg-[#005ea4] text-white' : 'hover:bg-[#f6f3f2]'
                    }`}>{i + 1}</button>
              ))}
              <button onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#f6f3f2] disabled:opacity-50">
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Transfer Modal */}
      {transferStudent && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[1px] z-[60] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-xl shadow-2xl border border-[#E5E7EB] modal-animate">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="font-bold text-[16px]">Transfer Student</h3>
              <button className="text-[#6B7280]" onClick={() => setTransferStudent(null)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6">
              <p className="body-md text-[#6B7280] mb-4">
                Transfer <span className="font-bold text-[#1A1A1A]">{transferStudent.firstName} {transferStudent.lastName}</span> to:
              </p>
              <select value={transferClass} onChange={e => setTransferClass(e.target.value)}
                className="w-full rounded-lg border border-[#E5E7EB] body-md p-2 focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none">
                <option>PHYS 101 - Section B</option>
                <option>Quantum Mechanics 101</option>
                <option>Thermodynamics EDP</option>
              </select>
            </div>
            <div className="p-4 bg-[#F9FAFB] border-t border-[#E5E7EB] flex justify-end gap-2">
              <button className="px-4 py-2 text-[#6B7280] label-md hover:bg-[#f6f3f2] rounded-lg" onClick={() => setTransferStudent(null)}>Cancel</button>
              <button className="px-4 py-2 bg-[#005ea4] text-white rounded-lg label-md font-bold hover:opacity-90"
                onClick={() => { alert(`Transferred!`); setTransferStudent(null); }}>
                Confirm Transfer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 8. ADD STUDENT MODAL ────────────────────────────────────────────────────
function AddStudentModal({ isOpen, onClose, scheduleId }) {
  const [pasteData, setPasteData] = useState('');
  const [parsedRows, setParsedRows] = useState([]);

  const handleParse = (text) => {
    setPasteData(text);
    if (!text.trim()) { setParsedRows([]); return; }
    const cleanVal = (val) => {
      if (!val) return '';
      const trimmed = val.trim();
      if (trimmed.toUpperCase() === 'N/A') return '';
      return trimmed;
    };
    const parsed = text.split('\n').filter(l => l.trim()).map((line, idx) => {
      let cols = [];
      if (line.includes('\t')) {
        cols = line.split('\t');
      } else {
        cols = line.split(/ {2,}/);
      }
      return {
        idNum: cleanVal(cols[0]) || `T-${100 + idx}`,
        fullName: cleanVal(cols[1]) || 'Missing Name',
        course: cleanVal(cols[3]) || 'B.S. Physics',
        yearLevel: cleanVal(cols[4]) || 'Year 3',
        contactNo: cleanVal(cols[5]),
        email: cleanVal(cols[6])
      };
    });
    setParsedRows(parsed);
  };

  const handleImport = async () => {
    if (parsedRows.length === 0 || !scheduleId) return;
    for (const p of parsedRows) {
      let firstName = p.fullName, lastName = 'Student';
      if (p.fullName.includes(',')) { const pts = p.fullName.split(','); lastName = pts[0].trim(); firstName = pts[1].trim(); }
      else if (p.fullName.includes(' ')) { const pts = p.fullName.split(' '); firstName = pts[0]; lastName = pts.slice(1).join(' '); }
      await db.students.add({
        classId: 1,
        scheduleId: Number(scheduleId),
        firstName,
        lastName,
        rollNumber: p.idNum.replace(/[^0-9]/g, '').substring(0, 2) || '99',
        course: p.course, yearLevel: p.yearLevel, contactNo: p.contactNo, email: p.email
      });
    }
    setPasteData(''); setParsedRows([]);
    onClose();
    alert(`Imported ${parsedRows.length} students!`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#313030]/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-xl border border-[#E5E7EB] flex flex-col max-h-[90vh] modal-animate">
        <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB]">
          <h2 className="font-bold text-[18px] text-[#1A1A1A]">Add students</h2>
          <button className="text-[#6B7280] hover:text-[#1A1A1A] p-1 rounded-full hover:bg-[#f6f3f2]" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="p-4 flex-1 overflow-y-auto space-y-4">
          <div>
            <label className="label-md font-bold text-[#1A1A1A] block mb-1">Paste student data from spreadsheet</label>
            <textarea value={pasteData} onChange={e => handleParse(e.target.value)}
              className="w-full h-32 p-3 border border-[#E5E7EB] rounded-lg body-md font-mono focus:ring-1 focus:ring-[#005ea4] focus:border-[#005ea4] outline-none"
              placeholder={"2026-031\tJohn Doe\tBSCS\t3rd\t09123\tjohn@edu.com"} />
          </div>
          <div className="bg-[#F9FAFB] p-2 rounded border border-[#E5E7EB] flex gap-4 text-label-sm text-[#6B7280] overflow-x-auto whitespace-nowrap">
            {['ID number', 'Full name', 'Course', 'Year level', 'Contact no.', 'Email'].map((c, i, a) => (
              <span key={c}>{c}{i < a.length - 1 ? <span className="opacity-40 ml-4">|</span> : null}</span>
            ))}
          </div>
          <div className="border border-[#E5E7EB] rounded-lg overflow-hidden">
            <div className="overflow-x-auto max-h-64 custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                  <tr className="label-sm font-bold text-[#6B7280]">
                    {['#', 'ID number', 'Full name', 'Course', 'Year level', 'Contact no.', 'Email'].map(h => (
                      <th key={h} className="p-2">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="body-md divide-y divide-[#E5E7EB]">
                  {parsedRows.length > 0 ? parsedRows.map((r, i) => (
                    <tr key={i} className="hover:bg-[#f6f3f2]">
                      <td className="p-2 text-[#6B7280]">{i + 1}</td>
                      <td className="p-2">{r.idNum}</td>
                      <td className="p-2 font-medium text-[#005ea4]">{r.fullName}</td>
                      <td className="p-2">{r.course}</td>
                      <td className="p-2">{r.yearLevel}</td>
                      <td className="p-2 text-[#6B7280]">{r.contactNo}</td>
                      <td className="p-2 text-[#005ea4]">{r.email}</td>
                    </tr>
                  )) : (
                    <tr><td colSpan="7" className="p-8 text-center text-[#6B7280]">Paste data above to preview.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="p-4 bg-[#F9FAFB] flex justify-end gap-2 border-t border-[#E5E7EB]">
          <button className="px-4 py-2 border border-[#E5E7EB] text-[#6B7280] rounded-lg label-md font-bold hover:bg-[#eae7e7]" onClick={onClose}>Cancel</button>
          <button onClick={handleImport} disabled={parsedRows.length === 0}
            className="px-4 py-2 rounded-lg label-md font-bold text-white shadow-sm disabled:opacity-50"
            style={{ backgroundColor: '#1D9E75' }}>
            Add students
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── 9. APP ROOT ─────────────────────────────────────────────────────────────
function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMaximized, setIsMaximized] = useState(false);
  const [addStudentOpen, setAddStudentOpen] = useState(false);
  const [activeScheduleIdForAdd, setActiveScheduleIdForAdd] = useState(null);

  // Strictly only Dashboard and Schedule in the sidebar
  const navItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Schedule', href: '/schedule', icon: Calendar },
  ];

  return (
    <div className="min-h-screen flex bg-[#fcf9f8]">
      {/* Sidebar */}
      <aside className={`flex-shrink-0 bg-[#F9FAFB] border-r border-[#E5E7EB] flex flex-col justify-between h-screen sticky top-0 transition-all duration-300 ${isMaximized ? 'w-0 overflow-hidden border-r-0' : 'w-[200px] p-4'
        }`}>
        {!isMaximized && (
          <>
            <div className="flex flex-col">
              <div className="h-16 flex flex-col justify-center px-1 mb-6">
                <span className="font-extrabold text-[18px] text-[#005ea4] flex items-center gap-1">
                  <GraduationCap className="h-5 w-5" /> Classly
                </span>
                <span className="text-[10px] text-[#6B7280] uppercase tracking-wider font-bold">Professional Suite</span>
              </div>
              <nav className="space-y-1">
                {navItems.map(item => {
                  const active = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href));
                  const Icon = item.icon;
                  return (
                    <Link key={item.name} to={item.href}
                      className={`flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all ${active ? 'bg-[#d2e4ff] text-[#0C447C] font-bold' : 'text-[#6B7280] hover:bg-[#f6f3f2] hover:text-[#1A1A1A]'
                        }`}>
                      <Icon className={`h-4 w-4 flex-shrink-0 ${active ? 'text-[#005ea4]' : 'text-[#6B7280]'}`} />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="pt-4 border-t border-[#E5E7EB] flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#83f5c6]/60 flex items-center justify-center font-bold text-xs text-[#007151]">Sarah</div>
              <div className="overflow-hidden">
                <p className="label-md font-bold truncate">Sarah Jenkins</p>
                <p className="label-sm text-[#6B7280] truncate">Senior Faculty</p>
              </div>
            </div>
          </>
        )}
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-y-auto p-8 bg-[#F9FAFB]">
        <Routes>
          <Route path="/" element={<DashboardView navigateTo={navigate} />} />
          <Route path="/schedule" element={<ScheduleView onOpenAddStudentModal={(id) => { setActiveScheduleIdForAdd(id); setAddStudentOpen(true); }} navigateTo={navigate} />} />
          <Route path="/schedule/:scheduleId/attendance" element={<AttendanceView isMaximized={isMaximized} toggleMaximize={() => setIsMaximized(v => !v)} navigateTo={navigate} />} />
          <Route path="/schedule/:scheduleId/attendance-list" element={<AttendanceListView />} />
          <Route path="/schedule/:scheduleId/scores" element={<RecordScoreView />} />
          <Route path="/schedule/:scheduleId/manage" element={<ManageClassView onOpenAddStudentModal={(id) => { setActiveScheduleIdForAdd(id); setAddStudentOpen(true); }} />} />
        </Routes>
      </main>

      <AddStudentModal isOpen={addStudentOpen} onClose={() => { setAddStudentOpen(false); setActiveScheduleIdForAdd(null); }} scheduleId={activeScheduleIdForAdd} />
    </div>
  );
}

export default App;
