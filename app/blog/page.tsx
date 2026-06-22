import Link from 'next/link';
import { getBlogs } from '../api/blogs/route';

export default async function BlogPage() {
const blogs = await getBlogs();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      {/* Hero Section */}
      <header className="relative overflow-hidden py-24 px-6 sm:px-12 flex flex-col items-center justify-center text-center bg-gradient-to-b from-blue-50 to-transparent dark:from-zinc-900">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Insights & <span className="text-blue-600 dark:text-blue-400">Stories</span>
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
          Exploring the latest in technology, design, and software engineering. Stay updated with our curated collection of articles.
        </p>
      </header>

      {/* Blog List Section */}
      <main className="max-w-5xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <h2 className="text-2xl font-bold">Latest Articles</h2>
          <span className="text-sm text-zinc-500">{blogs.length} Posts</span>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              href={`/blog/${blog.id}`}
              className="group relative block p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 line-clamp-2 text-lg leading-relaxed">
                    {blog.detail}
                  </p>
                </div>
                <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Read Article 
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {blogs.length === 0 && (
          <div className="text-center py-20 text-zinc-500 italic">
            No blog posts found. Check back later!
          </div>
        )}
      </main>

      <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800 text-center text-sm text-zinc-500">
        &copy; {new Date().getFullYear()} My Blog. All rights reserved.
      </footer>
    </div>
  );
}
