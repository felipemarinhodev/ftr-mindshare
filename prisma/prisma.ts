import { PrismaClient } from "@prisma/client";

// import { PrismaClient } from "@prisma/client";

// const globalForPrisma = global as unknown as { prisma: PrismaClient };

// export const prismaClient = /*globalForPrisma.prisma || */ new PrismaClient();

// globalForPrisma.prisma = prismaClient;

const globalForPrisma = global as unknown as { prisma?: PrismaClient };

export const prismaClient =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"], // Optional: Add logging for debugging
  });

if (!globalForPrisma.prisma) {
  globalForPrisma.prisma = prismaClient;
}