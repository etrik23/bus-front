import { Skeleton } from '@nextui-org/react'

export default function DashboardLoading() {
  return (
    <div>
      <Skeleton className="mb-8 h-9 w-56 rounded-xl" />
      <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <Skeleton key={item} className="h-36 rounded-3xl" />
        ))}
      </div>
      <Skeleton className="h-72 rounded-3xl" />
    </div>
  )
}
