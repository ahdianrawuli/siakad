// tests/integration/inquiryAPI.test.js
const request = require('supertest');
const express = require('express');
const inquiryRoutes = require('../../src/routes/inquiryRoutes');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());
app.use('/inquiry', inquiryRoutes);

// Note: You may want to mock DB calls using jest.mock if needed

describe('Inquiry API Integration Test', () => {
  it('GET /inquiry/curriculum should return 200 and valid structure', async () => {
    const response = await request(app).get('/inquiry/curriculum');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('data');
    expect(response.body.data).toHaveProperty('items');
    expect(response.body).toHaveProperty('correlationId');
    expect(response.body).toHaveProperty('success', true);
  });

  it('GET /inquiry/subjects should return 200 and valid structure', async () => {
    const response = await request(app).get('/inquiry/subjects');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('data');
    expect(response.body.data).toHaveProperty('items');
    expect(response.body).toHaveProperty('success', true);
  });

  it('POST /inquiry/teacher-scheduled should return 200 with payload', async () => {
    const payload = {
      academicYear: '2024',
      grade: '10',
      classCode: '10A',
      teacherId: 'T001'
    };
    const response = await request(app)
      .post('/inquiry/teacher-scheduled')
      .send(payload);

    expect(response.status).toBe(200);
    expect(response.body.data).toMatchObject({ grade: '10', classCode: '10A' });
    expect(response.body.data).toHaveProperty('items');
  });

  it('POST /inquiry/school-curriculum should return 200 with payload', async () => {
    const payload = {
      schoolId: 'SCH001',
      grade: '10'
    };
    const response = await request(app)
      .post('/inquiry/school-curriculum')
      .send(payload);

    expect(response.status).toBe(200);
    expect(response.body.data).toMatchObject({ grade: '10' });
    expect(response.body.data).toHaveProperty('items');
  });
});
