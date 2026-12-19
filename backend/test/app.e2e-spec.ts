import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
// Load the same compiled entity classes as the TypeORM glob in DbModule.
import { AppModule } from '../dist/app.module';

describe('Appointment API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  }, 30000);

  afterAll(async () => {
    await app?.close();
  });

  it('leaves the root unregistered', () => {
    return request(app.getHttpServer()).get('/').expect(404);
  });

  it('returns the stored appointment reasons or an empty response', async () => {
    const response = await request(app.getHttpServer()).get('/ing/appointment/getAllMotives');
    if (response.status === 204) {
      expect(response.text).toBe('');
      return;
    }
    expect(response.status).toBe(200);
    expect(response.body.status).toBe(200);
    expect(response.body.body).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: expect.any(Number), name: expect.any(String) }),
    ]));
  });

  it('rejects an incomplete booking before saving it', () => {
    return request(app.getHttpServer())
      .post('/ing/appointment/createAppointment')
      .send({ dogId: 1 })
      .expect(400)
      .expect(({ body }) => {
        expect(body.message).toEqual(expect.arrayContaining([expect.stringMatching(/motiveId/)]));
      });
  });
});
