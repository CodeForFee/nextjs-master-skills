'use client'
import { useActionState } from 'react'
import { submitForm } from './actions'

const initialState = { message: '' }

export function ServerActionForm() {
  const [state, formAction, pending] = useActionState(submitForm, initialState)

  return (
    <form action={formAction}>
      <input type="text" name="title" placeholder="Title" required />
      {state?.errors?.title && (
        <p className="text-red-500">{state.errors.title[0]}</p>
      )}
      <button disabled={pending} type="submit">
        {pending ? 'Submitting...' : 'Submit'}
      </button>
      {state?.message && <p aria-live="polite">{state.message}</p>}
    </form>
  )
}
