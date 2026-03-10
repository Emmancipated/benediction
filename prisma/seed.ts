import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const partners = [
  { id: "gig", name: "GIG Logistics", shortName: "GIG", logo: "🟠", rating: 4.5, reviewCount: 2340, baseRate: 1500, ratePerKg: 200, ratePerKm: 8, expressMultiplier: 1.8, avgDeliveryDays: 2, coverage: ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu", "Benin City", "Calabar"], features: ["Real-time tracking", "Insurance", "Door-to-door", "Express available"] },
  { id: "dhl", name: "DHL Express", shortName: "DHL", logo: "🟡", rating: 4.7, reviewCount: 1820, baseRate: 3000, ratePerKg: 350, ratePerKm: 12, expressMultiplier: 1.5, avgDeliveryDays: 1, coverage: ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu"], features: ["Priority handling", "Insurance included", "International", "Express available"] },
  { id: "kwik", name: "Kwik Delivery", shortName: "Kwik", logo: "🔵", rating: 4.3, reviewCount: 980, baseRate: 800, ratePerKg: 150, ratePerKm: 6, expressMultiplier: 2.0, avgDeliveryDays: 1, coverage: ["Lagos", "Abuja", "Ibadan"], features: ["Same-day delivery", "Bike delivery", "Real-time tracking", "API integration"] },
  { id: "max", name: "MAX Delivery", shortName: "MAX", logo: "🟢", rating: 4.2, reviewCount: 1560, baseRate: 700, ratePerKg: 120, ratePerKm: 5, expressMultiplier: 2.2, avgDeliveryDays: 1, coverage: ["Lagos", "Abuja", "Ibadan", "Port Harcourt"], features: ["Motorcycle dispatch", "Same-day", "Cash on delivery", "Real-time tracking"] },
  { id: "kobo", name: "Kobo360", shortName: "Kobo", logo: "🟣", rating: 4.4, reviewCount: 720, baseRate: 2000, ratePerKg: 180, ratePerKm: 7, expressMultiplier: 1.6, avgDeliveryDays: 3, coverage: ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu", "Benin City", "Calabar"], features: ["Heavy cargo", "Bulk shipping", "Insurance", "Nationwide"] },
  { id: "fez", name: "Fez Delivery", shortName: "Fez", logo: "🔴", rating: 4.1, reviewCount: 540, baseRate: 600, ratePerKg: 100, ratePerKm: 4, expressMultiplier: 2.5, avgDeliveryDays: 2, coverage: ["Lagos", "Ibadan", "Benin City"], features: ["Budget-friendly", "Motorcycle dispatch", "Cash on delivery"] },
];

async function main() {
  for (const p of partners) {
    await prisma.partner.upsert({
      where: { id: p.id },
      create: p,
      update: p,
    });
  }
  console.log("Seeded", partners.length, "partners.");

  const demoEmail = "demo@benediction.ng";
  const demo = await prisma.user.upsert({
    where: { email: demoEmail },
    create: {
      email: demoEmail,
      name: "Emmanuel Kalu",
      phone: "+234 812 345 6789",
      tier: "Gold",
      points: 4250,
    },
    update: {},
  });
  console.log("Demo user:", demo.id, demo.email);
  console.log("Set DEMO_USER_ID=" + demo.id + " in .env to use for API requests.");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
