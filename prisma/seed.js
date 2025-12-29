import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
})

const prisma = new PrismaClient({ adapter })

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: 'Fanta',
        price: 60000,
        stock: 10,
        image: '/asset/product/fanta.jpg',
      },
      {
        name: 'fruit tea',
        image: '/asset/product/fruit tea.jpg',
        price: 20000,
        stock: 5,
      },
      {
        name: 'ultra milk',
        image: '/asset/product/ultra milk.jpg',
        price: 15000,
        stock: 5,
      },
      {
        name: 'yakult',
        image: '/asset/product/yakult.jpg',
        price: 5000,
        stock: 5,
      },
      {
        name: 'yogurt',
        image: '/asset/product/yogurt.jpg',
        price: 30000,
        stock: 5,
      },
    ],
  })
}

main()
  .then(() => {
    console.log(' Seed succesfully wow')
  })
  .catch(console.error)
  .finally(() => prisma.$disconnect())
