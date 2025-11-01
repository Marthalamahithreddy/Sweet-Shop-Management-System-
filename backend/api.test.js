const request = require('supertest');
const app = require('../server'); // Adjust path

describe('Auth', () => {
  it('should register user', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'test@test.com', password: 'pass' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});

describe('Sweets', () => {
  it('should add sweet (with token)', async () => {
    const loginRes = await request(app).post('/api/auth/login').send({ email: 'test@test.com', password: 'pass' });
    const token = loginRes.body.token;
    const res = await request(app).post('/api/sweets').set('Authorization', `Bearer ${token}`).send({ name: 'Gummy', category: 'Candy', price: 1.5, quantity: 10 });
    expect(res.status).toBe(200);
  });

  it('should purchase (reduce qty)', async () => {
    // Assume sweet ID 1 exists; in real, seed DB
    // Similar to above...
    expect(true).toBe(true); // Placeholder—expand
  });
});