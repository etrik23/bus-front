import { Skeleton } from '@nextui-org/react'

export default function LoadingTrips() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <Skeleton className="mb-6 h-9 w-64 rounded-xl" />
      <Skeleton className="mb-8 h-24 w-full rounded-3xl" />
      <div className="space-y-5">
        {[0, 1, 2].map((item) => (
          <Skeleton key={item} className="h-44 w-full rounded-3xl" />
        ))}
      </div>
    </div>
  )
}
