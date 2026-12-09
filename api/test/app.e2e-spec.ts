import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('EcoLend API (e2e)', () => {
  let app: INestApplication;
  let patronToken: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();

    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'maker@ecolend.org', password: 'Patron123!' });
    patronToken = loginRes.body.access_token;
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /tools returns seeded circular tools catalog', async () => {
    const res = await request(app.getHttpServer()).get('/tools').expect(200);
    expect(Array.isArray(res.body.items)).toBe(true);
  });

  it('POST /tools rejects non-admin PATRON with 403 Forbidden', async () => {
    await request(app.getHttpServer())
      .post('/tools')
      .set('Authorization', `Bearer ${patronToken}`)
      .send({
        name: 'Unauthorized Laser Cutter',
        brand: 'Glowforge',
        serialCode: 'TEST-403',
        description: 'Should fail RBAC check',
        totalUnits: 1,
        categoryId: 1,
      })
      .expect(403);
  });

  it('POST /reservations blocks overlapping time slots with 409 Conflict', async () => {
    const slot = {
      workstationId: 1,
      date: '2026-12-20',
      startTime: '10:00',
      endTime: '12:00',
    };

    await request(app.getHttpServer())
      .post('/reservations')
      .set('Authorization', `Bearer ${patronToken}`)
      .send(slot)
      .expect(201);

    await request(app.getHttpServer())
      .post('/reservations')
      .set('Authorization', `Bearer ${patronToken}`)
      .send({ ...slot, startTime: '11:00', endTime: '13:00' })
      .expect(409);
  });
});