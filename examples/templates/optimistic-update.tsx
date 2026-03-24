'use client'
import { useOptimistic } from 'react'
import { addItem } from './actions'

type Item = { id: string; text: string }

export function OptimisticTodo({ items }: { items: Item[] }) {
  const [optimisticItems, addOptimisticItem] = useOptimistic(
    items,
    (state, newItem: Item) => [...state, { ...newItem, id: 'temp-' + Date.now() }]
  )

  async function handleAdd(formData: FormData) {
    const text = formData.get('text') as string
    addOptimisticItem({ id: '', text })
    await addItem(text)
  }

  return (
    <div>
      <form action={handleAdd}>
        <input name="text" placeholder="New item" />
        <button type="submit">Add</button>
      </form>
      {optimisticItems.map((item) => (
        <div key={item.id}>{item.text}</div>
      ))}
    </div>
  )
}
