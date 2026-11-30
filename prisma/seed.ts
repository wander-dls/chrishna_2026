import "dotenv/config";

import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";


// mock data
const mockInquiries = [
  {
    name: "Jordan Mitchell",
    email: "jordan.mitchell@example.com",
    phone: "(555) 201-1001",
    service: "Wedding Photography",
    subject: "Wedding Photography Inquiry",
    message: "I'm interested in photography coverage for my wedding next summer.",
    status: "PENDING" as const,
  },
  {
    name: "Taylor Brooks",
    email: "taylor.brooks@example.com",
    phone: "(555) 201-1002",
    service: "Portrait Photography",
    subject: "Portrait Session",
    message: "I'd like to schedule a professional portrait session.",
    status: "NEW" as const,
  },
  {
    name: "Morgan Davis",
    email: "morgan.davis@example.com",
    phone: "(555) 201-1003",
    service: "Family Photography",
    subject: "Family Photos",
    message: "Looking for a photographer for our family photos.",
    status: "CONTACTED" as const,
  },
  {
    name: "Casey Wilson",
    email: "casey.wilson@example.com",
    phone: "(555) 201-1004",
    service: "Event Photography",
    subject: "Birthday Event",
    message: "I need a photographer for a birthday celebration.",
    status: "PENDING" as const,
  },
  {
    name: "Riley Anderson",
    email: "riley.anderson@example.com",
    phone: "(555) 201-1005",
    service: "Graduation Photography",
    subject: "Graduation Photos",
    message: "I'd like to book a graduation photography session.",
    status: "IN_PROGRESS" as const,
  },
  {
    name: "Alex Morgan",
    email: "alex.morgan@example.com",
    phone: "(555) 201-1006",
    service: "Engagement Photography",
    subject: "Engagement Session",
    message: "We're looking for engagement photos at an outdoor location.",
    status: "COMPLETED" as const,
  },
]

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLocaleLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password)
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");

  const passwordHash = await hash(password, 12);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {
      role: "ADMIN",
      passwordHash,
    },
    create: {
      email,
      name: "Administrator",
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log(`Admin user created/updated: ${admin.email}`)

  // remove only previously seeded mock inquiries
  await prisma.inquiry.deleteMany({
    where: {
      email: {
        in: mockInquiries.map(inqury => inqury.email)
      }
    }
  })

  // Seed mock inquiries
  await prisma.inquiry.createMany({
    data: mockInquiries
  })

  console.log(`Successfully seeded ${mockInquiries.length} mock inquiries`)
}

main()
  .catch((error) => {
    console.error("Failed to seed database: ", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
