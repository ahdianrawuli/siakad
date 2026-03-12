const request = require('supertest');
const scheduleService = require('../../src/services/scheduleService');
const app = require('../../server');

jest.mock('../../src/services/scheduleService');

describe('POST /api/schedules/generate-schedule', () => {
  it('should return 400 if required query params are missing', async () => {
    const res = await request(app).post('/api/schedules/generate-schedule');
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('should return 200 and schedules array when service succeeds', async () => {
    const mockSchedules = [
      { date: '2025-05-12', day: 'Monday', start: '08:00', end: '09:00', subject: 'MATH', teacherId: 'T001' }
    ];
    scheduleService.getAllSchedules.mockResolvedValue(mockSchedules);

    const res = await request(app)
      .post('/api/schedules/generate-schedule')
      .query({ schoolId: 'SCH1', academicYear: '2024/2025', grade: '7' });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('schedules');
    expect(Array.isArray(res.body.schedules)).toBe(true);
    expect(res.body.schedules).toEqual(mockSchedules);
  });

  it('should return 500 when service throws an error', async () => {
    scheduleService.getAllSchedules.mockRejectedValue(new Error('DB failure'));

    const res = await request(app)
      .post('/api/schedules/generate-schedule')
      .query({ schoolId: 'SCH1', academicYear: '2024/2025', grade: '7' });

    expect(res.statusCode).toBe(500);
    expect(res.body).toHaveProperty('error', 'DB failure');
  });
});