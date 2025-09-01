'use server'

import { z } from 'zod'
import { prisma } from './db'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

const FormSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  price: z.coerce.number().gt(0, 'Price must be greater than 0'),
})

const CreateProduct = FormSchema.omit({ id: true })

export async function createProduct(formData: FormData) {
  const { name, description, price } = CreateProduct.parse({
    name: formData.get('name'),
    description: formData.get('description'),
    price: formData.get('price'),
  })

  await prisma.product.create({
    data: {
      name,
      description,
      price,
    },
  })

  revalidatePath('/')
  redirect('/')
}

export async function updateProduct(id: string, formData: FormData) {
  const { name, description, price} = CreateProduct.parse({
    name: formData.get('name'),
    description: formData.get('description'),
    price: formData.get('price'),
  })

  await prisma.product.update({
    where: { id },
    data: {
      name,
      description,
      price
    }
  })

  revalidatePath('/')
  redirect('/')
}

export async function deleteProduct(id: string) {
  await prisma.product.delete({
    where: { id },
  })

  revalidatePath('/')
}