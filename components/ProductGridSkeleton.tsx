type ProductGridSkeletonProps = {
          count?: number;
};

export default function ProductGridSkeleton({
          count = 3,
}: ProductGridSkeletonProps) {
          return (
          <div
                    className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                    aria-busy="true"
          >
                    {Array.from({ length: count }, (_, index) => (
                              <div
                                        key={index}
                                        aria-hidden="true"
                                        className="animate-pulse space-y-3 rounded-xl border
                                        border-slate-200 bg-white p-5"
                              >
                                        <div className="aspect-square rounded-lg bg-slate-200" />
                                        <div className="h-4 w-3/4 rounded bg-slate-200" />
                                        <div className="h-4 w-1/2 rounded bg-slate-200" />
                              </div>
                    ))}
          </div>
          );
}