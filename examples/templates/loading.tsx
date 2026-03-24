// app/[slug]/loading.tsx — Loading skeleton for dynamic routes
export default function Loading() {
  return (
    <div className="space-y-4">
      <div className="skeleton h-8 w-1/2" />
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-4 w-1/2" />
    </div>
  )
}
