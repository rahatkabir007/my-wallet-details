export function WalletSkeleton() {
  return (
    <div className="mx-auto w-full max-w-4xl animate-pulse rounded-2xl border border-stone-200 bg-white/90 p-6 shadow-sm md:p-8">
      <div className="h-6 w-48 rounded-md bg-stone-200" />
      <div className="mt-2 h-4 w-64 rounded-md bg-stone-100" />
      <div className="mt-8 flex flex-col gap-6 md:flex-row">
        <div className="space-y-2 md:w-44">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-10 rounded-lg bg-stone-100" />
          ))}
        </div>
        <div className="flex-1 space-y-3">
          <div className="h-24 rounded-xl bg-stone-100" />
          <div className="h-24 rounded-xl bg-stone-100" />
          <div className="h-24 rounded-xl bg-stone-100" />
        </div>
      </div>
    </div>
  );
}