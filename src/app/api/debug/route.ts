import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('Testing database connection...');
    
    // For SQLite, use $queryRaw instead of $executeRaw
    const result = await prisma.$queryRaw`SELECT 1 as test`;
    console.log('Database connection successful:', result);
    
    // Also test if we can query products
    const products = await prisma.product.findMany();
    console.log(`Found ${products.length} products`);
    
    return NextResponse.json({ 
      message: 'Database connection successful',
      testQuery: result,
      productCount: products.length
    });
    
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { 
        error: 'Database operation failed',
        message: error,
        code: error
      },
      { status: 500 }
    );
  }
}