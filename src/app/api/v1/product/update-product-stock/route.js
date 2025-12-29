import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PUT(request) {
  try {
    const body = await request.json()
    const { productId, condition } = body

    if (!productId || !['increase', 'decrease'].includes(condition)) {
      return NextResponse.json(
        { success: false, message: 'Payload tidak valid' },
        { status: 400 }
      )
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    })

    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Produk tidak ditemukan' },
        { status: 404 }
      )
    }

    if (condition === 'decrease' && product.stock <= 0) {
      return NextResponse.json(
        { success: false, message: 'Stok tidak mencukupi' },
        { status: 400 }
      )
    }

    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        stock:
          condition === 'increase'
            ? { increment: 1 }
            : { decrement: 1 },
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Stok berhasil diperbarui',
      data: {
        id: updatedProduct.id,
        name: updatedProduct.name,
        stock: updatedProduct.stock,
      },
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { success: false, message: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
