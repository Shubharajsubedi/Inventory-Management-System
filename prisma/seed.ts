import { PrismaClient } from "@prisma/client";  
const prisma = new PrismaClient();

async function main() {
    const demoUserId = "1337675b-3d5a-4f0a-9f12-123456789abc";

    // Create a demo user
    await prisma.product.createMany({
        data: Array.from({length:25}).map((_,i)=>({
            userId: demoUserId,
            name: `Demo Product ${i + 1}`,
            description: `This is the description for Demo Product ${i + 1}.`,
            quantity: Math.floor(Math.random() * 100),
            price: parseFloat((Math.random() * 100).toFixed(2)),
            lowStockAt: 10,
            createdAt: new Date(Date.now()-10000 * 60 * 60 * 24 * (i*5)),
        })),
    });
    console.log("Seed data created successfully.");
    console.log(`Created 25 demo products for user ID: ${demoUserId}`);
}

main()
    .catch((e) =>{
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

