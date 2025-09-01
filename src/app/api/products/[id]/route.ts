import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  request: NextRequest,
  { params } : { params: Promise<{ id: string }>}
) {
  try {
    const { id } = await params;
    const body = await request.json()
    const product = await prisma.product.update({
      where: { id: id },
      data: body
    })
    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json([],
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params } : { params: Promise<{ id: string }>}
) {
  const { id } = await params
  try {
    await prisma.product.delete({
      where: { id: id }
    })
    return NextResponse.json({ message: 'Product Deleted'})
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete product'},
      { status: 500 }
    )
  }
}