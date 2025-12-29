import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

  
    const mapped = transactions.flatMap((trx) =>
      trx.items.map((item) => ({
        id: `${trx.id}-${item.id}`,
        transactionId: trx.id,
        productId: item.productId,
        productName: item.product.name,
        qty: item.quantity,
        price: item.price,
        totalPrice: trx.totalPrice,
        moneyPaid: trx.moneyPaid,
        change: trx.change,
        createdAt: trx.createdAt,
      }))
    )

    return NextResponse.json({
      success: true,
      total: mapped.length,
      data: mapped,
    })
  } catch (error) {
    console.error('[GET TRANSACTION HISTORY]', error)

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch transaction history',
      },
      { status: 500 }
    )
  }
}
