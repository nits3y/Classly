import { db } from '../database';

export const scoreRepository = {
  async getByStudent(studentId) {
    return await db.scores.where('studentId').equals(Number(studentId)).toArray();
  },

  async getByClass(classId) {
    const students = await db.students.where('classId').equals(Number(classId)).toArray();
    const studentIds = students.map(s => s.id);
    return await db.scores.filter(score => studentIds.includes(score.studentId)).toArray();
  },

  async getBySchedule(scheduleId) {
    const students = await db.students.where('scheduleId').equals(Number(scheduleId)).toArray();
    const studentIds = students.map(s => s.id);
    return await db.scores.filter(score => studentIds.includes(score.studentId)).toArray();
  },

  async addScore(scoreData) {
    return await db.scores.add({
      studentId: Number(scoreData.studentId),
      assessmentName: scoreData.assessmentName,
      score: Number(scoreData.score),
      maxScore: Number(scoreData.maxScore),
      date: scoreData.date || new Date().toISOString().split('T')[0]
    });
  },

  async bulkAdd(scores) {
    return await db.transaction('rw', db.scores, async () => {
      for (const score of scores) {
        await this.addScore(score);
      }
    });
  }
};
