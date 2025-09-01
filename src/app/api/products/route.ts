import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    console.log('Fetching products...');
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' }
    });
    console.log('Products found:', products.length);
    return NextResponse.json(products);
  } catch (error) {
    console.error('Database error in GET /api/products:', error);
    return NextResponse.json(
      [],
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('Creating product:', body);
    
    const product = await prisma.product.create({
      data: body
    });
    
    console.log('Product created:', product);
    return NextResponse.json(product);
  } catch (error) {
    console.error('Database error in POST /api/products:', error);
    return NextResponse.json(
      [],
      { status: 500 }
    );
  }
}