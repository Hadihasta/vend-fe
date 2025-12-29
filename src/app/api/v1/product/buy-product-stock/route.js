import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(req) {
  try {
    const body = await req.json()

    const {
      productId,
      price,
      qty,
      paidAmount,
      change,
    } = body


    const product = await prisma.product.findUnique({
      where: { id: productId },
    })

    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Produk tidak ditemukan' },
        { status: 404 }
      )
    }

    if (product.stock < qty) {
      return NextResponse.json(
        { success: false, message: 'Stok tidak mencukupi' },
        { status: 400 }
      )
    }

    
    const result = await prisma.$transaction(async (tx) => {

      await tx.product.update({
        where: { id: productId },
        data: {
          stock: {
            decrement: qty,
          },
        },
      })

  
      const transaction = await tx.transaction.create({
        data: {
          totalPrice: price * qty,
          moneyPaid: paidAmount,
          change: change,
        },
      })


      await tx.transactionItem.create({
        data: {
          transactionId: transaction.id,
          productId: productId,
          price: price,
          quantity: qty,
        },
      })

      return transaction
    })

    return NextResponse.json({
      success: true,
      message: 'Transaksi berhasil',
      data: result,
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
