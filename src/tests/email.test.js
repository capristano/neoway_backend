const request = require('supertest');

describe('Email Endpoints', () => {
  const server = global.__SERVER__;
  const token = global.__TOKEN__;

  it('should send an email', async () => {
    const res = await request(server)
      .post('/api/email/send')
      .set('Authorization', `Bearer ${token}`)
      .send({
        to: 'recipient@example.com',
        subject: 'Test Email Subject',
        text: 'Test email body in plain text',
        html: '<b>Test email body in HTML</b>',
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('message', 'Email sent successfully');
  });
});
