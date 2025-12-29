import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
  const products = await prisma.product.findMany({
  select: {
    id: true,
    name: true,
    image: true,
    price: true,
    stock: true,
    createdAt: true,
    updatedAt: true,
  },
  orderBy: {
    createdAt: 'desc',
  },
})

return Response.json({
  success: true,
  total: products.length,
  data: products,
})
  } catch (error) {
    console.error(error)

    return Response.json(
      { message: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
