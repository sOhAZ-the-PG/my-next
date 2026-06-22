export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black animate-pulse">
      {/* Hero Section Placeholder */}
      <header className="relative overflow-hidden py-24 px-6 sm:px-12 flex flex-col items-center justify-center text-center bg-gradient-to-b from-zinc-100 to-transparent dark:from-zinc-900">
        <div className="h-12 w-3/4 md:w-1/2 bg-zinc-200 dark:bg-zinc-800 rounded-lg mb-6" />
        <div className="h-4 w-full md:w-2/3 bg-zinc-200 dark:bg-zinc-800 rounded-lg mb-10" />
      </header>

      {/* Blog List Section Placeholder */}
      <main className="max-w-5xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <div className="h-8 w-48 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <div className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded" />
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="group relative block p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-1 space-y-3">
                  <div className="h-7 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded" />
                  <div className="h-4 w-full bg-zinc-100 dark:bg-zinc-800 rounded" />
                  <div className="h-4 w-5/6 bg-zinc-100 dark:bg-zinc-800 rounded" />
                </div>
                <div className="hidden md:block h-6 w-20 bg-zinc-200 dark:bg-zinc-800 rounded" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
