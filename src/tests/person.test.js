const request = require('supertest');

describe('Person Endpoints', () => {
  const server = global.__SERVER__;
  const token = global.__TOKEN__;

  let personId;

  it('should create a new person', async () => {
    const res = await request(server)
      .post('/api/person')
      .set('Authorization', `Bearer ${token}`)
      .send({
        cpfCnpjNumber: '571.643.090-27',
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('person');
    personId = res.body.person.id;
  });

  it('should get all people', async () => {
    const res = await request(server)
      .get('/api/person')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.people.length).toBeGreaterThan(0);
  });

  it('should update a person', async () => {
    const res = await request(server)
      .put(`/api/person/${personId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        cpfCnpjNumber: '931.330.800-24',
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('person');
  });

  it('should delete a person', async () => {
    const res = await request(server)
      .delete(`/api/person/${personId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('message', 'Person deleted successfully');
  });
});
