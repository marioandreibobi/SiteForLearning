import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { Decimal } from '@prisma/client/runtime/library';

@Injectable()
export class CartService {
  private readonly logger = new Logger(CartService.name);

  constructor(private readonly prisma: PrismaService) {}

  private readonly cartInclude = {
    items: {
      include: {
        product: {
          select: {
            id: true,
            name: true,
            price: true,
            images: true,
            stock: true,
            isActive: true,
          },
        },
      },
      orderBy: { product: { name: 'asc' as const } },
    },
  };

  async getCart(userId: string) {
    let cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: this.cartInclude,
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { userId },
        include: this.cartInclude,
      });
    }

    const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.items.reduce(
      (sum, item) =>
        sum.add(new Decimal(item.product.price.toString()).mul(item.quantity)),
      new Decimal(0),
    );

    return {
      id: cart.id,
      userId: cart.userId,
      items: cart.items,
      totalItems,
      totalPrice,
      updatedAt: cart.updatedAt,
    };
  }

  async addItem(userId: string, dto: { productId: string; quantity: number }) {
    const product = await this.prisma.product.findUnique({
      where: { id: dto.productId },
    });

    if (!product) {
      throw new NotFoundException('Produsul nu a fost gasit');
    }

    if (!product.isActive) {
      throw new BadRequestException('Produsul nu este disponibil');
    }

    // Upsert cart for user
    const cart = await this.prisma.cart.upsert({
      where: { userId },
      create: { userId },
      update: {},
    });

    // Check if item already exists in cart
    const existingItem = await this.prisma.cartItem.findUnique({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId: dto.productId,
        },
      },
    });

    const newQuantity = existingItem
      ? existingItem.quantity + dto.quantity
      : dto.quantity;

    if (newQuantity > product.stock) {
      throw new BadRequestException(
        `Stoc insuficient. Disponibil: ${product.stock}, solicitat: ${newQuantity}`,
      );
    }

    await this.prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId: dto.productId,
        },
      },
      create: {
        cartId: cart.id,
        productId: dto.productId,
        quantity: dto.quantity,
      },
      update: {
        quantity: newQuantity,
      },
    });

    this.logger.log(
      `Item ${dto.productId} added to cart for user ${userId} (qty: ${dto.quantity})`,
    );

    return this.getCart(userId);
  }

  async updateItem(
    userId: string,
    itemId: string,
    dto: { quantity: number },
  ) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
    });

    if (!cart) {
      throw new NotFoundException('Cosul nu a fost gasit');
    }

    const cartItem = await this.prisma.cartItem.findUnique({
      where: { id: itemId },
      include: { product: true },
    });

    if (!cartItem || cartItem.cartId !== cart.id) {
      throw new NotFoundException('Elementul nu a fost gasit in cos');
    }

    // If quantity <= 0, remove item
    if (dto.quantity <= 0) {
      await this.prisma.cartItem.delete({
        where: { id: itemId },
      });

      this.logger.log(
        `Item ${itemId} removed from cart for user ${userId} (quantity set to 0)`,
      );

      return this.getCart(userId);
    }

    // Check stock availability
    if (dto.quantity > cartItem.product.stock) {
      throw new BadRequestException(
        `Stoc insuficient. Disponibil: ${cartItem.product.stock}, solicitat: ${dto.quantity}`,
      );
    }

    await this.prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity: dto.quantity },
    });

    this.logger.log(
      `Item ${itemId} updated in cart for user ${userId} (qty: ${dto.quantity})`,
    );

    return this.getCart(userId);
  }

  async removeItem(userId: string, itemId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
    });

    if (!cart) {
      throw new NotFoundException('Cosul nu a fost gasit');
    }

    const cartItem = await this.prisma.cartItem.findFirst({
      where: { id: itemId, cartId: cart.id },
    });

    if (!cartItem) {
      throw new NotFoundException('Elementul nu a fost gasit in cos');
    }

    await this.prisma.cartItem.delete({
      where: { id: itemId },
    });

    this.logger.log(`Item ${itemId} removed from cart for user ${userId}`);

    return this.getCart(userId);
  }

  async clearCart(userId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
    });

    if (!cart) {
      throw new NotFoundException('Cosul nu a fost gasit');
    }

    await this.prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    this.logger.log(`Cart cleared for user ${userId}`);

    return this.getCart(userId);
  }
}
