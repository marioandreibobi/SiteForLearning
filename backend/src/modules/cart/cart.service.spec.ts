import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { CartService } from './cart.service';
import { PrismaService } from '../../prisma.service';

describe('CartService', () => {
  let service: CartService;

  const mockPrisma = {
    cart: {
      findUnique: jest.fn(),
      create: jest.fn(),
      upsert: jest.fn(),
    },
    cartItem: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      upsert: jest.fn(),
      delete: jest.fn(),
      deleteMany: jest.fn(),
    },
    product: {
      findUnique: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CartService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<CartService>(CartService);
    jest.clearAllMocks();
  });

  describe('getCart', () => {
    it('should return cart with items', async () => {
      const mockCart = {
        id: 'cart-1',
        userId: 'user-1',
        items: [
          {
            id: 'item-1',
            quantity: 2,
            product: { id: 'prod-1', name: 'Test', price: 10 },
          },
        ],
      };
      mockPrisma.cart.findUnique.mockResolvedValue(mockCart);

      const result = await service.getCart('user-1');

      expect(result).toBeDefined();
    });

    it('should create cart if not exists', async () => {
      mockPrisma.cart.findUnique.mockResolvedValue(null);
      mockPrisma.cart.create.mockResolvedValue({
        id: 'new-cart',
        userId: 'user-1',
        items: [],
      });

      const result = await service.getCart('user-1');

      expect(result).toBeDefined();
    });
  });

  describe('addItem', () => {
    it('should add item to cart', async () => {
      const mockProduct = {
        id: 'prod-1',
        name: 'Test',
        price: 10,
        stock: 5,
        isActive: true,
      };
      mockPrisma.product.findUnique.mockResolvedValue(mockProduct);
      mockPrisma.cart.upsert.mockResolvedValue({ id: 'cart-1' });
      mockPrisma.cartItem.findFirst.mockResolvedValue(null);
      mockPrisma.cartItem.create.mockResolvedValue({
        id: 'item-1',
        productId: 'prod-1',
        quantity: 1,
      });

      // Mock getCart for return
      mockPrisma.cart.findUnique.mockResolvedValue({
        id: 'cart-1',
        items: [
          {
            id: 'item-1',
            quantity: 1,
            product: mockProduct,
          },
        ],
      });

      const result = await service.addItem('user-1', {
        productId: 'prod-1',
        quantity: 1,
      });

      expect(result).toBeDefined();
    });

    it('should throw if product not found', async () => {
      mockPrisma.product.findUnique.mockResolvedValue(null);

      await expect(
        service.addItem('user-1', { productId: 'invalid', quantity: 1 }),
      ).rejects.toThrow();
    });

    it('should throw if not enough stock', async () => {
      mockPrisma.product.findUnique.mockResolvedValue({
        id: 'prod-1',
        stock: 0,
        isActive: true,
      });

      await expect(
        service.addItem('user-1', { productId: 'prod-1', quantity: 5 }),
      ).rejects.toThrow();
    });
  });

  describe('removeItem', () => {
    it('should remove item from cart', async () => {
      mockPrisma.cart.findUnique.mockResolvedValue({ id: 'cart-1' });
      mockPrisma.cartItem.findFirst.mockResolvedValue({
        id: 'item-1',
        cartId: 'cart-1',
      });
      mockPrisma.cartItem.delete.mockResolvedValue({ id: 'item-1' });

      // Mock getCart for return
      mockPrisma.cart.findUnique.mockResolvedValue({
        id: 'cart-1',
        items: [],
      });

      const result = await service.removeItem('user-1', 'item-1');

      expect(result).toBeDefined();
    });
  });
});
