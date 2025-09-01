// app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import ProductList from '@/components/ProductList';
import ProductForm from '@/components/ProductForm';
import { useProductStore } from '@/store/useProductStore';
import { useProductModal } from '@/store/useProductModal';

export default function Home() {
  const { products, setProducts } = useProductStore();
  const { isOpen, openModal } = useProductModal();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const response = await fetch('/api/products');
        const data = await response.json();
        
        console.log('API Response:', data); // Debug what we're getting
        
        // Check if data is an array
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          console.error('Expected array but got:', data);
          setError('Invalid data format from server');
        }
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [setProducts]);

  if (loading) return <div className="container mx-auto p-4">Loading...</div>;
  if (error) return <div className="container mx-auto p-4">Error: {error}</div>;

  return (
    <div className="container mx-auto p-4">
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Product Inventory</CardTitle>
            <CardDescription>Manage your products with CRUD operations</CardDescription>
          </div>
          <Button onClick={openModal}>
            <Plus className="mr-2 h-4 w-4" /> Add Product
          </Button>
        </CardHeader>
        <CardContent>
          <ProductList products={products} />
        </CardContent>
      </Card>

      {isOpen && <ProductForm />}
    </div>
  );
}