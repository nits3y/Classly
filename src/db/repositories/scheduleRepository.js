import { db } from '../database';

export const scheduleRepository = {
  async getAll() {
    return await db.schedules.toArray();
  },

  async getByClass(classId) {
    return await db.schedules.where('classId').equals(classId).toArray();
  },

  async add(scheduleData) {
    return await db.schedules.add({
      classId: Number(scheduleData.classId),
      dayOfWeek: scheduleData.dayOfWeek,
      startTime: scheduleData.startTime,
      endTime: scheduleData.endTime,
      room: scheduleData.room
    });
  },

  async update(id, scheduleData) {
    return await db.schedules.update(id, {
      ...scheduleData,
      classId: Number(scheduleData.classId)
    });
  },

  async delete(id) {
    return await db.schedules.delete(id);
  }
};
