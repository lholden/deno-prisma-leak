import { assertFalse } from "@std/assert";
import { PrismaClient } from "./generated/prisma/client.ts"

const prisma = new PrismaClient();

Deno.test("leak checking", async () => {
  const user = await prisma.user.findUnique({ where: { id: 1 }});
  assertFalse(user);
});
