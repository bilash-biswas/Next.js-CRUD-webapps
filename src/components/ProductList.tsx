// components/ProductList.tsx
'use client';

import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Pencil, Trash2 } from 'lucide-react';
import { useProductStore } from '@/store/useProductStore';
import { useProductModal } from '@/store/useProductModal';
import { Product } from '@prisma/client';

interface ProductListProps {
  products: any[];
}

export default function ProductList({ products }: ProductListProps) {
  const { deleteProduct } = useProductStore();
  const { openModal, setEditingProduct } = useProductModal();

  // Ensure products is always an array
  const safeProducts = Array.isArray(products) ? products : [];

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    openModal();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await fetch(`/api/products/${id}`, { method: 'DELETE' });
        deleteProduct(id);
      } catch (error) {
        console.error('Failed to delete product:', error);
      }
    }
  };

  if (safeProducts.length === 0) {
    return <div className="text-center py-4">No products found</div>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Price</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {safeProducts.map((product, index) => (
          <TableRow key={product.id ?? index}>
            <TableCell className="font-medium">{product.name}</TableCell>
            <TableCell>{product.description}</TableCell>
            <TableCell>${product.price?.toFixed(2)}</TableCell>
            <TableCell className="text-right">
              <Button
                variant="outline"
                size="sm"
                className="mr-2"
                onClick={() => handleEdit(product)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDelete(product.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}