const LoadingCards = ({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
        <div className="h-1.5 bg-gradient-gold opacity-30" />
        <div className="p-6 space-y-4">
          <div className="flex justify-between">
            <div className="space-y-2">
              <div className="h-5 w-36 bg-muted rounded animate-pulse" />
              <div className="h-3 w-20 bg-muted rounded animate-pulse" />
            </div>
            <div className="h-10 w-10 bg-muted rounded-lg animate-pulse" />
          </div>
          <div className="h-3 w-full bg-muted rounded animate-pulse" />
          <div className="h-3 w-3/4 bg-muted rounded animate-pulse" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-4 bg-muted rounded animate-pulse" />
            <div className="h-4 bg-muted rounded animate-pulse" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default LoadingCards;
