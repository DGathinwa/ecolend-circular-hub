import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin123!', 10);
  const patronPassword = await bcrypt.hash('Patron123!', 10);

  await prisma.user.upsert({
    where: { email: 'steward@ecolend.org' },
    update: {},
    create: {
      email: 'steward@ecolend.org',
      name: 'Maya Steward',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  const patron = await prisma.user.upsert({
    where: { email: 'maker@ecolend.org' },
    update: {},
    create: {
      email: 'maker@ecolend.org',
      name: 'Liam Maker',
      password: patronPassword,
      role: 'PATRON',
    },
  });

  const electronics = await prisma.category.upsert({
    where: { name: 'Electronics & Diagnostics' },
    update: {},
    create: { name: 'Electronics & Diagnostics' },
  });

  const woodworking = await prisma.category.upsert({
    where: { name: 'Woodworking & Carpentry' },
    update: {},
    create: { name: 'Woodworking & Carpentry' },
  });

  const textiles = await prisma.category.upsert({
    where: { name: 'Textile & Mending' },
    update: {},
    create: { name: 'Textile & Mending' },
  });

  const tools = [
    {
      name: 'Digital Soldering & Hot-Air Rework Station',
      brand: 'Hakko',
      serialCode: 'ECO-EL-101',
      description: 'Temperature-controlled SMD rework station for PCB and appliance board repair.',
      co2SavedKg: 18.5,
      totalUnits: 3,
      availableUnits: 3,
      categoryId: electronics.id,
    },
    {
      name: 'Precision iFixit Pro Tech Repair Kit',
      brand: 'iFixit',
      serialCode: 'ECO-EL-102',
      description: '64-bit precision driver set, spudgers, and anti-static tools for laptops and phones.',
      co2SavedKg: 12.0,
      totalUnits: 5,
      availableUnits: 5,
      categoryId: electronics.id,
    },
    {
      name: 'Cordless Brushless Impact Driver & Drill',
      brand: 'Makita',
      serialCode: 'ECO-WD-201',
      description: '18V LXT lithium-ion driver kit for furniture restoration and structural repairs.',
      co2SavedKg: 24.0,
      totalUnits: 2,
      availableUnits: 2,
      categoryId: woodworking.id,
    },
    {
      name: 'Heavy-Duty Serger & Overlock Sewing Machine',
      brand: 'Brother',
      serialCode: 'ECO-TX-301',
      description: '4-thread overlock machine for garment upcycling, canvas repair, and zipper replacement.',
      co2SavedKg: 15.2,
      totalUnits: 2,
      availableUnits: 2,
      categoryId: textiles.id,
    },
  ];

  for (const tool of tools) {
    await prisma.tool.upsert({
      where: { serialCode: tool.serialCode },
      update: {},
      create: tool,
    });
  }

  const workstations = [
    { name: 'Bay A — Electronics & Micro-Soldering Bench', capacity: 2, equipment: 'ESD mat, fume extractor, bench PSU, microscope' },
    { name: 'Bay B — Timber & Furniture Restoration Table', capacity: 4, equipment: 'Clamps, orbital sander hookup, dust extraction' },
    { name: 'Bay C — Textile & Garment Mending Studio', capacity: 3, equipment: 'Cutting table, industrial iron, thread wall' },
  ];

  for (const ws of workstations) {
    await prisma.workstation.upsert({
      where: { name: ws.name },
      update: {},
      create: ws,
    });
  }

  const existingLogs = await prisma.repairLog.count();
  if (existingLogs === 0) {
    const firstTool = await prisma.tool.findFirst();
    await prisma.repairLog.create({
      data: {
        itemRepaired: '2019 Espresso Machine Heating Element',
        wasteDivertedKg: 8.4,
        co2SavedKg: 42.0,
        notes: 'Replaced thermal fuse using Hakko rework station instead of discarding unit.',
        userId: patron.id,
        toolId: firstTool?.id,
      },
    });
  }

  console.log('EcoLend database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
