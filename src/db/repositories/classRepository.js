import { db } from '../database';

export const classRepository = {
  async getAll() {
    return await db.classes.toArray();
  },

  async getById(id) {
    return await db.classes.get(id);
  },

  async add(classData) {
    const cleanData = {
      name: classData.name,
      grade: classData.grade,
      subject: classData.subject,
      createdAt: new Date().toISOString()
    };
    return await db.classes.add(cleanData);
  },

  async update(id, classData) {
    return await db.classes.update(id, classData);
  },

  async delete(id) {
    return await db.transaction('rw', [db.classes, db.students, db.schedules], async () => {
      // Clean up related students and schedules
      await db.students.where('classId').equals(id).delete();
      await db.schedules.where('classId').equals(id).delete();
      await db.classes.delete(id);
    });
  }
};
