import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { PrismaService } from '../../prisma.service';

describe('OrdersService', () => {
  let service: OrdersService;

  const mockPrisma: Record<string, any> = {
    order: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      count: jest.fn(),
    },
    cart: {
      findUnique: jest.fn(),
    },
    cartItem: {
      deleteMany: jest.fn(),
    },
    product: {
      update: jest.fn(),
    },
  };
  mockPrisma.$transaction = jest.fn((fn: any) => fn(mockPrisma));

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
    jest.clearAllMocks();
  });

  describe('findUserOrders', () => {
    it('should return paginated orders for user', async () => {
      const mockOrders = [
        {
          id: 'order-1',
          userId: 'user-1',
          status: 'PENDING',
          totalAmount: 100,
          items: [],
        },
      ];
      mockPrisma.order.findMany.mockResolvedValue(mockOrders);
      mockPrisma.order.count.mockResolvedValue(1);

      const result = await service.findUserOrders('user-1', 1, 10);

      expect(result.data).toEqual(mockOrders);
      expect(result.total).toBe(1);
    });
  });

  describe('findOne', () => {
    it('should return order for owner', async () => {
      const mockOrder = {
        id: 'order-1',
        userId: 'user-1',
        status: 'PENDING',
        items: [],
      };
      mockPrisma.order.findFirst.mockResolvedValue(mockOrder);

      const result = await service.findOne('order-1', 'user-1');

      expect(result.id).toBe('order-1');
    });

    it('should throw NotFoundException if order not found', async () => {
      mockPrisma.order.findFirst.mockResolvedValue(null);

      await expect(
        service.findOne('non-existent', 'user-1'),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should throw if cart is empty', async () => {
      mockPrisma.cart.findUnique.mockResolvedValue({
        id: 'cart-1',
        items: [],
      });

      await expect(
        service.create('user-1', {
          shippingAddress: 'Street 1',
          paymentMethod: 'card',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw if cart not found', async () => {
      mockPrisma.cart.findUnique.mockResolvedValue(null);

      await expect(
        service.create('user-1', {
          shippingAddress: 'Street 1',
          paymentMethod: 'card',
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('cancelOrder', () => {
    it('should cancel a pending order', async () => {
      const mockOrder = {
        id: 'order-1',
        userId: 'user-1',
        status: 'PENDING',
        items: [{ productId: 'prod-1', quantity: 2 }],
      };
      mockPrisma.order.findFirst.mockResolvedValue(mockOrder);
      mockPrisma.order.update.mockResolvedValue({
        ...mockOrder,
        status: 'CANCELLED',
      });
      mockPrisma.product.update.mockResolvedValue({});

      const result = await service.cancelOrder('order-1', 'user-1');

      expect(result.status).toBe('CANCELLED');
    });

    it('should throw if order is not pending', async () => {
      mockPrisma.order.findFirst.mockResolvedValue({
        id: 'order-1',
        userId: 'user-1',
        status: 'SHIPPED',
      });

      await expect(
        service.cancelOrder('order-1', 'user-1'),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
