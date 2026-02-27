import { test, expect, request } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('Student API CRUD via /data', () => {
  let apiContext:any;
  let createdStudentId: string;

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
      },
    });


  });

  // ------------------------
  // GET all students
  // ------------------------
  test('GET /data - fetch all students', async () => {
    const response = await apiContext.get('/data');

    expect(response.ok()).toBeTruthy();
    expect(response.ok()).toBe(true);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);
    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('firstName');
  });
    console.log('API context initialized for testing Student API at', BASE_URL);
    console.log('Starting CRUD tests for Student API...');  
    console.log('---------------------------------------------');


  // ------------------------
  // POST new student
  // ------------------------
  test('POST /data - create new student', async () => {
    const newStudent = {
      id: 'stu_3001',
      firstName: 'Maja',
      lastName: 'Berglund',
      email: 'maja.berg@student.se',
      program: 'IT-säkerhet',
      year: 1,
      courses: [
        {
          id: 'IT101',
          name: 'Nätverk',
          credits: 7.5,
          grade: 'A',
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const response = await apiContext.post('/data', {
      data: newStudent,
    });

    expect(response.status()).toBe(201);

    const body = await response.json();

    createdStudentId = body.id;

    expect(body.firstName).toBe('Maja');
  });

  // ------------------------
  // GET single student
  // ------------------------
  test('GET /data/:id - fetch created student', async () => {
    const response = await apiContext.get(`/data/${createdStudentId}`);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);

    const body = await response.json();

    expect(body.id).toBe(createdStudentId);
  });

  // ------------------------
  // UPDATE student
  // ------------------------
  test('PUT /data/:id - update student', async () => {
    const updatedStudent = {
      program: 'Cybersäkerhet',
      year: 2,
      updatedAt: new Date().toISOString(),
    };

    const response = await apiContext.put(
      `/data/${createdStudentId}`,
      {
        data: updatedStudent,
      }
    );

     expect(response.ok()).toBeTruthy();
    expect(response.ok()).toBe(true);

    const body = await response.json();

    expect(body.program).toBe('Cybersäkerhet');
    expect(body.year).toBe(2);
  });

  // ------------------------
  // DELETE student
  // ------------------------
  test('DELETE /data/:id - delete student', async () => {
    const response = await apiContext.delete(
      `/data/${createdStudentId}`
    );

    expect(response.status()).toBe(204);
  });

  // ------------------------
  // VERIFY DELETE
  // ------------------------
  test('GET /data/:id - should return 404', async () => {
    const response = await apiContext.get(
      `/data/${createdStudentId}`
    );

    expect(response.status()).toBe(404);
  });
});
