import bcrypt from "bcrypt";
import prisma from "./prisma.js";

export const initAdmin = async () => {
  try {
    const adminUsername = "Antony";
    const adminPassword = "Antony@2000";

    const adminExists = await prisma.user.findUnique({
      where: { username: adminUsername },
    });

    if (!adminExists) {
      console.log(`Administrator account '${adminUsername}' not found. Seeding...`);
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      
      await prisma.user.create({
        data: {
          username: adminUsername,
          password: hashedPassword,
          role: "ADMIN",
        },
      });
      console.log(`Administrator account '${adminUsername}' successfully seeded.`);
    } else {
      console.log(`Administrator account '${adminUsername}' already exists. Skipping seed.`);
    }
  } catch (error) {
    console.error("Error seeding the Admin account:", error);
  }
};
