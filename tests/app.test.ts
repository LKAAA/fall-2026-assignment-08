import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';

const request = supertest(app);

// ============================================================
// Health endpoint — example provided, do not modify
// ============================================================
describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

// ============================================================
// Add endpoint tests
// ============================================================
describe('GET /api/v1/add', () => {
  it('should return the sum of two numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 15 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '-10', b: '4' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -6 });
  });

  it('should return 400 if operands are missing', async () => {
    const missingB = await request.get('/api/v1/add').query({ a: '10' });
    expect(missingB.statusCode).toEqual(400);
    expect(missingB.body).toEqual({ error: 'Invalid operands' });

    const missingA = await request.get('/api/v1/add').query({ b: '5' });
    expect(missingA.statusCode).toEqual(400);
    expect(missingA.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: 'foo', b: '2' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// Subtract endpoint tests
// ============================================================
describe('GET /api/v1/subtract', () => {
  it('should return the difference of two numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '-5', b: '-10' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('should return 400 if operands are missing', async () => {
    const missingB = await request.get('/api/v1/subtract').query({ a: '10' });
    expect(missingB.statusCode).toEqual(400);
    expect(missingB.body).toEqual({ error: 'Invalid operands' });

    const missingA = await request.get('/api/v1/subtract').query({ b: '5' });
    expect(missingA.statusCode).toEqual(400);
    expect(missingA.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '10', b: 'bar' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// Multiply endpoint tests
// ============================================================
describe('GET /api/v1/multiply', () => {
  it('should return the product of two numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 50 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '-6', b: '3' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -18 });
  });

  it('should return 400 if operands are missing', async () => {
    const missingB = await request.get('/api/v1/multiply').query({ a: '10' });
    expect(missingB.statusCode).toEqual(400);
    expect(missingB.body).toEqual({ error: 'Invalid operands' });

    const missingA = await request.get('/api/v1/multiply').query({ b: '5' });
    expect(missingA.statusCode).toEqual(400);
    expect(missingA.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: 'foo', b: 'bar' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// Divide endpoint tests
// ============================================================
describe('GET /api/v1/divide', () => {
  it('should return the quotient of two numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 2 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '-10', b: '4' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -2.5 });
  });

  it('should return 400 if operands are missing', async () => {
    const missingB = await request.get('/api/v1/divide').query({ a: '10' });
    expect(missingB.statusCode).toEqual(400);
    expect(missingB.body).toEqual({ error: 'Invalid operands' });

    const missingA = await request.get('/api/v1/divide').query({ b: '2' });
    expect(missingA.statusCode).toEqual(400);
    expect(missingA.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: 'abc', b: '2' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 when b is 0 (division by zero)', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '0' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Division by zero' });
  });
});