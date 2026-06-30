import Dexie from 'dexie';

export const db = new Dexie('ClasslyDatabase');

// Define database schema
// Note: ++id means auto-incrementing primary key
db.version(1).stores({
  classes: '++id, name, grade, subject, createdAt',
  students: '++id, classId, firstName, lastName, rollNumber',
  schedules: '++id, classId, dayOfWeek, startTime, endTime, room',
  attendance: '++id, studentId, date, status',
  scores: '++id, studentId, assessmentName, date'
});

// Helper function to seed initial demo data if the DB is empty
export async function seedDemoData() {
  const classCount = await db.classes.count();
  if (classCount > 0) return; // DB is already seeded or has user data

  // Seed default class
  const classId = await db.classes.add({
    name: 'Class 8-A',
    grade: 'Grade 8',
    subject: 'Mathematics',
    createdAt: new Date().toISOString()
  });

  // Seed students
  const students = [
    { classId, firstName: 'Sarah', lastName: 'Connor', rollNumber: '01' },
    { classId, firstName: 'John', lastName: 'Doe', rollNumber: '02' },
    { classId, firstName: 'Emily', lastName: 'Watson', rollNumber: '03' },
    { classId, firstName: 'Mel', lastName: 'Chang', rollNumber: '04' },
    { classId, firstName: 'David', lastName: 'Miller', rollNumber: '05' }
  ];
  for (const student of students) {
    await db.students.add(student);
  }

  // Seed schedules
  const schedules = [
    { classId, dayOfWeek: 'Monday', startTime: '09:00', endTime: '10:00', room: 'Room 302' },
    { classId, dayOfWeek: 'Wednesday', startTime: '09:00', endTime: '10:00', room: 'Room 302' },
    { classId, dayOfWeek: 'Friday', startTime: '11:00', endTime: '12:00', room: 'Room 105' }
  ];
  for (const schedule of schedules) {
    await db.schedules.add(schedule);
  }
}
