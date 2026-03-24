// app/lib/data.ts — use cache example with cacheLife and cacheTag
import { cacheLife, cacheTag } from 'next/cache'

export async function getProducts() {
  'use cache'
  cacheLife('hours')
  cacheTag('products')
  return db.query('SELECT * FROM products ORDER BY created_at DESC')
}

export async function getProduct(id: string) {
  'use cache'
  cacheLife('days')
  cacheTag('product-' + id)
  return db.query('SELECT * FROM products WHERE id = $1', [id])
}
