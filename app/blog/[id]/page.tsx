import { getBlogs } from '../../api/blogs/route';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const blogs = await getBlogs();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-zinc-50">
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-24">
        <Link 
          href="/" 
          className="group inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline mb-12 transition-colors"
        >
          <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">←</span>
          Back to Home
        </Link>

        <article className="space-y-8">
          <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {blog.title}
            </h1>
            <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
              <span>Published on {new Date().toLocaleDateString()}</span>
              <span>•</span>
              <span>5 min read</span>
            </div>
          </header>

          <div className="prose prose-zinc dark:prose-invert prose-lg max-w-none">
            <p className="text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
              {blog.detail}
            </p>
          </div>

          <div className="pt-12 border-t border-zinc-200 dark:border-zinc-800">
            <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-lg font-bold mb-4">About the Author</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                This article was automatically generated to showcase the power of Next.js and direct function imports in Server Components.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
