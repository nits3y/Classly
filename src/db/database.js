import Dexie from 'dexie';

export const db = new Dexie('ClasslyDatabase');

// V1: original schema
db.version(1).stores({
  classes: '++id, name, grade, subject, createdAt',
  students: '++id, classId, firstName, lastName, rollNumber',
  schedules: '++id, classId, dayOfWeek, startTime, endTime, room',
  attendance: '++id, studentId, date, status',
  scores: '++id, studentId, assessmentName, date'
});

// V2: expanded schedules table to support multi-day schedules with
// subjectName, subjectCode, edpCode, yearStanding, sectionNumber, days (JSON array)
db.version(2).stores({
  classes: '++id, name, grade, subject, createdAt',
  students: '++id, classId, firstName, lastName, rollNumber',
  schedules: '++id, classId, subjectName, subjectCode, edpCode, startTime, endTime, room, yearStanding, sectionNumber',
  attendance: '++id, studentId, date, status',
  scores: '++id, studentId, assessmentName, date'
}).upgrade(tx => {
  return tx.schedules.toCollection().modify(schedule => {
    if (!schedule.days) {
      schedule.days = schedule.dayOfWeek ? [schedule.dayOfWeek] : ['Monday'];
    }
    if (!schedule.subjectName) schedule.subjectName = 'Advanced Physics II';
    if (!schedule.subjectCode) schedule.subjectCode = 'PHYS 101';
    if (!schedule.edpCode) schedule.edpCode = '1105';
    if (!schedule.yearStanding) schedule.yearStanding = '4th';
    if (!schedule.sectionNumber) schedule.sectionNumber = 'SEC-01';
    if (!schedule.classId) schedule.classId = 1;
  });
});

// V3: Added scheduleId to students table, and indexed it.
db.version(3).stores({
  classes: '++id, name, grade, subject, createdAt',
  students: '++id, classId, scheduleId, firstName, lastName, rollNumber',
  schedules: '++id, classId, subjectName, subjectCode, edpCode, startTime, endTime, room, yearStanding, sectionNumber',
  attendance: '++id, studentId, date, status',
  scores: '++id, studentId, assessmentName, date'
}).upgrade(tx => {
  return tx.students.toCollection().modify(student => {
    if (!student.scheduleId) {
      student.scheduleId = 1; // default to the first seeded schedule
    }
  });
});

// Helper function to seed initial demo data if the DB is empty
export async function seedDemoData() {
  const classCount = await db.classes.count();
  if (classCount > 0) return; // DB is already seeded or has user data

  // Seed default class matching Stitch design
  const classId = await db.classes.add({
    name: 'Section A',
    grade: 'Grade 11',
    subject: 'Advanced Physics II',
    subjectCode: 'PHYS 101',
    edpCode: '1105',
    createdAt: new Date().toISOString()
  });

  // Seed one grouped schedule entry for MWF (days stored as array)
  const seededScheduleId = await db.schedules.add({
    classId,
    subjectName: 'Advanced Physics II',
    subjectCode: 'PHYS 101',
    edpCode: '1105',
    days: ['Monday', 'Wednesday', 'Friday'],
    startTime: '08:30',
    endTime: '09:45',
    room: 'Room 402',
    yearStanding: '3rd',
    sectionNumber: 'SEC-01'
  });

  // Seed 30 students from Stitch design specs, all linked to this seededScheduleId
  const rawStudents = [
    "ABALO, Sofia", "BAKER, James", "CHEN, Wei", "DIAZ, Maria", "EVANS, Robert", "FARAH, Amina", 
    "GOMEZ, Carlos", "HART, Sarah", "ISHII, Hiro", "JONES, Emily", "KHAN, Zain", "LOPEZ, Elena", 
    "MILLER, David", "NGUYEN, Linh", "ORTEGA, Luis", "PATEL, Arjun", "QUINN, Riley", "ROSSI, Marco", 
    "SMITH, John", "TANAKA, Yui", "UPTON, Grace", "VEGA, Isabel", "WANG, Jun", "XU, Fang", 
    "YILMAZ, Emre", "ZHANG, Wei", "ADAMS, Thomas", "BROWN, Laura", "CARTER, Mason", "DIXON, Chloe"
  ];

  const studentIds = [];
  for (let i = 0; i < rawStudents.length; i++) {
    const raw = rawStudents[i];
    const parts = raw.split(', ');
    const lastName = parts[0].trim();
    const firstName = parts[1].trim();
    const rollNum = String(i + 1).padStart(2, '0');
    const course = i % 5 === 0 ? 'B.S. Mathematics' : i % 4 === 0 ? 'B.S. Civil Eng' : 'B.S. Physics';
    const yearLevel = i % 3 === 0 ? 'Year 4' : 'Year 3';
    const contactNo = `+1 555-01${rollNum}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@uni.edu`;

    const id = await db.students.add({
      classId,
      scheduleId: seededScheduleId,
      firstName,
      lastName,
      rollNumber: rollNum,
      course,
      yearLevel,
      contactNo,
      email
    });
    studentIds.push(id);
  }

  // Seed past attendance records for dates: 06-23-26, 06-25-26, 06-27-26, 06-29-26
  const pastDates = ['2026-06-23', '2026-06-25', '2026-06-27', '2026-06-29'];
  
  // Statuses: 1 for present, 2 for absent
  for (const date of pastDates) {
    for (let sIdx = 0; sIdx < studentIds.length; sIdx++) {
      const studentId = studentIds[sIdx];
      let status = 1;
      if (sIdx === 0 && date === '2026-06-27') status = 2;
      else if (sIdx === 3 && date !== '2026-06-29') status = 2;
      else if (sIdx === 9 && (date === '2026-06-25' || date === '2026-06-27')) status = 2;
      else if (sIdx === 12 && (date === '2026-06-23' || date === '2026-06-29')) status = 2;

      await db.attendance.add({
        studentId,
        date,
        status,
        remarks: status === 2 ? 'Excused absence' : ''
      });
    }
  }

  // Seed initial quiz scores
  const quizzes = [
    { name: 'Chapter 1 Quiz', maxScore: 20 },
    { name: 'Kinematics', maxScore: 50 },
    { name: 'Vector Analysis', maxScore: 30 },
    { name: 'Force Diagrams', maxScore: 25 }
  ];

  for (const quiz of quizzes) {
    for (let sIdx = 0; sIdx < studentIds.length; sIdx++) {
      const studentId = studentIds[sIdx];
      let score = Math.floor(quiz.maxScore * (0.6 + Math.random() * 0.4));
      if (sIdx === 0 && quiz.name === 'Kinematics') score = 0;
      if (sIdx === 3 && quiz.name !== 'Force Diagrams') score = 0;
      if (sIdx === 12 && quiz.name === 'Vector Analysis') score = 0;

      await db.scores.add({
        studentId,
        assessmentName: quiz.name,
        score,
        maxScore: quiz.maxScore,
        date: new Date().toISOString().split('T')[0]
      });
    }
  }
}
