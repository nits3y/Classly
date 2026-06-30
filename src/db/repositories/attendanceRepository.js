import { db } from '../database';

export const attendanceRepository = {
  async getByClassAndDate(classId, date) {
    const students = await db.students.where('classId').equals(Number(classId)).toArray();
    const studentIds = students.map(s => s.id);
    
    // Fetch all attendance for these students on this date
    const records = await db.attendance
      .where('date')
      .equals(date)
      .filter(record => studentIds.includes(record.studentId))
      .toArray();

    return records;
  },

  async getByScheduleAndDate(scheduleId, date) {
    const students = await db.students.where('scheduleId').equals(Number(scheduleId)).toArray();
    const studentIds = students.map(s => s.id);
    
    // Fetch all attendance for these students on this date
    const records = await db.attendance
      .where('date')
      .equals(date)
      .filter(record => studentIds.includes(record.studentId))
      .toArray();

    return records;
  },

  async saveRecord(studentId, date, status, remarks = '') {
    // Check if record already exists
    const existing = await db.attendance
      .where({ studentId, date })
      .first();

    if (existing) {
      return await db.attendance.update(existing.id, { status, remarks });
    } else {
      return await db.attendance.add({
        studentId: Number(studentId),
        date,
        status,
        remarks
      });
    }
  },

  async bulkSave(records) {
    return await db.transaction('rw', db.attendance, async () => {
      for (const record of records) {
        await this.saveRecord(record.studentId, record.date, record.status, record.remarks);
      }
    });
  }
};
