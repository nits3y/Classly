import { db } from '../database';

export const studentRepository = {
  async getByClass(classId) {
    return await db.students.where('classId').equals(Number(classId)).toArray();
  },

  async getBySchedule(scheduleId) {
    return await db.students.where('scheduleId').equals(Number(scheduleId)).toArray();
  },

  async add(studentData) {
    return await db.students.add({
      classId: Number(studentData.classId || 1),
      scheduleId: Number(studentData.scheduleId),
      firstName: studentData.firstName,
      lastName: studentData.lastName,
      rollNumber: studentData.rollNumber,
      course: studentData.course,
      yearLevel: studentData.yearLevel,
      contactNo: studentData.contactNo,
      email: studentData.email
    });
  },

  async delete(id) {
    return await db.transaction('rw', [db.students, db.attendance, db.scores], async () => {
      // Clean up related attendance and grades
      await db.attendance.where('studentId').equals(id).delete();
      await db.scores.where('studentId').equals(id).delete();
      await db.students.delete(id);
    });
  }
};
