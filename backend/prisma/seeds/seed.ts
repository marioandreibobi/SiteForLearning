import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('Admin123!', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@ecommerce.com' },
    update: {},
    create: {
      email: 'admin@ecommerce.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: Role.ADMIN,
    },
  });

  // Create customer user
  const customerPassword = await bcrypt.hash('Customer123!', 10);
  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      password: customerPassword,
      firstName: 'Ion',
      lastName: 'Popescu',
      role: Role.CUSTOMER,
    },
  });

  // Create products
  const products = [
    {
      name: 'Laptop Gaming ASUS ROG',
      description: 'Laptop performant pentru gaming cu RTX 4060',
      price: 5499.99,
      stock: 15,
      category: 'Electronics',
      images: ['/images/placeholder-product.svg'],
    },
    {
      name: 'iPhone 15 Pro',
      description: 'Smartphone Apple cu chip A17 Pro',
      price: 6299.0,
      stock: 30,
      category: 'Electronics',
      images: ['/images/placeholder-product.svg'],
    },
    {
      name: 'Casti Sony WH-1000XM5',
      description: 'Casti wireless cu noise cancelling',
      price: 1499.99,
      stock: 50,
      category: 'Audio',
      images: ['/images/placeholder-product.svg'],
    },
    {
      name: 'Tastatura Mecanica Keychron K8',
      description: 'Tastatura mecanica wireless, hot-swappable',
      price: 449.99,
      stock: 25,
      category: 'Peripherals',
      images: ['/images/placeholder-product.svg'],
    },
    {
      name: 'Monitor LG UltraWide 34"',
      description: 'Monitor ultrawide QHD IPS 144Hz',
      price: 2899.0,
      stock: 10,
      category: 'Electronics',
      images: ['/images/placeholder-product.svg'],
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  // Create address for customer
  await prisma.address.create({
    data: {
      userId: customer.id,
      street: 'Strada Victoriei 42',
      city: 'Bucuresti',
      county: 'Bucuresti',
      postalCode: '010061',
      phone: '+40721234567',
      isDefault: true,
    },
  });

  console.log('Seed completed successfully');
  console.log(`Admin: ${admin.email}`);
  console.log(`Customer: ${customer.email}`);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
