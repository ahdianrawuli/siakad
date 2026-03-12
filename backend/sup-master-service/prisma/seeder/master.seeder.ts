import { PrismaClient } from "../../src/generated/client";
import provinces from "./data/provinces.json";
import cities from "./data/cities.json";
import districts from "./data/districts.json";
import villages from "./data/villages.json";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Start seeding...");

    // Province
    await prisma.province.createMany({
        data: provinces,
        skipDuplicates: true,
    });
    console.log("✅ Provinces seeded");

    // City
    await prisma.city.createMany({
        data: cities,
        skipDuplicates: true,
    });
    console.log("✅ Cities seeded");

    // District
    await prisma.district.createMany({
        data: districts,
        skipDuplicates: true,
    });
    console.log("✅ Districts seeded");

    // Village
    await prisma.village.createMany({
        data: villages,
        skipDuplicates: true,
    });
    console.log("✅ Villages seeded");

    console.log("🌱 Seeding completed.");
}

main();