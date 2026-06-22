export default function Loading() {
  return (
    <div className="p-8 max-w-2xl mx-auto animate-pulse">
      <h1 className="text-3xl font-bold mb-8 text-center h-9 w-48 bg-gray-200 dark:bg-gray-700 rounded mx-auto"></h1>
      <div className="grid gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-6 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm bg-white dark:bg-gray-900">
            <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
            <div className="h-4 w-full bg-gray-100 dark:bg-gray-800 rounded mb-2"></div>
            <div className="h-4 w-5/6 bg-gray-100 dark:bg-gray-800 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
