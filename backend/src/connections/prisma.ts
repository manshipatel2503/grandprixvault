/* Create and reuse a single PrismaClient instance
 * to avoid multiple connections
 * during development*/
import { PrismaClient } from "@prisma/client";

const prismaClientSingleton = () => new PrismaClient();

const prisma = prismaClientSingleton();

export default prisma;
