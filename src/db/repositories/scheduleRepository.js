import { db } from '../database';

export const scheduleRepository = {
  async getAll() {
    return await db.schedules.toArray();
  },

  async getByClass(classId) {
    return await db.schedules.where('classId').equals(Number(classId)).toArray();
  },

  async getById(id) {
    return await db.schedules.get(Number(id));
  },

  /**
   * Add a new schedule. Supports the new schema with `days` array and rich metadata.
   * @param {object} scheduleData
   * @param {number} scheduleData.classId
   * @param {string[]} scheduleData.days - e.g. ['Monday', 'Wednesday', 'Friday']
   * @param {string} scheduleData.startTime - e.g. '08:30'
   * @param {string} scheduleData.endTime - e.g. '09:45'
   * @param {string} scheduleData.room
   * @param {string} [scheduleData.subjectName]
   * @param {string} [scheduleData.subjectCode]
   * @param {string} [scheduleData.edpCode]
   * @param {string} [scheduleData.yearStanding]
   * @param {string} [scheduleData.sectionNumber]
   */
  async add(scheduleData) {
    return await db.schedules.add({
      classId: Number(scheduleData.classId),
      subjectName: scheduleData.subjectName || '',
      subjectCode: scheduleData.subjectCode || '',
      edpCode: scheduleData.edpCode || '',
      days: scheduleData.days || [],
      startTime: scheduleData.startTime || '',
      endTime: scheduleData.endTime || '',
      room: scheduleData.room || '',
      yearStanding: scheduleData.yearStanding || '',
      sectionNumber: scheduleData.sectionNumber || ''
    });
  },

  /**
   * Update an existing schedule with new values.
   */
  async update(id, scheduleData) {
    const updatePayload = { ...scheduleData };
    if (updatePayload.classId !== undefined) {
      updatePayload.classId = Number(updatePayload.classId);
    }
    return await db.schedules.update(Number(id), updatePayload);
  },

  async delete(id) {
    return await db.transaction('rw', [db.schedules, db.students, db.attendance, db.scores], async () => {
      // Find students belonging to this schedule
      const students = await db.students.where('scheduleId').equals(Number(id)).toArray();
      const studentIds = students.map(s => s.id);
      
      // Clean up related data
      if (studentIds.length > 0) {
        await db.attendance.where('studentId').anyOf(studentIds).delete();
        await db.scores.where('studentId').anyOf(studentIds).delete();
        await db.students.where('scheduleId').equals(Number(id)).delete();
      }
      await db.schedules.delete(Number(id));
    });
  }
};
