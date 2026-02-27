import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma.service';
import { Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

describe('ProductsController (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let adminToken: string;
  let customerToken: string;
  let createdProductId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
      }),
    );

    prisma = app.get(PrismaService);
    await app.init();

    // Create admin user
    const adminPassword = await bcrypt.hash('Admin123!', 10);
    await prisma.user.upsert({
      where: { email: 'admin-test@example.com' },
      update: {},
      create: {
        email: 'admin-test@example.com',
        password: adminPassword,
        firstName: 'Admin',
        lastName: 'Test',
        role: Role.ADMIN,
      },
    });

    // Create customer user
    const customerPassword = await bcrypt.hash('Customer123!', 10);
    await prisma.user.upsert({
      where: { email: 'customer-test@example.com' },
      update: {},
      create: {
        email: 'customer-test@example.com',
        password: customerPassword,
        firstName: 'Customer',
        lastName: 'Test',
        role: Role.CUSTOMER,
      },
    });

    // Login as admin
    const adminRes = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: 'admin-test@example.com', password: 'Admin123!' });
    adminToken = adminRes.body.accessToken;

    // Login as customer
    const customerRes = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: 'customer-test@example.com', password: 'Customer123!' });
    customerToken = customerRes.body.accessToken;
  });

  afterAll(async () => {
    // Cleanup
    await prisma.cartItem.deleteMany();
    await prisma.cart.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    if (createdProductId) {
      await prisma.product.deleteMany({
        where: { id: createdProductId },
      });
    }
    await prisma.product.deleteMany({
      where: { name: { startsWith: 'E2E Test' } },
    });
    await prisma.address.deleteMany();
    await prisma.user.deleteMany({
      where: {
        email: { in: ['admin-test@example.com', 'customer-test@example.com'] },
      },
    });
    await app.close();
  });

  describe('/api/products (POST) - Admin only', () => {
    it('should create a product as admin', () => {
      return request(app.getHttpServer())
        .post('/api/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'E2E Test Product',
          description: 'A test product',
          price: 99.99,
          stock: 50,
          category: 'Test',
          images: ['test.jpg'],
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.id).toBeDefined();
          expect(res.body.name).toBe('E2E Test Product');
          expect(res.body.stock).toBe(50);
          createdProductId = res.body.id;
        });
    });

    it('should fail to create product as customer', () => {
      return request(app.getHttpServer())
        .post('/api/products')
        .set('Authorization', `Bearer ${customerToken}`)
        .send({
          name: 'E2E Test Unauthorized',
          price: 10,
          stock: 1,
          category: 'Test',
        })
        .expect(403);
    });

    it('should fail to create product without auth', () => {
      return request(app.getHttpServer())
        .post('/api/products')
        .send({
          name: 'E2E Test NoAuth',
          price: 10,
          stock: 1,
          category: 'Test',
        })
        .expect(401);
    });

    it('should fail with missing required fields', () => {
      return request(app.getHttpServer())
        .post('/api/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'E2E Test Incomplete',
        })
        .expect(400);
    });
  });

  describe('/api/products (GET) - Public', () => {
    it('should list products without auth', () => {
      return request(app.getHttpServer())
        .get('/api/products')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeDefined();
          expect(Array.isArray(res.body.data)).toBe(true);
          expect(res.body.total).toBeDefined();
          expect(res.body.page).toBeDefined();
          expect(res.body.limit).toBeDefined();
        });
    });

    it('should filter by category', () => {
      return request(app.getHttpServer())
        .get('/api/products?category=Test')
        .expect(200)
        .expect((res) => {
          expect(res.body.data.length).toBeGreaterThan(0);
          res.body.data.forEach((p: { category: string }) => {
            expect(p.category).toBe('Test');
          });
        });
    });

    it('should search by name', () => {
      return request(app.getHttpServer())
        .get('/api/products?search=E2E')
        .expect(200)
        .expect((res) => {
          expect(res.body.data.length).toBeGreaterThan(0);
        });
    });

    it('should paginate results', () => {
      return request(app.getHttpServer())
        .get('/api/products?page=1&limit=2')
        .expect(200)
        .expect((res) => {
          expect(res.body.data.length).toBeLessThanOrEqual(2);
          expect(res.body.page).toBe(1);
          expect(res.body.limit).toBe(2);
        });
    });
  });

  describe('/api/products/:id (GET) - Public', () => {
    it('should get a single product', () => {
      return request(app.getHttpServer())
        .get(`/api/products/${createdProductId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(createdProductId);
          expect(res.body.name).toBe('E2E Test Product');
        });
    });

    it('should return 404 for non-existent product', () => {
      return request(app.getHttpServer())
        .get('/api/products/00000000-0000-0000-0000-000000000000')
        .expect(404);
    });
  });

  describe('/api/products/:id (PUT) - Admin only', () => {
    it('should update product as admin', () => {
      return request(app.getHttpServer())
        .put(`/api/products/${createdProductId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'E2E Test Product Updated',
          price: 149.99,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.name).toBe('E2E Test Product Updated');
        });
    });

    it('should fail to update as customer', () => {
      return request(app.getHttpServer())
        .put(`/api/products/${createdProductId}`)
        .set('Authorization', `Bearer ${customerToken}`)
        .send({ name: 'Hacked' })
        .expect(403);
    });
  });

  describe('/api/products/:id (DELETE) - Admin only', () => {
    it('should soft-delete product as admin', () => {
      return request(app.getHttpServer())
        .delete(`/api/products/${createdProductId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);
    });

    it('should not find soft-deleted product publicly', () => {
      return request(app.getHttpServer())
        .get(`/api/products/${createdProductId}`)
        .expect(404);
    });
  });
});
