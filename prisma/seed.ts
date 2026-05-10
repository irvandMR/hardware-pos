import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { auth } from "../src/lib/auth";

const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
const adapter = new PrismaPg(pool);
const db = new PrismaClient({ adapter });

const categories = [
  "Tools",
  "Hardware",
  "Paint",
  "Plumbing",
  "Electrical",
  "Other",
];

async function main() {
  console.log("Seeding categories...");
  for (const name of categories) {
    await db.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }
  console.log("Categories seeded successfully.");

  const email = process.env.SEED_OWNER_EMAIL;
  const password = process.env.SEED_OWNER_PASSWORD;

  if (email && password) {
    console.log(`Seeding owner account for ${email}...`);
    
    // Check if user exists
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (!existingUser) {
      await auth.api.signUpEmail({
        body: {
          email,
          password,
          name: "Owner",
        },
      });
      console.log("Owner account created successfully.");
    } else {
      console.log("Owner account already exists, skipping.");
    }
  } else {
    console.log("SEED_OWNER_EMAIL or SEED_OWNER_PASSWORD not found in env. Skipping owner seed.");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
    await pool.end();
  });
